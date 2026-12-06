// The editor's live preview (ADVENTURE-BOOK-PLAN.md §16): renders one file's Markdown body to HTML with the
// same pipeline the build uses (astro.config.mjs + what Starlight adds to it), so a preview matches the
// page it will become without waiting for a whole-book build. scripts/serve.mjs serves it at /docs/__preview.
//
// Order matches the build: remark-colony, then Starlight's remark-directive and asides, then directive
// restoration (unknown `:word` text put back); heading ids, then Starlight's heading anchor links. Starlight
// applies asides and anchor links only to its docs collection, so an entry's body (a creature's rules, an
// encounter's passages) gets neither, here as in the build.
import { createMarkdownProcessor, rehypeHeadingIds } from '@astrojs/markdown-remark';
import remarkDirective from 'remark-directive';
import remarkColony from './remark-colony.mjs';
import { BOOK_TARGET } from './target.mjs';

// Starlight doesn't export its Markdown plugins; load them from its package by path.
const starlight = (file) => import(new URL(`../../node_modules/@astrojs/starlight/dist/integrations/${file}`, import.meta.url).href);
const LABELS = { 'aside.note': 'Note', 'aside.tip': 'Tip', 'aside.caution': 'Caution', 'aside.danger': 'Danger' };
const options = {
  absolutePathToLang: () => 'en',
  useTranslations: () => (key, vars) => (key === 'heading.anchorLabel' ? `Section titled “${vars?.title ?? ''}”` : LABELS[key] ?? key),
};

const processors = new Map();
async function getProcessor(docs) {
  if (!processors.has(docs)) processors.set(docs, (async () => {
    const [{ remarkAsides, remarkDirectivesRestoration }, { default: rehypeAutolinkHeadings }] = await Promise.all([starlight('remark-asides.js'), starlight('rehype-heading-links.js')]);
    return createMarkdownProcessor({
      syntaxHighlight: false,
      remarkPlugins: [[remarkColony, { target: BOOK_TARGET }], remarkDirective, ...(docs ? [remarkAsides(options)] : []), remarkDirectivesRestoration],
      rehypePlugins: [rehypeHeadingIds, ...(docs ? [rehypeAutolinkHeadings(options)] : [])],
    });
  })());
  return processors.get(docs);
}

/**
 * Render a Markdown body (frontmatter already split off) to HTML.
 * @param {string} body
 * @param {object} frontmatter  the parsed frontmatter (a part page's ::part-contents reads part.id)
 * @param {string} path  the file's path under src/content/ (docs/... is a book page)
 */
export async function renderPreview(body, frontmatter = {}, path = '') {
  const p = await getProcessor(path.startsWith('docs/'));
  const result = await p.render(body ?? '', { frontmatter: frontmatter ?? {}, fileURL: new URL(`file:///preview/${path || 'page.md'}`) });
  return { html: result.code };
}
