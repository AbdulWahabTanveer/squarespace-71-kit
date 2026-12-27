// node scripts/build.mjs [site ...]   writes dist/<site>.css, for Squarespace's Custom CSS panel
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFileSync(join(root, path), 'utf8').trim();

// In paste order. @font-face has to come first.
export const SITES = {
  'northfold-studio': [
    'css/fonts-aspekta.css',
    'sites/northfold-studio/site.css',
    'css/navigation.css',
    'css/cards-and-sections.css',
    'css/mailerlite-forms.css',
    'css/embeds.css',
  ],
  'kestrel-build': [
    'sites/kestrel-build/site.css',
    'css/navigation.css',
    'css/cards-and-sections.css',
  ],
};

export function build(site) {
  const files = SITES[site];
  if (!files) throw new Error(`Unknown site "${site}". Known: ${Object.keys(SITES).join(', ')}`);
  let css = files.map((file) => `/* ---- ${file} ---- */\n${read(file)}\n`).join('\n');

  // Squarespace gives each uploaded font its own address.
  const fontUrls = `sites/${site}/font-urls.json`;
  if (existsSync(join(root, fontUrls))) {
    for (const [file, url] of Object.entries(JSON.parse(read(fontUrls)))) {
      css = css.replaceAll(`url("${file}")`, `url("${url}")`);
    }
  }
  return css;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  mkdirSync(join(root, 'dist'), { recursive: true });
  for (const site of args.length ? args : Object.keys(SITES)) {
    const css = build(site);
    writeFileSync(join(root, 'dist', `${site}.css`), css);
    console.log(`dist/${site}.css  ${(css.length / 1024).toFixed(1)} KB`);
  }
}
