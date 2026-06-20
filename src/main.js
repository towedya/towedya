import {
  stateRegistry,
  stateDatasets,
  dataSources,
  complaintTrends,
  kyCityData,
  notableCases,
} from './data.js';

function getDataset(code) {
  return stateDatasets[code] ?? null;
}

function hasLeaderboard(code) {
  return !!getDataset(code)?.leaderboard?.length;
}

// ── Tile map positions [col, row] 1-indexed for CSS grid ──────
const TILE = {
  AK:[1,1], ME:[12,1],
  WA:[2,2], MT:[4,2], ND:[5,2], MN:[6,2], VT:[11,2], NH:[12,2],
  OR:[2,3], ID:[3,3], WY:[4,3], SD:[5,3], WI:[6,3], MI:[7,3], NY:[9,3], MA:[11,3],
  CA:[2,4], NV:[3,4], CO:[4,4], NE:[5,4], IA:[6,4], IL:[7,4], IN:[8,4], OH:[9,4], PA:[10,4], NJ:[11,4], CT:[12,4],
  HI:[1,5], UT:[3,5], AZ:[4,5], KS:[5,5], MO:[6,5], KY:[7,5], WV:[8,5], VA:[9,5], MD:[10,5], DE:[11,5], RI:[12,5],
  NM:[3,6], TX:[4,6], OK:[5,6], AR:[6,6], TN:[7,6], NC:[8,6], SC:[9,6], DC:[10,6],
  LA:[5,7], MS:[6,7], AL:[7,7], GA:[8,7],
  FL:[8,8],
};

const stateMap = Object.fromEntries(stateRegistry.map(s => [s.code, s]));

const STATUS_LABELS = {
  active: 'Active',
  partial: 'Partial',
  tracking: 'Tracking',
  'coming-soon': 'Coming Soon',
};

// ── Routing ───────────────────────────────────────────────────
let currentState = null;
let currentView = 'map'; // 'map' | 'issue' | state code

function getHashState() {
  const hash = window.location.hash.replace('#', '').toUpperCase();
  return stateMap[hash] ? hash : null;
}

function shouldShowStatsBar() {
  if (currentView === 'map') return true;
  if (!currentState) return false;
  return !!getDataset(currentState)?.problemStats;
}

function syncStatsBarVisibility() {
  const statsBar = document.querySelector('.stats-bar');
  if (!statsBar) return;
  statsBar.classList.toggle('hidden', !shouldShowStatsBar());
}

function setView(view) {
  const issueView    = document.getElementById('issue-view');
  const mapLanding   = document.getElementById('map');
  const stateDetail  = document.getElementById('state-detail');
  const nationalLb   = document.getElementById('national-leaderboard');

  issueView.classList.add('hidden');
  stateDetail.classList.add('hidden');
  mapLanding.classList.remove('hidden');
  if (nationalLb) nationalLb.classList.remove('hidden');

  if (view === 'issue') {
    currentView = 'issue';
    currentState = null;
    window.location.hash = 'issue';
    mapLanding.classList.add('hidden');
    issueView.classList.remove('hidden');
    if (nationalLb) nationalLb.classList.add('hidden');
  } else if (stateMap[view]) {
    currentView = view;
    currentState = view;
    window.location.hash = view.toLowerCase();
    mapLanding.classList.add('hidden');
    stateDetail.classList.remove('hidden');
    if (nationalLb) nationalLb.classList.add('hidden');
    renderStats();
    renderStateDetail();
  } else {
    currentView = 'map';
    currentState = null;
    window.location.hash = '';
    stateDetail.classList.add('hidden');
    renderStats();
  }

  renderStateBadge();
  renderNav();
  renderStateContext();
  syncStatsBarVisibility();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectState(code) {
  setView(code || 'map');
}

// ── Nav ───────────────────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

document.getElementById('nav-toggle').addEventListener('click', () => {
  document.getElementById('nav-primary').classList.toggle('open');
});
document.querySelectorAll('.nav-primary a, .nav-secondary a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('nav-primary').classList.remove('open'));
});
document.getElementById('nav-home').addEventListener('click', (e) => {
  e.preventDefault();
  selectState(null);
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.getElementById('nav-map')?.addEventListener('click', (e) => {
  e.preventDefault();
  setView('map');
});
document.getElementById('nav-issue')?.addEventListener('click', (e) => {
  e.preventDefault();
  setView('issue');
});

function renderNav() {
  const showStateNav = hasLeaderboard(currentState);
  const sub = document.getElementById('nav-sub');
  if (sub) sub.classList.toggle('hidden', !showStateNav);
  document.body.classList.toggle('nav-sub-visible', showStateNav);

  const onIssue = currentView === 'issue';
  document.getElementById('nav-issue')?.classList.toggle('active', onIssue);
  document.getElementById('nav-map')?.classList.toggle('active', currentView === 'map');
}

document.getElementById('nav-leaderboard')?.addEventListener('click', (e) => {
  e.preventDefault();
  if (!hasLeaderboard(currentState)) return;
  document.getElementById('leaderboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
document.getElementById('nav-rights')?.addEventListener('click', (e) => {
  e.preventDefault();
  if (!hasLeaderboard(currentState)) return;
  document.getElementById('rights')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ── Nav state badge ───────────────────────────────────────────
function renderStateBadge() {
  const badge = document.getElementById('nav-state-badge');
  if (!currentState) { badge.classList.add('hidden'); return; }
  const s = stateMap[currentState];
  badge.classList.remove('hidden');
  badge.innerHTML = `<span class="badge-dot ${s.status}"></span>${s.code}`;
  badge.title = `${s.name} — ${STATUS_LABELS[s.status] ?? s.status}`;
  badge.onclick = () => selectState(null);
}

// ── Stats bar ─────────────────────────────────────────────────
function renderStats() {
  const container = document.getElementById('stats-container');
  const dataset = getDataset(currentState);
  const items = dataset?.problemStats ?? [
    { value: 7,  suffix: '', prefix: '', label: 'Live States',    detail: 'Kentucky · Texas · Missouri · Michigan · Tennessee · Indiana · Ohio — all coverage concentrates on university markets' },
    { value: 124, suffix: '', prefix: '', label: 'Companies',     detail: 'Verified BBB profiles across live states' },
    { value: 180, suffix: '', prefix: '', label: 'BBB Complaints', detail: 'Across all tracked operators — Memphis alone has 60+' },
    { value: 50, suffix: '', prefix: '', label: 'Campus Markets', detail: 'All KY/MO/MI/TN/IN/OH public 4-year universities + TX RGV (UTRGV + STC)' },
  ];

  container.innerHTML = items.map(s => `
    <div class="stat-item">
      <div class="stat-value" data-target="${s.value}" data-prefix="${s.prefix}" data-suffix="${s.suffix}">
        ${s.prefix}0${s.suffix}
      </div>
      <div class="stat-label">${s.label}</div>
      <div class="stat-detail">${s.detail}</div>
    </div>
  `).join('');

  container.querySelectorAll('.stat-value').forEach(node => {
    const target = parseInt(node.dataset.target, 10);
    const prefix = node.dataset.prefix || '';
    const suffix = node.dataset.suffix || '';
    if (target === 0) { node.textContent = `${prefix}0${suffix}`; return; }
    const duration = 1200;
    const startTime = performance.now();
    const tick = (now) => {
      const ease = 1 - Math.pow(1 - Math.min((now - startTime) / duration, 1), 3);
      const current = Math.floor(ease * target);
      node.textContent = `${prefix}${current.toLocaleString()}${suffix}`;
      if (ease < 1) requestAnimationFrame(tick);
      else node.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
    };
    requestAnimationFrame(tick);
  });
}

// ── Tile map ──────────────────────────────────────────────────
function renderMap() {
  const map = document.getElementById('tile-map');
  map.innerHTML = stateRegistry.map(s => {
    const pos = TILE[s.code];
    if (!pos) return '';
    const [col, row] = pos;
    return `
      <div
        class="tile-cell ${s.status}${currentState === s.code ? ' selected' : ''}"
        data-code="${s.code}"
        style="grid-column:${col};grid-row:${row}"
        title="${s.name}"
      >${s.code}</div>
    `;
  }).join('');

  map.querySelectorAll('.tile-cell').forEach(cell => {
    cell.addEventListener('click', () => {
      const code = cell.dataset.code;
      if (currentState === code) {
        selectState(null);
      } else {
        selectState(code);
      }
    });
  });
}

function refreshMapSelection() {
  document.querySelectorAll('.tile-cell').forEach(cell => {
    cell.classList.toggle('selected', cell.dataset.code === currentState);
  });
}

// ── State context bar ─────────────────────────────────────────
function getLeaderboardCampusesFromDataset(dataset) {
  if (!dataset?.leaderboard?.length) return [];
  const campuses = new Set();
  for (const entry of dataset.leaderboard) {
    for (const campus of entry.campuses ?? []) campuses.add(campus);
  }
  return [...campuses].sort();
}

function getLeaderboardCitiesFromDataset(dataset) {
  if (!dataset?.leaderboard?.length) return [];
  return [...new Set(dataset.leaderboard.map(entry => entry.city))].sort();
}

function buildStateGuideMeta(state, dataset) {
  if (dataset?.leaderboard?.length) {
    const campuses = getLeaderboardCampusesFromDataset(dataset);
    const cities = getLeaderboardCitiesFromDataset(dataset);
    const live = ['BBB leaderboard', 'Consumer rights'];
    // Court records are integrated for any state with at least one
    // federalCases entry on its leaderboard (currently KY).
    const hasFederalCases = (dataset.leaderboard || []).some(e => (e.federalCases || []).length > 0);
    if (hasFederalCases) live.push('Court records');

    return {
      type: 'live',
      coverage: state.status === 'active'
        ? { label: 'Coverage', value: 'Statewide' }
        : null,
      cities: cities.length
        ? { label: 'Cities', value: cities.join(' · ') }
        : null,
      campuses,
      live,
      caveat: state.outOfScope || null,
    };
  }

  if (state.status === 'tracking') {
    return {
      type: 'pending',
      message: state.note?.trim()
        ? `Monitoring public records. ${state.note}`
        : 'Monitoring public records — leaderboard not live yet.',
    };
  }

  return {
    type: 'pending',
    message: 'No state dataset yet — national complaint resources below.',
  };
}

function renderStateGuide(meta) {
  if (!meta) return '';

  if (meta.type === 'pending') {
    return `<p class="state-guide-note">${meta.message}</p>`;
  }

  const rows = [];
  if (meta.coverage) {
    rows.push(`
      <div class="state-guide-row">
        <span class="state-guide-label">${meta.coverage.label}</span>
        <span class="state-guide-value">${meta.coverage.value}</span>
      </div>
    `);
  }
  if (meta.cities) {
    rows.push(`
      <div class="state-guide-row">
        <span class="state-guide-label">${meta.cities.label}</span>
        <span class="state-guide-value">${meta.cities.value}</span>
      </div>
    `);
  }
  if (meta.campuses.length) {
    rows.push(`
      <div class="state-guide-row">
        <span class="state-guide-label">Campuses</span>
        <div class="state-guide-tags">
          ${meta.campuses.map(campus => `<span class="lb-campus-tag lb-campus-tag-sm">${campus}</span>`).join('')}
        </div>
      </div>
    `);
  }
  rows.push(`
    <div class="state-guide-row">
      <span class="state-guide-label">Live</span>
      <span class="state-guide-value">${meta.live.join(' · ')}</span>
    </div>
  `);

  const caveat = meta.caveat
    ? `<p class="state-guide-caveat">${meta.caveat}</p>`
    : '';

  return `<div class="state-guide">${rows.join('')}${caveat}</div>`;
}

function renderStateContext() {
  const section = document.getElementById('state-context');
  const inner = document.getElementById('state-header-content');

  if (!currentState) {
    section.classList.add('hidden');
    return;
  }

  const s = stateMap[currentState];
  const dataset = getDataset(currentState);
  const guide = renderStateGuide(buildStateGuideMeta(s, dataset));
  const regionBadge = s.region && s.status === 'partial'
    ? `<span class="state-region-badge">${s.region}</span>`
    : '';
  section.classList.remove('hidden');
  inner.innerHTML = `
    <div class="state-header">
      <div class="state-header-top">
        <div class="state-name-row">
          <h1 class="state-name-display">${s.name}</h1>
          <span class="state-status-badge ${s.status}">${STATUS_LABELS[s.status]}</span>
          ${regionBadge}
        </div>
        <button type="button" class="state-back" id="state-back">← All States</button>
      </div>
      ${guide}
    </div>
  `;
  document.getElementById('state-back').addEventListener('click', () => selectState(null));
}

// ── Show/hide the right content block ────────────────────────
function renderStateContent() {
  const dataset = getDataset(currentState);
  if (!dataset) return;

  document.getElementById('leaderboard-title').textContent = dataset.leaderboardTitle;
  document.getElementById('leaderboard-sub').textContent = dataset.leaderboardSub;
  document.getElementById('rights-title').textContent = dataset.rightsTitle;

  activeCity = 'all';
  activeCampus = 'all';
  searchQuery = '';
  const search = document.getElementById('company-search');
  if (search) search.value = '';

  renderFilters();
  renderShameGrid();
  renderLeaderboardDisclaimer();
  renderAccordion(dataset.rightsData);
}

function renderLeaderboardDisclaimer() {
  const el = document.getElementById('lb-disclaimer');
  if (!el) return;
  el.innerHTML = `
    <p>
      Ranked by verified BBB complaint count from public profiles — not user-submitted reports.
      Affiliation links are evidence-tiered and may be incomplete.
      We do not collect personal information.
      <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener noreferrer">File a BBB complaint</a>
      ·
      <a href="https://www.bbb.org/search" target="_blank" rel="noopener noreferrer">Search BBB profiles</a>
    </p>
  `;
}

function renderStateDetail() {
  const activeContent = document.getElementById('active-content');
  const placeholderContent = document.getElementById('placeholder-content');
  refreshMapSelection();

  if (hasLeaderboard(currentState)) {
    activeContent.classList.remove('hidden');
    placeholderContent.classList.add('hidden');
    renderStateContent();
    return;
  }

  activeContent.classList.add('hidden');
  placeholderContent.classList.remove('hidden');

  const s = stateMap[currentState];
  const isTracking = s.status === 'tracking';
  const inner = document.getElementById('placeholder-inner');

  inner.innerHTML = `
    <div class="state-placeholder">
      <div class="section-label">${isTracking ? 'On Our Radar' : 'Coming Soon'}</div>
      <h2>${isTracking ? `We're watching ${s.name}.` : `${s.name} coverage is coming.`}</h2>
      <p class="section-sub">${isTracking
        ? `We're building out the full ${s.name} dataset using the public sources below.`
        : `Here's where you can find data or file a complaint yourself in the meantime.`
      }</p>
      <div class="placeholder-card">
        <h3>What you can do right now</h3>
        <div class="placeholder-actions">
          <div class="placeholder-action">
            <span class="placeholder-action-icon">🏛️</span>
            <div>
              <strong>File with your State Attorney General</strong>
              Search "${s.name} attorney general consumer complaint" — every state has a consumer protection division.
            </div>
          </div>
          <div class="placeholder-action">
            <span class="placeholder-action-icon">📋</span>
            <div>
              <strong>File with the Better Business Bureau</strong>
              BBB complaints create a public record. File at <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a>.
            </div>
          </div>
          <div class="placeholder-action">
            <span class="placeholder-action-icon">🏛️</span>
            <div>
              <strong>File with the CFPB</strong>
              Consumer Financial Protection Bureau tracks auto-related complaints. File at <a href="https://www.consumerfinance.gov/complaint/" target="_blank" rel="noopener">consumerfinance.gov/complaint</a>.
            </div>
          </div>
          <div class="placeholder-action">
            <span class="placeholder-action-icon">⚖️</span>
            <div>
              <strong>Small Claims Court</strong>
              Most states allow small claims filings under $2,500–$10,000 with no lawyer needed. Check your state's court website.
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  renderSourcesInto('sources-grid-placeholder', dataSources);
}

// ── Data sources (reusable) ───────────────────────────────────
function renderSourcesInto(containerId, sources) {
  const grid = document.getElementById(containerId);
  if (!grid || !sources) return;
  grid.innerHTML = sources.map(s => `
    <div class="source-card">
      <div class="source-card-head">
        <span class="source-icon">${s.icon}</span>
        <h4>${s.name}</h4>
      </div>
      <span class="source-status ${s.status}">
        ${{ active: 'Live', limited: 'Limited', 'coming-soon': 'Coming Soon' }[s.status] ?? 'Coming Soon'}
      </span>
      <p>${s.description}</p>
      ${s.url && s.url !== '#'
        ? `<a class="source-link" href="${s.url}" target="_blank" rel="noopener noreferrer">View source &rarr;</a>`
        : ''}
    </div>
  `).join('');
}

// ── Leaderboard — search + campus/city filters, table or grid ─
let activeCity = 'all';
let activeCampus = 'all';
let searchQuery = '';
const LB_VIEW_KEY = 'towedya-lb-view';

function getDefaultLbView() {
  return window.matchMedia('(min-width: 768px)').matches ? 'table' : 'grid';
}

let lbViewMode = localStorage.getItem(LB_VIEW_KEY) || getDefaultLbView();
if (lbViewMode !== 'table' && lbViewMode !== 'grid') lbViewMode = getDefaultLbView();

function getLeaderboardCities() {
  const dataset = getDataset(currentState);
  if (!dataset) return ['all'];
  return ['all', ...new Set(dataset.leaderboard.map(c => c.city).sort())];
}

function getLeaderboardCampuses() {
  const dataset = getDataset(currentState);
  if (!dataset) return ['all'];
  const campuses = new Set();
  for (const e of dataset.leaderboard) {
    for (const c of e.campuses ?? []) campuses.add(c);
  }
  return ['all', ...[...campuses].sort()];
}

function bbbGradeClass(rating) {
  if (!rating || rating === 'unrated') return 'grade-unrated';
  const letter = rating.charAt(0).toUpperCase();
  if (letter === 'F' || letter === 'D') return 'grade-bad';
  if (letter === 'C') return 'grade-warn';
  return 'grade-good';
}

function rankClass(i) {
  if (i === 0) return 'rank-gold';
  if (i === 1) return 'rank-silver';
  if (i === 2) return 'rank-bronze';
  return '';
}

const EVIDENCE_LABELS = {
  signage: 'Signage',
  'bbb-complaint': 'BBB complaint',
  'bbb-review': 'BBB review',
  court: 'Court record',
  reported: 'Reported',
};

function affiliationEvidenceLabel(evidence) {
  return EVIDENCE_LABELS[evidence] ?? evidence;
}

function renderAffiliations(affiliations) {
  if (!affiliations?.length) {
    return `<div class="lb-affiliated lb-affiliated-empty"><span class="lb-affiliated-label">Affiliated</span><span class="lb-affiliated-none">None on file</span></div>`;
  }
  const items = affiliations.map(a => {
    const status = a.status === 'verified' ? 'aff-verified' : a.status === 'suggested' ? 'aff-suggested' : 'aff-reported';
    const campus = a.campus ? `<span class="lb-campus-tag lb-campus-tag-sm">${a.campus}</span>` : '';
    const note = a.note ? `<span class="lb-aff-note" title="${a.note.replace(/"/g, '&quot;')}">ⓘ</span>` : '';
    return `<li class="lb-aff-item ${status}"><span class="lb-aff-name">${a.name}</span>${campus}<span class="lb-aff-evidence">${affiliationEvidenceLabel(a.evidence)}</span>${note}</li>`;
  }).join('');
  return `<div class="lb-affiliated"><span class="lb-affiliated-label">Affiliated</span><ul class="lb-affiliated-list">${items}</ul></div>`;
}

function renderAffiliationsTable(affiliations) {
  if (!affiliations?.length) return `<span class="lb-aff-table-none">—</span>`;
  const items = affiliations.map(a => {
    const status = a.status === 'verified' ? 'aff-verified' : a.status === 'suggested' ? 'aff-suggested' : 'aff-reported';
    const note = a.note ? ` title="${a.note.replace(/"/g, '&quot;')}"` : '';
    return `<li class="lb-aff-table-item ${status}"${note}><span class="lb-aff-table-name">${a.name}</span><span class="lb-aff-evidence">${affiliationEvidenceLabel(a.evidence)}</span></li>`;
  }).join('');
  return `<ul class="lb-aff-table-list">${items}</ul>`;
}

function renderFederalCases(cases) {
  if (!cases?.length) return '';
  const items = cases.map(c => {
    const dates = c.dateTerminated
      ? `filed ${c.dateFiled} → terminated ${c.dateTerminated}`
      : `filed ${c.dateFiled} · open`;
    return `
      <li class="lb-fed-case">
        <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="lb-fed-case-name">${c.caseName}</a>
        <div class="lb-fed-case-meta">${c.court} · ${dates}${c.nature ? ` · ${c.nature}` : ''}</div>
      </li>`;
  }).join('');
  return `
    <div class="lb-fed-cases">
      <div class="lb-fed-cases-label">Federal court records (CourtListener)</div>
      <ul class="lb-fed-cases-list">${items}</ul>
    </div>`;
}

// Aggregate by towing company: sum complaints, pick max avgFee, union lawsuits
function aggregateByCompany(entries) {
  const map = new Map();
  for (const e of entries) {
    const key = e.towingCompany;
    if (!map.has(key)) {
      map.set(key, {
        company: key,
        complaints: 0,
        avgFees: [],
        lawsuits: [],
        federalCases: [],
        cities: new Set(),
        campuses: new Set(),
        affiliations: [],
        affiliationKeys: new Set(),
        bbbUrl: e.bbbUrl,
        bbbRating: e.bbbRating ?? 'unrated',
        notes: e.notes,
      });
    }
    const agg = map.get(key);
    agg.complaints += e.complaints;
    if (e.avgFee != null) agg.avgFees.push(e.avgFee);
    if (e.lawsuitFiled && e.lawsuitStatus) agg.lawsuits.push(e.lawsuitStatus);
    for (const fc of e.federalCases ?? []) agg.federalCases.push(fc);
    agg.cities.add(e.city);
    for (const c of e.campuses ?? []) agg.campuses.add(c);
    for (const a of e.affiliations ?? []) {
      const dedupeKey = a.name.toLowerCase();
      if (!agg.affiliationKeys.has(dedupeKey)) {
        agg.affiliationKeys.add(dedupeKey);
        agg.affiliations.push(a);
      }
    }
  }
  return [...map.values()]
    .map(a => ({
      ...a,
      avgFee: a.avgFees.length ? Math.round(a.avgFees.reduce((s, v) => s + v, 0) / a.avgFees.length) : null,
      cities: [...a.cities].join(', '),
      campuses: [...a.campuses],
      affiliations: a.affiliations,
    }))
    .sort((a, b) => b.complaints - a.complaints);
}

function filterLeaderboardEntries(entries) {
  let filtered = entries;
  if (activeCity !== 'all') {
    filtered = filtered.filter(c => c.city === activeCity);
  }
  if (activeCampus !== 'all') {
    filtered = filtered.filter(c => (c.campuses ?? []).includes(activeCampus));
  }
  return filtered;
}

function renderFilterBar(barId, items, activeValue, dataAttr, allLabel) {
  const bar = document.getElementById(barId);
  if (!bar) return;
  if (items.length <= 1) {
    bar.parentElement?.classList.add('hidden');
    return;
  }
  bar.parentElement?.classList.remove('hidden');
  bar.innerHTML = items.map(val => `
    <button class="filter-chip ${val === activeValue ? 'active' : ''}" ${dataAttr}="${val}">
      ${val === 'all' ? allLabel : val}
    </button>
  `).join('');
  bar.querySelectorAll('.filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute(dataAttr);
      if (dataAttr === 'data-city') activeCity = value;
      if (dataAttr === 'data-campus') activeCampus = value;
      bar.querySelectorAll('.filter-chip').forEach(b => {
        b.classList.toggle('active', b.getAttribute(dataAttr) === value);
      });
      renderShameGrid();
    });
  });
}

function syncLbViewToggle() {
  document.querySelectorAll('.lb-view-btn').forEach(btn => {
    const active = btn.dataset.lbView === lbViewMode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function bindLbViewToggle() {
  const toggle = document.querySelector('.lb-view-toggle');
  if (!toggle || toggle.dataset.bound) return;
  toggle.dataset.bound = '1';
  toggle.querySelectorAll('.lb-view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.lbView;
      if (view !== 'table' && view !== 'grid') return;
      lbViewMode = view;
      localStorage.setItem(LB_VIEW_KEY, lbViewMode);
      syncLbViewToggle();
      renderShameGrid();
    });
  });
  syncLbViewToggle();
}

function renderFilters() {
  renderFilterBar('filter-bar', getLeaderboardCities(), activeCity, 'data-city', 'All Cities');
  renderFilterBar('campus-filter-bar', getLeaderboardCampuses(), activeCampus, 'data-campus', 'All Campuses');
  bindLbViewToggle();

  const search = document.getElementById('company-search');
  if (search && !search.dataset.bound) {
    search.dataset.bound = '1';
    search.addEventListener('input', () => {
      searchQuery = search.value.trim().toLowerCase();
      renderShameGrid();
    });
  }
}

function bindLbExpandButtons(root) {
  root.querySelectorAll('.lb-expand-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.lb-card');
      if (card) {
        const detail = card.querySelector('.lb-card-detail');
        if (!detail) return;
        const open = detail.classList.toggle('hidden');
        btn.setAttribute('aria-expanded', String(!open));
        btn.textContent = open ? 'Details' : 'Hide';
        return;
      }
      const row = btn.closest('tr.lb-row');
      if (!row) return;
      const detail = row.nextElementSibling;
      if (!detail?.classList.contains('lb-row-detail')) return;
      const open = detail.classList.toggle('hidden');
      btn.setAttribute('aria-expanded', String(!open));
      btn.textContent = open ? 'Details' : 'Hide';
    });
  });
}

function renderShameCards(list, companies, maxComplaints) {
  list.className = 'lb-cards';
  list.innerHTML = companies.map((c, i) => {
    const barPct = Math.round((c.complaints / maxComplaints) * 100);
    const heat = c.complaints >= 10 ? 'heat-high' : c.complaints >= 4 ? 'heat-mid' : c.complaints > 0 ? 'heat-low' : 'heat-none';
    const grade = c.bbbRating === 'unrated' ? '—' : c.bbbRating;
    return `
      <article class="lb-card ${rankClass(i)} ${c.lawsuits.length ? 'has-lawsuit' : ''} ${heat}">
        <div class="lb-card-top">
          <div class="lb-rank-badge">${i + 1}</div>
          <div class="lb-card-head">
            <h3 class="lb-card-name">${c.company}</h3>
            <div class="lb-card-meta">
              <span class="lb-city-tag">${c.cities}</span>
              ${c.campuses.length
                ? c.campuses.map(cp => `<span class="lb-campus-tag">${cp}</span>`).join('')
                : ''}
            </div>
          </div>
          <span class="bbb-grade ${bbbGradeClass(c.bbbRating)}" title="BBB rating">${grade}</span>
        </div>
        <div class="lb-complaint-viz">
          <div class="lb-complaint-bar" role="presentation">
            <div class="lb-complaint-fill" style="width:${barPct}%"></div>
          </div>
          <div class="lb-complaint-stat">
            <span class="lb-complaint-num">${c.complaints}</span>
            <span class="lb-complaint-label">BBB complaints</span>
          </div>
        </div>
        ${renderAffiliations(c.affiliations)}
        <div class="lb-card-foot">
          ${c.lawsuits.length
            ? `<span class="lawsuit-pill">⚖️ Litigation on record</span>`
            : `<span class="no-lawsuit-pill">No litigation on record</span>`}
          <button type="button" class="lb-expand-btn" aria-expanded="false">Details</button>
        </div>
        <div class="lb-card-detail hidden">
          <p>${c.notes || 'No additional notes on file.'}</p>
          ${renderFederalCases(c.federalCases)}
          ${c.bbbUrl
            ? `<a class="source-link" href="${c.bbbUrl}" target="_blank" rel="noopener noreferrer">View BBB profile &rarr;</a>`
            : ''}
        </div>
      </article>
    `;
  }).join('');
  bindLbExpandButtons(list);
}

function renderShameTable(list, companies) {
  list.className = 'lb-table-wrap';
  const rows = companies.map((c, i) => {
    const grade = c.bbbRating === 'unrated' ? '—' : c.bbbRating;
    const heat = c.complaints >= 10 ? 'heat-high' : c.complaints >= 4 ? 'heat-mid' : c.complaints > 0 ? 'heat-low' : 'heat-none';
    const campuses = c.campuses.length
      ? c.campuses.map(cp => `<span class="lb-campus-tag lb-campus-tag-sm">${cp}</span>`).join('')
      : '<span class="lb-table-muted">—</span>';
    return `
      <tr class="lb-row ${rankClass(i)} ${c.lawsuits.length ? 'has-lawsuit' : ''} ${heat}">
        <td class="lb-td-rank"><span class="lb-rank-badge">${i + 1}</span></td>
        <td class="lb-td-company"><span class="lb-table-company">${c.company}</span></td>
        <td class="lb-td-city">${c.cities}</td>
        <td class="lb-td-campus"><div class="lb-table-tags">${campuses}</div></td>
        <td class="lb-td-complaints"><span class="lb-table-complaints">${c.complaints}</span></td>
        <td class="lb-td-grade"><span class="bbb-grade ${bbbGradeClass(c.bbbRating)}">${grade}</span></td>
        <td class="lb-td-affiliated">${renderAffiliationsTable(c.affiliations)}</td>
        <td class="lb-td-litigation">
          ${c.lawsuits.length
            ? `<span class="lawsuit-pill">⚖️ Yes</span>`
            : `<span class="lb-table-muted">No</span>`}
        </td>
        <td class="lb-td-actions">
          <button type="button" class="lb-expand-btn" aria-expanded="false">Details</button>
          ${c.bbbUrl
            ? `<a class="source-link lb-table-bbb" href="${c.bbbUrl}" target="_blank" rel="noopener noreferrer">BBB</a>`
            : ''}
        </td>
      </tr>
      <tr class="lb-row-detail hidden">
        <td colspan="9">
          <p>${c.notes || 'No additional notes on file.'}</p>
          ${c.lawsuits.length ? `<p class="lb-table-lawsuit">${c.lawsuits.join(' · ')}</p>` : ''}
          ${renderFederalCases(c.federalCases)}
        </td>
      </tr>
    `;
  }).join('');

  list.innerHTML = `
    <table class="lb-table">
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">Company</th>
          <th scope="col">City</th>
          <th scope="col">Campus</th>
          <th scope="col">BBB complaints</th>
          <th scope="col">BBB grade</th>
          <th scope="col">Affiliated</th>
          <th scope="col">Litigation</th>
          <th scope="col"><span class="sr-only">Actions</span></th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
  bindLbExpandButtons(list);
}

function renderShameGrid() {
  const list = document.getElementById('shame-grid');
  const summary = document.getElementById('lb-summary');
  const dataset = getDataset(currentState);
  if (!list || !dataset) return;

  let companies = aggregateByCompany(filterLeaderboardEntries(dataset.leaderboard));

  if (searchQuery) {
    companies = companies.filter(c =>
      c.company.toLowerCase().includes(searchQuery)
      || (c.affiliations ?? []).some(a => a.name.toLowerCase().includes(searchQuery))
    );
  }

  syncLbViewToggle();

  if (!companies.length) {
    if (summary) summary.classList.add('hidden');
    list.className = 'lb-empty-wrap';
    list.innerHTML = `<p class="leaderboard-empty">No results${searchQuery ? ` for "${searchQuery}"` : ''}.</p>`;
    return;
  }

  const maxComplaints = Math.max(...companies.map(c => c.complaints), 1);
  const totalComplaints = companies.reduce((s, c) => s + c.complaints, 0);

  if (summary) {
    summary.classList.remove('hidden');
    summary.innerHTML = `
      <div class="lb-summary-item"><span class="lb-summary-num">${companies.length}</span><span class="lb-summary-label">companies shown</span></div>
      <div class="lb-summary-item"><span class="lb-summary-num">${totalComplaints}</span><span class="lb-summary-label">BBB complaints</span></div>
      <div class="lb-summary-item"><span class="lb-summary-num">${companies.filter(c => c.bbbRating === 'F').length}</span><span class="lb-summary-label">F-rated</span></div>
    `;
  }

  if (lbViewMode === 'table') {
    renderShameTable(list, companies);
  } else {
    renderShameCards(list, companies, maxComplaints);
  }
}

// ── Complaint trend chart ─────────────────────────────────────
function renderChart() {
  const chart = document.getElementById('chart');
  const max = Math.max(...complaintTrends.map(d => d.complaints));
  chart.innerHTML = `
    <div class="chart-bars">
      ${complaintTrends.map(d => `
        <div class="chart-bar-wrap" title="${d.month}: ${d.complaints}">
          <div class="chart-bar" style="height:${(d.complaints / max) * 100}%"></div>
          <span class="chart-bar-label">${d.month}</span>
        </div>
      `).join('')}
    </div>
    <div class="chart-title">Monthly complaint volume — Kentucky (aggregated)</div>
  `;

  const cityEl = document.getElementById('city-breakdown');
  const cityMax = Math.max(...kyCityData.map(d => d.complaints));
  cityEl.innerHTML = kyCityData.map(d => `
    <div class="city-row">
      <div class="city-info">
        <span class="city-name">${d.city}</span>
        <span class="city-sub">${d.university !== '—' ? d.university + ' · ' : ''}${d.perCapita}/100k</span>
      </div>
      <div class="city-bar-wrap">
        <span class="city-count">${d.complaints}</span>
        <div class="city-bar-bg">
          <div class="city-bar-fill" style="width:${(d.complaints / cityMax) * 100}%"></div>
        </div>
      </div>
    </div>
  `).join('');
}

// ── Rights accordion ──────────────────────────────────────────
function renderAccordion(rights = getDataset('KY')?.rightsData ?? []) {
  const accordion = document.getElementById('accordion');
  if (!accordion) return;
  accordion.innerHTML = rights.map((item, i) => `
    <div class="accordion-item ${i === 0 ? 'open' : ''}" id="acc-${item.id}">
      <button class="accordion-btn" aria-expanded="${i === 0}">
        <span>${item.icon} ${item.title}</span>
        <span class="accordion-icon">+</span>
      </button>
      <div class="accordion-content">
        <div class="accordion-body">${item.content}</div>
      </div>
    </div>
  `).join('');

  accordion.querySelectorAll('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');
      accordion.querySelectorAll('.accordion-item').forEach(el => {
        el.classList.remove('open');
        el.querySelector('.accordion-btn').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// ── Notable cases ─────────────────────────────────────────────
function renderCases() {
  document.getElementById('cases-grid').innerHTML = notableCases.map(c => `
    <div class="case-card">
      <span class="case-type ${c.type}">${c.type}</span>
      <h3>${c.title}</h3>
      <p class="case-subtitle">${c.subtitle}</p>
      <p class="case-description">${c.description}</p>
      <div class="case-footer">
        <div class="case-status">${c.status}</div>
        ${c.url ? `<a class="case-link" href="${c.url}" target="_blank" rel="noopener noreferrer">Court record →</a>` : ''}
      </div>
    </div>
  `).join('');
}

// ── Hash routing ──────────────────────────────────────────────
window.addEventListener('hashchange', () => {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'issue') { setView('issue'); return; }
  const code = getHashState();
  if (code) setView(code);
  else if (!hash) setView('map');
});

// ── National Leaderboard ──────────────────────────────────────
// Aggregates every state's leaderboard into one ranked list. Each
// row is a single physical operator (no cross-state merging of
// same-name companies — different states often have different legal
// entities). Source of truth is stateDatasets — no copying.
let nationalPage = 1;
let nationalPageSize = 10;

function getNationalEntries() {
  const all = [];
  for (const [stateCode, dataset] of Object.entries(stateDatasets)) {
    if (!dataset.leaderboard?.length) continue;
    for (const entry of dataset.leaderboard) {
      all.push({
        stateCode,
        company: entry.towingCompany,
        city: entry.city,
        complaints: entry.complaints || 0,
        bbbRating: entry.bbbRating ?? 'unrated',
        bbbUrl: entry.bbbUrl,
        lawsuitFiled: !!entry.lawsuitFiled,
        federalCases: entry.federalCases ?? [],
      });
    }
  }
  // Sort: complaints desc, then federal cases desc, then state code asc
  return all.sort((a, b) => {
    if (b.complaints !== a.complaints) return b.complaints - a.complaints;
    if (b.federalCases.length !== a.federalCases.length) {
      return b.federalCases.length - a.federalCases.length;
    }
    return a.stateCode.localeCompare(b.stateCode);
  });
}

function renderNationalLeaderboard() {
  const list = document.getElementById('national-leaderboard-list');
  if (!list) return;

  const entries = getNationalEntries();
  const totalPages = Math.max(1, Math.ceil(entries.length / nationalPageSize));
  if (nationalPage > totalPages) nationalPage = totalPages;
  const start = (nationalPage - 1) * nationalPageSize;
  const slice = entries.slice(start, start + nationalPageSize);

  list.innerHTML = `
    <div class="national-lb-header">
      <span class="nlb-rank">#</span>
      <span class="nlb-company">Company</span>
      <span class="nlb-state">State</span>
      <span class="nlb-city">City</span>
      <span class="nlb-rating">BBB</span>
      <span class="nlb-num">Complaints</span>
      <span class="nlb-flags">Flags</span>
    </div>
    ${slice.map((e, i) => {
      const rank = start + i + 1;
      const stateName = stateMap[e.stateCode]?.name ?? e.stateCode;
      const flags = [];
      if (e.lawsuitFiled) flags.push('<span class="lawsuit-pill">⚖️ Lit</span>');
      if (e.federalCases.length) flags.push(`<span class="fed-pill" title="${e.federalCases.length} federal case(s) on record">🏛️ Fed</span>`);
      return `
        <div class="national-lb-row" data-state="${e.stateCode}" data-bbb="${e.bbbUrl ?? ''}">
          <span class="nlb-rank"><span class="nlb-rank-badge">${rank}</span></span>
          <span class="nlb-company">
            ${e.bbbUrl
              ? `<a href="${e.bbbUrl}" target="_blank" rel="noopener noreferrer">${e.company}</a>`
              : `<strong>${e.company}</strong>`}
          </span>
          <span class="nlb-state">
            <a href="#${e.stateCode.toLowerCase()}" class="nlb-state-link" title="${stateName}">${e.stateCode}</a>
          </span>
          <span class="nlb-city">${e.city}</span>
          <span class="nlb-rating"><span class="nlb-rating-badge rating-${e.bbbRating.replace(/[^a-z0-9]/gi, '').toLowerCase() || 'unrated'}">${e.bbbRating}</span></span>
          <span class="nlb-num">${e.complaints}</span>
          <span class="nlb-flags">${flags.join(' ') || '<span class="nlb-flag-empty">—</span>'}</span>
        </div>
      `;
    }).join('')}
  `;

  // Pagination control
  const pag = document.getElementById('national-pagination');
  if (pag) {
    pag.innerHTML = `
      <button class="pag-btn" data-page="prev" ${nationalPage === 1 ? 'disabled' : ''}>← Prev</button>
      <span class="pag-info">Page ${nationalPage} of ${totalPages} · ${entries.length} operators total</span>
      <button class="pag-btn" data-page="next" ${nationalPage === totalPages ? 'disabled' : ''}>Next →</button>
    `;
    pag.querySelectorAll('.pag-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const dir = btn.dataset.page;
        if (dir === 'prev' && nationalPage > 1) nationalPage--;
        else if (dir === 'next' && nationalPage < totalPages) nationalPage++;
        renderNationalLeaderboard();
      });
    });
  }
}

// Page-size selector
document.getElementById('national-page-size')?.addEventListener('change', (e) => {
  nationalPageSize = parseInt(e.target.value, 10) || 10;
  nationalPage = 1;
  renderNationalLeaderboard();
});

// ── Init ──────────────────────────────────────────────────────
renderNav();
renderStats();
renderMap();
renderChart();
renderCases();
renderNationalLeaderboard();

// Restore view from hash on load
const initHash = window.location.hash.replace('#', '').toLowerCase();
if (initHash === 'issue') {
  setView('issue');
} else {
  const initialState = getHashState();
  if (initialState) setView(initialState);
  else document.getElementById('state-detail').classList.add('hidden');
}
