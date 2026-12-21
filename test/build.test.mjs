import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build, SITES, allModules, siteExists } from '../scripts/build.mjs';

const balanced = (css) => {
  const s = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/"(?:[^"\\]|\\.)*"/g, '""');
  let depth = 0;
  for (const ch of s) { if (ch === '{') depth++; if (ch === '}' && --depth < 0) return false; }
  return depth === 0;
};

test('every site and module it names exists', () => {
  for (const [site, modules] of Object.entries(SITES)) {
    assert.ok(siteExists(site), site);
    for (const m of modules) assert.ok(allModules().includes(m), `${site} uses missing module ${m}`);
  }
});

test('built stylesheets have balanced braces and no stray comment openers', () => {
  for (const site of Object.keys(SITES)) {
    const css = build(site);
    assert.ok(balanced(css), `${site}: unbalanced braces`);
    assert.equal((css.match(/\/\*/g) || []).length, (css.match(/\*\//g) || []).length, `${site}: unclosed comment`);
  }
});

test('@font-face leads the panel, so the font starts loading before anything else', () => {
  const css = build('northfold-studio').replace(/\/\*[\s\S]*?\*\//g, '').trim();
  assert.ok(css.startsWith('@font-face'), 'fonts must lead the panel');
});

test('every brand token a module reads is defined by each site that uses it', () => {
  for (const site of Object.keys(SITES)) {
    const css = build(site);
    const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
    const used = new Set([...css.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]));
    for (const v of used) assert.ok(defined.has(v), `${site}: ${v} is used but never defined`);
  }
});

test('the Kestrel structured data is valid JSON and says it is a demo', () => {
  const html = readFileSync(new URL('../sites/kestrel-build/schema.jsonld', import.meta.url), 'utf8');
  const json = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(json['@type'], 'GeneralContractor');
  assert.match(json.name, /demo/i);
  assert.equal(json.telephone, undefined, 'no invented phone number');
  assert.equal(json.address, undefined, 'no invented address');
});

test('redirect rules are well formed', () => {
  const lines = readFileSync(new URL('../sites/northfold-studio/redirects.txt', import.meta.url), 'utf8')
    .split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  assert.ok(lines.length > 0);
  for (const l of lines) assert.match(l, /^\/[\w\-/]+ -> \/[\w\-/]* 30[12]$/, l);
});

test('uploaded font addresses replace the bare file names', () => {
  const css = build('northfold-studio');
  assert.doesNotMatch(css, /url\("Aspekta-\d+\.woff2"\)/);
  assert.equal((css.match(/url\("https:\/\/static1\.squarespace\.com\/[^"]+Aspekta-\d+\.woff2"\)/g) || []).length, 4);
});

test('no arithmetic on custom properties: Squarespace compiles Custom CSS with LESS, which rejects it', () => {
  for (const site of Object.keys(SITES)) {
    const css = build(site).replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(css, /calc\([^)]*var\(/, `${site}: calc() over var() breaks the LESS compile`);
  }
});

test('no slash in grid placement: Squarespace\'s LESS step divides it (1 / -1 becomes -1)', () => {
  for (const site of Object.keys(SITES)) {
    const css = build(site).replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(css, /grid-(?:column|row|area)\s*:[^;}]*\//, `${site}: use grid-column-start/-end instead`);
  }
});

test('no :not() inside :is(): the LESS step reports a syntax error and the whole panel stops applying', () => {
  for (const site of Object.keys(SITES)) {
    const css = build(site).replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(css, /:is\([^{]*:not\(/, `${site}: write the selectors out as a plain list`);
  }
});
