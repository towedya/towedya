#!/usr/bin/env node
/**
 * Discover BBB-listed towing companies in one or more cities via BBB's
 * public JSON search API (no key required).
 *
 * Filters to:
 *   - businesses in the requested state
 *   - businesses with "Towing Company" in their BBB category list
 *   - deduped by businessId (BBB returns one row per address)
 *
 * Marks each result with `alreadyKnown: true` if the profile URL is
 * already in src/data.js so you can quickly see what's new.
 *
 * Usage:
 *   node scripts/discover-bbb.js "Lexington, KY"
 *   node scripts/discover-bbb.js "Saint Louis, MO" "Kansas City, MO"
 *   node scripts/discover-bbb.js --json "McAllen, TX"
 *   node scripts/discover-bbb.js --strict "Columbia, MO"
 *
 * Flags:
 *   --json    one JSON object per line, for piping to other scripts
 *   --strict  only include operators whose address city matches the search
 *             city exactly (case-insensitive). BBB's category search
 *             returns metro-area results by default.
 *   --primary only include profiles where /profile/towing-company/ is in
 *             the URL (i.e. towing is the primary BBB category, not a
 *             secondary category on an auto-repair shop).
 *
 * The default output is a human-readable table per city.
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dir = dirname(fileURLToPath(import.meta.url));

const BASE = 'https://www.bbb.org/api/search';
const MAX_PAGES = 5;          // cap to avoid hammering BBB
const PAGE_DELAY_MS = 500;

const args = process.argv.slice(2);
const jsonMode = args.includes('--json');
const strictMode = args.includes('--strict');
const primaryMode = args.includes('--primary');
const locations = args.filter(a => !a.startsWith('--'));

if (!locations.length) {
  console.error('Usage: node scripts/discover-bbb.js [--json] "City, ST" ["City, ST" ...]');
  process.exit(1);
}

function loadKnownBbbUrls() {
  const dataSource = readFileSync(join(__dir, '../src/data.js'), 'utf8');
  return new Set([...dataSource.matchAll(/bbbUrl:\s*['"](.+?)['"]/g)].map(m => m[1]));
}

const known = loadKnownBbbUrls();
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function searchCity(loc) {
  const [searchCity, state] = loc.split(',').map(s => s.trim());
  if (!state) throw new Error(`Location "${loc}" must include state: "City, ST"`);
  const cityLower = searchCity.toLowerCase();

  const seen = new Set();
  const results = [];
  let pages = 1, raw = 0;

  for (let page = 1; page <= MAX_PAGES; page++) {
    const url = `${BASE}?find_country=USA&find_text=towing&find_loc=${encodeURIComponent(loc)}&find_type=Category&page=${page}&sort=Relevance`;
    const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status} on page ${page}`);
    const data = await res.json();
    pages = data.totalPages || 1;
    const rows = data.results || [];
    raw += rows.length;

    for (const r of rows) {
      if (r.state !== state) continue;
      if (strictMode && r.city.toLowerCase() !== cityLower) continue;
      const isTowing = (r.categories || []).some(c => c.name === 'Towing Company');
      if (!isTowing) continue;
      if (primaryMode && !r.reportUrl.includes('/profile/towing-company/')) continue;
      if (seen.has(r.businessId)) continue;
      seen.add(r.businessId);
      const profileUrl = 'https://www.bbb.org' + r.reportUrl;
      results.push({
        name: r.businessName.replace(/<\/?em>/g, ''),
        city: r.city,
        state: r.state,
        rating: r.rating || 'unrated',
        accredited: !!r.bbbMember,
        profileUrl,
        alreadyKnown: known.has(profileUrl),
      });
    }

    if (page >= pages) break;
    await sleep(PAGE_DELAY_MS);
  }

  return { loc, pages, raw, results };
}

for (const loc of locations) {
  try {
    const { pages, raw, results } = await searchCity(loc);
    const fresh = results.filter(r => !r.alreadyKnown).length;

    if (jsonMode) {
      for (const r of results) console.log(JSON.stringify({ loc, ...r }));
      continue;
    }

    console.log(`\n=== ${loc} === ${pages} page${pages === 1 ? '' : 's'}, ${raw} raw, ${results.length} towing operators (${fresh} new)`);
    if (!results.length) {
      console.log('  (no BBB-listed towing companies in this city)');
      continue;
    }
    const mark = r => r.alreadyKnown ? '✓known' : '  NEW ';
    const acc  = r => r.accredited ? '✓' : ' ';
    for (const r of results) {
      console.log(`  ${mark(r)} ${acc(r)} ${r.rating.padEnd(7)} ${r.name.padEnd(40)} ${r.city.padEnd(18)} ${r.profileUrl}`);
    }
  } catch (err) {
    console.error(`ERROR ${loc}: ${err.message}`);
  }
}
