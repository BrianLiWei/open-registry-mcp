#!/usr/bin/env node
/**
 * Zero-credit local mock verifier for Open Registry Labs Clay recipes.
 * Uses only Node.js built-ins (node:http, node:fs, node:path, node:assert/strict).
 * - Starts an ephemeral 127.0.0.1 HTTP server mocking /v2/acts/<slug>/run-sync-get-dataset-items.
 * - Verifies every bulk Source recipe fires EXACTLY 1 POST -> 1 root JSON array batch import.
 * - Verifies every Per-Row Enrichment recipe carries {{...}} dynamic row tokens and fires 0 duplicates.
 * - Verifies README.md documents both Source paths and forbids static per-row 10-row enrichment instructions.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import http from 'node:http';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const SOURCE_FILES = [
  'clay-sec-form-d.json',
  'clay-sam-gov-rfps.json',
  'clay-funded-startup-enricher.json',
];
const ENRICHMENT_FILES = ['clay-b2b-domain-verifier-per-row.json'];

const recipeByPath = new Map();
const hitCounts = new Map();
const seenBodies = [];

for (const file of [...SOURCE_FILES, ...ENRICHMENT_FILES]) {
  const recipe = JSON.parse(readFileSync(join(__dirname, file), 'utf8'));
  const u = new URL(recipe.url);
  assert.equal(u.protocol, 'https:', `${file}: url must be https`);
  assert.match(u.pathname, /^\/v2\/acts\/[^/]+\/run-sync-get-dataset-items$/, `${file}: unexpected endpoint path`);
  recipeByPath.set(u.pathname, recipe);
}

function buildMockRow(recipe, idx, sentBody) {
  const row = {};
  for (const col of recipe.recommendedMappedColumns) {
    if (col === 'domain' && Array.isArray(sentBody.inputs)) {
      row[col] = sentBody.inputs[0];
    } else if (/Score|Age|Amount|Usd/i.test(col)) {
      row[col] = idx + 1;
    } else if (/^has[A-Z]/.test(col)) {
      row[col] = true;
    } else if (/techStack|publicEmails/i.test(col)) {
      row[col] = ['mock-signal'];
    } else {
      row[col] = `mock-${col}-${idx + 1}`;
    }
  }
  return row;
}

const server = http.createServer((req, res) => {
  let raw = '';
  req.on('data', (chunk) => {
    raw += chunk;
  });
  req.on('end', () => {
    try {
      assert.equal(req.method, 'POST', `Expected POST, got ${req.method}`);
      assert.match(req.headers.authorization || '', /^Bearer .+/, 'Missing Bearer Authorization header');
      assert.equal((req.headers['content-type'] || '').toLowerCase(), 'application/json', 'Expected application/json');

      const recipe = recipeByPath.get(req.url);
      assert.ok(recipe, `No mock recipe registered for ${req.url}`);

      const parsedBody = JSON.parse(raw);
      const count = (hitCounts.get(req.url) || 0) + 1;
      hitCounts.set(req.url, count);
      seenBodies.push({ path: req.url, raw });

      const n = Number(parsedBody.maxResults || 1);
      const rows = Array.from({ length: n }, (_, i) => buildMockRow(recipe, i, parsedBody));

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(rows));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }
  });
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;
const results = [];

try {
  // 1. Verify bulk Source recipes (1 request = 1 batch import)
  for (const file of SOURCE_FILES) {
    const recipe = JSON.parse(readFileSync(join(__dirname, file), 'utf8'));
    const bodyText = JSON.stringify(recipe.body);

    assert.equal(recipe.clayMode, 'http_api_source', `${file}: clayMode must be http_api_source`);
    assert.equal(recipe.expectedRequestsPerImport, 1, `${file}: expectedRequestsPerImport must be 1`);
    assert.equal(recipe.resultsPath, '', `${file}: resultsPath must be empty string for root JSON array`);
    assert.equal(/\{\{[^}]+\}\}/.test(bodyText), false, `${file}: static Source recipe must not contain {{...}} token`);
    assert.ok(recipe.clayNativeAlternative?.includes('Import data from Apify Actor'), `${file}: missing native Apify alternative`);
    assert.ok(recipe.claySourcePath?.includes('Import data from an HTTP API'), `${file}: missing Clay Source path`);
    assert.ok(recipe.authStorage?.includes('HTTP API (Headers)'), `${file}: missing saved Headers account guidance`);

    const pathname = new URL(recipe.url).pathname;
    const beforeHits = hitCounts.get(pathname) || 0;

    const resp = await fetch(`${baseUrl}${pathname}`, {
      method: recipe.method,
      headers: recipe.headers,
      body: bodyText,
    });
    assert.equal(resp.status, 200, `${file}: mock HTTP status ${resp.status}`);
    const rows = await resp.json();

    assert.equal(Array.isArray(rows), true, `${file}: response must be root JSON array`);
    assert.equal(rows.length, recipe.body.maxResults, `${file}: row count must equal maxResults`);
    for (const col of recipe.recommendedMappedColumns) {
      assert.ok(col in rows[0], `${file}: missing mapped column ${col}`);
    }
    const afterHits = hitCounts.get(pathname) || 0;
    assert.equal(afterHits - beforeHits, 1, `${file}: expected exactly 1 HTTP request per import`);

    results.push({ file, mode: recipe.clayMode, requests: afterHits - beforeHits, rowsReturned: rows.length, ok: true });
  }

  // 2. Verify per-row Enrichment recipe (dynamic {{Domain}} tokens, 0 duplicate bodies)
  for (const file of ENRICHMENT_FILES) {
    const recipe = JSON.parse(readFileSync(join(__dirname, file), 'utf8'));
    const bodyTemplate = JSON.stringify(recipe.body);

    assert.equal(recipe.clayMode, 'http_api_enrichment', `${file}: clayMode must be http_api_enrichment`);
    assert.equal(recipe.body.maxResults, 1, `${file}: per-row enrichment maxResults must be 1`);
    assert.equal(/\{\{[^}]+\}\}/.test(bodyTemplate), true, `${file}: enrichment recipe must contain {{...}} token`);
    assert.ok(recipe.autoUpdateWarning?.includes('Auto-update'), `${file}: missing Auto-update warning`);

    const pathname = new URL(recipe.url).pathname;
    const testDomains = ['apify.com', 'stripe.com', 'github.com'];
    const sentPayloads = new Set();
    const beforeHits = hitCounts.get(pathname) || 0;

    for (const domain of testDomains) {
      const rendered = bodyTemplate.replaceAll('{{Domain}}', domain);
      sentPayloads.add(rendered);
      const resp = await fetch(`${baseUrl}${pathname}`, {
        method: recipe.method,
        headers: recipe.headers,
        body: rendered,
      });
      assert.equal(resp.status, 200, `${file}: mock HTTP status ${resp.status} for ${domain}`);
      const rows = await resp.json();
      assert.equal(Array.isArray(rows), true, `${file}: response must be root JSON array`);
      assert.equal(rows.length, 1, `${file}: per-row enrichment must return 1 row per call`);
      for (const col of recipe.recommendedMappedColumns) {
        assert.ok(col in rows[0], `${file}: missing mapped column ${col}`);
      }
    }

    const afterHits = hitCounts.get(pathname) || 0;
    assert.equal(afterHits - beforeHits, testDomains.length, `${file}: expected 1 POST per distinct row`);
    assert.equal(sentPayloads.size, testDomains.length, `${file}: duplicate POST payloads detected`);

    results.push({ file, mode: recipe.clayMode, requests: afterHits - beforeHits, distinctPayloads: sentPayloads.size, rowsPerCall: 1, ok: true });
  }

  // 3. Verify README guardrails
  const readme = readFileSync(join(__dirname, 'README.md'), 'utf8');
  assert.ok(readme.includes('Import data from an HTTP API'), 'README.md missing HTTP API as Source instruction');
  assert.ok(readme.includes('Import data from Apify Actor'), 'README.md missing native Apify Source instruction');
  assert.ok(readme.includes('HTTP API (Headers)'), 'README.md missing saved Headers account guidance');
  const badStepLines = readme
    .split('\n')
    .filter((line) => /Save & run first 10 rows/i.test(line) && !/never|do not|don't/i.test(line));
  assert.equal(badStepLines.length, 0, `README.md contains prohibited setup step: ${badStepLines.join(' | ')}`);

  console.log(JSON.stringify({ allOk: true, recipesVerified: results.length, totalMockCreditsUsd: 0, readmeGuardrailsOk: true, results }, null, 2));
} finally {
  server.close();
}
