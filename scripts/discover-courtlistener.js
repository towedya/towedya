#!/usr/bin/env node
/**
 * Search CourtListener (free, no key) for federal lawsuits naming
 * each towing company in src/data.js. Outputs one line per company
 * with case counts and the first few case names.
 *
 * Usage:
 *   node scripts/discover-courtlistener.js
 *   node scripts/discover-courtlistener.js --json > /tmp/court.jsonl
 *
 * Source: https://www.courtlistener.com/help/api/rest/
 * No authentication required for search endpoint. Rate limit: 5000/hour
 * unauthenticated. We add a 500ms pause between requests to be polite.
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dir = dirname(fileURLToPath(import.meta.url));
const BASE = 'https://www.courtlistener.com/api/rest/v4/search/';
const DELAY_MS = 2500;
const MAX_RESULTS_SHOWN = 5;
const STATE_TO_COURT_SUBSTR = {
  KY: ['kentucky'],
  TX: ['texas'],
  MO: ['missouri'],
  MI: ['michigan'],
  TN: ['tennessee'],
  IN: ['indiana'],
  OH: ['ohio'],
};

const args = process.argv.slice(2);
const jsonMode = args.includes('--json');

const sleep = ms => new Promise(r => setTimeout(r, ms));

// Parse companies from data.js (avoid importing — same approach as sync-bbb.js)
const dataSource = readFileSync(join(__dir, '../src/data.js'), 'utf8');
const blocks = ['kyLeaderboard', 'txRgvLeaderboard', 'moLeaderboard', 'miLeaderboard', 'tnLeaderboard', 'inLeaderboard', 'ohLeaderboard'];
const companies = [];
const seenUrls = new Set();
for (const blockName of blocks) {
  const start = dataSource.indexOf(`const ${blockName}`);
  if (start === -1) continue;
  // Each leaderboard ends with a line `];` at column 0.
  const blockEnd = dataSource.indexOf('\n];', start);
  const block = dataSource.slice(start, blockEnd === -1 ? undefined : blockEnd);
  for (const m of block.matchAll(/\{[\s\S]+?bbbUrl[\s\S]+?\}/g)) {
    const nameMatch = m[0].match(/towingCompany:\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')/);
    const name = nameMatch?.[1] ?? nameMatch?.[2];
    const state = m[0].match(/state:\s*['"](\w+)['"]/)?.[1];
    const city = m[0].match(/city:\s*['"](.+?)['"]/)?.[1];
    const bbbUrl = m[0].match(/bbbUrl:\s*['"](.+?)['"]/)?.[1];
    if (!name || !state || !bbbUrl) continue;
    if (seenUrls.has(bbbUrl)) continue; // dedupe across blocks
    seenUrls.add(bbbUrl);
    companies.push({ name, city, state });
  }
}

async function search(name, state) {
  const q = `"${name}"`;
  const url = `${BASE}?q=${encodeURIComponent(q)}&type=r&order_by=dateFiled+desc`;

  let data = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
    if (res.status === 429) {
      await sleep(5000 * Math.pow(2, attempt));
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
    break;
  }
  if (!data) throw new Error('rate-limited after 4 retries');

  // Strip common suffixes and require at least two name tokens to appear
  // together — single-word matches ("Burton", "Joe") are noise.
  const nameClean = name.toLowerCase()
    .replace(/[,.]/g, '')
    .replace(/\b(llc|inc|ltd|corp|co|service|services)\b/g, '')
    .trim();
  const tokens = nameClean.split(/\s+/).filter(Boolean);
  const needle = tokens.length >= 2 ? tokens.slice(0, 2).join(' ') : nameClean;

  const tightMatches = (data.results || []).filter(r => {
    const cn = (r.caseName || '').toLowerCase();
    if (!cn.includes(needle)) return false;
    // Same-state federal court filter — suppresses same-name companies in
    // other states (e.g. KY's Metro Towing LLC vs FL's Metro Towing LLC).
    const courtSubstrs = STATE_TO_COURT_SUBSTR[state] || [];
    if (courtSubstrs.length) {
      const court = (r.court || '').toLowerCase();
      return courtSubstrs.some(s => court.includes(s));
    }
    return true;
  });

  return {
    rawCount: data.count || 0,
    matches: tightMatches.slice(0, MAX_RESULTS_SHOWN).map(r => ({
      caseName: r.caseName,
      court: r.court,
      dateFiled: r.dateFiled,
      dateTerminated: r.dateTerminated,
      docketNumber: r.docketNumber,
      suitNature: r.suitNature,
      url: r.docket_absolute_url ? `https://www.courtlistener.com${r.docket_absolute_url}` : null,
    })),
  };
}

if (!jsonMode) {
  console.log(`Searching CourtListener for ${companies.length} towing companies...\n`);
}

for (const co of companies) {
  try {
    await sleep(DELAY_MS);
    const { rawCount, matches } = await search(co.name, co.state);

    if (jsonMode) {
      console.log(JSON.stringify({ ...co, rawCount, matches }));
      continue;
    }

    if (matches.length === 0 && rawCount === 0) continue; // skip silent no-hits
    const tightCount = matches.length;
    console.log(`\n${co.name} (${co.city}, ${co.state}) — ${rawCount} raw / ${tightCount} tight match${tightCount === 1 ? '' : 'es'}`);
    for (const m of matches) {
      const term = m.dateTerminated ? ` → terminated ${m.dateTerminated}` : ' (open)';
      console.log(`  • ${m.caseName}`);
      console.log(`    ${m.court} | filed ${m.dateFiled}${term} | ${m.suitNature || '?'}`);
      if (m.url) console.log(`    ${m.url}`);
    }
  } catch (err) {
    if (!jsonMode) console.error(`  ERROR ${co.name}: ${err.message}`);
  }
}
