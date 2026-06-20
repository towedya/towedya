#!/usr/bin/env node
/**
 * Fetches BBB complaint counts for each company in hallOfShame and
 * prints updated complaint numbers. Does not write to data.js automatically
 * — review the output and update manually.
 *
 * Usage:
 *   node --env-file=.env scripts/sync-bbb.js
 *
 * Output: one line per company: "CompanyName: N complaints (was M)"
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dir = dirname(fileURLToPath(import.meta.url));
const API_KEY = process.env.BBB_API_KEY;
const RAPIDAPI_HOST = 'bbb-better-business-bureau.p.rapidapi.com';
const ENDPOINT = `https://${RAPIDAPI_HOST}/acts/canadesk~simple-bbb/run-sync-get-dataset-items`;
const DAYS = 1095; // 3 years

if (!API_KEY) {
  console.error('Error: BBB_API_KEY environment variable not set.');
  process.exit(1);
}

// Parse companies from data.js without importing (avoids circular/ESM issues in scripts)
const dataPath = join(__dir, '../src/data.js');
const dataSource = readFileSync(dataPath, 'utf8');

// Extract companies with bbbUrl
const companyRe = /towingCompany:\s*['"](.+?)['"]/g;
const bbbUrlRe = /bbbUrl:\s*['"](.+?)['"]/g;
const complaintsRe = /complaints:\s*(\d+)/g;

const companies = [];
const leaderboardBlocks = ['kyLeaderboard', 'txRgvLeaderboard', 'moLeaderboard', 'miLeaderboard', 'tnLeaderboard', 'inLeaderboard', 'ohLeaderboard'];

for (const blockName of leaderboardBlocks) {
  const start = dataSource.indexOf(`const ${blockName}`);
  if (start === -1) continue;
  const dataBlock = dataSource.slice(start);
  const cMatches = [...dataBlock.matchAll(/\{[\s\S]+?bbbUrl[\s\S]+?\}/g)];
  for (const block of cMatches) {
    const t = block[0].match(/towingCompany:\s*['"](.+?)['"]/)?.[1];
    const u = block[0].match(/bbbUrl:\s*['"](.+?)['"]/)?.[1];
    const c = block[0].match(/complaints:\s*(\d+)/)?.[1];
    const st = block[0].match(/state:\s*['"](\w+)['"]/)?.[1];
    if (t && u) companies.push({ name: t, state: st ?? '?', bbbUrl: u, current: c ? parseInt(c) : null });
  }
}

async function fetchComplaints(bbbUrl) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-rapidapi-host': RAPIDAPI_HOST,
      'x-rapidapi-key': API_KEY,
    },
    body: JSON.stringify({ url: `${bbbUrl}/complaints`, days: DAYS, pause: 3 }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return Array.isArray(data) ? data.length : 0;
}

console.log(`Syncing ${companies.length} companies (${DAYS / 365} year window)...\n`);

for (const co of companies) {
  try {
    const count = await fetchComplaints(co.bbbUrl);
    const changed = co.current !== null && count !== co.current ? ' ← CHANGED' : '';
    console.log(`[${co.state}] ${co.name}: ${count} complaints (was ${co.current ?? '?'})${changed}`);
  } catch (err) {
    console.error(`${co.name}: ERROR — ${err.message}`);
  }
}
