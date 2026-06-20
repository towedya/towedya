#!/usr/bin/env node
/**
 * Bulk-fetch BBB complaint + review counts for a list of BBB profile URLs
 * piped from stdin (one URL per line). Used after running
 * `node scripts/discover-bbb.js --strict --primary` and selecting the
 * new operators.
 *
 * Usage:
 *   echo "https://www.bbb.org/.../profile/towing-company/foo
 *         https://www.bbb.org/.../profile/towing-company/bar" \
 *     | node --env-file=.env scripts/fetch-bbb-counts.js
 *
 * Output: tab-separated: url<TAB>complaints<TAB>reviews<TAB>status
 * Adds ~16s delay between profiles (8s per endpoint × 2 endpoints).
 */

const API_KEY = process.env.BBB_API_KEY;
const HOST = 'bbb-better-business-bureau.p.rapidapi.com';
const ENDPOINT = `https://${HOST}/acts/canadesk~simple-bbb/run-sync-get-dataset-items`;
const DAYS = 1095;
const DELAY_MS = 8000;

if (!API_KEY || API_KEY === 'your_rapidapi_key_here') {
  console.error('Error: BBB_API_KEY missing or unset in .env');
  process.exit(1);
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function count(url) {
  await sleep(DELAY_MS);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-rapidapi-host': HOST,
      'x-rapidapi-key': API_KEY,
    },
    body: JSON.stringify({ url, days: DAYS, pause: 5 }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return Array.isArray(data) ? data.length : 0;
}

// Read URLs from stdin
const chunks = [];
for await (const chunk of process.stdin) chunks.push(chunk);
const urls = Buffer.concat(chunks).toString().split('\n')
  .map(l => l.trim())
  .filter(l => l && l.startsWith('http'));

console.error(`Fetching ${urls.length} profiles (~${Math.round(urls.length * DELAY_MS * 2 / 1000)}s)...`);
console.log('url\tcomplaints\treviews\tstatus');

for (const url of urls) {
  try {
    const c = await count(`${url}/complaints`);
    const r = await count(`${url}/customer-reviews`);
    console.log(`${url}\t${c}\t${r}\tok`);
    console.error(`  ${url} → ${c}c / ${r}r`);
  } catch (err) {
    console.log(`${url}\t-\t-\tERR ${err.message}`);
    console.error(`  ${url} → ${err.message}`);
  }
}
