#!/usr/bin/env node
/**
 * Discover towing-related licensees from Texas TDLR open data.
 * Use this to find operators/companies BBB search misses, then match to BBB profiles.
 *
 * Usage:
 *   node scripts/discover-tdlr.js
 *   node scripts/discover-tdlr.js --city McAllen
 *   node scripts/discover-tdlr.js --county Hidalgo --type private
 *
 * Output: JSON lines to stdout — review, then look up BBB profile per business.
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dir = dirname(fileURLToPath(import.meta.url));
const TDLR_API = 'https://data.texas.gov/resource/7358-krk7.json';

const RGV_COUNTIES = ['HIDALGO', 'CAMERON', 'STARR', 'WILLACY'];

const TOW_LICENSE_TYPES = [
  'Tow Truck Operator (Private Property)',
  'Tow Truck Operator (Consent Tow)',
  'Tow Truck Operator (Incident Management)',
];

const args = process.argv.slice(2);
function arg(name, fallback = null) {
  const i = args.indexOf(name);
  return i === -1 ? fallback : args[i + 1] ?? fallback;
}

const cityFilter = arg('--city')?.toUpperCase() ?? null;
const countyFilter = arg('--county')?.toUpperCase() ?? null;
const typeFilter = arg('--type'); // private | consent | incident | all

function licenseTypesForFilter() {
  if (typeFilter === 'private') return ['Tow Truck Operator (Private Property)'];
  if (typeFilter === 'consent') return ['Tow Truck Operator (Consent Tow)'];
  if (typeFilter === 'incident') return ['Tow Truck Operator (Incident Management)'];
  return TOW_LICENSE_TYPES;
}

function parseCity(zipField = '') {
  const m = zipField.match(/^(.+?)\s+TX\s+/i);
  return m ? m[1].trim() : zipField;
}

function looksLikeCompany(name = '') {
  return /\b(LLC|L\.L\.C\.|INC|LTD|CO\.|COMPANY|TOWING|WRECKER|RECOVERY|STORAGE)\b/i.test(name)
    || !/,/.test(name);
}

function loadKnownNames() {
  const dataSource = readFileSync(join(__dir, '../src/data.js'), 'utf8');
  const names = new Set();
  for (const m of dataSource.matchAll(/towingCompany:\s*['"](.+?)['"]/g)) {
    names.add(m[1].toLowerCase());
  }
  return names;
}

async function fetchTdlrPage(where, offset = 0, limit = 1000) {
  const params = new URLSearchParams({
    '$where': where,
    '$limit': String(limit),
    '$offset': String(offset),
  });
  const res = await fetch(`${TDLR_API}?${params}`);
  if (!res.ok) throw new Error(`TDLR API HTTP ${res.status}`);
  return res.json();
}

async function fetchAll(where) {
  const all = [];
  let offset = 0;
  const limit = 1000;
  while (true) {
    const page = await fetchTdlrPage(where, offset, limit);
    all.push(...page);
    if (page.length < limit) break;
    offset += limit;
  }
  return all;
}

function buildWhere() {
  const counties = countyFilter ? [countyFilter] : RGV_COUNTIES;
  const countyClause = `business_county in (${counties.map(c => `'${c}'`).join(',')})`;
  const types = licenseTypesForFilter();
  const typeClause = `license_type in (${types.map(t => `'${t}'`).join(',')})`;
  const clauses = [countyClause, typeClause];
  if (cityFilter) {
    clauses.push(`upper(business_city_state_zip) like '%${cityFilter}%'`);
  }
  return clauses.join(' AND ');
}

const known = loadKnownNames();
const where = buildWhere();

console.error(`Querying TDLR open data...\n  ${where}\n`);

const rows = await fetchAll(where);

const byKey = new Map();
for (const row of rows) {
  const city = parseCity(row.business_city_state_zip ?? '');
  const key = `${row.business_name}|${city}|${row.license_type}`;
  if (!byKey.has(key)) {
    byKey.set(key, {
      businessName: row.business_name,
      city,
      county: row.business_county,
      licenseType: row.license_type,
      licenseNumber: row.license_number,
      phone: row.business_telephone ?? null,
      expires: row.license_expiration_date_mmddccyy ?? null,
      isCompany: looksLikeCompany(row.business_name),
      inDataset: known.has(row.business_name.toLowerCase()),
      bbbSearchUrl: `https://www.bbb.org/search?find_text=${encodeURIComponent(row.business_name)}&find_loc=${encodeURIComponent(`${city}, TX`)}`,
    });
  }
}

const results = [...byKey.values()].sort((a, b) => {
  if (a.isCompany !== b.isCompany) return a.isCompany ? -1 : 1;
  if (a.inDataset !== b.inDataset) return a.inDataset ? 1 : -1;
  return a.city.localeCompare(b.city) || a.businessName.localeCompare(b.businessName);
});

console.error(`Found ${results.length} unique licensee records (${results.filter(r => r.inDataset).length} already in data.js)\n`);

for (const r of results) {
  console.log(JSON.stringify(r));
}
