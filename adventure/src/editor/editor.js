// The book's in-browser editor (ADVENTURE-BOOK-PLAN.md §16). Edits a whole content file in two panes,
// frontmatter (YAML) and body (Markdown), beside a live preview, and saves it through the Colony API, which
// validates it and writes the one source file the book and the app both read. After a save the editor
// closes, the page shows the saved version while the book rebuilds, and then reloads; if the build fails,
// its errors are shown on the page (toolbar.js has the status line and the build watch).
//
// Before a save, the same checks the build makes run here: the YAML must parse, and the markup must use
// known blocks and directives (src/lib/markup.mjs). References to entries that don't exist are warnings,
// as in the build. The schema, the id rules and the version check run on the server.
import { EditorView, basicSetup } from 'codemirror';
import { markdown } from '@codemirror/lang-markdown';
import { yaml as yamlLanguage } from '@codemirror/lang-yaml';
import { autocompletion } from '@codemirror/autocomplete';
import yaml from 'js-yaml';
import { visit } from 'unist-util-visit';
import { BLOCKS, TEXT_DIRECTIVES, LEAF_DIRECTIVES, directiveId, parseMarkdownBody } from '../lib/markup.mjs';
import { api, BASE, waitForBuild, setBusy, setStatus, markStale, reloadInPlace, ownsBuild } from './toolbar.js';

const ASIDES = ['note', 'tip', 'caution', 'danger'];

// ---------------------------------------------------------------- the index (ids, names, URLs)

let indexPromise = null;
function loadIndex(fresh = false) {
  if (!indexPromise || fresh) indexPromise = fetch(`${BASE}/rp-index.json?t=${Date.now()}`).then((r) => r.json()).catch(() => ({ entries: [], types: [], chapters: [] }));
  return indexPromise;
}

// ---------------------------------------------------------------- file text <-> panes

const FRONTMATTER = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/;
const isMarkdown = (path) => path.endsWith('.md');

function split(path, text) {
  if (!isMarkdown(path)) return { fm: text.replace(/\n$/, ''), body: null };
  const m = text.match(FRONTMATTER);
  return m ? { fm: m[1], body: m[2] } : { fm: '', body: text };
}

const join = (path, fm, body) => (isMarkdown(path) ? `---\n${fm.replace(/\n+$/, '')}\n---\n${body}` : `${fm.replace(/\n+$/, '')}\n`);

// ---------------------------------------------------------------- checks before a save

function check(fm, body, index) {
  const errors = [];
  const warnings = [];
  try {
    const data = yaml.load(fm);
    if (data !== undefined && (typeof data !== 'object' || Array.isArray(data))) errors.push('The frontmatter must be a YAML mapping (key: value lines).');
  } catch (e) {
    errors.push(`Frontmatter: ${e.reason ?? e.message}${e.mark ? ` (line ${e.mark.line + 1})` : ''}`);
  }
  if (body !== null) {
    const known = new Set(index.entries.map((e) => e.id));
    let tree;
    try {
      tree = parseMarkdownBody(body);
    } catch (e) {
      errors.push(`Body: ${e.message}`);
    }
    if (tree)
      visit(tree, (node) => {
        if (!node.type?.endsWith('Directive')) return;
        const line = node.position?.start.line ?? '?';
        const name = node.name;
        if (node.type === 'containerDirective') {
          if (!BLOCKS[name] && !ASIDES.includes(name)) errors.push(`Body line ${line}: unknown block :::${name}`);
          if (name === 'branch' && node.attributes?.when)
            for (const id of String(node.attributes.when).split(/[\s,]+/).filter(Boolean)) if (!known.has(id)) warnings.push(`Body line ${line}: :::branch names an unknown path ${id}`);
          return;
        }
        if (node.type === 'leafDirective' && !LEAF_DIRECTIVES.includes(name)) return void errors.push(`Body line ${line}: unknown directive ::${name}`);
        if (node.type === 'textDirective' && !TEXT_DIRECTIVES.includes(name)) {
          if (node.attributes && Object.keys(node.attributes).length) errors.push(`Body line ${line}: unknown directive :${name}`);
          return;
        }
        if (name === 'cite' || name === 'clock' || name === 'part-contents' || name === 'directory') return;
        const id = directiveId(node);
        if (!id) return void errors.push(`Body line ${line}: :${name} needs an #id`);
        if (!known.has(id)) warnings.push(`Body line ${line}: :${name} → ${id} is not an entry (it will show as missing)`);
      });
  }
  return { errors, warnings };
}

// ---------------------------------------------------------------- autocomplete

function completions(index, body) {
  return (context) => {
    // Directive names after ":", "::" or ":::" at the start of a word (body only).
    if (body) {
      const d = context.matchBefore(/(^|\s):{1,3}[a-z-]*$/);
      if (d) {
        const colons = d.text.trim().match(/^:+/)[0].length;
        const names = colons === 3 ? [...Object.keys(BLOCKS), ...ASIDES] : colons === 2 ? LEAF_DIRECTIVES : TEXT_DIRECTIVES;
        return { from: d.from + d.text.indexOf(':') + colons, options: names.map((n) => ({ label: n, type: 'keyword' })) };
      }
    }
    // Entry ids: after "#" in a directive, or an id-looking word (type.slug) anywhere.
    const w = context.matchBefore(/#?[a-z]+\.[a-z0-9.-]*$/) ?? (context.explicit ? context.matchBefore(/#?[a-z0-9.-]*$/) : null);
    if (!w) return null;
    const hash = w.text.startsWith('#') ? 1 : 0;
    return {
      from: w.from + hash,
      options: index.entries.map((e) => ({ label: e.id, detail: e.name, type: 'variable' })),
      validFor: /^[a-z0-9.-]*$/,
    };
  };
}

// ---------------------------------------------------------------- the dialog
//
// Three views, chosen in the header and remembered: Source (the editor alone), Split (the editor and a
// live preview side by side, the default) and Preview. The preview is the page as it will be: the book
// server renders the unsaved body with the build's own pipeline (/docs/__preview, src/lib/preview.mjs),
// shown in a copy of this page's contents so the book's styles apply. On an entry's page only the body
// is live; the parts the template lays out from the frontmatter (the stat block, the badges) show as
// saved. A YAML entry has no body: its preview is the page as saved.

const MODES = ['source', 'split', 'preview'];
const MODE_LABELS = { source: 'Source', split: 'Split', preview: 'Preview' };
const MODE_KEY = 'rp-ed-mode';
const savedMode = () => (MODES.includes(localStorage.getItem(MODE_KEY)) ? localStorage.getItem(MODE_KEY) : 'split');

const STYLES = `
.rp-ed { position: fixed; inset: 0; z-index: 1000; display: flex; flex-direction: column; background: var(--sl-color-bg, #111); color: var(--sl-color-white, #eee); }
.rp-ed > header { display: flex; gap: .5rem; align-items: center; padding: .5rem 1rem; border-bottom: 1px solid var(--sl-color-gray-5, #444); }
.rp-ed > header .rp-ed-path { flex: 1; font-family: var(--__sl-font-mono, monospace); font-size: .85rem; opacity: .8; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rp-ed > header button { padding: .25rem .8rem; border-radius: .4rem; border: 1px solid var(--sl-color-gray-5, #555); background: var(--sl-color-gray-6, #222); color: inherit; cursor: pointer; font-size: .85rem; }
.rp-ed > header button.rp-primary { background: var(--sl-color-accent, #36c); border-color: var(--sl-color-accent, #36c); color: var(--sl-color-black, #000); }
.rp-ed > header button:disabled { opacity: .5; cursor: default; }
.rp-ed .rp-ed-modes { display: inline-flex; margin-inline-end: .5rem; }
.rp-ed > header .rp-ed-modes button { border-radius: 0; margin-inline-start: -1px; }
.rp-ed > header .rp-ed-modes button:first-child { border-radius: .4rem 0 0 .4rem; margin-inline-start: 0; }
.rp-ed > header .rp-ed-modes button:last-child { border-radius: 0 .4rem .4rem 0; }
.rp-ed > header .rp-ed-modes button[aria-pressed="true"] { background: var(--sl-color-gray-5, #444); border-color: var(--sl-color-gray-4, #666); position: relative; }
.rp-ed .rp-ed-notes { padding: 0 1rem; font-size: .85rem; max-height: 30vh; overflow: auto; }
.rp-ed .rp-ed-notes p { margin: .35rem 0; }
.rp-ed .rp-err { color: var(--sl-color-red-high, #f88); }
.rp-ed .rp-warn { color: var(--sl-color-orange-high, #fb6); }
.rp-ed .rp-ok { color: var(--sl-color-green-high, #8d8); }
.rp-ed .rp-ed-main { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
.rp-ed.rp-mode-source .rp-ed-main, .rp-ed.rp-mode-preview .rp-ed-main { grid-template-columns: minmax(0, 1fr); }
.rp-ed.rp-mode-source .rp-ed-preview-col, .rp-ed.rp-mode-preview .rp-ed-panes { display: none; }
@media (max-width: 50rem) { .rp-ed.rp-mode-split .rp-ed-main { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) minmax(0, 1fr); } }
.rp-ed .rp-ed-panes { display: grid; grid-template-rows: minmax(6rem, 35%) 1fr; min-height: 0; }
.rp-ed .rp-ed-panes.rp-single { grid-template-rows: 1fr; }
.rp-ed .rp-ed-pane, .rp-ed .rp-ed-preview-col { display: flex; flex-direction: column; min-height: 0; border-top: 1px solid var(--sl-color-gray-5, #444); }
.rp-ed.rp-mode-split .rp-ed-preview-col { border-inline-start: 1px solid var(--sl-color-gray-5, #444); }
.rp-ed .rp-ed-pane > span, .rp-ed .rp-ed-preview-col > span { padding: .2rem 1rem; font-size: .75rem; text-transform: uppercase; letter-spacing: .06em; opacity: .7; }
.rp-ed .rp-ed-preview-col[data-pending] > span::after { content: ' · updating…'; text-transform: none; letter-spacing: 0; }
.rp-ed .rp-ed-pane .cm-editor { flex: 1; min-height: 0; background: var(--sl-color-gray-7, #181818); }
.rp-ed .rp-ed-pane .cm-scroller { font-family: var(--__sl-font-mono, monospace); font-size: .85rem; }
.rp-ed .cm-gutters { background: transparent; border-right: 1px solid var(--sl-color-gray-5, #444); color: var(--sl-color-gray-3, #888); }
.rp-ed .cm-activeLine, .rp-ed .cm-activeLineGutter { background: rgba(127,127,127,.08); }
.rp-ed .cm-cursor { border-left-color: var(--sl-color-white, #eee); }
.rp-ed .cm-tooltip { background: var(--sl-color-gray-6, #222); color: inherit; border: 1px solid var(--sl-color-gray-5, #555); }
.rp-ed .cm-tooltip-autocomplete ul li[aria-selected] { background: var(--sl-color-accent, #36c); color: var(--sl-color-black, #000); }
.rp-ed .rp-ed-preview { flex: 1; min-height: 0; overflow: auto; padding: .5rem 1.5rem 4rem; }
.rp-ed .rp-ed-preview-page { max-width: var(--sl-content-width, 45rem); margin-inline: auto; }
.rp-ed .rp-ed-preview-title { margin: .5rem 0 1rem; font-size: var(--sl-text-h1); line-height: var(--sl-line-height-headings); font-weight: 600; color: var(--sl-color-white); }
.rp-ed .rp-ed-preview-note { margin: 0 0 1rem; padding: .4rem .75rem; border-radius: .4rem; background: var(--sl-color-gray-6, #222); font-size: var(--sl-text-sm); color: var(--sl-color-gray-2, #bbb); }
`;

function el(tag, attrs = {}, ...children) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'on') for (const [ev, fn] of Object.entries(v)) e.addEventListener(ev, fn);
    else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) if (c !== null && c !== undefined) e.append(c);
  return e;
}

function notes(box, items) {
  box.replaceChildren(...items.map(([cls, text]) => el('p', { class: cls }, text)));
}

const pageText = async (url) => (await fetch(`${url}${url.includes('?') ? '&' : '?'}t=${Date.now()}`)).text();

// ---------------------------------------------------------------- the page behind the editor

const pageContent = () => document.querySelector('main .sl-markdown-content');
const pageTitle = () => document.querySelector('main h1#_top');
const parseYaml = (fm) => {
  try {
    const d = yaml.load(fm);
    return d && typeof d === 'object' && !Array.isArray(d) ? d : null;
  } catch {
    return null;
  }
};
// The title the page will have: a book page's title, an entry's name (a stat block's name comes from its
// NPC, so it keeps the current one).
const titleFrom = (path, data) => (path.startsWith('docs/') ? data?.title : data?.name) ?? null;
// Fields that can change the sidebar (labels, order, placement) or a page's URL.
const NAV_FIELDS = ['title', 'name', 'fullName', 'variant', 'sidebar', 'slug', 'part', 'chapter', 'order', 'after', 'status'];
const navOf = (fm) => {
  const d = parseYaml(fm);
  return d ? JSON.stringify(NAV_FIELDS.map((k) => d[k])) : fm;
};

/** Render a file's body as the build would, via the book server; null when there is no preview server. */
async function renderPreview(path, text) {
  const res = await fetch(`${BASE}/__preview`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path, text }) });
  if (!res.headers.get('content-type')?.includes('json')) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? `${res.status}`);
  return data.html;
}

/** Put a saved file's new body and title on the page until the rebuilt page replaces it. */
function showOnPage(path, fm, html) {
  const title = titleFrom(path, parseYaml(fm));
  if (title) {
    if (pageTitle()) pageTitle().textContent = title;
    const compact = document.querySelector('.rp-stickybar-title');
    if (compact) compact.textContent = title;
  }
  const content = pageContent();
  const region = path.startsWith('docs/') ? content : content?.querySelector('[data-rp-body]');
  if (region && html !== null) region.innerHTML = html;
  else markStale('main .sl-markdown-content');   // laid out from fields we can't render here
}

async function open({ path, text, version, create }) {
  if (!document.getElementById('rp-ed-css')) document.head.append(el('style', { id: 'rp-ed-css' }, STYLES));
  const index = await loadIndex();
  const parts = split(path, text);
  const hasBody = parts.body !== null;
  // The editor is over the page it edits (not for a new file, which has no page yet).
  const onPage = !create && document.querySelector('.rp-editbar')?.dataset.source === path;
  let saved = { version, create };
  let dirty = false;

  const box = el('div', { class: 'rp-ed-notes', role: 'status', 'aria-live': 'polite' });
  const saveBtn = el('button', { type: 'button', class: 'rp-primary' }, create ? 'Create' : 'Save');
  const closeBtn = el('button', { type: 'button' }, 'Close');
  // A new YAML entry has nothing to preview until its page is built.
  const canPreview = hasBody || onPage;
  let mode = canPreview ? savedMode() : 'source';
  const modeBtns = MODES.map((m) => el('button', { type: 'button', 'data-mode': m, 'aria-pressed': String(m === mode), disabled: !canPreview && m !== 'source' }, MODE_LABELS[m]));
  const modes = el('div', { class: 'rp-ed-modes', role: 'group', 'aria-label': 'View' }, modeBtns);
  const fmHost = el('div', { class: 'rp-ed-pane' }, el('span', {}, isMarkdown(path) ? 'Frontmatter (YAML)' : 'Data (YAML)'));
  const bodyHost = hasBody ? el('div', { class: 'rp-ed-pane' }, el('span', {}, 'Body (Markdown)')) : null;
  const previewEl = el('div', { class: 'rp-ed-preview' });
  const previewCol = el('div', { class: 'rp-ed-preview-col' }, el('span', {}, hasBody ? 'Preview' : 'Page as saved'), previewEl);
  const dialog = el(
    'div',
    { class: `rp-ed rp-mode-${mode}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': `Edit ${path}` },
    el('header', {}, el('span', { class: 'rp-ed-path' }, create ? `New: ${path}` : path), modes, saveBtn, closeBtn),
    box,
    el('div', { class: 'rp-ed-main' }, el('div', { class: `rp-ed-panes${bodyHost ? '' : ' rp-single'}` }, fmHost, bodyHost), previewCol),
  );
  document.body.append(dialog);
  document.documentElement.style.overflow = 'hidden';

  // ---------- the preview
  let seq = 0;
  let last = { text: null, html: null };   // the latest rendered text, and its HTML
  let firstPaint = true;
  let timer = null;
  const currentText = () => join(path, fmView.state.doc.toString(), bodyView ? bodyView.state.doc.toString() : '');

  const paint = (html, note) => {
    const top = previewEl.scrollTop;
    const page = el('div', { class: 'rp-ed-preview-page' });
    const title = titleFrom(path, parseYaml(fmView.state.doc.toString())) ?? (onPage ? pageTitle()?.textContent : null);
    if (title) page.append(el('h1', { class: 'rp-ed-preview-title' }, title));
    if (note) page.append(el('p', { class: 'rp-ed-preview-note' }, note));
    let content;
    if (onPage && pageContent() && (html === null || !path.startsWith('docs/'))) {
      // An entry's page: the template's parts as saved, with the body live (or the page as saved).
      content = pageContent().cloneNode(true);
      content.removeAttribute('data-rp-stale');
      const region = content.querySelector('[data-rp-body]');
      if (region && html !== null) region.innerHTML = html;
    } else {
      content = el('div', { class: 'sl-markdown-content' });
      content.innerHTML = html ?? '';
    }
    page.append(content);
    previewEl.replaceChildren(page);
    previewEl.scrollTop = top;
    // On opening, start the preview where the page was: at the heading nearest the top of the window.
    if (firstPaint && onPage) {
      firstPaint = false;
      const heading = [...document.querySelectorAll('main .sl-markdown-content :is(h2, h3, h4)[id]')].find((h) => h.getBoundingClientRect().top >= 0);
      const target = heading && previewEl.querySelector(`#${CSS.escape(heading.id)}`);
      if (target && heading.getBoundingClientRect().top < innerHeight) previewEl.scrollTop = target.getBoundingClientRect().top - previewEl.getBoundingClientRect().top - 16;
    }
  };

  const refresh = async () => {
    if (mode === 'source') return;
    if (!hasBody) {
      if (last.text === null) {
        last.text = '';
        paint(null, 'This page is laid out from these fields. It shows as saved here; your changes appear after you save.');
      }
      return;
    }
    const text = currentText();
    if (text === last.text) return;
    const my = ++seq;
    previewCol.setAttribute('data-pending', '');
    try {
      const html = await renderPreview(path, text);
      if (my !== seq) return;
      if (html === null) {
        last = { text, html: null };
        return paint(null, 'Live preview needs the book server (npm run serve in adventure/). Showing the page as saved.');
      }
      last = { text, html };
      paint(html, onPage && !path.startsWith('docs/') ? 'The body is live; fields laid out from the frontmatter (stat block, badges, lists) show as saved until you save.' : null);
    } catch (e) {
      if (my === seq) paint(last.html, `The preview could not be rendered: ${e.message}`);
    } finally {
      if (my === seq) previewCol.removeAttribute('data-pending');
    }
  };
  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(refresh, 350);
  };

  const setMode = (m) => {
    mode = m;
    localStorage.setItem(MODE_KEY, m);
    dialog.classList.remove(...MODES.map((x) => `rp-mode-${x}`));
    dialog.classList.add(`rp-mode-${m}`);
    for (const b of modeBtns) b.setAttribute('aria-pressed', String(b.dataset.mode === m));
    refresh();
    if (m !== 'preview') (bodyView ?? fmView).focus();
  };
  modes.addEventListener('click', (e) => {
    const m = e.target.closest('button')?.dataset.mode;
    if (m && m !== mode) setMode(m);
  });

  // Links in the preview: a #section scrolls the preview; anything else opens in a new tab (leaving would
  // lose the edit).
  previewEl.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    e.preventDefault();
    const href = a.getAttribute('href');
    if (href.startsWith('#')) previewEl.querySelector(`#${CSS.escape(decodeURIComponent(href.slice(1)))}`)?.scrollIntoView({ block: 'start' });
    else window.open(a.href, '_blank', 'noopener');
  });

  // ---------- the editors
  const listener = EditorView.updateListener.of((u) => {
    if (!u.docChanged) return;
    dirty = true;
    schedule();
  });
  const fmView = new EditorView({ doc: parts.fm, parent: fmHost, extensions: [basicSetup, yamlLanguage(), EditorView.lineWrapping, autocompletion({ override: [completions(index, false)] }), listener] });
  const bodyView = bodyHost
    ? new EditorView({ doc: parts.body, parent: bodyHost, extensions: [basicSetup, markdown(), EditorView.lineWrapping, autocompletion({ override: [completions(index, true)] }), listener] })
    : null;
  if (mode !== 'preview') (bodyView ?? fmView).focus();
  else saveBtn.focus();
  refresh();

  const guard = (e) => {
    if (dirty) e.preventDefault();
  };
  window.addEventListener('beforeunload', guard);
  const teardown = () => {
    clearTimeout(timer);
    seq++;
    window.removeEventListener('beforeunload', guard);
    fmView.destroy();
    bodyView?.destroy();
    dialog.remove();
    document.documentElement.style.overflow = '';
  };
  const close = () => {
    if (dirty && !confirm('Discard your unsaved changes?')) return;
    teardown();
  };
  closeBtn.addEventListener('click', close);
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    if ((e.metaKey || e.ctrlKey) && e.key === 's') {
      e.preventDefault();
      saveBtn.click();
    }
  });

  // ---------- saving
  // The editor closes as soon as the API has the file. The page shows the saved body (the preview's
  // rendering) while the book rebuilds; Edit, New and Delete wait for the build; then the page reloads
  // in place (or, for a new file, opens its page). A failed build is reported on the page.
  saveBtn.addEventListener('click', async () => {
    const fm = fmView.state.doc.toString();
    const body = bodyView ? bodyView.state.doc.toString() : null;
    const { errors, warnings } = check(fm, body, index);
    if (errors.length) return notes(box, [...errors.map((e) => ['rp-err', e]), ...warnings.map((w) => ['rp-warn', w])]);
    saveBtn.disabled = true;
    notes(box, [['', 'Saving…'], ...warnings.map((w) => ['rp-warn', w])]);
    const text = join(path, fm, body ?? '');
    const since = Date.now();
    const before = create ? null : await pageText(location.pathname).catch(() => null);
    ownsBuild(true);
    let result;
    try {
      result = await api('PUT', '/content/file', { path, text, version: saved.version, create: saved.create });
    } catch (e) {
      ownsBuild(false);
      saveBtn.disabled = false;
      const msg = e.status === 409 ? `${e.message} Close the editor and reload the page to see the current version (copy your changes first).` : e.message;
      return notes(box, [['rp-err', msg], ...warnings.map((w) => ['rp-warn', w])]);
    }
    saved = { version: result.version, create: false };
    dirty = false;

    // The saved body, rendered (the preview usually has it already).
    let html = null;
    if (onPage && hasBody) html = last.text === text ? last.html : await renderPreview(path, text).catch(() => null);
    teardown();
    setBusy(true, 'save');
    if (create || navOf(parts.fm) !== navOf(fm)) markStale('.sidebar-content');
    if (onPage) {
      showOnPage(path, fm, html);
      if (body !== parts.body) markStale('starlight-toc, mobile-starlight-toc');
    }
    const warned = warnings.length ? { errors: warnings } : {};
    setStatus('building', create
      ? ['Created. The book is rebuilding; its page opens when it’s ready.']
      : ['Saved. The book is rebuilding.', onPage && html !== null
        ? 'This page already shows your changes; the sidebar, links and search catch up when it’s done, and the page reloads.'
        : 'The page reloads when it’s done.'], { ...warned, short: 'Rebuilding…' });

    const docsUrl = result.path.startsWith('docs/') ? `${BASE}/${result.path.slice(5).replace(/(index)?\.md$/, '')}` : null;
    const build = await waitForBuild(since, async () =>
      !create ? (await pageText(location.pathname)) !== before
        : docsUrl ? (await fetch(docsUrl)).ok
        : (await loadIndex(true)).entries.some((e) => e.file === result.path));
    ownsBuild(false);
    setBusy(false, 'save');
    if (!build.ok) {
      for (const n of document.querySelectorAll('[data-rp-stale]')) n.removeAttribute('data-rp-stale');
      return setStatus('failed', [
        'Saved, but the book failed to rebuild. The book still serves the last good build; fix the problem and save again.',
      ], { errors: build.errors ?? [], actions: [['Edit again', () => openEdit(result.path)]], short: 'Build failed' });
    }
    // A new entry: go to its page (or its section) once the index knows its URL.
    if (create) {
      const fresh = await loadIndex(true);
      const entry = fresh.entries.find((e) => e.file === result.path);
      location.href = entry?.url ?? docsUrl ?? location.href;
    } else reloadInPlace();
  });
}

// ---------------------------------------------------------------- entry points

export async function openEdit(path) {
  try {
    const f = await api('GET', `/content/file?path=${encodeURIComponent(path)}`);
    await open({ path: f.path, text: f.text, version: f.version, create: false });
  } catch (e) {
    alert(`Can't open ${path}: ${e.message}`);
  }
}

export async function openNew(type, dir) {
  const index = await loadIndex();
  const label = type === 'docs' ? 'page' : (index.types.find((t) => t.type === type)?.label ?? type).toLowerCase();
  const name = prompt(`Name of the new ${label}:`);
  if (!name?.trim()) return;
  try {
    const t = await api('POST', '/content/new', { type, name: name.trim(), dir: dir || undefined });
    await open({ path: t.path, text: t.text, version: null, create: true });
  } catch (e) {
    alert(`Can't start a new ${label}: ${e.message}`);
  }
}

export async function confirmDelete(path) {
  let f;
  try {
    f = await api('GET', `/content/file?path=${encodeURIComponent(path)}`);
  } catch (e) {
    return alert(`Can't open ${path}: ${e.message}`);
  }
  const what = f.id ?? f.path;
  if (!confirm(`Delete ${what}?\n\nThe file is deleted (and, for an entry the app tracks, its record in every campaign). Anything that refers to it keeps the reference, flagged as missing. This can't be undone here.`)) return;
  const since = Date.now();
  const before = await pageText(location.pathname).catch(() => null);
  ownsBuild(true);
  try {
    await api('DELETE', `/content/file?path=${encodeURIComponent(f.path)}&version=${f.version}`);
  } catch (e) {
    ownsBuild(false);
    return alert(`Not deleted: ${e.message}`);
  }
  setBusy(true, 'save');
  markStale('main .sl-markdown-content, .sidebar-content, starlight-toc, mobile-starlight-toc');
  setStatus('building', ['Deleted. The book is rebuilding; you’ll be taken up a level when it’s done.'], { short: 'Rebuilding…' });
  let flagged = 0;
  try {
    const s = await api('GET', '/canon/status');
    flagged = (s.staleReferences ?? []).filter((r) => r.to === f.id).length;
  } catch {}
  await waitForBuild(since, async () => (await pageText(location.pathname)) !== before);
  ownsBuild(false);
  if (flagged) alert(`Deleted. ${flagged} reference(s) to ${what} are now flagged as missing (see Stale references).`);
  // Up one level: the section index, or the chapter.
  location.href = location.pathname.replace(/[^/]+\/$/, '') || `${BASE}/`;
}
