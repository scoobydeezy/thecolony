#!/usr/bin/env node
// Integrated mode: build the GM book, serve dist/ at http://localhost:4321/docs/
// exactly as nginx will in production (try $uri, $uri/index.html, else 404.html),
// and rebuild whenever content or code changes. The Angular dev server proxies
// /docs here (client/proxy.conf.json), so the book and the app share one origin.
//
// Unlike `astro dev`, every page is a real build: search works, cross-file
// references are always fresh, and nothing loads from outside /docs/.
//
// A rebuild writes to dist-next.nosync/ and is copied into dist/ only once it has built and passed its
// checks, so the book being served is never half-written or missing pages, and on a failed build is still
// the last good one. dist/ itself is never renamed or recreated: this folder is in iCloud Drive, which
// keeps a replaced folder as a numbered copy ("dist 2", "dist 3", ...). The ".nosync" suffix keeps the
// build in progress out of iCloud. The editor (§16) also asks here for live previews (/docs/__preview).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import yaml from 'js-yaml';
import { ROOT } from '../src/lib/registry.mjs';
import { renderPreview } from '../src/lib/preview.mjs';

const PORT = Number(process.env.PORT ?? 4321);
const BASE = '/docs';
const DIST = path.join(ROOT, 'dist');
const NEXT = path.join(ROOT, 'dist-next.nosync');   // the build in progress (not synced by iCloud)
// Build into NEXT, check it there, then copy it into DIST (the same steps as `npm run build`).
const BUILD = `npx astro build --force --outDir ${path.basename(NEXT)} && node scripts/validate.mjs ${path.basename(NEXT)} && node scripts/privacy-scan.mjs ${path.basename(NEXT)}`;
const WATCH = ['src', 'sources', 'public', 'astro.config.mjs'];

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',   // player handout downloads
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

// ---------------------------------------------------------------- build loop
let building = false;
let again = false;
let lastOk = false;
// The editor (§16) asks /docs/__build whether a build that started after its save has finished.
const buildStatus = { building: false, startedAt: 0, finishedAt: 0, ok: false, errors: [] };

function build(reason) {
  if (building) {
    again = true;
    return;
  }
  building = true;
  const started = Date.now();
  Object.assign(buildStatus, { building: true, startedAt: started });
  console.log(`\n⟳ building (${reason})…`);
  const child = spawn('sh', ['-c', BUILD], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  child.stdout.on('data', (d) => (log += d));
  child.stderr.on('data', (d) => (log += d));
  child.on('close', (code) => {
    building = false;
    lastOk = code === 0;
    if (lastOk) {
      try {
        publish();
      } catch (err) {
        lastOk = false;
        log += `\n✗ Could not copy the new build into dist/: ${err.message}\n`;
      }
    }
    const secs = ((Date.now() - started) / 1000).toFixed(1);
    if (lastOk) {
      const summary = log.split('\n').filter((l) => /✓ (validate|privacy)/.test(l));
      console.log(`✓ built in ${secs}s  ${summary.map((s) => s.replace(/^.*?✓ /, '')).join(' · ')}`);
    } else {
      // Show only the useful part of a failure; the previous good build keeps being served.
      const lines = log.split('\n').filter((l) => /✗|^\s+- |\[ERROR\]|Error:/.test(l));
      console.log(`✗ build failed after ${secs}s — still serving the last good build\n${(lines.length ? lines : log.split('\n').slice(-25)).join('\n')}`);
    }
    buildStatus.building = false;
    buildStatus.finishedAt = Date.now();
    buildStatus.ok = lastOk;
    buildStatus.errors = lastOk ? [] : log.split('\n').filter((l) => /✗|^\s+- |\[ERROR\]|Error:/.test(l)).slice(0, 30);
    if (again) {
      again = false;
      build('more changes');
    }
  });
}

// Copy the checked build into dist/ file by file: assets before pages (so a page never names an asset
// that isn't there yet), unchanged files left alone (so iCloud has only real changes to sync), then
// remove what the new build no longer has.
const filesIn = (dir, base = dir) =>
  fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? filesIn(path.join(dir, d.name), base) : [path.relative(base, path.join(dir, d.name))])) : [];
function publish() {
  const files = filesIn(NEXT).sort((a, b) => a.endsWith('.html') - b.endsWith('.html'));
  for (const rel of files) {
    const from = path.join(NEXT, rel);
    const to = path.join(DIST, rel);
    if (fs.existsSync(to) && fs.statSync(to).size === fs.statSync(from).size && fs.readFileSync(to).equals(fs.readFileSync(from))) continue;
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
  }
  const keep = new Set(files);
  for (const rel of filesIn(DIST)) if (!keep.has(rel)) fs.rmSync(path.join(DIST, rel));
  const prune = (dir) => {
    for (const d of fs.readdirSync(dir, { withFileTypes: true })) if (d.isDirectory()) prune(path.join(dir, d.name));
    if (dir !== DIST && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
  };
  prune(DIST);
}

// iCloud Drive (where this folder lives) reports a file again several times in the ~15 s after it changes,
// as it syncs; each would start another whole build. A change counts only when the file's modification
// time or size differs from the last one seen (or it is new, or gone).
const seen = new Map();
const stamp = (file) => {
  try {
    const s = fs.statSync(file);
    return s.isFile() ? `${s.mtimeMs}:${s.size}` : 'dir';
  } catch {
    return 'gone';
  }
};
const walk = (dir) => {
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, d.name);
    if (d.isDirectory()) walk(full);
    else seen.set(full, stamp(full));
  }
};
for (const entry of WATCH) {
  const full = path.join(ROOT, entry);
  if (fs.existsSync(full)) fs.statSync(full).isDirectory() ? walk(full) : seen.set(full, stamp(full));
}
function changed(full) {
  const now = stamp(full);
  if (now === 'dir') return false;   // a folder's own event; its files report themselves
  if (seen.get(full) === now) return false;
  seen.set(full, now);
  return true;
}

let timer = null;
for (const entry of WATCH) {
  const full = path.join(ROOT, entry);
  if (!fs.existsSync(full)) continue;
  const isDir = fs.statSync(full).isDirectory();
  fs.watch(full, { recursive: true }, (_event, file) => {
    if (file && /(^|\/)\.|~$/.test(String(file))) return;
    if (!changed(isDir && file ? path.join(full, String(file)) : full)) return;
    clearTimeout(timer);
    timer = setTimeout(() => build(path.join(entry, String(file ?? ''))), 300);
  });
}

// ---------------------------------------------------------------- static server
function resolveFile(urlPath) {
  const rel = decodeURIComponent(urlPath.slice(BASE.length)) || '/';
  const safe = path.normalize(rel).replace(/^(\.\.[/\\])+/, '');
  const candidates = safe.endsWith('/') ? [path.join(DIST, safe, 'index.html')] : [path.join(DIST, safe), path.join(DIST, safe, 'index.html')];
  return candidates.find((c) => c.startsWith(DIST) && fs.existsSync(c) && fs.statSync(c).isFile());
}

// ---------------------------------------------------------------- live preview (§16)
// POST { path, text }: the file as the editor holds it (frontmatter and body), unsaved. Answers { html },
// the body rendered as the build would render it.
const PREVIEW_LIMIT = 2 * 1024 * 1024;
const FRONTMATTER = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/;

function preview(req, res) {
  const reply = (status, data) => res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify(data));
  let raw = '';
  req.setEncoding('utf8');
  req.on('data', (chunk) => {
    raw += chunk;
    if (raw.length > PREVIEW_LIMIT) req.destroy();
  });
  req.on('end', async () => {
    try {
      const { path: file = '', text = '' } = JSON.parse(raw || '{}');
      if (!String(file).endsWith('.md')) return reply(400, { message: 'Only Markdown files have a preview.' });
      const m = String(text).match(FRONTMATTER);
      let frontmatter = {};
      try {
        frontmatter = (m && yaml.load(m[1])) || {};
      } catch {}   // the editor reports frontmatter errors; the body can still be previewed
      reply(200, await renderPreview(m ? m[2] : String(text), frontmatter, String(file)));
    } catch (err) {
      reply(422, { message: err.message });
    }
  });
}

http
  .createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === `${BASE}/__build`) {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify(buildStatus));
      return;
    }
    if (url.pathname === `${BASE}/__preview` && req.method === 'POST') return preview(req, res);
    if (url.pathname === BASE) {
      res.writeHead(301, { Location: `${BASE}/` }).end();
      return;
    }
    if (!url.pathname.startsWith(`${BASE}/`)) {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not part of the book');
      return;
    }
    let file = resolveFile(url.pathname);
    let status = 200;
    if (!file) {
      status = 404;
      file = path.join(DIST, '404.html');
      if (!fs.existsSync(file)) {
        res.writeHead(503, { 'Content-Type': 'text/plain' }).end('The book has not been built yet.');
        return;
      }
    }
    res.writeHead(status, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' });
    fs.createReadStream(file).pipe(res);
  })
  .listen(PORT, () => {
    console.log(`Book: http://localhost:${PORT}${BASE}/   (through the app: http://localhost:4200${BASE}/)`);
    console.log(`Watching ${WATCH.join(', ')} — saves trigger a rebuild. Ctrl+C to stop.`);
    build('start');
  });
