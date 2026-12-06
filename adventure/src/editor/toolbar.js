// The editor toolbar (ADVENTURE-BOOK-PLAN.md §16), loaded on every page. Shown only when the Colony API
// answers; the editor itself (CodeMirror) loads on first use. Besides the buttons, it runs:
//   - the compact title bar that stays under the top bar once the title scrolls away (.rp-stickybar);
//   - the status line (.rp-status) that reports a save and the book rebuild after it;
//   - the build watch: while the book is rebuilding (after a save here or in another tab), Edit, New and
//     Delete are disabled, so nothing is edited from a page that is about to change.

// The book is served through the app (http://localhost:4200/docs/, where /api is proxied) or on its
// own port (4321-4323, where the API is called directly; the API allows those origins).
export const API = location.port === '4200' ? '/api' : 'http://localhost:5000/api';
export const BASE = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');

export async function api(method, path, body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  const data = text ? (() => { try { return JSON.parse(text); } catch { return text; } })() : null;
  if (!res.ok) {
    const err = new Error(data?.message ?? (typeof data === 'string' ? data : `${res.status} ${res.statusText}`));
    err.status = res.status;
    throw err;
  }
  return data;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------- build status (scripts/serve.mjs)

/** The book server's build status, or null when there is none (`astro dev`, or a server without it). */
export async function buildStatus() {
  try {
    const res = await fetch(`${BASE}/__build?t=${Date.now()}`);
    if (res.ok && res.headers.get('content-type')?.includes('json')) return await res.json();
  } catch {}
  return null;
}

// Wait for a book build that started after `since` to finish. A server without the status endpoint:
// wait until `changed()` says the rebuilt output is there, for up to a minute; build errors can't be
// reported then.
export async function waitForBuild(since, changed) {
  for (let i = 0; i < 180; i++) {
    await sleep(700);
    const s = await buildStatus();
    if (!s) {
      for (let j = 0; j < 85; j++) {
        if (await changed().catch(() => false)) return { ok: true };
        await sleep(700);
      }
      return { ok: true, unknown: true };
    }
    if (s.startedAt >= since && !s.building && s.finishedAt >= s.startedAt) return s;
  }
  return { ok: false, errors: ['The book did not finish rebuilding within two minutes. Check the terminal running the book.'] };
}

// ---------------------------------------------------------------- busy state and the status line

let busyReasons = new Set();
/** Disable (or re-enable) Edit, New and Delete in both bars. `reason` keeps overlapping causes apart. */
export function setBusy(on, reason = 'build') {
  if (on) busyReasons.add(reason);
  else busyReasons.delete(reason);
  const busy = busyReasons.size > 0;
  for (const b of document.querySelectorAll('.rp-editbar button')) {
    b.disabled = busy;
    b.title = busy ? 'The book is rebuilding' : '';
  }
}

/**
 * Show the status line under the title (and its short form in the compact bar).
 * @param {'building'|'failed'|'done'|null} state  null hides it
 * @param {string[]} lines  the first is the headline; the rest are paragraphs
 * @param {{ errors?: string[], actions?: [string, () => void][], short?: string }} more
 */
export function setStatus(state, lines = [], { errors = [], actions = [], short } = {}) {
  const box = document.querySelector('.rp-status');
  const chip = document.querySelector('.rp-stickybar-status');
  if (!box) return;
  if (!state) {
    box.hidden = true;
    if (chip) chip.hidden = true;
    return;
  }
  box.dataset.state = state;
  box.replaceChildren(
    ...lines.map((l) => Object.assign(document.createElement('p'), { textContent: l })),
    ...(errors.length ? [Object.assign(document.createElement('ul'), {})] : []),
  );
  const list = box.querySelector('ul');
  for (const e of errors) list.append(Object.assign(document.createElement('li'), { textContent: e }));
  for (const [label, fn] of actions) {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: label });
    b.addEventListener('click', fn);
    box.append(' ', b);
  }
  box.hidden = false;
  if (chip) {
    chip.dataset.state = state;
    chip.textContent = short ?? lines[0] ?? '';
    chip.hidden = false;
  }
}

/** Fade a region that is out of date until the page reloads (the sidebar, the page's contents). */
export function markStale(selector) {
  for (const el of document.querySelectorAll(selector)) el.setAttribute('data-rp-stale', '');
}

// A save reloads the page once the book is rebuilt; this puts the reader back where they were.
const SCROLL_KEY = 'rp-scroll';
export function reloadInPlace() {
  sessionStorage.setItem(SCROLL_KEY, JSON.stringify({ path: location.pathname, y: scrollY }));
  location.reload();
}
function restoreScroll() {
  const saved = JSON.parse(sessionStorage.getItem(SCROLL_KEY) ?? 'null');
  sessionStorage.removeItem(SCROLL_KEY);
  if (saved?.path === location.pathname) requestAnimationFrame(() => scrollTo(0, saved.y));
}

// While a build that this page didn't start runs, keep the buttons disabled; this page is from the
// previous build, so offer a reload when it's done. `ownBuild` is set while the editor waits for its own.
let ownBuild = false;
export function ownsBuild(on) {
  ownBuild = on;
}
async function watchBuilds() {
  let wasBuilding = false;
  for (;;) {
    const s = document.visibilityState === 'visible' ? await buildStatus() : undefined;
    if (s === null) return;   // no status endpoint: nothing to watch
    if (s && ownBuild) wasBuilding = false;   // the editor is reporting this build itself
    else if (s) {
      if (s.building && !wasBuilding) {
        setBusy(true, 'other');
        setStatus('building', ['The book is rebuilding (a change was saved). Editing is paused until it finishes.'], { short: 'Rebuilding…' });
      }
      if (!s.building && wasBuilding) {
        setBusy(false, 'other');
        if (s.ok) setStatus('done', ['The book was rebuilt. This page may have changed.'], { actions: [['Reload', reloadInPlace]], short: 'Rebuilt' });
        else setStatus('failed', ['The book failed to rebuild; it still shows the last good version.'], { errors: s.errors ?? [], short: 'Build failed' });
      }
      wasBuilding = s.building;
    }
    await sleep(wasBuilding ? 1000 : 4000);
  }
}

// ---------------------------------------------------------------- the compact title bar

function initStickyBar() {
  const bar = document.querySelector('.rp-stickybar');
  const title = document.querySelector('.rp-titlebar');
  const main = document.querySelector('main');
  if (!bar || !title || !main) return;
  // Over the content column only (between the sidebars), wherever the layout puts it.
  // Its height goes to the page's scroll padding, so an anchored heading lands below it.
  const place = () => {
    const r = main.getBoundingClientRect();
    bar.style.setProperty('--rp-stickybar-left', `${r.left}px`);
    bar.style.setProperty('--rp-stickybar-width', `${r.width}px`);
    document.documentElement.style.setProperty('--rp-stickybar-h', `${bar.offsetHeight}px`);
  };
  place();
  new ResizeObserver(place).observe(main);
  new ResizeObserver(place).observe(bar);
  addEventListener('resize', place);
  // Shown once the title and toolbar are above the bottom of the top bar.
  const top = () => parseFloat(getComputedStyle(bar).top) || 0;
  let observer;
  const observe = () => {
    observer?.disconnect();
    observer = new IntersectionObserver(([e]) => {
      const shown = !e.isIntersecting && e.boundingClientRect.top < top();
      bar.classList.toggle('rp-shown', shown);
      bar.toggleAttribute('inert', !shown);
      bar.setAttribute('aria-hidden', String(!shown));
    }, { rootMargin: `-${top()}px 0px 0px 0px` });
    observer.observe(title);
  };
  observe();
  // The top bar's height changes at a breakpoint.
  matchMedia('(min-width: 50em)').addEventListener('change', observe);
  matchMedia('(min-width: 72rem)').addEventListener('change', observe);
}

// ---------------------------------------------------------------- entry point

export function initToolbar() {
  const bars = [...document.querySelectorAll('.rp-editbar')];
  const bar = bars[0];
  restoreScroll();
  initStickyBar();
  if (!bar) return;
  const { source, newType, newDir } = bar.dataset;
  // Only offer editing when the API is there (and the source file is one it can open).
  const probe = source ? api('GET', `/content/file?path=${encodeURIComponent(source)}`) : api('GET', '/canon/status');
  probe
    .then(async () => {
      for (const b of bars) b.hidden = false;
      // Opened while the book is rebuilding: wait before editing.
      const s = await buildStatus();
      if (s?.building) {
        setBusy(true, 'other');
        setStatus('building', ['The book is rebuilding. Editing is paused until it finishes.'], { short: 'Rebuilding…' });
      }
      watchBuilds();
    })
    .catch(() => {});
  for (const b of bars)
    b.addEventListener('click', async (ev) => {
      const button = ev.target.closest('button');
      const action = button?.dataset.action;
      if (!action || button.disabled) return;
      const editor = await import('./editor.js');
      if (action === 'edit') editor.openEdit(source);
      if (action === 'new') editor.openNew(newType, newDir);
      if (action === 'delete') editor.confirmDelete(source);
    });
}
