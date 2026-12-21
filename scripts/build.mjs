// Joins a site's tokens and touches with the shared modules into the one stylesheet that goes in
// Squarespace's Custom CSS panel: dist/<site>.css. Usage: node scripts/build.mjs [site ...]
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Which shared modules each site uses, in paste order. Fonts first: @font-face must lead.
export const SITES = {
  'northfold-studio': ['fonts-aspekta', 'navigation', 'cards-and-sections', 'mailerlite-forms', 'embeds'],
  'kestrel-build': ['navigation', 'cards-and-sections'],
};

export function build(site) {
  const modules = SITES[site];
  if (!modules) throw new Error(`Unknown site "${site}". Known: ${Object.keys(SITES).join(', ')}`);
  const own = readFileSync(join(root, 'sites', site, 'site.css'), 'utf8');
  const [fonts, ...rest] = modules[0] === 'fonts-aspekta' ? modules : [null, ...modules];
  const part = (m) => `/* ---- ${m}.css ---- */\n${readFileSync(join(root, 'css', `${m}.css`), 'utf8').trim()}\n`;
  // Order: fonts, then the site's tokens, then shared modules, which read the tokens.
  const out = [
    `/* ${site}: built by scripts/build.mjs from the squarespace-71-kit. Paste all of it into Design > Custom CSS. */`,
    fonts ? part(fonts) : '',
    `/* ---- sites/${site}/site.css ---- */\n${own.trim()}\n`,
    ...rest.map(part),
  ].filter(Boolean).join('\n');
  // Uploaded font files get their Squarespace addresses from sites/<site>/font-urls.json, when present.
  const urls = join(root, 'sites', site, 'font-urls.json');
  return existsSync(urls)
    ? Object.entries(JSON.parse(readFileSync(urls, 'utf8'))).reduce((css, [file, url]) => css.replaceAll(`url("${file}")`, `url("${url}")`), out)
    : out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const sites = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SITES);
  mkdirSync(join(root, 'dist'), { recursive: true });
  for (const site of sites) {
    const css = build(site);
    writeFileSync(join(root, 'dist', `${site}.css`), css);
    console.log(`dist/${site}.css  ${(css.length / 1024).toFixed(1)} KB`);
  }
}

export const allModules = () => readdirSync(join(root, 'css')).filter((f) => f.endsWith('.css')).map((f) => f.slice(0, -4));
export const siteExists = (s) => existsSync(join(root, 'sites', s, 'site.css'));
