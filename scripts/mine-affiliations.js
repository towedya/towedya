#!/usr/bin/env node
/**
 * Mines BBB complaint text for property/complex mentions tied to each company.
 * Output is SUGGESTIONS ONLY — review before adding to data.js affiliations[].
 *
 * Agent workflow:
 *   1. npm run mine:affiliations
 *   2. Review stdout JSON suggestions
 *   3. Confirm via signage / Street View / tow ticket when possible
 *   4. Add verified entries to affiliations in src/data.js
 *
 * Usage:
 *   node --env-file=.env scripts/mine-affiliations.js
 *   node --env-file=.env scripts/mine-affiliations.js --company "Pinky"
 *
 * Does NOT scrape Google Reviews (ToS). Use Google Maps links for manual check only.
 */

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dir = dirname(fileURLToPath(import.meta.url));
const API_KEY = process.env.BBB_API_KEY;
const RAPIDAPI_HOST = 'bbb-better-business-bureau.p.rapidapi.com';
const ENDPOINT = `https://${RAPIDAPI_HOST}/acts/canadesk~simple-bbb/run-sync-get-dataset-items`;
const DAYS = 1095;
const OUT_PATH = join(__dir, '../affiliations-suggestions.json');

const args = process.argv.slice(2);
const companyFilter = args.includes('--company')
  ? args[args.indexOf('--company') + 1]?.toLowerCase()
  : null;

if (!API_KEY) {
  console.error('Error: BBB_API_KEY required in .env');
  process.exit(1);
}

const dataSource = readFileSync(join(__dir, '../src/data.js'), 'utf8');
const companies = [];
for (const blockName of ['kyLeaderboard', 'txRgvLeaderboard']) {
  const start = dataSource.indexOf(`const ${blockName}`);
  if (start === -1) continue;
  const block = dataSource.slice(start);
  for (const m of block.matchAll(/\{[\s\S]+?bbbUrl[\s\S]+?\}/g)) {
    const t = m[0].match(/towingCompany:\s*['"](.+?)['"]/)?.[1];
    const u = m[0].match(/bbbUrl:\s*['"](.+?)['"]/)?.[1];
    const st = m[0].match(/state:\s*['"](\w+)['"]/)?.[1];
    const city = m[0].match(/city:\s*['"](.+?)['"]/)?.[1];
    const campuses = [...m[0].matchAll(/campuses:\s*\[([\s\S]*?)\]/)].flatMap(x =>
      [...x[1].matchAll(/['"]([^'"]+)['"]/g)].map(y => y[1])
    );
    if (t && u && (!companyFilter || t.toLowerCase().includes(companyFilter))) {
      companies.push({ name: t, state: st, city, campuses, bbbUrl: u });
    }
  }
}

const PROPERTY_PATTERNS = [
  /\b(?:at|from|on)\s+([A-Z][\w\s&'-]{2,40}(?:Apartments?|Apts?|Complex|Communities|Properties|Estates|Village|Place|Court|Lofts|Residence|Hall|Manor|Gardens|Park|Square|Villas?))\b/gi,
  /\b([A-Z][\w\s&'-]{2,35}(?:Apartments?|Apts?|Complex|Communities))\b/g,
  /\b(?:apartment|complex|property|lot|parking\s+garage)\s+(?:at|on|called|named)\s+["']?([^"'.]{3,50})/gi,
  /\btowed\s+(?:from|at)\s+([A-Z][\w\s'-]{3,40})/gi,
];

function extractMentions(text) {
  if (!text || typeof text !== 'string') return [];
  const found = new Set();
  for (const re of PROPERTY_PATTERNS) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
      const name = (m[1] || m[0]).trim().replace(/\s+/g, ' ');
      if (name.length >= 4 && name.length <= 60) found.add(name);
    }
  }
  return [...found];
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
  return res.json();
}

function complaintText(item) {
  return [
    item?.text,
    item?.complaintText,
    item?.description,
    item?.consumerComments,
    item?.details,
    item?.issue,
    item?.title,
    JSON.stringify(item),
  ].filter(Boolean).join(' ');
}

const suggestions = [];

console.error(`Mining BBB complaints for ${companies.length} companies...\n`);

for (const co of companies) {
  try {
    const data = await fetchComplaints(co.bbbUrl);
    const items = Array.isArray(data) ? data : [];
    const mentions = new Map();

    for (const item of items) {
      for (const name of extractMentions(complaintText(item))) {
        if (!mentions.has(name)) mentions.set(name, 0);
        mentions.set(name, mentions.get(name) + 1);
      }
    }

    const affiliations = [...mentions.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({
        name,
        type: 'property',
        evidence: 'bbb-complaint',
        mentionCount: count,
        campus: co.campuses[0] ?? null,
        status: 'suggested',
        note: 'Review complaint text; confirm with signage before publishing as verified',
      }));

    const row = {
      company: co.name,
      state: co.state,
      city: co.city,
      bbbUrl: co.bbbUrl,
      complaintCount: items.length,
      affiliations,
      googleMapsSearch: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${co.name} towing ${co.city} ${co.state}`)}`,
      streetViewTip: `Search complex name + address in Google Street View for tow-away sign showing "${co.name}"`,
    };

    suggestions.push(row);
    console.log(JSON.stringify(row));

    if (affiliations.length) {
      console.error(`  → ${co.name}: ${affiliations.length} property mention(s) found`);
    } else {
      console.error(`  → ${co.name}: no property names parsed (${items.length} complaints)`);
    }
  } catch (err) {
    console.error(`  → ${co.name}: ERROR ${err.message}`);
  }
}

writeFileSync(OUT_PATH, JSON.stringify(suggestions, null, 2));
console.error(`\nWrote ${OUT_PATH} — review before editing src/data.js`);
