import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const out = resolve('out');
const base = '/portfolio/';
const origin = 'https://abhilashg23.github.io';
const routes = [
  '', 'about/', 'experience/', 'projects/', 'publications/', 'resume/', 'contact/',
  ...['aws-lms-deployment', 'careeros', 'smart-campus', 'firewall-configuration',
    'vehicle-routing-research', 'drone-network-security', 'planetary-defense-early-warning', 'leaf-disease-detection', 'talentiq', 'edu-morph', 'iot-smart-home', 'ipl-sparse-matrix'].map(slug => 'projects/' + slug + '/'),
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
    const returnLink = /<a[^>]*class="[^"]*home-return[^"]*"[^>]*href="\/portfolio\/"[^>]*>/;
    if (route) assert.match(html, returnLink);
    else assert.doesNotMatch(html, returnLink);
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
  const notFound = readFileSync(join(out, '404.html'), 'utf8');
  assert.match(notFound, /<title>Page not found \| Abhilash G<\/title>/);
  assert.match(notFound, /<meta name="robots" content="noindex"/);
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

test('confirmed BCA grade and new portrait are published in the local export', () => {
  for (const route of ['about/', 'resume/']) {
    const html = readFileSync(exportedFile(base + route), 'utf8');
    assert.match(html, /7\.32/);
    assert.doesNotMatch(html, /7\.44/);
  }
  for (const route of ['', 'about/']) {
    const html = readFileSync(exportedFile(base + route), 'utf8');
    assert.match(html, /<img[^>]+abhilash-green-760\.webp/);
    assert.match(html, /abhilash-green-400\.webp/);
    assert.doesNotMatch(html, /abhilash-portrait/);
  }
  assert.deepEqual(readdirSync(join(out, 'images/profile')).sort(),
    ['abhilash-green-400.webp', 'abhilash-green-760.webp']);
  assert.match(readFileSync(join(out, '404.html'), 'utf8'), /class="[^"]*home-return[^"]*" href="\/portfolio\/"/);
});

test('research and technical writing link to their published records', () => {
  const html = readFileSync(exportedFile(base + 'publications/'), 'utf8');
  for (const href of [
    'https://doi.org/10.5281/zenodo.15763791',
    'https://zenodo.org/records/15763791',
    'https://medium.com/system-weakness/log4j-the-little-bug-with-a-big-bite-7ea2a800b569',
    'https://medium.com/@abhilashg9113',
  ]) assert.ok(html.includes('href="' + href + '"'), href);
});

test('first paint uses the persisted dark, light or system theme', () => {
  const script = readFileSync(join(out, 'theme.js'), 'utf8');
  for (const preference of ['dark', 'light', 'system', 'invalid', null]) {
    const dataset = {};
    runInNewContext(script, {
      document: { documentElement: { dataset } },
      localStorage: { getItem: key => key === 'portfolio-theme' ? preference : null },
    });
    assert.equal(dataset.themePreference,
      ['dark', 'light', 'system'].includes(preference) ? preference : undefined);
  }
});

test('experience marker CSS targets only primary timeline entries', () => {
  const html = readFileSync(exportedFile(base + 'experience/'), 'utf8');
  assert.equal((html.match(/<li class="timeline-entry">/g) ?? []).length, 2);
  const styles = [...html.matchAll(/href="(\/portfolio\/[^"]+\.css)"/g)]
    .map(([, href]) => readFileSync(exportedFile(href), 'utf8')).join('');
  assert.match(styles, /\.timeline\s*>\s*\.timeline-entry::?before/);
  assert.doesNotMatch(styles, /\.timeline\s+li::?before/);
});

test('each project has a distinct labelled visual shared by its case study', () => {
  const list = readFileSync(exportedFile(base + 'projects/'), 'utf8');
  const keys = [...list.matchAll(/data-visual="([a-z]+)"/g)].map(([, key]) => key);
  const caseStudies = routes.filter(route => route.startsWith('projects/') && route !== 'projects/');
  assert.equal(new Set(keys).size, caseStudies.length);
  const caseKeys = caseStudies.map(route => {
    const html = readFileSync(exportedFile(base + route), 'utf8');
    const figure = html.match(/<figure class="diagram" data-visual="([a-z]+)"><svg[^>]+role="img"[^>]+aria-label="[^"]+"/);
    assert.ok(figure, route);
    return figure[1];
  });
  assert.deepEqual(new Set(caseKeys), new Set(keys));
});
