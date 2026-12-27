import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build, SITES } from '../scripts/build.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const withoutComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
const sites = Object.keys(SITES).map((name) => ({ name, css: build(name).replaceAll('\r\n', '\n') }));

test('dist/ matches the sources', () => {
  for (const { name, css } of sites) assert.equal(read(`dist/${name}.css`), css, `${name}: run npm run build`);
});

test('braces and comments are balanced', () => {
  for (const { name, css } of sites) {
    assert.equal(css.match(/\/\*/g).length, css.match(/\*\//g).length, `${name}: unclosed comment`);
    let depth = 0;
    for (const ch of withoutComments(css).replace(/"(?:[^"\\]|\\.)*"/g, '""')) {
      if (ch === '{') depth += 1;
      if (ch === '}') depth -= 1;
      assert.ok(depth >= 0, `${name}: one } too many`);
    }
    assert.equal(depth, 0, `${name}: unclosed {`);
  }
});

test('@font-face comes first', () => {
  assert.ok(withoutComments(build('northfold-studio')).trim().startsWith('@font-face'));
});

test('every custom property that is read is also defined', () => {
  for (const { name, css } of sites) {
    const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
    for (const [, prop] of css.matchAll(/var\((--[\w-]+)/g)) assert.ok(defined.has(prop), `${name}: ${prop} is never defined`);
  }
});

// Valid CSS that Squarespace's LESS step breaks. The README says how each one fails.
const lessTraps = [
  ['calc() over a custom property', /calc\([^)]*var\(/],
  ['a slash in grid placement', /grid-(?:column|row|area)\s*:[^;}]*\//],
  [':not() inside :is()', /:is\([^{]*:not\(/],
];
for (const [what, pattern] of lessTraps) {
  test(`LESS trap: ${what}`, () => {
    for (const { name, css } of sites) assert.doesNotMatch(withoutComments(css), pattern, name);
  });
}

test('uploaded font addresses replace the bare file names', () => {
  const css = build('northfold-studio');
  assert.doesNotMatch(css, /url\("Aspekta-\d+\.woff2"\)/);
  assert.equal(css.match(/url\("https:\/\/static1\.squarespace\.com\/[^"]+Aspekta-\d+\.woff2"\)/g)?.length, 4);
});

test('the structured data is valid JSON and has no invented contact details', () => {
  const html = read('sites/kestrel-build/schema.jsonld');
  const json = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(json['@type'], 'GeneralContractor');
  assert.match(json.name, /demo/i);
  assert.equal(json.telephone, undefined);
  assert.equal(json.address, undefined);
});

test('redirects are well formed', () => {
  const rules = read('sites/northfold-studio/redirects.txt').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  assert.ok(rules.length > 0);
  for (const rule of rules) assert.match(rule, /^\/[\w\-/]+ -> \/[\w\-/]* 30[12]$/);
});
