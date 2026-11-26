import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { test } from 'node:test';

const out = resolve('out');
const base = '/portfolio/';
const origin = 'https://abhilashg23.github.io';
const routes = [
  '', 'about/', 'experience/', 'projects/', 'publications/', 'resume/', 'contact/',
  ...['aws-lms-deployment', 'careeros', 'smart-campus', 'firewall-configuration',
    'vehicle-routing-research', 'drone-network-security', 'leaf-disease-detection', 'talentiq', 'edu-morph', 'iot-smart-home', 'ipl-sparse-matrix'].map(slug => 'projects/' + slug + '/'),
];

function exportedFile(pathname) {
  assert.ok(pathname.startsWith(base), pathname + ' escapes the Pages base path');
  const relative = pathname.slice(base.length);
  return join(out, relative.endsWith('/') || relative === '' ? relative + 'index.html' : relative);
}

for (const route of routes) {
  test('exported route /' + route, () => {
    const html = readFileSync(exportedFile(base + route), 'utf8');
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    assert.ok(html.includes('rel="canonical" href="' + origin + base + route + '"'));
    assert.ok(html.includes('id="main-content"'));
    for (const match of html.matchAll(/<(?:a|link|source|img|script)\s[^>]*?(?:href|src|srcSet)="(\/[^"]+)"/g)) {
      for (const candidate of match[1].split(', ')) {
        const target = new URL(candidate.split(' ')[0].replaceAll('&amp;', '&'), origin);
        const file = exportedFile(target.pathname);
        assert.ok(existsSync(file) && statSync(file).isFile(), route + ' → ' + target.pathname);
        if (target.hash) assert.ok(readFileSync(file, 'utf8').includes('id="' + target.hash.slice(1) + '"'));
      }
    }
  });
}

test('404, indexability assets and local résumé PDF', () => {
  assert.match(readFileSync(join(out, '404.html'), 'utf8'), /Page not found/);
  assert.match(readFileSync(join(out, 'robots.txt'), 'utf8'), /Sitemap: https:\/\/abhilashg23.github.io\/portfolio\/sitemap.xml/);
  assert.equal((readFileSync(join(out, 'sitemap.xml'), 'utf8').match(/<loc>/g) ?? []).length, routes.length);
  assert.equal(readFileSync(join(out, 'resume/Abhilash_G_Resume_2026.pdf')).subarray(0, 5).toString(), '%PDF-');
  assert.ok(!readdirSync(out).includes('videos'));
});

test('résumé links and exported PDF match the local source', () => {
  const file = 'resume/Abhilash_G_Resume_2026.pdf';
  assert.deepEqual(readFileSync(join(out, file)), readFileSync(join('public', file)));
  for (const route of ['', 'about/', 'contact/', 'resume/']) {
    const html = readFileSync(exportedFile(base + route), 'utf8');
    const actions = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)]
      .filter(([, href]) => href === base + file)
      .map(([anchor]) => anchor);
    assert.ok(actions.some(anchor => /\sdownload(?:[\s=>])/.test(anchor)), route + ' has a PDF download');
    if (route === 'resume/') {
      assert.ok(actions.some(anchor => !/\sdownload(?:[\s=>])/.test(anchor)), 'Resume page has a PDF view link');
    }
  }
});

test('removed project pages and sitemap entries are absent', () => {
  const sitemap = readFileSync(join(out, 'sitemap.xml'), 'utf8');
  const listing = readFileSync(join(out, 'projects/index.html'), 'utf8');
  for (const slug of ['serverless-traffic-tracker', 'arecanut-detection', 'stock-data-analysis']) {
    assert.ok(!existsSync(join(out, 'projects', slug)));
    assert.ok(!sitemap.includes(slug));
    assert.ok(!listing.includes(slug));
  }
});
