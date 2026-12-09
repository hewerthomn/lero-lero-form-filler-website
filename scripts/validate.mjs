import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';

const pages = ['index.html','privacy/index.html','support/index.html','en/index.html','en/privacy/index.html','en/support/index.html'];
const root = resolve('dist');
for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  assert.match(html, /<html lang="(?:pt-BR|en)"/);
  assert.match(html, /<h1\b/);
  assert.match(html, /rel="canonical" href="https:\/\/lero\.hewerthomn\.com\.br/);
  assert.doesNotMatch(html, /lero\.hewerthomn\.com(?:["/]|$)|Lero Lero Pro|@extends|@auth|<script[^>]+https:/i);
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const href = match[1].split('#')[0].split('?')[0];
    if (!href || /^(https?:|mailto:|data:)/.test(href)) continue;
    let target = href.startsWith('/') ? join(root, href.slice(1)) : resolve(root, dirname(page), href);
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    assert.ok(existsSync(target), page + ': missing ' + href);
  }
  if (page.includes('privacy')) {
    assert.match(html, /2\.2\.0/);
    assert.match(html, /AES-256-GCM/);
    assert.match(html, /Limited Use|Uso Limitado/);
    assert.match(html, /optional_host_permissions/);
  }
  if (page.includes('support')) assert.match(html, /mailto:hewerthomn@gmail\.com/);
  console.log('PASS', page);
}
assert.ok(existsSync(join(root, 'robots.txt')));
assert.ok(existsSync(join(root, 'sitemap.xml')));
assert.ok(existsSync(join(root, '.nojekyll')));
console.log('Validated six static pages, local links and privacy markers.');
