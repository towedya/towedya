// ── State Registry ───────────────────────────────────────────
export const stateRegistry = [
  { code: 'AK', name: 'Alaska',          status: 'coming-soon' },
  { code: 'AL', name: 'Alabama',         status: 'coming-soon' },
  { code: 'AR', name: 'Arkansas',        status: 'coming-soon' },
  { code: 'AZ', name: 'Arizona',         status: 'tracking', note: 'Phoenix HOA-contracted towing patterns flagged in consumer databases.' },
  { code: 'CA', name: 'California',      status: 'tracking', note: 'LA and Bay Area have significant predatory towing complaint volume in CFPB data.' },
  { code: 'CO', name: 'Colorado',        status: 'tracking', note: 'Denver metro reports high complaint density in municipal open data.' },
  { code: 'CT', name: 'Connecticut',     status: 'coming-soon' },
  { code: 'DC', name: 'Washington D.C.', status: 'tracking', note: 'D.C. has documented issues with permit parking enforcement and private-lot towing.' },
  { code: 'DE', name: 'Delaware',        status: 'coming-soon' },
  { code: 'FL', name: 'Florida',         status: 'tracking', note: 'Miami and Orlando flagged for aggressive student-area and tourist-area enforcement.' },
  { code: 'GA', name: 'Georgia',         status: 'tracking', note: 'Atlanta metro has active consumer complaints on file with the GA AG.' },
  { code: 'HI', name: 'Hawaii',          status: 'coming-soon' },
  { code: 'IA', name: 'Iowa',            status: 'coming-soon' },
  { code: 'ID', name: 'Idaho',           status: 'coming-soon' },
  { code: 'IL', name: 'Illinois',        status: 'tracking', note: 'Chicago has documented nonconsensual towing ordinance violations on public record.' },
  { code: 'IN', name: 'Indiana',         status: 'partial', region: 'University Markets', outOfScope: 'Coverage concentrates on IU and Purdue university markets — 7 of 12 IN public university cities have no BBB-listed in-city tow operator' },
  { code: 'KS', name: 'Kansas',          status: 'coming-soon' },
  { code: 'KY', name: 'Kentucky',        status: 'partial', region: 'University Markets', outOfScope: 'Coverage concentrates on the 8 KY public 4-year university markets' },
  { code: 'LA', name: 'Louisiana',       status: 'coming-soon' },
  { code: 'MA', name: 'Massachusetts',   status: 'tracking', note: 'Boston student housing enforcement and towing controversies well-documented.' },
  { code: 'MD', name: 'Maryland',        status: 'coming-soon' },
  { code: 'ME', name: 'Maine',           status: 'coming-soon' },
  { code: 'MI', name: 'Michigan',        status: 'partial',  region: 'University Markets', outOfScope: '12 of 15 MI public universities — no BBB-listed in-city tow operators yet (incl. Detroit, Ann Arbor, East Lansing)' },
  { code: 'MN', name: 'Minnesota',       status: 'coming-soon' },
  { code: 'MO', name: 'Missouri',        status: 'partial',  region: 'University Markets', outOfScope: 'Outside Columbia, Springfield, KC, St. Louis not included' },
  { code: 'MS', name: 'Mississippi',     status: 'coming-soon' },
  { code: 'MT', name: 'Montana',         status: 'coming-soon' },
  { code: 'NC', name: 'North Carolina',  status: 'coming-soon' },
  { code: 'ND', name: 'North Dakota',    status: 'coming-soon' },
  { code: 'NE', name: 'Nebraska',        status: 'coming-soon' },
  { code: 'NH', name: 'New Hampshire',   status: 'coming-soon' },
  { code: 'NJ', name: 'New Jersey',      status: 'coming-soon' },
  { code: 'NM', name: 'New Mexico',      status: 'coming-soon' },
  { code: 'NV', name: 'Nevada',          status: 'tracking', note: 'Las Vegas resort-area and strip towing complaints documented in BBB and CFPB.' },
  { code: 'NY', name: 'New York',        status: 'tracking', note: 'NYC has a dedicated towing oversight program with public complaint data available.' },
  { code: 'OH', name: 'Ohio',            status: 'partial', region: 'University Markets', outOfScope: 'Coverage concentrates on the 13 OH public 4-year university markets — 6 use nearest-metro operators' },
  { code: 'OK', name: 'Oklahoma',        status: 'coming-soon' },
  { code: 'OR', name: 'Oregon',          status: 'coming-soon' },
  { code: 'PA', name: 'Pennsylvania',    status: 'coming-soon' },
  { code: 'RI', name: 'Rhode Island',    status: 'coming-soon' },
  { code: 'SC', name: 'South Carolina',  status: 'coming-soon' },
  { code: 'SD', name: 'South Dakota',    status: 'coming-soon' },
  { code: 'TN', name: 'Tennessee',       status: 'partial',  region: 'University Markets', outOfScope: '2 of 9 TN public universities — Murfreesboro (MTSU) and Johnson City (ETSU) have no BBB-listed in-city tow operators' },
  { code: 'TX', name: 'Texas',           status: 'partial',  region: 'Rio Grande Valley', outOfScope: 'Houston/Dallas not included' },
  { code: 'UT', name: 'Utah',            status: 'coming-soon' },
  { code: 'VA', name: 'Virginia',        status: 'coming-soon' },
  { code: 'VT', name: 'Vermont',         status: 'coming-soon' },
  { code: 'WA', name: 'Washington',      status: 'tracking', note: 'Seattle has active consumer towing oversight and public complaint records.' },
  { code: 'WI', name: 'Wisconsin',       status: 'coming-soon' },
  { code: 'WV', name: 'West Virginia',   status: 'coming-soon' },
  { code: 'WY', name: 'Wyoming',         status: 'coming-soon' },
];

// ── Data Sources ──────────────────────────────────────────────
export const dataSources = [
  {
    id: 'bbb',
    name: 'Better Business Bureau',
    icon: '📋',
    description: 'Primary source for complaint counts, ratings, and resolution status. All leaderboard numbers are pulled directly from BBB via API.',
    dataProvided: 'Complaint counts, BBB rating (A+ to F), resolution status, customer reviews',
    status: 'active',
    url: 'https://www.bbb.org/search',
  },
  {
    id: 'courtlistener',
    name: 'CourtListener / RECAP',
    icon: '⚖️',
    description: 'Free federal court record archive. Searched via REST API for federal lawsuits naming each towing operator on the leaderboard. Click Details on any company to see federal cases on file.',
    dataProvided: 'Federal lawsuit filings, case numbers, suit nature, filing/termination dates',
    status: 'active',
    url: 'https://www.courtlistener.com/',
  },
  {
    id: 'ky-courts',
    name: 'KYeCourts',
    icon: '🔵',
    description: 'Kentucky state court records. Used to verify case numbers for state-level lawsuits — including Jefferson Circuit Court filings.',
    dataProvided: 'State case filings, judgments, circuit court records',
    status: 'active',
    url: 'https://kycourts.gov',
  },
  {
    id: 'cfpb',
    name: 'CFPB Complaint Database',
    icon: '🏛️',
    description: 'Federal complaint database covering financial products. Towing companies are not regulated by CFPB — this source tracks complaints where towing is mentioned in auto-loan or repossession narratives only.',
    dataProvided: 'Complaint narratives referencing towing (indirect — financial products only)',
    status: 'limited',
    url: 'https://consumerfinance.gov/data-research/consumer-complaints/',
  },
  {
    id: 'state-licensing',
    name: 'State Licensing & KYTC',
    icon: '🪪',
    description: 'Kentucky Transportation Cabinet rate sheets and licensing records. Pipeline in progress via public records requests.',
    dataProvided: 'License status, filed rate sheets, compliance records',
    status: 'coming-soon',
    url: 'https://drive.ky.gov',
  },
  {
    id: 'state-ag',
    name: 'KY Attorney General',
    icon: '📜',
    description: 'Consumer complaints filed with the Kentucky AG\'s Consumer Protection Division. Accessible via public records request.',
    dataProvided: 'Complaint volumes, enforcement actions, consent decrees',
    status: 'coming-soon',
    url: 'https://www.ag.ky.gov',
  },
  {
    id: 'fmcsa',
    name: 'FMCSA SaferWeb',
    icon: '🚛',
    description: 'Federal Motor Carrier Safety Administration carrier lookup. Useful for verifying towing company registration status and safety violations.',
    dataProvided: 'Carrier registration, safety ratings, inspection history, violations',
    status: 'coming-soon',
    url: 'https://ai.fmcsa.dot.gov/SMS/',
  },
];

// ── Shared data sources (states may add their own in stateDatasets) ──
const baseDataSources = dataSources;

// ── KY Dispute Leaderboard — BBB complaint counts, verified via BBB API June 2026 ──
const kyLeaderboard = [
  {
    id: 1,
    city: 'Lexington',
    state: 'KY',
    towingCompany: 'Metro Towing LLC',
    complaints: 21,
    bbbRating: 'B+',
    avgFee: null,
    lawsuitFiled: true,
    lawsuitStatus: 'Federal FLSA labor case: Lanham v. Metro Towing, LLC (E.D. KY, 2013) — terminated 2014',
    notes: 'BBB rating: B+. Accredited. Complaints describe enforcement near UK campus, rental car disputes, and confusing signage at commercial properties.',
    bbbUrl: 'https://www.bbb.org/us/ky/lexington/profile/towing-company/metro-towing-0402-4000455',
    federalCases: [
      {
        caseName: 'Lanham v. Metro Towing, LLC',
        court: 'District Court, E.D. Kentucky',
        dateFiled: '2013-06-18',
        dateTerminated: '2014-10-27',
        nature: 'Fair Labor Standards Act',
        url: 'https://www.courtlistener.com/docket/5095040/lanham-v-metro-towing-llc/',
      },
    ],
    source: 'BBB + CourtListener — verified June 2026',
    campuses: ['UK'],
    affiliations: [
      { name: 'UK campus area commercial lots', type: 'area', evidence: 'bbb-complaint', campus: 'UK', status: 'reported' },
    ],
    tags: ['university'],
  },
  {
    id: 7,
    city: 'Louisville',
    state: 'KY',
    towingCompany: "Pinky’s Towing LLC",
    complaints: 13,
    bbbRating: 'F',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: F. Not accredited. 13 complaints on file; failed to respond to 4. Reviews cite aggressive apartment-complex towing and cash-only demands near student housing.',
    bbbUrl: 'https://www.bbb.org/us/ky/louisville/profile/towing-company/pinkys-towing-llc-0402-235915785',
    source: 'BBB — verified June 2026',
    campuses: ['UofL'],
    affiliations: [
      { name: 'Louisville apartment complexes (multiple)', type: 'property', evidence: 'bbb-review', campus: 'UofL', status: 'reported', note: 'BBB reviews cite off-street complex enforcement — confirm per property via signage' },
    ],
    tags: ['university'],
  },
  {
    id: 2,
    city: 'Louisville',
    state: 'KY',
    towingCompany: "Dave's Towing Service",
    complaints: 8,
    bbbRating: 'A-',
    avgFee: null,
    lawsuitFiled: true,
    lawsuitStatus: "Class action certified — O'Loughlin et al. v. Dave's Towing, No. 17-CI-5454",
    notes: "BBB rating: A-. 8 complaints on file. Certified class action in Jefferson Circuit Court covering June 2012–November 2021. Violations: towing without proper authorization, refusing credit card payments, failing to notify law enforcement.",
    bbbUrl: 'https://www.bbb.org/us/ky/louisville/profile/towing-company/daves-towing-service-storage-0402-6006978',
    source: 'BBB — verified June 2026',
    campuses: ['UofL'],
    affiliations: [
      { name: 'Jefferson County private parking facilities', type: 'area', evidence: 'court', campus: 'UofL', status: 'verified', note: 'Class action covers Louisville-area nonconsensual tows 2012–2021' },
    ],
    tags: ['class-action', 'university'],
  },
  {
    id: 3,
    city: 'Lexington',
    state: 'KY',
    towingCompany: 'A-1 Winchester Towing & Repair',
    complaints: 5,
    bbbRating: 'A',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A. 9 customer reviews on file. Serves Winchester and Lexington metro.',
    bbbUrl: 'https://www.bbb.org/us/ky/lexington/profile/towing-company/a-1-winchester-towing-repair-0402-235910506',
    source: 'BBB — verified June 2026',
    campuses: ['UK'],
    tags: [],
  },
  {
    id: 4,
    city: 'Bowling Green',
    state: 'KY',
    towingCompany: 'Fountain Square Towing',
    complaints: 4,
    bbbRating: 'F',
    avgFee: null,
    lawsuitFiled: true,
    lawsuitStatus: 'Active — suing City of Bowling Green over fee cap ordinance BG2026-3',
    notes: 'BBB rating: F. Not accredited. Company owned by former city commissioner. City passed unanimous ordinance capping tow fee at $125 — company sued claiming unconstitutional. Federal claims dismissed; state claims pending in Warren Circuit Court.',
    bbbUrl: 'https://www.bbb.org/us/ky/bowling-green/profile/towing-company/fountain-square-towing--0402-235915008',
    federalCases: [
      {
        caseName: 'Fountain Square Towing and Recovery, LLC v. City of Bowling Green, Kentucky',
        court: 'District Court, W.D. Kentucky',
        dateFiled: '2026-03-04',
        dateTerminated: null,
        nature: 'Civil rights / constitutional — challenging BG2026-3 fee cap',
        url: 'https://www.courtlistener.com/docket/72362440/fountain-square-towing-and-recovery-llc-v-city-of-bowling-green-kentucky/',
      },
    ],
    source: 'BBB + CourtListener — verified June 2026',
    campuses: ['WKU'],
    affiliations: [
      { name: 'Bowling Green private lots (city-wide)', type: 'area', evidence: 'court', campus: 'WKU', status: 'verified', note: 'Municipal fee-cap dispute confirms active private-property towing in BG' },
    ],
    tags: ['lawsuit', 'political-connections', 'university'],
  },
  {
    id: 8,
    city: 'Louisville',
    state: 'KY',
    towingCompany: 'Curtis Roadside, LLC',
    complaints: 3,
    bbbRating: 'unrated',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: unrated. 3 complaints on file. Also operates as Curtis Roadside and Towing with multiple Louisville locations.',
    bbbUrl: 'https://www.bbb.org/us/ky/louisville/profile/towing-company/curtis-roadside-llc-0402-159165928',
    source: 'BBB — verified June 2026',
    campuses: ['UofL'],
    tags: [],
  },
  {
    id: 5,
    city: 'Louisville',
    state: 'KY',
    towingCompany: 'A & G Towing & Recovery LLC',
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. 1 complaint on file alleging driver conduct. Towing and repo services across Kentucky and southern Indiana.',
    bbbUrl: 'https://www.bbb.org/us/ky/louisville/profile/towing-company/a-g-towing-recovery-llc-0402-159146342',
    source: 'BBB — verified June 2026',
    campuses: ['UofL'],
    tags: [],
  },
  {
    id: 9,
    city: 'Louisville',
    state: 'KY',
    towingCompany: 'Jet Towing LLC',
    complaints: 0,
    bbbRating: 'unrated',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: unrated. No formal complaints in the 3-year window. Customer reviews on file. Two Louisville-area locations.',
    bbbUrl: 'https://www.bbb.org/us/ky/louisville/profile/towing-company/jet-towing-llc-0402-159155632',
    source: 'BBB — verified June 2026',
    campuses: ['UofL'],
    tags: [],
  },
  {
    id: 6,
    city: 'Bowling Green',
    state: 'KY',
    towingCompany: "Burton's Towing",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/ky/bowling-green/profile/towing-company/burtons-towing-0402-159153093',
    source: 'BBB — verified June 2026',
    campuses: ['WKU'],
    tags: [],
  },
  // ── Added June 2026 via discover-bbb.js: regional operators near
  //    EKU (Richmond), NKU (Highland Heights), Murray State, Morehead
  //    State, and Kentucky State (Frankfort). These are the nearest
  //    BBB-listed primary towing operators — the named cities themselves
  //    have no BBB-listed towing companies.
  {
    id: 10,
    city: 'Nicholasville',
    state: 'KY',
    towingCompany: "David's Towing & Recovery LLC",
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. Nearest BBB-listed primary towing operator to EKU (Richmond) and Kentucky State (Frankfort). 1 complaint and 3 customer reviews on file.',
    bbbUrl: 'https://www.bbb.org/us/ky/nicholasville/profile/towing-company/davids-towing-recovery-llc-0402-90007334',
    source: 'BBB — verified June 2026',
    campuses: ['EKU', 'Kentucky State'],
    tags: ['university'],
  },
  {
    id: 11,
    city: 'Newport',
    state: 'KY',
    towingCompany: "Fender's Wrecker Service, Inc.",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. Nearest BBB-listed primary towing operator to NKU (Highland Heights). No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/ky/newport/profile/towing-company/fenders-wrecker-service-inc-0292-16000343',
    source: 'BBB — verified June 2026',
    campuses: ['NKU'],
    tags: ['university'],
  },
  {
    id: 12,
    city: 'Princeton',
    state: 'KY',
    towingCompany: 'Wallace Towing & Recovery LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. Nearest BBB-listed primary towing operator to Murray State University. No complaints; 1 customer review.',
    bbbUrl: 'https://www.bbb.org/us/ky/princeton/profile/towing-company/wallace-towing-recovery-llc-0402-159156107',
    source: 'BBB — verified June 2026',
    campuses: ['Murray State'],
    tags: ['university'],
  },
  {
    id: 13,
    city: 'Grayson',
    state: 'KY',
    towingCompany: "Wolfe's Wrecker Service",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. Nearest BBB-listed primary towing operator to Morehead State University. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/ky/grayson/profile/towing-company/wolfes-wrecker-service-0402-235918111',
    source: 'BBB — verified June 2026',
    campuses: ['Morehead State'],
    tags: ['university'],
  },
  {
    id: 14,
    city: 'Louisa',
    state: 'KY',
    towingCompany: 'Lemaster Towing and Recovery',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. Eastern KY operator serving the Morehead State University region. No complaints; 1 customer review.',
    bbbUrl: 'https://www.bbb.org/us/ky/louisa/profile/towing-company/lemaster-towing-and-recovery-0402-235921235',
    source: 'BBB — verified June 2026',
    campuses: ['Morehead State'],
    tags: ['university'],
  },
];

// ── TX Rio Grande Valley Leaderboard — BBB profiles, verified June 2026 ──
const txRgvLeaderboard = [
  {
    id: 101,
    city: 'Edinburg',
    state: 'TX',
    region: 'Rio Grande Valley',
    towingCompany: "JJ's Towing & Recovery",
    complaints: 4,
    bbbRating: 'F',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: F. Not accredited. 4 complaints on file; failed to respond to 2. Serves Edinburg and greater Hidalgo County.',
    bbbUrl: 'https://www.bbb.org/us/tx/edinburg/profile/towing-company/jjs-towing-recovery-0915-90065537',
    source: 'BBB — verified June 2026',
    campuses: ['UTRGV-Edinburg'],
    affiliations: [],
    tags: ['university'],
  },
  {
    id: 102,
    city: 'Harlingen',
    state: 'TX',
    region: 'Rio Grande Valley',
    towingCompany: 'Capital Towing LLC',
    complaints: 3,
    bbbRating: 'F',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: F. Not accredited. 3 complaints on file; failed to respond to 2. Reviews cite rude office staff and failure to address customer issues.',
    bbbUrl: 'https://www.bbb.org/us/tx/harlingen/profile/towing-company/capital-towing-llc-0915-90053369',
    source: 'BBB — verified June 2026',
    campuses: ['UTRGV-Harlingen', 'STC'],
    tags: ['university'],
  },
  {
    id: 103,
    city: 'McAllen',
    state: 'TX',
    region: 'Rio Grande Valley',
    towingCompany: 'Rrrapid Towing',
    complaints: 0,
    bbbRating: 'unrated',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: unrated. Not accredited. No complaints on file. BBB file opened July 2022.',
    bbbUrl: 'https://www.bbb.org/us/tx/mcallen/profile/towing-company/rrrapid-towing-0915-90066358',
    source: 'BBB — verified June 2026',
    campuses: ['UTRGV-McAllen', 'STC'],
    tags: ['university'],
  },
  {
    id: 104,
    city: 'Harlingen',
    state: 'TX',
    region: 'Rio Grande Valley',
    towingCompany: '77 Towing',
    complaints: 0,
    bbbRating: 'unrated',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: unrated. Not accredited. No complaints on file. BBB file open since 2009.',
    bbbUrl: 'https://www.bbb.org/us/tx/harlingen/profile/towing-company/77-towing-0915-90008581',
    source: 'BBB — verified June 2026',
    campuses: ['UTRGV-Harlingen'],
    tags: [],
  },
  {
    id: 105,
    city: 'Pharr',
    state: 'TX',
    region: 'Rio Grande Valley',
    towingCompany: "Ventura's Towing Service, Ltd",
    complaints: 0,
    bbbRating: 'unrated',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: unrated. Not accredited. Operates in Pharr and McAllen. Customer reviews on file; no formal BBB complaints in the 3-year window.',
    bbbUrl: 'https://www.bbb.org/us/tx/pharr/profile/towing-company/venturas-towing-service-ltd-0915-90029119',
    source: 'BBB — verified June 2026',
    campuses: ['UTRGV-McAllen', 'UTRGV-Pharr'],
    tags: ['university'],
  },
  {
    id: 106,
    city: 'San Benito',
    state: 'TX',
    region: 'Rio Grande Valley',
    towingCompany: "Joe's Wrecker",
    complaints: 0,
    bbbRating: 'unrated',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: unrated. Not accredited. No complaints on file. Also provides minor auto repair services.',
    bbbUrl: 'https://www.bbb.org/us/tx/san-benito/profile/towing-company/joes-wrecker-0915-58002582',
    source: 'BBB — verified June 2026',
    campuses: ['UTRGV-Brownsville'],
    tags: [],
  },
  {
    id: 107,
    city: 'Donna',
    state: 'TX',
    region: 'Rio Grande Valley',
    towingCompany: 'Coronado Wrecking Storage,Used Parts Service & Auto Rescue',
    complaints: 0,
    bbbRating: 'unrated',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: unrated. Family-owned since 1991. No complaints on file. Provides flatbed towing and vehicle storage in western Hidalgo County.',
    bbbUrl: 'https://www.bbb.org/us/tx/donna/profile/towing-company/coronado-wrecking-storageused-parts-service-auto-rescue-0915-72000256',
    source: 'BBB — verified June 2026',
    campuses: ['UTRGV-Edinburg'],
    tags: [],
  },
  {
    id: 108,
    city: 'Harlingen',
    state: 'TX',
    region: 'Rio Grande Valley',
    towingCompany: 'LONE STAR RECOVERY',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Not accredited. No complaints on file. BBB file open since 2008. Serves Harlingen and Cameron County.',
    bbbUrl: 'https://www.bbb.org/us/tx/harlingen/profile/towing-company/lone-star-recovery-0915-90005299',
    source: 'BBB — verified June 2026',
    campuses: ['UTRGV-Harlingen', 'STC'],
    tags: [],
  },
];

// ── MO University Markets Leaderboard — BBB profiles, verified June 2026 ──
// Covers Columbia (Mizzou), Springfield (Missouri State), Kansas City (UMKC),
// and St. Louis (UMSL). BBB-accredited operators dominate these markets;
// apartment-contracted and city-impound operators often don't file with BBB.
const moLeaderboard = [
  {
    id: 201,
    city: 'St. Louis',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'Ninth Street Towing & Storage Inc',
    complaints: 2,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited since 2016. Cash-only, no refunds policy noted on BBB profile. 2 complaints on file in the 3-year window; 2 customer reviews.',
    bbbUrl: 'https://www.bbb.org/us/mo/saint-louis/profile/towing-company/ninth-street-towing-storage-inc-0734-310480699',
    source: 'BBB — verified June 2026',
    campuses: ['UMSL', 'SLU'],
    tags: ['university'],
  },
  {
    id: 202,
    city: 'Columbia',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'All Star Automotive East',
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited since 2011. Auto repair shop that also offers towing — one of the few BBB-listed towing operators in Columbia. 1 complaint on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/columbia/profile/auto-repair/all-star-automotive-east-0734-310045570',
    source: 'BBB — verified June 2026',
    campuses: ['Mizzou'],
    tags: ['university'],
  },
  {
    id: 203,
    city: 'Springfield',
    state: 'MO',
    region: 'University Markets',
    towingCompany: "Terry's Auto Service & Towing",
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited since 2024. Full-service auto + towing operator — one of three BBB-listed towing providers in Springfield. 1 complaint on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/springfield/profile/auto-repair/terrys-auto-service-towing-0734-10876',
    source: 'BBB — verified June 2026',
    campuses: ['Missouri State'],
    tags: ['university'],
  },
  {
    id: 204,
    city: 'St. Louis',
    state: 'MO',
    region: 'University Markets',
    towingCompany: "Greenlee's Mobile Car Care",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited since 2025. No complaints on file; 7 customer reviews.',
    bbbUrl: 'https://www.bbb.org/us/mo/saint-louis/profile/towing-company/greenlees-mobile-car-care-0734-1000050660',
    source: 'BBB — verified June 2026',
    campuses: ['UMSL', 'SLU'],
    tags: ['university'],
  },
  {
    id: 205,
    city: 'Kansas City',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'S.K. Towing Services LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited since 2022. Founded 2021. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/kansas-city/profile/towing-company/sk-towing-services-llc-0714-1000047808',
    source: 'BBB — verified June 2026',
    campuses: ['UMKC'],
    tags: ['university'],
  },
  {
    id: 206,
    city: 'Kansas City',
    state: 'MO',
    region: 'University Markets',
    towingCompany: "Cheko's Towing LLC",
    complaints: 0,
    bbbRating: 'A',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A. Accredited since 2025. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/kansas-city/profile/roadside-assistance/chekos-towing-llc-0714-1000072287',
    source: 'BBB — verified June 2026',
    campuses: ['UMKC'],
    tags: ['university'],
  },
  {
    id: 207,
    city: 'St. Louis',
    state: 'MO',
    region: 'University Markets',
    towingCompany: "Harsley's All Times Towing Inc",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited since 2026. 30 years in operation. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/saint-louis/profile/towing-company/harsleys-all-times-towing-inc-0734-110212145',
    source: 'BBB — verified June 2026',
    campuses: ['UMSL', 'SLU'],
    tags: [],
  },
  {
    id: 208,
    city: 'St. Louis',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'AAATLAS Towing and Auto Transport',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited since 2025. 24/7 operation; locally owned. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/saint-louis/profile/towing-company/aaatlas-towing-and-auto-transport-0734-310604005',
    source: 'BBB — verified June 2026',
    campuses: ['UMSL', 'SLU'],
    tags: [],
  },
  // ── Added June 2026 via discover-bbb.js --strict --primary ──
  {
    id: 209,
    city: 'Springfield',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'RPM Recovery',
    complaints: 6,
    bbbRating: 'C-',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: C-. Not accredited. 6 complaints and 5 customer reviews on file — among the lowest-rated towing operators in the Springfield market.',
    bbbUrl: 'https://www.bbb.org/us/mo/springfield/profile/towing-company/rpm-recovery-0734-45269',
    source: 'BBB — verified June 2026',
    campuses: ['Missouri State'],
    tags: ['university'],
  },
  {
    id: 210,
    city: 'Kansas City',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'Metro Tow & Transport',
    complaints: 6,
    bbbRating: 'D+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: D+. Not accredited. 6 complaints and 5 customer reviews on file — lowest BBB rating among Kansas City towing operators.',
    bbbUrl: 'https://www.bbb.org/us/mo/kansas-city/profile/towing-company/metro-tow-transport-0714-1000054463',
    source: 'BBB — verified June 2026',
    campuses: ['UMKC'],
    tags: ['university'],
  },
  {
    id: 211,
    city: 'Kansas City',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'Wilde Auto & Recovery, LLC',
    complaints: 2,
    bbbRating: 'C-',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: C-. Not accredited. 2 complaints and 1 customer review on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/kansas-city/profile/towing-company/wilde-auto-recovery-llc-0714-1000001559',
    source: 'BBB — verified June 2026',
    campuses: ['UMKC'],
    tags: ['university'],
  },
  {
    id: 212,
    city: 'Springfield',
    state: 'MO',
    region: 'University Markets',
    towingCompany: "Shorty's Roadside Services & Towing",
    complaints: 0,
    bbbRating: 'unrated',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: unrated. Not accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/springfield/profile/towing-company/shortys-roadside-services-towing-0734-46915',
    source: 'BBB — verified June 2026',
    campuses: ['Missouri State'],
    tags: ['university'],
  },
  {
    id: 213,
    city: 'Springfield',
    state: 'MO',
    region: 'University Markets',
    towingCompany: "John's 24 Hr Mobile Service",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Not accredited. 24-hour towing service. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/springfield/profile/towing-company/johns-24-hr-mobile-service-0734-41553',
    source: 'BBB — verified June 2026',
    campuses: ['Missouri State'],
    tags: ['university'],
  },
  {
    id: 214,
    city: 'Kansas City',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'TIP Towing and Recovery Service',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Not accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/kansas-city/profile/towing-company/tip-towing-and-recovery-service-0714-1000062229',
    source: 'BBB — verified June 2026',
    campuses: ['UMKC'],
    tags: ['university'],
  },
  {
    id: 215,
    city: 'Kansas City',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'Kings Auto & Recovery LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Not accredited. No complaints on file; 1 customer review.',
    bbbUrl: 'https://www.bbb.org/us/mo/kansas-city/profile/towing-company/kings-auto-recovery-llc-0714-1000015034',
    source: 'BBB — verified June 2026',
    campuses: ['UMKC'],
    tags: ['university'],
  },
  {
    id: 216,
    city: 'Kansas City',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'Towboys Towing & Recovery LLC',
    complaints: 0,
    bbbRating: 'unrated',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: unrated. Not accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/kansas-city/profile/towing-company/towboys-towing-recovery-llc-0714-1000034441',
    source: 'BBB — verified June 2026',
    campuses: ['UMKC'],
    tags: ['university'],
  },
  {
    id: 217,
    city: 'Kansas City',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'Platinum Transport & Towing LLC',
    complaints: 0,
    bbbRating: 'A',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A. Not accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/kansas-city/profile/towing-company/platinum-transport-towing-llc-0714-1000059576',
    source: 'BBB — verified June 2026',
    campuses: ['UMKC'],
    tags: ['university'],
  },
  {
    id: 218,
    city: 'Kansas City',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'Auto Tow and Recovery',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Not accredited. Sugar Creek address but serves Kansas City metro. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/sugar-creek/profile/towing-company/auto-tow-and-recovery-0714-1000002196',
    source: 'BBB — verified June 2026',
    campuses: ['UMKC'],
    tags: ['university'],
  },
  {
    id: 219,
    city: 'Bolivar',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'Affordable Towing & Service',
    complaints: 0,
    bbbRating: 'unrated',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: unrated. Not accredited. Bolivar-based, appears in Springfield-area searches. No complaints; 2 customer reviews.',
    bbbUrl: 'https://www.bbb.org/us/mo/bolivar/profile/towing-company/affordable-towing-service-0734-22908',
    source: 'BBB — verified June 2026',
    campuses: [],
    tags: [],
  },
  {
    id: 220,
    city: 'St. Louis',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'Raptor Towing and Recovery',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/saint-louis/profile/towing-company/raptor-towing-and-recovery-0734-1000038955',
    source: 'BBB — verified June 2026',
    campuses: ['UMSL', 'SLU'],
    tags: ['university'],
  },
  {
    id: 221,
    city: 'Rolla',
    state: 'MO',
    region: 'University Markets',
    towingCompany: 'D&D Towing & Repair',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited since 2021. Only BBB-listed primary towing operator in Rolla — serves Missouri S&T campus area. 24/7 operation. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mo/rolla/profile/towing-company/dd-towing-repair-0734-1000028522',
    source: 'BBB — verified June 2026',
    campuses: ['Missouri S&T'],
    tags: ['university'],
  },
];

// ── MI University Markets Leaderboard — BBB profiles, verified June 2026 ──
// BBB coverage of Michigan towing is thin: the headline-grabbing university
// cities (Ann Arbor, East Lansing, Detroit, Mt. Pleasant, Ypsilanti) have
// zero BBB-listed primary towing companies in-city. This leaderboard covers
// the two MI university markets that do have BBB-listed operators:
// Kalamazoo (WMU) and Grand Rapids (GVSU). For Detroit specifically, see
// the Robertson v. Breakthrough Towing federal case on the Issue page —
// that operator is not BBB-listed.
const miLeaderboard = [
  {
    id: 301,
    city: 'Kalamazoo',
    state: 'MI',
    region: 'University Markets',
    towingCompany: "McDonald's Towing & Rescue, Inc.",
    complaints: 4,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 4 complaints and 2 customer reviews on file. Long-established Kalamazoo operator serving the WMU campus area.',
    bbbUrl: 'https://www.bbb.org/us/mi/kalamazoo/profile/towing-company/mcdonalds-towing-rescue-inc-0372-17002104',
    source: 'BBB — verified June 2026',
    campuses: ['WMU'],
    tags: ['university'],
  },
  {
    id: 302,
    city: 'Grand Rapids',
    state: 'MI',
    region: 'University Markets',
    towingCompany: "Merl's Towing Service",
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint and 1 customer review on file. Serves Grand Rapids metro including GVSU and Calvin University areas.',
    bbbUrl: 'https://www.bbb.org/us/mi/grand-rapids/profile/towing-company/merls-towing-service-0372-38158077',
    source: 'BBB — verified June 2026',
    campuses: ['GVSU'],
    tags: ['university'],
  },
  {
    id: 303,
    city: 'Kalamazoo',
    state: 'MI',
    region: 'University Markets',
    towingCompany: 'Discount Towing and Recovery',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mi/kalamazoo/profile/towing-company/discount-towing-and-recovery-0372-90065666',
    source: 'BBB — verified June 2026',
    campuses: ['WMU'],
    tags: ['university'],
  },
  {
    id: 304,
    city: 'Kalamazoo',
    state: 'MI',
    region: 'University Markets',
    towingCompany: 'Hooker Towing Service, LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mi/kalamazoo/profile/towing-company/hooker-towing-service-llc-0372-38321833',
    source: 'BBB — verified June 2026',
    campuses: ['WMU'],
    tags: ['university'],
  },
  {
    id: 305,
    city: 'Grand Rapids',
    state: 'MI',
    region: 'University Markets',
    towingCompany: 'Grand Rapids Towing',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. Wyoming, MI address; serves Grand Rapids metro. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mi/wyoming/profile/towing-company/grand-rapids-towing-0372-12008988',
    source: 'BBB — verified June 2026',
    campuses: ['GVSU'],
    tags: ['university'],
  },
  {
    id: 306,
    city: 'Houghton',
    state: 'MI',
    region: 'University Markets',
    towingCompany: "Ed's Towing",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Only BBB-listed primary towing operator in Houghton — serves the Michigan Technological University campus area. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/mi/houghton/profile/towing-company/eds-towing-0372-36019374',
    source: 'BBB — verified June 2026',
    campuses: ['Michigan Tech'],
    tags: ['university'],
  },
];

// ── TN University Markets Leaderboard — BBB profiles, verified June 2026 ──
// Covers 7 of Tennessee's 9 public 4-year universities. Memphis has by far
// the deepest BBB-listed coverage (13 operators), reflecting the long-
// running predatory-towing scrutiny there. Two TN public-university cities
// have ZERO BBB-listed primary towing operators in-city: Murfreesboro
// (MTSU, ~24k students) and Johnson City (ETSU, ~14k students). The
// metro-area operators near those cities are based in Nashville/Knoxville.
const tnLeaderboard = [
  {
    id: 401,
    city: 'Memphis',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Superior Automotive & Towing',
    complaints: 43,
    bbbRating: 'B',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: B. Accredited. 43 complaints and 12 customer reviews on file — the highest BBB complaint count of any towing operator currently tracked on TowedYa nationwide. Serves the University of Memphis and Memphis metro area.',
    bbbUrl: 'https://www.bbb.org/us/tn/memphis/profile/towing-company/superior-automotive-towing-0543-44003163',
    source: 'BBB — verified June 2026',
    campuses: ['University of Memphis'],
    tags: ['university'],
  },
  {
    id: 402,
    city: 'Nashville',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Tow Pro Service',
    complaints: 8,
    bbbRating: 'A-',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A-. Accredited. 8 complaints and 29 customer reviews on file — high review volume for a Nashville-area towing operator. Serves Vanderbilt, Belmont, TSU, and Nashville metro.',
    bbbUrl: 'https://www.bbb.org/us/tn/nashville/profile/towing-company/tow-pro-service-0573-37000672',
    source: 'BBB — verified June 2026',
    campuses: ['TSU'],
    tags: ['university'],
  },
  {
    id: 403,
    city: 'Knoxville',
    state: 'TN',
    region: 'University Markets',
    towingCompany: "Floyd's Wrecker Service, Inc.",
    complaints: 5,
    bbbRating: 'A',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A. Accredited. 5 complaints and 1 customer review on file. Largest BBB-listed towing operator in the Knoxville metro — serves UT Knoxville campus area.',
    bbbUrl: 'https://www.bbb.org/us/tn/knoxville/profile/towing-company/floyds-wrecker-service-inc-0533-2985',
    source: 'BBB — verified June 2026',
    campuses: ['UT Knoxville'],
    tags: ['university'],
  },
  {
    id: 404,
    city: 'Memphis',
    state: 'TN',
    region: 'University Markets',
    towingCompany: "Mace's Towing",
    complaints: 5,
    bbbRating: 'A',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A. Accredited. 5 complaints and 2 customer reviews on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/memphis/profile/towing-company/maces-towing-0543-44007669',
    source: 'BBB — verified June 2026',
    campuses: ['University of Memphis'],
    tags: ['university'],
  },
  {
    id: 405,
    city: 'Nashville',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'West Nashville Wrecker Service',
    complaints: 5,
    bbbRating: 'A',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A. Accredited. 5 complaints and 2 customer reviews on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/nashville/profile/towing-company/west-nashville-wrecker-service-0573-19101075',
    source: 'BBB — verified June 2026',
    campuses: ['TSU'],
    tags: ['university'],
  },
  {
    id: 406,
    city: 'Memphis',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Absolute Towing & Recovery, LLC',
    complaints: 3,
    bbbRating: 'A',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A. Accredited. 3 complaints and 1 customer review on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/memphis/profile/towing-company/absolute-towing-recovery-llc-0543-44024049',
    source: 'BBB — verified June 2026',
    campuses: ['University of Memphis'],
    tags: ['university'],
  },
  {
    id: 407,
    city: 'Memphis',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Davenport Wrecker Service',
    complaints: 2,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 2 complaints and 2 customer reviews on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/memphis/profile/towing-company/davenport-wrecker-service-0543-933',
    source: 'BBB — verified June 2026',
    campuses: ['University of Memphis'],
    tags: ['university'],
  },
  {
    id: 408,
    city: 'Chattanooga',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Doug Yates Towing & Recovery, LLC',
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint on file. Established Chattanooga-area towing operator serving UTC.',
    bbbUrl: 'https://www.bbb.org/us/tn/chattanooga/profile/towing-company/doug-yates-towing-recovery-llc-0483-7750',
    source: 'BBB — verified June 2026',
    campuses: ['UT Chattanooga'],
    tags: ['university'],
  },
  {
    id: 409,
    city: 'Memphis',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'No Limit Towing',
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/memphis/profile/towing-company/no-limit-towing-0543-44021780',
    source: 'BBB — verified June 2026',
    campuses: ['University of Memphis'],
    tags: ['university'],
  },
  {
    id: 410,
    city: 'Nashville',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Donelson Wrecker Service LLC',
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint and 1 customer review on file. Long-established Nashville metro operator.',
    bbbUrl: 'https://www.bbb.org/us/tn/nashville/profile/towing-company/donelson-wrecker-service-llc-0573-37001610',
    source: 'BBB — verified June 2026',
    campuses: ['TSU'],
    tags: ['university'],
  },
  {
    id: 411,
    city: 'Cookeville',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'SOS Towing & Recovery Services LLC',
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. Only BBB-listed primary towing operator in Cookeville — serves Tennessee Tech. 1 complaint on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/cookeville/profile/towing-company/sos-towing-recovery-services-llc-0573-37368528',
    source: 'BBB — verified June 2026',
    campuses: ['Tennessee Tech'],
    tags: ['university'],
  },
  {
    id: 412,
    city: 'Memphis',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Four Seasons 24 Hour Towing Services, LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file; 13 customer reviews — highest review volume of any Memphis BBB-listed towing operator.',
    bbbUrl: 'https://www.bbb.org/us/tn/memphis/profile/towing-company/four-seasons-24-hour-towing-services-llc-0543-44188162',
    source: 'BBB — verified June 2026',
    campuses: ['University of Memphis'],
    tags: ['university'],
  },
  {
    id: 413,
    city: 'Memphis',
    state: 'TN',
    region: 'University Markets',
    towingCompany: '1 Memphis Towing, LLC',
    complaints: 0,
    bbbRating: 'A',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A. Accredited. No complaints; 4 customer reviews.',
    bbbUrl: 'https://www.bbb.org/us/tn/memphis/profile/towing-company/1-memphis-towing-llc-0543-44186020',
    source: 'BBB — verified June 2026',
    campuses: ['University of Memphis'],
    tags: ['university'],
  },
  {
    id: 414,
    city: 'Memphis',
    state: 'TN',
    region: 'University Markets',
    towingCompany: "D's Wrecker Service, Inc.",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints; 2 customer reviews.',
    bbbUrl: 'https://www.bbb.org/us/tn/memphis/profile/towing-company/ds-wrecker-service-inc-0543-944',
    source: 'BBB — verified June 2026',
    campuses: ['University of Memphis'],
    tags: ['university'],
  },
  {
    id: 415,
    city: 'Memphis',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Trius Towing & Transport',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints; 2 customer reviews.',
    bbbUrl: 'https://www.bbb.org/us/tn/memphis/profile/towing-company/trius-towing-transport-0543-44081005',
    source: 'BBB — verified June 2026',
    campuses: ['University of Memphis'],
    tags: ['university'],
  },
  {
    id: 416,
    city: 'Nashville',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Blessed Towing LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints; 1 customer review.',
    bbbUrl: 'https://www.bbb.org/us/tn/nashville/profile/towing-company/blessed-towing-llc-0573-37258405',
    source: 'BBB — verified June 2026',
    campuses: ['TSU'],
    tags: ['university'],
  },
  {
    id: 417,
    city: 'Memphis',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'White Glove Auto Services',
    complaints: 0,
    bbbRating: 'A-',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A-. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/memphis/profile/towing-company/white-glove-auto-services-0543-44188347',
    source: 'BBB — verified June 2026',
    campuses: ['University of Memphis'],
    tags: ['university'],
  },
  {
    id: 418,
    city: 'Memphis',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Pinnacle Towing & Auto Repair Inc',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/memphis/profile/towing-company/pinnacle-towing-auto-repair-inc-0543-44188783',
    source: 'BBB — verified June 2026',
    campuses: ['University of Memphis'],
    tags: ['university'],
  },
  {
    id: 419,
    city: 'Memphis',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Tow Gawdess Automotive, Inc',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/memphis/profile/towing-company/tow-gawdess-automotive-inc-0543-44187940',
    source: 'BBB — verified June 2026',
    campuses: ['University of Memphis'],
    tags: ['university'],
  },
  {
    id: 420,
    city: 'Memphis',
    state: 'TN',
    region: 'University Markets',
    towingCompany: "Adre's Wrecker Service",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/memphis/profile/towing-company/adres-wrecker-service-0543-44121998',
    source: 'BBB — verified June 2026',
    campuses: ['University of Memphis'],
    tags: ['university'],
  },
  {
    id: 421,
    city: 'Chattanooga',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'First Response Towing',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/chattanooga/profile/towing-company/first-response-towing-0483-40119567',
    source: 'BBB — verified June 2026',
    campuses: ['UT Chattanooga'],
    tags: ['university'],
  },
  {
    id: 422,
    city: 'Chattanooga',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Sunrise Towing and Recovery',
    complaints: 0,
    bbbRating: 'A',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/chattanooga/profile/towing-company/sunrise-towing-and-recovery-0483-80011776',
    source: 'BBB — verified June 2026',
    campuses: ['UT Chattanooga'],
    tags: ['university'],
  },
  {
    id: 423,
    city: 'Nashville',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'VIP Towing & Logistics',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/nashville/profile/towing-company/vip-towing-logistics-0573-37357762',
    source: 'BBB — verified June 2026',
    campuses: ['TSU'],
    tags: ['university'],
  },
  {
    id: 424,
    city: 'Nashville',
    state: 'TN',
    region: 'University Markets',
    towingCompany: "Bailey's Wrecker Service",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/nashville/profile/towing-company/baileys-wrecker-service-0573-37001613',
    source: 'BBB — verified June 2026',
    campuses: ['TSU'],
    tags: ['university'],
  },
  {
    id: 425,
    city: 'Clarksville',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'TC Towing',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. Serves Austin Peay State University area. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/clarksville/profile/towing-company/tc-towing-0573-37191543',
    source: 'BBB — verified June 2026',
    campuses: ['Austin Peay'],
    tags: ['university'],
  },
  {
    id: 426,
    city: 'Clarksville',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Clarksville Towing & Recovery LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. Serves Austin Peay State University area. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/clarksville/profile/towing-company/clarksville-towing-recovery-llc-0573-37373531',
    source: 'BBB — verified June 2026',
    campuses: ['Austin Peay'],
    tags: ['university'],
  },
  {
    id: 427,
    city: 'Martin',
    state: 'TN',
    region: 'University Markets',
    towingCompany: 'Alpha Towing & Recovery, LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. Only BBB-listed primary towing operator in Martin — serves UT-Martin. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/tn/martin/profile/towing-company/alpha-towing-recovery-llc-0543-44185996',
    source: 'BBB — verified June 2026',
    campuses: ['UT Martin'],
    tags: ['university'],
  },
];

// ── IN University Markets Leaderboard — BBB profiles, verified June 2026 ──
// Covers operators in the IU and Purdue university markets. Indianapolis
// has by far the deepest BBB-listed coverage (7 operators). Seven of the
// 12 IN public-university cities have ZERO BBB-listed in-city primary tow
// operators (Muncie/Ball State, Terre Haute/Indiana State, South Bend/
// IU SB, New Albany/IU SE, Evansville/USI, Kokomo/IU Kokomo, Fort Wayne/
// Purdue FW) — those campuses are tagged on the nearest-metro operator.
const inLeaderboard = [
  {
    id: 501,
    city: 'Indianapolis',
    state: 'IN',
    region: 'University Markets',
    towingCompany: "JR's Services & Recovery, LLC",
    complaints: 3,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 3 complaints and 1 customer review on file. Serves the IU Indianapolis and Purdue Indianapolis (formerly IUPUI) campus area.',
    bbbUrl: 'https://www.bbb.org/us/in/indianapolis/profile/towing-company/jrs-services-recovery-llc-0382-90033080',
    source: 'BBB — verified June 2026',
    campuses: ['IU Indianapolis', 'Purdue Indianapolis'],
    tags: ['university'],
  },
  {
    id: 502,
    city: 'Corydon',
    state: 'IN',
    region: 'University Markets',
    towingCompany: 'Shaffers Towing Recovery & Auto Repair INC',
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint and 1 customer review on file. Nearest-metro BBB-listed operator serving the IU Southeast (New Albany) market.',
    bbbUrl: 'https://www.bbb.org/us/in/corydon/profile/towing-company/shaffers-towing-recovery-auto-repair-inc-0402-159148229',
    source: 'BBB — verified June 2026',
    campuses: ['IU Southeast'],
    tags: ['university'],
  },
  {
    id: 503,
    city: 'Indianapolis',
    state: 'IN',
    region: 'University Markets',
    towingCompany: 'Collins Big Dog Towing & Recovery, LLC',
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint and 2 customer reviews on file. Serves the IU Indianapolis and Purdue Indianapolis campus area.',
    bbbUrl: 'https://www.bbb.org/us/in/indianapolis/profile/towing-company/collins-big-dog-towing-recovery-llc-0382-90027098',
    source: 'BBB — verified June 2026',
    campuses: ['IU Indianapolis', 'Purdue Indianapolis'],
    tags: ['university'],
  },
  {
    id: 504,
    city: 'Indianapolis',
    state: 'IN',
    region: 'University Markets',
    towingCompany: 'Shawn 2.0 Towing, LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints; 13 customer reviews — highest review volume among Indianapolis BBB-listed towing operators.',
    bbbUrl: 'https://www.bbb.org/us/in/indianapolis/profile/towing-company/shawn-20-towing-llc-0382-90047314',
    source: 'BBB — verified June 2026',
    campuses: ['IU Indianapolis', 'Purdue Indianapolis'],
    tags: ['university'],
  },
  {
    id: 505,
    city: 'Richmond',
    state: 'IN',
    region: 'University Markets',
    towingCompany: '2nd Chance Towing',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints; 8 customer reviews. Serves the IU East (Richmond) campus area.',
    bbbUrl: 'https://www.bbb.org/us/in/richmond/profile/towing-company/2nd-chance-towing-0382-90042646',
    source: 'BBB — verified June 2026',
    campuses: ['IU East'],
    tags: ['university'],
  },
  {
    id: 506,
    city: 'Elkhart',
    state: 'IN',
    region: 'University Markets',
    towingCompany: "Tom's 24 Hour Towing, Inc.",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints; 2 customer reviews. Nearest-metro BBB-listed operator serving the IU South Bend market.',
    bbbUrl: 'https://www.bbb.org/us/in/elkhart/profile/towing-company/toms-24-hour-towing-inc-0352-23000521',
    source: 'BBB — verified June 2026',
    campuses: ['IU South Bend'],
    tags: ['university'],
  },
  {
    id: 507,
    city: 'Indianapolis',
    state: 'IN',
    region: 'University Markets',
    towingCompany: 'Stranded Towing, Inc.',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints; 1 customer review.',
    bbbUrl: 'https://www.bbb.org/us/in/indianapolis/profile/towing-company/stranded-towing-inc-0382-90025409',
    source: 'BBB — verified June 2026',
    campuses: ['IU Indianapolis', 'Purdue Indianapolis'],
    tags: ['university'],
  },
  {
    id: 508,
    city: 'Spiceland',
    state: 'IN',
    region: 'University Markets',
    towingCompany: 'Davis Towing & Recovery, Inc.',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints; 1 customer review. Nearest-metro BBB-listed operator serving the Ball State (Muncie) market.',
    bbbUrl: 'https://www.bbb.org/us/in/rushville/profile/towing-company/davis-towing-recovery-inc-0382-20000478',
    source: 'BBB — verified June 2026',
    campuses: ['Ball State'],
    tags: ['university'],
  },
  {
    id: 509,
    city: 'Bloomington',
    state: 'IN',
    region: 'University Markets',
    towingCompany: "Ken's Westside Service & Towing, LLC",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Only BBB-listed primary towing operator in Bloomington — serves Indiana University.',
    bbbUrl: 'https://www.bbb.org/us/in/bloomington/profile/towing-company/kens-westside-service-towing-llc-0382-90015352',
    source: 'BBB — verified June 2026',
    campuses: ['IU Bloomington'],
    tags: ['university'],
  },
  {
    id: 510,
    city: 'West Lafayette',
    state: 'IN',
    region: 'University Markets',
    towingCompany: 'American Bulldog Towing, LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Only BBB-listed primary towing operator in West Lafayette — serves Purdue University.',
    bbbUrl: 'https://www.bbb.org/us/in/west-lafayette/profile/towing-company/american-bulldog-towing-llc-0382-90049920',
    source: 'BBB — verified June 2026',
    campuses: ['Purdue'],
    tags: ['university'],
  },
  {
    id: 511,
    city: 'Indianapolis',
    state: 'IN',
    region: 'University Markets',
    towingCompany: 'Towing Yocar, LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/in/indianapolis/profile/towing-company/towing-yocar-llc-0382-90041380',
    source: 'BBB — verified June 2026',
    campuses: ['IU Indianapolis', 'Purdue Indianapolis'],
    tags: ['university'],
  },
  {
    id: 512,
    city: 'Indianapolis',
    state: 'IN',
    region: 'University Markets',
    towingCompany: 'Rescue Towing & Recovery, LLC',
    complaints: 0,
    bbbRating: 'A',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/in/indianapolis/profile/towing-company/rescue-towing-recovery-llc-0382-90056454',
    source: 'BBB — verified June 2026',
    campuses: ['IU Indianapolis', 'Purdue Indianapolis'],
    tags: ['university'],
  },
  {
    id: 513,
    city: 'Indianapolis',
    state: 'IN',
    region: 'University Markets',
    towingCompany: 'Thorough Towing & Repair',
    complaints: 0,
    bbbRating: 'A',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A. Accredited. No complaints on file.',
    bbbUrl: 'https://www.bbb.org/us/in/indianapolis/profile/towing-company/thorough-towing-repair-0382-90068370',
    source: 'BBB — verified June 2026',
    campuses: ['IU Indianapolis', 'Purdue Indianapolis'],
    tags: ['university'],
  },
  {
    id: 514,
    city: 'Gary',
    state: 'IN',
    region: 'University Markets',
    towingCompany: 'Macer Towing & Recovery Inc.',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Only BBB-listed primary towing operator in Gary — serves IU Northwest.',
    bbbUrl: 'https://www.bbb.org/us/in/gary/profile/towing-company/macer-towing-recovery-inc-0352-90154290',
    source: 'BBB — verified June 2026',
    campuses: ['IU Northwest'],
    tags: ['university'],
  },
  {
    id: 515,
    city: 'Stilesville',
    state: 'IN',
    region: 'University Markets',
    towingCompany: 'Curtis Garage & Wrecker Service, Inc.',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Nearest-metro BBB-listed operator (on I-70 between Indianapolis and Terre Haute) serving the Indiana State market.',
    bbbUrl: 'https://www.bbb.org/us/in/stilesville/profile/towing-company/curtis-garage-wrecker-service-inc-0382-3051917',
    source: 'BBB — verified June 2026',
    campuses: ['Indiana State'],
    tags: ['university'],
  },
  {
    id: 516,
    city: 'Oakland City',
    state: 'IN',
    region: 'University Markets',
    towingCompany: "Mac's Garage",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Nearest-metro BBB-listed operator serving the USI (Evansville) market.',
    bbbUrl: 'https://www.bbb.org/us/in/oakland-city/profile/towing-company/macs-garage-0482-90000407',
    source: 'BBB — verified June 2026',
    campuses: ['USI'],
    tags: ['university'],
  },
  {
    id: 517,
    city: 'Russiaville',
    state: 'IN',
    region: 'University Markets',
    towingCompany: 'Gaeta Wrecker & Roadside Service LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Nearest-metro BBB-listed operator serving the IU Kokomo market.',
    bbbUrl: 'https://www.bbb.org/us/in/russiaville/profile/towing-company/gaeta-wrecker-roadside-service-llc-0382-90064158',
    source: 'BBB — verified June 2026',
    campuses: ['IU Kokomo'],
    tags: ['university'],
  },
  {
    id: 518,
    city: 'North Manchester',
    state: 'IN',
    region: 'University Markets',
    towingCompany: 'H & K Wrecker Service LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Nearest-metro BBB-listed operator serving the Purdue Fort Wayne market.',
    bbbUrl: 'https://www.bbb.org/us/in/north-manchester/profile/towing-company/h-k-wrecker-service-llc-0352-90038559',
    source: 'BBB — verified June 2026',
    campuses: ['Purdue Fort Wayne'],
    tags: ['university'],
  },
];

// ── OH University Markets Leaderboard — BBB profiles, verified June 2026 ──
// Covers all 13 OH public 4-year university markets. 7 cities have in-city
// BBB-listed operators (Columbus/Ohio State, Cincinnati/UC, Toledo/UToledo,
// Akron/UAkron, Bowling Green/BGSU, Cleveland/Cleveland State, Dayton/
// Wright State). 6 university cities have ZERO BBB-listed in-city primary
// towing operators — Kent (Kent State), Athens (Ohio U), Oxford (Miami),
// Youngstown (YSU), Wilberforce (Central State), Portsmouth (Shawnee State)
// — those are tagged on the nearest-metro operator (Maple Heights, Pomeroy,
// West Chester, Warren, Moraine, West Union respectively).
const ohLeaderboard = [
  {
    id: 601,
    city: 'Moraine',
    state: 'OH',
    region: 'University Markets',
    towingCompany: "Sandy's Towing",
    complaints: 4,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 4 complaints on file — highest in OH. Moraine-area operator serving the Wright State / Central State markets and the broader Dayton metro.',
    bbbUrl: 'https://www.bbb.org/us/oh/moraine/profile/towing-company/sandys-towing-0322-5715',
    source: 'BBB — verified June 2026',
    campuses: ['Wright State', 'Central State'],
    tags: ['university'],
  },
  {
    id: 602,
    city: 'Cincinnati',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Hyde Park Towing, LLC',
    complaints: 2,
    bbbRating: 'A',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A. Accredited. 2 complaints and 4 customer reviews on file. Serves the University of Cincinnati campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/cincinnati/profile/towing-company/hyde-park-towing-llc-0292-90045974',
    source: 'BBB — verified June 2026',
    campuses: ['Cincinnati'],
    tags: ['university'],
  },
  {
    id: 603,
    city: 'Akron',
    state: 'OH',
    region: 'University Markets',
    towingCompany: "Bowers Towing Company, Inc.",
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint on file. Serves the University of Akron campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/akron/profile/towing-company/bowers-towing-company-inc-0272-6001339',
    source: 'BBB — verified June 2026',
    campuses: ['Akron'],
    tags: ['university'],
  },
  {
    id: 604,
    city: 'Akron',
    state: 'OH',
    region: 'University Markets',
    towingCompany: "Stan's Towing Co.",
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint and 3 customer reviews on file. Serves the University of Akron campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/akron/profile/towing-company/stans-towing-co-0272-1969',
    source: 'BBB — verified June 2026',
    campuses: ['Akron'],
    tags: ['university'],
  },
  {
    id: 605,
    city: 'Cleveland',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Houston Towing LLC',
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint on file. Serves the Cleveland State University campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/cleveland/profile/towing-company/houston-towing-llc-0312-92005679',
    source: 'BBB — verified June 2026',
    campuses: ['Cleveland State'],
    tags: ['university'],
  },
  {
    id: 606,
    city: 'Columbus',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Pro-Tow, Inc',
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint and 3 customer reviews on file. Serves the Ohio State University campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/columbus/profile/towing-company/pro-tow-inc-0302-63001018',
    source: 'BBB — verified June 2026',
    campuses: ['Ohio State'],
    tags: ['university'],
  },
  {
    id: 607,
    city: 'Columbus',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Speedy Towing',
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint on file. Serves the Ohio State University campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/columbus/profile/towing-company/speedy-towing-0302-70143423',
    source: 'BBB — verified June 2026',
    campuses: ['Ohio State'],
    tags: ['university'],
  },
  {
    id: 608,
    city: 'Dayton',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Hollis Towing Service',
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint on file. Serves the Wright State University campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/dayton/profile/towing-company/hollis-towing-service-0322-14000406',
    source: 'BBB — verified June 2026',
    campuses: ['Wright State'],
    tags: ['university'],
  },
  {
    id: 609,
    city: 'Toledo',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'All Hours Towing & Recovery LLC',
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint on file. Serves the University of Toledo campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/toledo/profile/towing-company/all-hours-towing-recovery-llc-0422-90202343',
    source: 'BBB — verified June 2026',
    campuses: ['Toledo'],
    tags: ['university'],
  },
  {
    id: 610,
    city: 'Warren',
    state: 'OH',
    region: 'University Markets',
    towingCompany: "Emerine's Towing, Inc.",
    complaints: 1,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. 1 complaint on file. Warren-area operator — nearest BBB-listed primary tow operator to Youngstown State.',
    bbbUrl: 'https://www.bbb.org/us/oh/warren/profile/towing-company/emerines-towing-inc-0432-20003368',
    source: 'BBB — verified June 2026',
    campuses: ['Youngstown State'],
    tags: ['university'],
  },
  {
    id: 611,
    city: 'Cincinnati',
    state: 'OH',
    region: 'University Markets',
    towingCompany: "Earl's Towing Service",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints; 2 customer reviews. Serves UC campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/cincinnati/profile/towing-company/earls-towing-service-0292-1195771',
    source: 'BBB — verified June 2026',
    campuses: ['Cincinnati'],
    tags: ['university'],
  },
  {
    id: 612,
    city: 'Cincinnati',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Tow 4 U, LLC',
    complaints: 0,
    bbbRating: 'A-',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A-. Accredited. No complaints; 2 customer reviews. Serves UC campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/cincinnati/profile/towing-company/tow-4-u-llc-0292-90051957',
    source: 'BBB — verified June 2026',
    campuses: ['Cincinnati'],
    tags: ['university'],
  },
  {
    id: 613,
    city: 'Akron',
    state: 'OH',
    region: 'University Markets',
    towingCompany: "Miller's Towing Inc.",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints; 1 customer review. Serves UAkron campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/akron/profile/towing-company/millers-towing-inc-0272-19000026',
    source: 'BBB — verified June 2026',
    campuses: ['Akron'],
    tags: ['university'],
  },
  {
    id: 614,
    city: 'Bowling Green',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'K & G Towing, LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints; 1 customer review. Only BBB-listed primary towing operator in Bowling Green — serves BGSU.',
    bbbUrl: 'https://www.bbb.org/us/oh/bowling-green/profile/towing-company/k-g-towing-llc-0422-90111984',
    source: 'BBB — verified June 2026',
    campuses: ['BGSU'],
    tags: ['university'],
  },
  {
    id: 615,
    city: 'Cleveland',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Metro Wrecker Service',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints; 1 customer review. Serves CSU campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/cleveland/profile/towing-company/metro-wrecker-service--0312-92054016',
    source: 'BBB — verified June 2026',
    campuses: ['Cleveland State'],
    tags: ['university'],
  },
  {
    id: 616,
    city: 'Toledo',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'D & H Enterprises, A Division of D & M Auto Recovery',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints; 1 customer review. Serves UToledo campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/toledo/profile/towing-company/d-h-enterprises-a-division-of-d-m-auto-recovery-0422-90175588',
    source: 'BBB — verified June 2026',
    campuses: ['Toledo'],
    tags: ['university'],
  },
  {
    id: 617,
    city: 'Columbus',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Eastland Express, Inc',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Serves Ohio State campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/columbus/profile/towing-company/eastland-express-inc-0302-70150547',
    source: 'BBB — verified June 2026',
    campuses: ['Ohio State'],
    tags: ['university'],
  },
  {
    id: 618,
    city: 'Columbus',
    state: 'OH',
    region: 'University Markets',
    towingCompany: "Rusty's Towing Service, Inc.",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Serves Ohio State campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/columbus/profile/towing-company/rustys-towing-service-inc-0302-6005306',
    source: 'BBB — verified June 2026',
    campuses: ['Ohio State'],
    tags: ['university'],
  },
  {
    id: 619,
    city: 'Cincinnati',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Lifta Tow',
    complaints: 0,
    bbbRating: 'A',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A. Accredited. No complaints on file. Serves UC campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/cincinnati/profile/towing-company/lifta-tow-0292-90050987',
    source: 'BBB — verified June 2026',
    campuses: ['Cincinnati'],
    tags: ['university'],
  },
  {
    id: 620,
    city: 'Cincinnati',
    state: 'OH',
    region: 'University Markets',
    towingCompany: "Gray's Towing Service",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Serves UC campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/cincinnati/profile/towing-company/grays-towing-service-0292-6000283',
    source: 'BBB — verified June 2026',
    campuses: ['Cincinnati'],
    tags: ['university'],
  },
  {
    id: 621,
    city: 'Akron',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Akron Coach, Inc.',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Serves UAkron campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/akron/profile/towing-company/akron-coach-inc-0272-3763',
    source: 'BBB — verified June 2026',
    campuses: ['Akron'],
    tags: ['university'],
  },
  {
    id: 622,
    city: 'Cleveland',
    state: 'OH',
    region: 'University Markets',
    towingCompany: "Ecke's Towing Inc.",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Serves CSU campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/cleveland/profile/towing-company/eckes-towing-inc-0312-2597',
    source: 'BBB — verified June 2026',
    campuses: ['Cleveland State'],
    tags: ['university'],
  },
  {
    id: 623,
    city: 'Dayton',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Tow & Go, LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Serves Wright State campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/dayton/profile/towing-company/tow-go-llc-0322-1440104938',
    source: 'BBB — verified June 2026',
    campuses: ['Wright State'],
    tags: ['university'],
  },
  {
    id: 624,
    city: 'Dayton',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Walker Towing & Auto, LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Serves Wright State campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/dayton/profile/towing-company/walker-towing-auto-llc-0322-1440106260',
    source: 'BBB — verified June 2026',
    campuses: ['Wright State'],
    tags: ['university'],
  },
  {
    id: 625,
    city: 'Dayton',
    state: 'OH',
    region: 'University Markets',
    towingCompany: "Sid's Towing Service, Inc.",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Serves Wright State campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/dayton/profile/towing-company/sids-towing-service-inc-0322-19001075',
    source: 'BBB — verified June 2026',
    campuses: ['Wright State'],
    tags: ['university'],
  },
  {
    id: 626,
    city: 'Dayton',
    state: 'OH',
    region: 'University Markets',
    towingCompany: "Coffey's Towing",
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Serves Wright State campus area.',
    bbbUrl: 'https://www.bbb.org/us/oh/dayton/profile/towing-company/coffeys-towing-0322-5001353',
    source: 'BBB — verified June 2026',
    campuses: ['Wright State'],
    tags: ['university'],
  },
  {
    id: 627,
    city: 'Maple Heights',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Henry Towing Service, Inc.',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Maple Heights-area operator — nearest BBB-listed primary tow operator to Kent State.',
    bbbUrl: 'https://www.bbb.org/us/oh/maple-heights/profile/towing-company/henry-towing-service-inc-0312-20004139',
    source: 'BBB — verified June 2026',
    campuses: ['Kent State'],
    tags: ['university'],
  },
  {
    id: 628,
    city: 'Pomeroy',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'GetHooked Towing & Recovery LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. Pomeroy-area operator — nearest BBB-listed primary tow operator to Ohio University (Athens).',
    bbbUrl: 'https://www.bbb.org/us/oh/pomeroy/profile/towing-company/gethooked-towing-recovery-llc-0302-70139965',
    source: 'BBB — verified June 2026',
    campuses: ['Ohio University'],
    tags: ['university'],
  },
  {
    id: 629,
    city: 'West Chester',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'West Chester Auto Parts & Towing, LLC',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. West Chester-area operator — nearest BBB-listed primary tow operator to Miami University (Oxford).',
    bbbUrl: 'https://www.bbb.org/us/oh/west-chester/profile/towing-company/west-chester-auto-parts-towing-llc-0292-11022056',
    source: 'BBB — verified June 2026',
    campuses: ['Miami University'],
    tags: ['university'],
  },
  {
    id: 630,
    city: 'West Union',
    state: 'OH',
    region: 'University Markets',
    towingCompany: 'Wisecup Towing & Recovery',
    complaints: 0,
    bbbRating: 'A+',
    avgFee: null,
    lawsuitFiled: false,
    lawsuitStatus: null,
    notes: 'BBB rating: A+. Accredited. No complaints on file. West Union-area operator — nearest BBB-listed primary tow operator to Shawnee State (Portsmouth).',
    bbbUrl: 'https://www.bbb.org/us/oh/west-union/profile/towing-company/wisecup-towing-recovery-0292-90049511',
    source: 'BBB — verified June 2026',
    campuses: ['Shawnee State'],
    tags: ['university'],
  },
];

export const hallOfShame = kyLeaderboard;

// ── Kentucky Cities ──────────────────────────────────────────
export const kyCities = [
  'Lexington',
  'Louisville',
  'Bowling Green',
  'Owensboro',
  'Covington',
  'Florence',
  'Richmond',
  'Georgetown',
  'Highland Heights',
  'Frankfort',
  'Nicholasville',
  'Elizabethtown',
  'Other',
];

// ── Know Your Rights — Accordion Data ────────────────────────
export const rightsData = [
  {
    id: 'rights-ky',
    title: '🔵 Kentucky Towing Laws (KRS 281.924–281.934)',
    icon: '🏠',
    content: `<div class="rights-highlight">
      <p><strong>Kentucky has specific towing consumer protection laws.</strong> Here's what every Kentuckian should know:</p>
    </div>
    <ul>
      <li><strong>KRS 281.924 — Signage Requirements:</strong> Signs must clearly say "tow-away zone" and include the towing company's name, address, and contact information. Inadequate signage may make a tow illegal.</li>
      <li><strong>KRS 281.930 — Payment & Access:</strong> Towing companies <strong>must accept cash, credit cards, and debit cards.</strong> They must be reachable by phone 24/7. Refusing credit cards is a violation.</li>
      <li><strong>KRS 281.934 — No False Representation:</strong> Towing companies cannot falsely represent that they have law enforcement approval or authorization they don't actually have.</li>
      <li><strong>Drop Fee:</strong> If you arrive before your vehicle leaves the property, the company must release it. The drop fee is <strong>capped at 50%</strong> of the tow charge.</li>
      <li><strong>Personal Belongings:</strong> You have the right to <strong>retrieve personal belongings</strong> from your vehicle even if you cannot pay the tow/storage fees.</li>
      <li><strong>Documentation Required:</strong> The towing company must <strong>photograph or video record the vehicle</strong> before towing it.</li>
      <li><strong>Law Enforcement Notification:</strong> The company must <strong>notify law enforcement within 2 hours</strong> of the tow.</li>
      <li><strong>Overcharge Refunds:</strong> If you were overcharged, the company must <strong>refund the excess within 30 days.</strong></li>
      <li><strong>HB 493 (2025):</strong> New towing certificate requirement — companies must now be certified to operate.</li>
    </ul>
    <div class="rights-actions">
      <p><strong>File a complaint:</strong></p>
      <ul>
        <li><a href="https://www.ag.ky.gov" target="_blank" rel="noopener">Kentucky Attorney General</a> — Consumer complaint form</li>
        <li><strong>Lexington:</strong> Division of Consumer Protection — (859) 258-3163</li>
        <li><strong>Louisville:</strong> Metro Government 311 service request</li>
        <li><strong>Small Claims Court:</strong> File in District Court for claims up to $2,500. Filing fee ~$30–45. No lawyer needed.</li>
      </ul>
    </div>`,
  },
  {
    id: 'rights-towed',
    title: 'What to do when your car is towed',
    icon: '🚗',
    content: `<ul>
      <li><strong>Stay calm and document everything.</strong> Take photos of the location, any signage (or lack thereof), and your parking spot before leaving the scene.</li>
      <li><strong>Call the local police non-emergency line</strong> to confirm your vehicle was towed (not stolen) and get the towing company's name and lot address.</li>
      <li><strong>Know the clock is ticking.</strong> Storage fees accumulate daily ($30–75/day is common). Retrieve your vehicle as soon as possible.</li>
      <li><strong>Request an itemized receipt</strong> showing tow fee, storage fees, and any other charges. This is your legal right.</li>
      <li><strong>Pay under protest.</strong> Write "PAID UNDER PROTEST" on your receipt. This preserves your right to dispute the charges later.</li>
      <li><strong>Photograph the tow lot</strong> — the condition of your vehicle, the posted rate sheet, and any damage.</li>
      <li><strong>Do NOT sign anything</strong> that waives your right to dispute the tow or file a complaint.</li>
      <li><strong>In Kentucky:</strong> They MUST accept credit/debit cards (KRS 281.930). If they refuse, document it — it's a violation.</li>
    </ul>`,
  },
  {
    id: 'rights-dispute',
    title: 'How to dispute a tow',
    icon: '📝',
    content: `<ul>
      <li><strong>File a complaint with the towing company</strong> in writing (email or certified mail). Keep copies of everything.</li>
      <li><strong>Contact the property owner/manager</strong> — they authorized the tow and may be liable if it was improper.</li>
      <li><strong>File a complaint with your city or county.</strong> Many jurisdictions have towing complaint processes.</li>
      <li><strong>File with the Better Business Bureau</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a>. This creates a public record.</li>
      <li><strong>Contact your State Attorney General's</strong> consumer protection division — <a href="https://www.ag.ky.gov" target="_blank" rel="noopener">ag.ky.gov</a> for Kentucky.</li>
      <li><strong>Consider small claims court.</strong> In Kentucky, file in District Court for claims up to $2,500. Filing fees are ~$30–45, and you don't need a lawyer.</li>
      <li><strong>Document the pattern.</strong> If other tenants or customers were towed by the same company, organize collectively — patterns of abuse strengthen every individual case.</li>
    </ul>`,
  },
  {
    id: 'rights-illegal',
    title: 'When a tow may be illegal',
    icon: '⚖️',
    content: `<ul>
      <li><strong>No signage or inadequate signage.</strong> In Kentucky (KRS 281.924), signs must clearly say "tow-away zone" with the company's contact info. Most states have similar requirements.</li>
      <li><strong>You were present and the tow truck hadn't left.</strong> In Kentucky, the drop fee is capped at 50% of the tow charge. They must release your vehicle.</li>
      <li><strong>Excessive fees.</strong> Bowling Green capped tows at $125 via Ordinance BG2026-3. Many jurisdictions have fee caps — check your local rules.</li>
      <li><strong>Refused credit/debit cards.</strong> In Kentucky (KRS 281.930), towing companies MUST accept credit and debit cards. Refusal is a violation.</li>
      <li><strong>No law enforcement notification.</strong> Kentucky requires notification within 2 hours. Failure to notify may invalidate the tow.</li>
      <li><strong>No photo/video documentation.</strong> Kentucky requires the towing company to document the vehicle's condition before towing.</li>
      <li><strong>Falsely claimed law enforcement authorization</strong> (KRS 281.934).</li>
      <li><strong>Retaliatory towing.</strong> If you were towed after complaining to management, this may violate tenant protection laws.</li>
      <li><strong>Discriminatory enforcement.</strong> If the property selectively tows certain vehicles or residents, this may violate fair housing laws.</li>
    </ul>`,
  },
  {
    id: 'rights-complaints',
    title: 'Where to file complaints',
    icon: '📢',
    content: `<ul>
      <li><strong>Kentucky Attorney General</strong> — <a href="https://www.ag.ky.gov" target="_blank" rel="noopener">ag.ky.gov</a> (consumer complaint form)</li>
      <li><strong>Better Business Bureau</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a></li>
      <li><strong>Consumer Financial Protection Bureau (CFPB)</strong> — <a href="https://www.consumerfinance.gov/complaint/" target="_blank" rel="noopener">consumerfinance.gov/complaint</a> (for repo/auto-loan towing)</li>
      <li><strong>Federal Trade Commission (FTC)</strong> — <a href="https://reportfraud.ftc.gov/" target="_blank" rel="noopener">reportfraud.ftc.gov</a></li>
      <li><strong>Lexington Consumer Protection</strong> — (859) 258-3163</li>
      <li><strong>Louisville Metro 311</strong> — File a service request</li>
      <li><strong>KYeCourts</strong> — <a href="https://kycourts.gov" target="_blank" rel="noopener">kycourts.gov</a> (small claims filings)</li>
      <li><strong>CourtListener / RECAP</strong> — <a href="https://www.courtlistener.com/" target="_blank" rel="noopener">courtlistener.com</a> (search for lawsuits against your towing company)</li>
    </ul>`,
  },
];

const txRightsData = [
  {
    id: 'rights-tx',
    title: 'Texas Towing Laws (Occupations Code Ch. 2308)',
    icon: '🏠',
    content: `<div class="rights-highlight">
      <p><strong>Texas regulates nonconsensual towing through TDLR.</strong> Key rights for Rio Grande Valley residents:</p>
    </div>
    <ul>
      <li><strong>Tow hearing — 14 days:</strong> If your vehicle was towed without consent, you can request a hearing at any Justice of the Peace court in the county where the tow occurred. You must file <strong>within 14 days</strong> (excluding weekends and holidays).</li>
      <li><strong>Signage requirements:</strong> Parking facilities must post signs prohibiting unauthorized parking. Signs must meet TDLR size, color, and lettering requirements (§2308.301–2308.305).</li>
      <li><strong>Payment methods:</strong> Vehicle storage facilities must accept multiple payment types — not cash only. Credit cards, debit cards, and electronic checks are required options.</li>
      <li><strong>Tow ticket:</strong> The towing company must provide a tow ticket with the licensed company name, phone number, TDLR registration number, and operator license number.</li>
      <li><strong>Fee schedule:</strong> Towing companies must provide their nonconsent fee schedule to storage facilities and to the public upon request.</li>
      <li><strong>Vehicle protection:</strong> Storage facilities must protect your vehicle (tarp, shrink wrap, or similar) while in their possession.</li>
      <li><strong>Law enforcement notification:</strong> Towing companies must notify law enforcement within 2 hours of a nonconsensual tow from private property.</li>
      <li><strong>Personal property:</strong> You have the right to retrieve personal belongings from your vehicle.</li>
    </ul>
    <div class="rights-actions">
      <p><strong>File a complaint:</strong></p>
      <ul>
        <li><a href="https://www.tdlr.texas.gov/Complaints/" target="_blank" rel="noopener">TDLR Online Complaints</a> — Tow companies, operators, and storage facilities</li>
        <li><a href="https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint" target="_blank" rel="noopener">Texas Attorney General</a> — Consumer complaint form</li>
        <li><strong>Hidalgo County JP Courts:</strong> For McAllen, Edinburg, Pharr — file tow hearing request at your precinct</li>
        <li><strong>Cameron County JP Courts:</strong> For Harlingen, Brownsville, San Benito — file tow hearing request at your precinct</li>
      </ul>
    </div>`,
  },
  {
    id: 'rights-towed',
    title: 'What to do when your car is towed',
    icon: '🚗',
    content: `<ul>
      <li><strong>Stay calm and document everything.</strong> Take photos of the location, any signage (or lack thereof), and your parking spot before leaving the scene.</li>
      <li><strong>Call the local police non-emergency line</strong> to confirm your vehicle was towed (not stolen) and get the towing company's name and lot address.</li>
      <li><strong>Know the clock is ticking.</strong> In Texas you have <strong>14 days</strong> to request a tow hearing. Storage fees also accumulate daily.</li>
      <li><strong>Request an itemized receipt</strong> showing tow fee, storage fees, and any other charges. This is your legal right.</li>
      <li><strong>Pay under protest.</strong> Write "PAID UNDER PROTEST" on your receipt. This preserves your right to dispute the charges later.</li>
      <li><strong>Photograph the tow lot</strong> — the condition of your vehicle, the posted rate sheet, and any damage.</li>
      <li><strong>Do NOT sign anything</strong> that waives your right to dispute the tow or file a complaint.</li>
      <li><strong>In Texas:</strong> Storage facilities must accept credit/debit cards — not cash only. Document any refusal.</li>
    </ul>`,
  },
  {
    id: 'rights-dispute',
    title: 'How to dispute a tow',
    icon: '📝',
    content: `<ul>
      <li><strong>Request a tow hearing immediately.</strong> In Texas you have only <strong>14 days</strong> to file at a Justice of the Peace court in the county where the tow happened. This deadline is strict.</li>
      <li><strong>File with TDLR</strong> — <a href="https://www.tdlr.texas.gov/Complaints/" target="_blank" rel="noopener">tdlr.texas.gov/Complaints</a>. This is separate from the court hearing — do both.</li>
      <li><strong>File with the Better Business Bureau</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a>. Creates a public record.</li>
      <li><strong>Contact the property owner/manager</strong> — they authorized the tow and may share liability.</li>
      <li><strong>Document everything:</strong> photos of signage (or lack thereof), your parking spot, the tow lot, and all receipts.</li>
      <li><strong>Pay under protest</strong> and preserve your right to dispute charges at the tow hearing.</li>
      <li><strong>Verify the towing company's TDLR license</strong> — <a href="https://www.tdlr.texas.gov/LicenseSearch/" target="_blank" rel="noopener">tdlr.texas.gov/LicenseSearch</a>.</li>
    </ul>`,
  },
  {
    id: 'rights-illegal',
    title: 'When a tow may be illegal',
    icon: '⚖️',
    content: `<ul>
      <li><strong>No signage or non-compliant signage.</strong> Texas requires specific sign dimensions, colors, and content (§2308.301). Inadequate signage may invalidate the tow.</li>
      <li><strong>Cash-only payment demanded.</strong> Texas storage facilities must offer credit/debit and electronic payment options.</li>
      <li><strong>No tow ticket provided.</strong> You are entitled to a tow ticket with company name, TDLR numbers, and fee information.</li>
      <li><strong>No law enforcement notification within 2 hours</strong> of a private-property tow.</li>
      <li><strong>Vehicle not protected</strong> while in storage (no tarp or cover).</li>
      <li><strong>Excessive or undisclosed fees.</strong> Request the filed fee schedule — companies must provide it on request.</li>
      <li><strong>Retaliatory or discriminatory towing.</strong> Selective enforcement may violate fair housing or lease terms.</li>
    </ul>`,
  },
  {
    id: 'rights-complaints',
    title: 'Where to file complaints',
    icon: '📢',
    content: `<ul>
      <li><strong>TDLR (primary regulator)</strong> — <a href="https://www.tdlr.texas.gov/Complaints/" target="_blank" rel="noopener">tdlr.texas.gov/Complaints</a></li>
      <li><strong>Texas Attorney General</strong> — <a href="https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint" target="_blank" rel="noopener">texasattorneygeneral.gov</a></li>
      <li><strong>Better Business Bureau</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a></li>
      <li><strong>Justice of the Peace Court</strong> — Tow hearing request in Hidalgo or Cameron County (14-day deadline)</li>
      <li><strong>CFPB</strong> — <a href="https://www.consumerfinance.gov/complaint/" target="_blank" rel="noopener">consumerfinance.gov/complaint</a> (repo/auto-loan towing only)</li>
      <li><strong>FTC</strong> — <a href="https://reportfraud.ftc.gov/" target="_blank" rel="noopener">reportfraud.ftc.gov</a></li>
    </ul>`,
  },
];

// ── Missouri Rights — RSMo Chapter 304 ───────────────────────
const moRightsData = [
  {
    id: 'rights-mo',
    title: 'Missouri Towing Laws (RSMo § 304.157)',
    icon: '🏠',
    content: `<div class="rights-highlight">
      <p><strong>Missouri's private-property towing rules live in RSMo § 304.157.</strong> Key protections to know:</p>
    </div>
    <ul>
      <li><strong>Signage required:</strong> Private parking lots must post a sign at <strong>each entrance</strong>, at least <strong>17 × 22 inches with 1-inch lettering</strong>, prohibiting public parking, disclosing the <strong>maximum tow and storage fee</strong>, and listing a contact number to locate towed vehicles.</li>
      <li><strong>Owner must be present:</strong> For most non-emergency tows, the property owner, lessee, or security manager must be physically present to authorize the tow — towing companies cannot patrol and tow on their own initiative.</li>
      <li><strong>Time thresholds for unattended vehicles:</strong> Owner-occupied residential property (4 units or fewer): <strong>10 hours</strong> after law enforcement notification. Other private property: <strong>96 hours</strong>. Signed parking lots with active enforcement: no waiting period.</li>
      <li><strong>Law enforcement notification:</strong> For signed-lot tows, the property owner must file an abandoned-property report with local law enforcement within <strong>2 hours</strong>. For other tows, within <strong>24 hours</strong>.</li>
      <li><strong>NCIC check required:</strong> Before authorizing the tow, law enforcement must check NCIC and Missouri stolen-vehicle databases.</li>
      <li><strong>Knowingly false authorization is a Class C misdemeanor</strong> for the property owner who authorizes an illegal tow.</li>
      <li><strong>What Missouri law does NOT require:</strong> Unlike Kentucky, Missouri's statute does not mandate that towing companies accept credit cards. It also does not cap drop fees or set a maximum tow fee statewide. Many of these protections only exist via local city ordinances.</li>
    </ul>
    <div class="rights-actions">
      <p><strong>File a complaint:</strong></p>
      <ul>
        <li><a href="https://ago.mo.gov/file-a-complaint" target="_blank" rel="noopener">Missouri Attorney General</a> — Consumer Protection Division</li>
        <li><strong>Columbia:</strong> File with City of Columbia 311 or the Office of the City Manager</li>
        <li><strong>Kansas City:</strong> Public Works oversees city tow contracts — kcmo.gov</li>
        <li><strong>St. Louis:</strong> Streets Department; private-lot disputes go to the AG or BBB</li>
        <li><strong>Small Claims Court:</strong> Missouri small claims jurisdiction is up to <strong>$5,000</strong>. Filing fees vary by county.</li>
      </ul>
    </div>`,
  },
  {
    id: 'rights-towed',
    title: 'What to do when your car is towed',
    icon: '🚗',
    content: `<ul>
      <li><strong>Document the scene before you leave.</strong> Photograph any signage (or lack of it) at the property entrance — Missouri requires 17×22-inch signs at every entrance.</li>
      <li><strong>Call the non-emergency police line</strong> to confirm the tow was reported. RSMo § 304.157 requires law enforcement notification within 2 hours for signed-lot tows.</li>
      <li><strong>Ask for the abandoned-property report.</strong> Property owners are legally required to file one. Get the report number.</li>
      <li><strong>Request an itemized receipt</strong> from the storage facility showing tow fee, daily storage fee, and any other charges.</li>
      <li><strong>Pay under protest.</strong> Write "PAID UNDER PROTEST" on your receipt to preserve dispute rights.</li>
      <li><strong>Photograph the tow lot:</strong> the condition of your vehicle, the posted rate sheet, the maximum-fee sign that should have been at the lot entrance.</li>
      <li><strong>Do NOT sign anything</strong> that waives your right to dispute the tow.</li>
    </ul>`,
  },
  {
    id: 'rights-dispute',
    title: 'How to dispute a tow in Missouri',
    icon: '📝',
    content: `<ul>
      <li><strong>Verify the signage matched RSMo § 304.157.</strong> 17×22-inch signs with 1-inch lettering, posted at every entrance, listing the maximum fee and a contact number. Missing or non-compliant signage may invalidate the tow.</li>
      <li><strong>Request the abandoned-property report.</strong> If the property owner didn't file one within the required window (2 or 24 hours), the tow was unauthorized.</li>
      <li><strong>Check if the property owner was actually present</strong> at the time of the tow — required for most non-emergency private-property tows.</li>
      <li><strong>File with the Missouri AG</strong> — <a href="https://ago.mo.gov/file-a-complaint" target="_blank" rel="noopener">ago.mo.gov</a>. Consumer Protection Division.</li>
      <li><strong>File with the BBB</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a>. Creates a public record visible on the towing company's BBB profile.</li>
      <li><strong>Small claims:</strong> Missouri small claims handle disputes up to $5,000. No attorney required.</li>
    </ul>`,
  },
  {
    id: 'rights-illegal',
    title: 'When a Missouri tow may be illegal',
    icon: '⚖️',
    content: `<ul>
      <li><strong>Missing or undersized signage</strong> — RSMo § 304.157 requires 17×22-inch signs with 1-inch lettering at every entrance.</li>
      <li><strong>No maximum fee disclosed on the sign</strong> — the sign must state the maximum tow and storage fee.</li>
      <li><strong>Property owner not present</strong> at the time of the tow (and the vehicle wasn't there long enough to be considered abandoned — 10 hours residential, 96 hours other).</li>
      <li><strong>No abandoned-property report filed</strong> with law enforcement within the required window.</li>
      <li><strong>No NCIC check performed</strong> by law enforcement before the tow was authorized.</li>
      <li><strong>Excessive charges beyond the disclosed maximum</strong> on the property's signage.</li>
    </ul>`,
  },
  {
    id: 'rights-complaints',
    title: 'Where to file complaints',
    icon: '📢',
    content: `<ul>
      <li><strong>Missouri Attorney General</strong> — <a href="https://ago.mo.gov/file-a-complaint" target="_blank" rel="noopener">ago.mo.gov/file-a-complaint</a></li>
      <li><strong>Better Business Bureau</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a></li>
      <li><strong>Local Police Non-Emergency Line</strong> — to dispute whether the abandoned-property report was filed</li>
      <li><strong>Small Claims Court</strong> — claims up to $5,000, no attorney needed</li>
      <li><strong>City-specific:</strong> Columbia 311, Kansas City Public Works, St. Louis Streets Dept</li>
      <li><strong>FTC</strong> — <a href="https://reportfraud.ftc.gov/" target="_blank" rel="noopener">reportfraud.ftc.gov</a> (for pattern/practice complaints)</li>
    </ul>`,
  },
];

// ── Michigan Rights — MCL § 257.252a et seq. ─────────────────
const miRightsData = [
  {
    id: 'rights-mi',
    title: 'Michigan Towing Laws (MCL § 257.252a et seq.)',
    icon: '🏠',
    content: `<div class="rights-highlight">
      <p><strong>Michigan handles private-property towing through the abandoned-vehicle framework in the Motor Vehicle Code.</strong> Key protections:</p>
    </div>
    <ul>
      <li><strong>Police must be notified before removal.</strong> The towing company is required to notify a police agency by phone (or otherwise) before towing a vehicle from private property. The agency runs a stolen-vehicle check and enters the tow into the Law Enforcement Information Network within 24 hours.</li>
      <li><strong>Secretary of State must mail you notice.</strong> Within 7 days of the police entering your vehicle as abandoned, the Michigan Secretary of State must mail notice to the last titled owner and any lienholder. The SOS also posts the vehicle on a public abandoned-vehicle website.</li>
      <li><strong>$40 redemption fee + storage.</strong> To get your vehicle released without a hearing, you pay the $40 statutory fee plus accrued towing and storage charges. $25 of that fee goes to Michigan's Abandoned Vehicle Fund.</li>
      <li><strong>20-day hearing window.</strong> You have <strong>20 days</strong> from the notice date to file a petition contesting (a) whether your vehicle was actually abandoned, or (b) whether the towing/storage fees are reasonable. Posting a bond for the fees keeps the vehicle out of disposal while the hearing is pending.</li>
      <li><strong>Free first visit to retrieve personal property.</strong> Vehicle storage facilities must let you inspect and retrieve personal belongings on your first visit at no charge. Subsequent visits may cost up to $25.</li>
      <li><strong>Fee reasonableness can be challenged</strong> unless the towing company is operating under a contract with a local government unit that complies with MCL § 257.252i.</li>
      <li><strong>Abandoning a vehicle is a $50 civil infraction</strong> for the owner — but redeeming the vehicle before disposal avoids the fine.</li>
      <li><strong>What Michigan law does NOT mandate statewide:</strong> minimum sign sizes, required credit-card acceptance, or drop-fee caps. These vary by local ordinance — Detroit, Ann Arbor, and East Lansing each have their own private-tow rules layered on top.</li>
    </ul>
    <div class="rights-highlight" style="margin-top:1rem">
      <p><strong>Detroit residents:</strong> Predatory private-property towing in Detroit was the subject of the federal class action <em>Robertson v. Breakthrough Towing</em> (E.D. Mich., 2019) — see the Issue page for the full case. The complaint documented towing of legally parked cars, skipped notice requirements, and cash-only ransom demands. The case was dismissed on summary judgment in 2024 but the pattern remains documented.</p>
    </div>
    <div class="rights-actions">
      <p><strong>File a complaint:</strong></p>
      <ul>
        <li><a href="https://www.michigan.gov/ag/complaints" target="_blank" rel="noopener">Michigan Attorney General</a> — Consumer Protection Division</li>
        <li><a href="https://www.michigan.gov/sos" target="_blank" rel="noopener">Michigan Secretary of State</a> — Abandoned-vehicle status and registry</li>
        <li><strong>Local police agency</strong> that received the tow notification — request the LEIN entry and verify the tow was reported</li>
        <li><strong>District Court</strong> in the city/township where the tow occurred — 20-day hearing window</li>
        <li><strong>City-specific:</strong> Detroit has DPD's Major Crimes Division for towing investigations; Ann Arbor and East Lansing both have local consumer-services offices</li>
      </ul>
    </div>`,
  },
  {
    id: 'rights-towed',
    title: 'What to do when your car is towed',
    icon: '🚗',
    content: `<ul>
      <li><strong>Call the local police non-emergency line first.</strong> Michigan law requires the towing company to notify them. If police have no record of the tow, that's a violation of MCL § 257.252a.</li>
      <li><strong>Check the Secretary of State abandoned-vehicle registry.</strong> The SOS posts every abandoned-vehicle entry publicly within ~7 days.</li>
      <li><strong>Document the scene before leaving.</strong> Photograph signage (or lack of), your parking spot, and surroundings. While MI doesn't have statewide sign-size rules, many cities do.</li>
      <li><strong>Note the 20-day clock.</strong> From the date of the SOS notice, you have 20 days to file a hearing petition in the district court covering the tow location.</li>
      <li><strong>Request an itemized receipt</strong> showing tow fee, daily storage, the $40 statutory fee, and any other charges. Pay any disputed amounts under protest.</li>
      <li><strong>Retrieve personal property — first visit free.</strong> Don't sign anything that waives your rights to the vehicle or to dispute fees.</li>
      <li><strong>Photograph the tow lot and your vehicle's condition</strong> before paying.</li>
    </ul>`,
  },
  {
    id: 'rights-dispute',
    title: 'How to dispute a tow in Michigan',
    icon: '📝',
    content: `<ul>
      <li><strong>File a petition in the district court</strong> in the city or township where the tow occurred — within <strong>20 days</strong> of the SOS notice date. You can contest the abandonment finding, the fee reasonableness, or both.</li>
      <li><strong>Post a bond</strong> (equal to the $40 fee plus accrued charges) with the court to release the vehicle while the hearing is pending. Otherwise the storage facility can hold it.</li>
      <li><strong>Verify the police notification</strong> happened before the tow. Get the LEIN entry from the local police agency — if it doesn't exist or was filed after the tow, the tow was unauthorized.</li>
      <li><strong>Check whether the towing company has a contract with the local government.</strong> If so, fee challenges are limited to MCL § 257.252i compliance. If not, you can challenge reasonableness directly.</li>
      <li><strong>File with the Michigan AG</strong> — <a href="https://www.michigan.gov/ag/complaints" target="_blank" rel="noopener">michigan.gov/ag/complaints</a> — Consumer Protection Division.</li>
      <li><strong>File with the BBB</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a>. Creates a public record on the towing company's profile.</li>
    </ul>`,
  },
  {
    id: 'rights-illegal',
    title: 'When a Michigan tow may be illegal',
    icon: '⚖️',
    content: `<ul>
      <li><strong>No police notification before removal</strong> — required by MCL § 257.252a for every private-property tow.</li>
      <li><strong>No SOS notice mailed</strong> within 7 days of the police entering the vehicle as abandoned.</li>
      <li><strong>Storage facility refused free first visit</strong> to inspect/retrieve personal property — MCL § 257.252b grants this right.</li>
      <li><strong>Fees exceed reasonable rates</strong> for a company not operating under a local-government contract. You can challenge these at the 20-day hearing.</li>
      <li><strong>Vehicle disposed of before the 20-day hearing window expired</strong> when a petition was filed and bond posted.</li>
      <li><strong>Local-ordinance violations</strong> — Detroit, Ann Arbor, Lansing, Ypsilanti, and other cities have additional rules on signage, payment methods, and fee caps that aren't in the state statute.</li>
    </ul>`,
  },
  {
    id: 'rights-complaints',
    title: 'Where to file complaints',
    icon: '📢',
    content: `<ul>
      <li><strong>Michigan Attorney General</strong> — <a href="https://www.michigan.gov/ag/complaints" target="_blank" rel="noopener">michigan.gov/ag/complaints</a> (primary state regulator for consumer towing complaints)</li>
      <li><strong>Better Business Bureau</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a></li>
      <li><strong>Local Police Agency</strong> — to verify the tow notification and LEIN entry were filed</li>
      <li><strong>District Court</strong> — 20-day hearing petition for abandonment/fee disputes</li>
      <li><strong>Michigan Secretary of State</strong> — <a href="https://www.michigan.gov/sos" target="_blank" rel="noopener">michigan.gov/sos</a> — public abandoned-vehicle registry</li>
      <li><strong>City-specific:</strong> Detroit (DPD Major Crimes), Ann Arbor and East Lansing (local consumer services)</li>
      <li><strong>FTC</strong> — <a href="https://reportfraud.ftc.gov/" target="_blank" rel="noopener">reportfraud.ftc.gov</a> (for pattern/practice complaints)</li>
    </ul>`,
  },
];

// ── Tennessee Rights — TCA § 55-16 & local ordinances ────────
const tnRightsData = [
  {
    id: 'rights-tn',
    title: 'Tennessee Towing Laws (TCA § 55-16 + local ordinances)',
    icon: '🏠',
    content: `<div class="rights-highlight">
      <p><strong>Tennessee regulates tow trucks at the state level under TCA Title 55, Chapter 16</strong> (registration, motor carrier rules, abandoned vehicles), but most private-property towing protections are set by <strong>local city ordinances</strong> — and the rules vary substantially between Memphis, Nashville, Knoxville, and Chattanooga. Always check your specific city's tow ordinance.</p>
    </div>
    <ul>
      <li><strong>Memphis (City Code Ch. 6, Art. III):</strong> Private-property tow operators must hold a city license, post visible signage at the lot entrance, accept multiple payment methods including credit cards, and itemize all charges. Memphis has historically been the focus of predatory-towing complaints in TN — see Superior Automotive &amp; Towing on the leaderboard (43 BBB complaints).</li>
      <li><strong>Nashville (Metro Code Title 12):</strong> Wrecker companies under contract with Metro Nashville must follow Metro Public Works rotation rules. Private-property tows require posted signage and itemized receipts. Metro has its own Tow-In Authorization process for nonconsensual tows.</li>
      <li><strong>Knoxville (City Code Ch. 17):</strong> Towing companies operating in Knoxville must register with the city; private-property tows require signage and notice to KPD within a defined window.</li>
      <li><strong>Chattanooga (City Code Ch. 24):</strong> Similar local registration and signage rules; CPD must be notified.</li>
      <li><strong>State-level:</strong> The Tennessee Department of Commerce &amp; Insurance regulates motor carriers including some towing operations. TCA § 55-16-101 et seq. covers commercial motor vehicle registration; abandoned-vehicle disposal is in TCA § 55-16-104.</li>
      <li><strong>Personal property retrieval:</strong> Most TN cities require storage facilities to allow retrieval of personal items without paying the tow/storage fees.</li>
    </ul>
    <div class="rights-actions">
      <p><strong>File a complaint:</strong></p>
      <ul>
        <li><a href="https://www.tn.gov/attorneygeneral.html" target="_blank" rel="noopener">Tennessee Attorney General</a> — Consumer Protection &amp; Advocate Division</li>
        <li><a href="https://www.tn.gov/commerce.html" target="_blank" rel="noopener">TN Department of Commerce &amp; Insurance</a> — for licensing/motor carrier complaints</li>
        <li><strong>Memphis:</strong> 311 / Memphis Permits Office for tow operator licensing complaints</li>
        <li><strong>Nashville:</strong> hubNashville (311) / Metro Public Works tow oversight</li>
        <li><strong>Knoxville/Chattanooga:</strong> City 311 services</li>
        <li><strong>Small Claims (General Sessions Court):</strong> TN small claims handle disputes up to <strong>$25,000</strong>. Filing fees vary by county.</li>
      </ul>
    </div>`,
  },
  {
    id: 'rights-towed',
    title: 'What to do when your car is towed',
    icon: '🚗',
    content: `<ul>
      <li><strong>Document the scene before leaving.</strong> Photograph any signage (or absence of), your parking spot, time-stamped surroundings. Local ordinances in most TN cities specify required sign content.</li>
      <li><strong>Call the local police non-emergency line</strong> to confirm the tow was reported. Memphis, Nashville, Knoxville, and Chattanooga all require notification.</li>
      <li><strong>Request an itemized receipt</strong> showing tow fee, daily storage, and any additional charges. This is your legal right in TN.</li>
      <li><strong>Pay under protest.</strong> Write "PAID UNDER PROTEST" on the receipt to preserve your right to dispute.</li>
      <li><strong>Photograph the tow lot</strong> — the condition of your vehicle, the posted rate sheet, and any visible licenses.</li>
      <li><strong>Retrieve personal property.</strong> TN cities generally require storage facilities to allow you to retrieve belongings without paying tow/storage charges.</li>
      <li><strong>Do NOT sign anything</strong> waiving your right to dispute the tow.</li>
    </ul>`,
  },
  {
    id: 'rights-dispute',
    title: 'How to dispute a tow in Tennessee',
    icon: '📝',
    content: `<ul>
      <li><strong>Check the city ordinance first.</strong> Memphis, Nashville, Knoxville, and Chattanooga each have specific signage, licensing, and notification rules. A violation may invalidate the tow.</li>
      <li><strong>Verify the tow operator's city license.</strong> Memphis and Nashville require operators to hold a current city permit for nonconsensual tows.</li>
      <li><strong>File with the TN Attorney General</strong> — <a href="https://www.tn.gov/attorneygeneral.html" target="_blank" rel="noopener">tn.gov/attorneygeneral</a> — Consumer Protection Division.</li>
      <li><strong>File with the BBB</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a>. Creates a public record on the towing company's profile and may be why Memphis has the most BBB-documented operators.</li>
      <li><strong>General Sessions Small Claims:</strong> TN small claims jurisdiction is up to <strong>$25,000</strong>. No attorney needed for under-$25k disputes.</li>
      <li><strong>City 311:</strong> Each major city has a 311 line — escalate signage or licensing violations there.</li>
    </ul>`,
  },
  {
    id: 'rights-illegal',
    title: 'When a Tennessee tow may be illegal',
    icon: '⚖️',
    content: `<ul>
      <li><strong>Missing or non-compliant signage</strong> — local ordinances (Memphis, Nashville, etc.) typically require specific sign content, size, and placement.</li>
      <li><strong>No city license</strong> — many TN cities require nonconsensual-tow operators to hold a city permit; an unlicensed tow may be voidable.</li>
      <li><strong>No itemized receipt</strong> — TN cities generally require storage facilities to provide itemized charges on request.</li>
      <li><strong>Cash-only payment demanded</strong> — most TN city codes require multiple payment methods.</li>
      <li><strong>Refusal to allow personal property retrieval</strong> without paying tow/storage fees.</li>
      <li><strong>Excessive fees</strong> beyond the city-published rate schedule (where one exists, e.g., Memphis and Nashville).</li>
    </ul>`,
  },
  {
    id: 'rights-complaints',
    title: 'Where to file complaints',
    icon: '📢',
    content: `<ul>
      <li><strong>Tennessee Attorney General</strong> — <a href="https://www.tn.gov/attorneygeneral.html" target="_blank" rel="noopener">tn.gov/attorneygeneral</a></li>
      <li><strong>Better Business Bureau</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a></li>
      <li><strong>TN Department of Commerce &amp; Insurance</strong> — <a href="https://www.tn.gov/commerce.html" target="_blank" rel="noopener">tn.gov/commerce</a> (for licensing/motor-carrier issues)</li>
      <li><strong>Memphis:</strong> 311 / Memphis Police Department Inspectional Services</li>
      <li><strong>Nashville:</strong> hubNashville (311) / Metro Public Works</li>
      <li><strong>Knoxville:</strong> Knoxville 311 / KPD non-emergency</li>
      <li><strong>Chattanooga:</strong> Chattanooga 311 / CPD non-emergency</li>
      <li><strong>General Sessions Court</strong> — small claims (up to $25,000)</li>
      <li><strong>FTC</strong> — <a href="https://reportfraud.ftc.gov/" target="_blank" rel="noopener">reportfraud.ftc.gov</a> (for pattern/practice complaints)</li>
    </ul>`,
  },
];

// ── Indiana Rights — IC 9-22 (abandoned & towed vehicles) ────
const inRightsData = [
  {
    id: 'rights-in',
    title: 'Indiana Towing Laws (IC 9-22 + local ordinances)',
    icon: '🏠',
    content: `<div class="rights-highlight">
      <p><strong>Indiana regulates towed and abandoned vehicles primarily under IC 9-22-1 (Abandoned Vehicles) and IC 9-22-5 (Notice of Tow).</strong> Most private-property tow protections are layered on by city ordinance — Indianapolis, Bloomington, West Lafayette, and Fort Wayne each have their own rules.</p>
    </div>
    <ul>
      <li><strong>Notice to law enforcement:</strong> Under IC 9-22-5, the towing operator must notify the local law enforcement agency that has jurisdiction over the location of the tow. The agency runs a stolen check and enters the vehicle into the statewide system.</li>
      <li><strong>Owner notice:</strong> The BMV (Bureau of Motor Vehicles) is notified and sends written notice to the last registered owner. You typically have 15–30 days from the notice to recover the vehicle before disposal procedures begin (timing varies by city/county).</li>
      <li><strong>Signage:</strong> Most Indiana cities require private-lot signage to authorize nonconsensual tows. Indianapolis (Code 982-201 et seq.) requires signs at every entrance disclosing the towing company name, phone, and rate.</li>
      <li><strong>Personal property retrieval:</strong> You have the right to retrieve personal belongings from a towed vehicle, generally without paying tow/storage fees first. Storage facilities may set reasonable hours.</li>
      <li><strong>Itemized fees:</strong> Tow operators must provide itemized receipts for tow, storage, and any additional fees.</li>
      <li><strong>Indianapolis (Code Title V, Ch. 982):</strong> Tow operators doing nonconsensual private-property tows in Indianapolis must hold a city license and follow specific signage and fee disclosure rules. Marion County small claims jurisdiction is up to <strong>$8,000</strong>.</li>
      <li><strong>What Indiana law does NOT mandate statewide:</strong> a uniform maximum tow fee, mandatory credit card acceptance, or a statewide drop-fee cap. These vary by local ordinance.</li>
    </ul>
    <div class="rights-actions">
      <p><strong>File a complaint:</strong></p>
      <ul>
        <li><a href="https://www.in.gov/attorneygeneral/consumer-protection-division/" target="_blank" rel="noopener">Indiana Attorney General</a> — Consumer Protection Division</li>
        <li><a href="https://www.in.gov/bmv/" target="_blank" rel="noopener">Indiana BMV</a> — abandoned-vehicle status and titling</li>
        <li><strong>Indianapolis:</strong> Indy 311 / Department of Business &amp; Neighborhood Services (DBNS)</li>
        <li><strong>Bloomington:</strong> 812-339-CITY / IU Office of Off-Campus Services for student complaints</li>
        <li><strong>Marion County Small Claims</strong> — up to $8,000, no attorney needed</li>
        <li><strong>Other counties</strong> — small claims caps vary (typically $6,000–$8,000)</li>
      </ul>
    </div>`,
  },
  {
    id: 'rights-towed',
    title: 'What to do when your car is towed',
    icon: '🚗',
    content: `<ul>
      <li><strong>Document the scene before leaving.</strong> Photograph signage (or lack of), your parking spot, and surroundings. Local Indiana ordinances specify required sign content; absence of compliant signage may invalidate the tow.</li>
      <li><strong>Call the local police non-emergency line</strong> to confirm the tow was reported. IC 9-22-5 requires notification.</li>
      <li><strong>Request an itemized receipt</strong> showing tow fee, daily storage, and any additional charges. Pay any disputed amounts under protest.</li>
      <li><strong>Retrieve personal property.</strong> You have the right to retrieve belongings from your vehicle, generally without paying the tow/storage charges first.</li>
      <li><strong>Photograph the tow lot:</strong> the condition of your vehicle, the posted rate sheet, and any visible city license.</li>
      <li><strong>Do NOT sign anything</strong> waiving your right to dispute the tow.</li>
      <li><strong>Note the BMV notice clock:</strong> if the BMV mails an abandoned-vehicle notice, deadlines run from that date.</li>
    </ul>`,
  },
  {
    id: 'rights-dispute',
    title: 'How to dispute a tow in Indiana',
    icon: '📝',
    content: `<ul>
      <li><strong>Check the local ordinance first.</strong> Indianapolis (Code Title V Ch. 982) and other major IN cities have specific signage and licensing rules — a violation may invalidate the tow.</li>
      <li><strong>Verify the tow operator's city license</strong> if you're in Indianapolis, Fort Wayne, or other licensing cities.</li>
      <li><strong>File with the Indiana Attorney General</strong> — <a href="https://www.in.gov/attorneygeneral/consumer-protection-division/" target="_blank" rel="noopener">in.gov/attorneygeneral</a> — Consumer Protection Division.</li>
      <li><strong>File with the BBB</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a>. Creates a public record on the towing company's BBB profile.</li>
      <li><strong>Small claims:</strong> Marion County (Indianapolis) handles disputes up to <strong>$8,000</strong>. Other Indiana counties typically $6,000–$8,000. No attorney required.</li>
      <li><strong>City 311 / non-emergency lines:</strong> Indy 311 for Indianapolis; 812-339-CITY for Bloomington.</li>
    </ul>`,
  },
  {
    id: 'rights-illegal',
    title: 'When an Indiana tow may be illegal',
    icon: '⚖️',
    content: `<ul>
      <li><strong>No police notification</strong> — required under IC 9-22-5 for any tow.</li>
      <li><strong>Missing or non-compliant signage</strong> — local ordinances in Indianapolis and other cities require specific sign content and placement.</li>
      <li><strong>No city license</strong> where the city requires one for nonconsensual tows (Indianapolis, Fort Wayne).</li>
      <li><strong>No itemized receipt</strong> — required for tow + storage charges.</li>
      <li><strong>Refusal to allow personal property retrieval</strong> without paying tow/storage fees.</li>
      <li><strong>Excessive fees</strong> beyond the city-published rate schedule (where one exists).</li>
    </ul>`,
  },
  {
    id: 'rights-complaints',
    title: 'Where to file complaints',
    icon: '📢',
    content: `<ul>
      <li><strong>Indiana Attorney General</strong> — <a href="https://www.in.gov/attorneygeneral/consumer-protection-division/" target="_blank" rel="noopener">in.gov/attorneygeneral</a></li>
      <li><strong>Better Business Bureau</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a></li>
      <li><strong>Indiana BMV</strong> — <a href="https://www.in.gov/bmv/" target="_blank" rel="noopener">in.gov/bmv</a> — abandoned-vehicle status</li>
      <li><strong>Indianapolis:</strong> Indy 311 / Department of Business &amp; Neighborhood Services</li>
      <li><strong>Bloomington:</strong> 812-339-CITY / IU Off-Campus Services</li>
      <li><strong>West Lafayette/Lafayette:</strong> City 311 / Purdue Police for on-campus tows</li>
      <li><strong>Small Claims Court</strong> — up to $8,000 in most IN counties</li>
      <li><strong>FTC</strong> — <a href="https://reportfraud.ftc.gov/" target="_blank" rel="noopener">reportfraud.ftc.gov</a> (for pattern/practice complaints)</li>
    </ul>`,
  },
];

// ── Ohio Rights — ORC § 4513.60 et seq. ──────────────────────
const ohRightsData = [
  {
    id: 'rights-oh',
    title: 'Ohio Towing Laws (ORC § 4513.60–§ 4513.69 + local ordinances)',
    icon: '🏠',
    content: `<div class="rights-highlight">
      <p><strong>Ohio regulates nonconsensual towing under Ohio Revised Code Chapter 4513 (Operation of Motor Vehicles).</strong> Cities (Columbus, Cincinnati, Cleveland, Akron, Dayton, Toledo) layer additional rules on top — particularly around signage and licensing.</p>
    </div>
    <ul>
      <li><strong>ORC § 4513.60 — abandoned junk on private property:</strong> A vehicle left on private property without permission is subject to removal. The towing company must report the tow to the local law enforcement agency.</li>
      <li><strong>ORC § 4513.601 — private tow-away zones:</strong> Property owners may have vehicles towed from a private tow-away zone, but signage is required. Signs must be visible from each driveway/entrance and must include the towing company name and 24-hour phone, and indicate that the property is a private tow-away zone.</li>
      <li><strong>ORC § 4513.69 — payment methods:</strong> Towing operators in Ohio must accept cash, credit cards, debit cards, and electronic funds transfer as payment for tow and storage charges. Cash-only is a violation.</li>
      <li><strong>Personal property retrieval:</strong> You have the right to retrieve personal items from a towed vehicle. The storage facility cannot withhold belongings to force payment.</li>
      <li><strong>Itemized receipt:</strong> Required by state law and most city ordinances.</li>
      <li><strong>Columbus, Cincinnati, Cleveland, Akron, Dayton, Toledo:</strong> Each has additional ordinances regulating licensing of nonconsensual-tow operators, signage specifics, and complaint procedures. Always check your city code in addition to ORC § 4513.</li>
      <li><strong>Detroit-area note (for Toledo residents):</strong> Toledo borders MI; cross-border tows are subject to the receiving state's rules. If your vehicle was towed across the OH/MI line, see Robertson v. Breakthrough Towing on the Issue page.</li>
    </ul>
    <div class="rights-actions">
      <p><strong>File a complaint:</strong></p>
      <ul>
        <li><a href="https://www.ohioattorneygeneral.gov/about-ag/service-divisions/consumer-protection" target="_blank" rel="noopener">Ohio Attorney General</a> — Consumer Protection Section</li>
        <li><strong>Columbus:</strong> 311 / Department of Public Safety License Section</li>
        <li><strong>Cincinnati:</strong> CityLink (311) / CPD non-emergency for tow notification verification</li>
        <li><strong>Cleveland:</strong> 311 / City Public Safety</li>
        <li><strong>Akron / Toledo / Dayton:</strong> City 311 services</li>
        <li><strong>Small Claims Court (Municipal Court Small Claims Division):</strong> Ohio small claims handle disputes up to <strong>$6,000</strong>. Filing fees vary by county; no attorney required.</li>
      </ul>
    </div>`,
  },
  {
    id: 'rights-towed',
    title: 'What to do when your car is towed',
    icon: '🚗',
    content: `<ul>
      <li><strong>Document the scene before leaving.</strong> Photograph the signage (or absence of), your parking spot, and any time-stamped surroundings. ORC § 4513.601 requires specific sign content.</li>
      <li><strong>Call the local police non-emergency line</strong> to confirm the tow was reported.</li>
      <li><strong>Request an itemized receipt</strong> showing tow fee, daily storage, and any additional charges. State law requires it.</li>
      <li><strong>Insist on credit/debit acceptance.</strong> ORC § 4513.69 requires Ohio tow operators to accept cash, credit, debit, and EFT. Cash-only demands are a state-law violation.</li>
      <li><strong>Pay under protest.</strong> Write "PAID UNDER PROTEST" on the receipt to preserve your right to dispute.</li>
      <li><strong>Retrieve personal property.</strong> You have the right to recover belongings without paying the tow/storage charges first.</li>
      <li><strong>Photograph the tow lot</strong> — vehicle condition, posted rate sheet, any visible city license.</li>
      <li><strong>Do NOT sign anything</strong> waiving your right to dispute the tow.</li>
    </ul>`,
  },
  {
    id: 'rights-dispute',
    title: 'How to dispute a tow in Ohio',
    icon: '📝',
    content: `<ul>
      <li><strong>Verify the signage matches ORC § 4513.601</strong> — signs must be visible from every driveway/entrance and disclose the towing company name and 24-hour phone. Missing or non-compliant signage may invalidate the tow.</li>
      <li><strong>Verify the operator accepted multiple payment methods.</strong> ORC § 4513.69 requires cash + credit + debit + EFT. Cash-only refusal is grounds for a complaint to the Ohio AG.</li>
      <li><strong>Verify the police notification</strong> happened. Get the police report or LEDS entry from the local agency.</li>
      <li><strong>File with the Ohio Attorney General</strong> — <a href="https://www.ohioattorneygeneral.gov/about-ag/service-divisions/consumer-protection" target="_blank" rel="noopener">ohioattorneygeneral.gov</a> — Consumer Protection.</li>
      <li><strong>File with the BBB</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a>. Creates a public record on the towing company's profile.</li>
      <li><strong>Small Claims:</strong> Municipal Court Small Claims Division handles disputes up to <strong>$6,000</strong>. No attorney required.</li>
      <li><strong>City 311:</strong> Columbus, Cincinnati, Cleveland, Akron, Dayton, and Toledo all have 311 lines for ordinance/license complaints.</li>
    </ul>`,
  },
  {
    id: 'rights-illegal',
    title: 'When an Ohio tow may be illegal',
    icon: '⚖️',
    content: `<ul>
      <li><strong>Missing or non-compliant signage</strong> — ORC § 4513.601 requires visible signs at each entrance with company name and 24-hour phone.</li>
      <li><strong>Cash-only payment demanded</strong> — violates ORC § 4513.69. The operator must accept credit, debit, and EFT.</li>
      <li><strong>No police notification</strong> for a private-property tow.</li>
      <li><strong>No itemized receipt</strong> for tow + storage charges.</li>
      <li><strong>Refusal to allow personal property retrieval</strong> without paying tow/storage fees.</li>
      <li><strong>Operating without required city license</strong> (Columbus, Cincinnati, Cleveland, etc.).</li>
      <li><strong>Excessive fees beyond what city ordinance allows</strong> where a cap exists.</li>
    </ul>`,
  },
  {
    id: 'rights-complaints',
    title: 'Where to file complaints',
    icon: '📢',
    content: `<ul>
      <li><strong>Ohio Attorney General</strong> — <a href="https://www.ohioattorneygeneral.gov/about-ag/service-divisions/consumer-protection" target="_blank" rel="noopener">ohioattorneygeneral.gov</a></li>
      <li><strong>Better Business Bureau</strong> — <a href="https://www.bbb.org/file-a-complaint" target="_blank" rel="noopener">bbb.org/file-a-complaint</a></li>
      <li><strong>Columbus:</strong> 311 / Department of Public Safety License Section</li>
      <li><strong>Cincinnati:</strong> CityLink (311) / CPD non-emergency</li>
      <li><strong>Cleveland:</strong> 311 / City Public Safety</li>
      <li><strong>Akron / Toledo / Dayton:</strong> City 311 services</li>
      <li><strong>Municipal Court Small Claims</strong> — up to $6,000, no attorney needed</li>
      <li><strong>FTC</strong> — <a href="https://reportfraud.ftc.gov/" target="_blank" rel="noopener">reportfraud.ftc.gov</a> (for pattern/practice complaints)</li>
    </ul>`,
  },
];

// ── Per-state dataset bundles ─────────────────────────────────
export const stateDatasets = {
  KY: {
    region: 'University Markets',
    leaderboardTitle: 'Kentucky towing companies, ranked by BBB complaints.',
    leaderboardSub: 'Coverage concentrates on the 8 KY public 4-year university markets — UK (Lexington), UofL (Louisville), WKU (Bowling Green), EKU (Richmond), NKU (Highland Heights), Murray State, Morehead State, and Kentucky State (Frankfort). Sorted by verified BBB complaint count. Filter by campus to see the operators tagged for each university. Click Details on any card for notes, federal court records, and BBB profile.',
    rightsTitle: 'Know your rights in Kentucky.',
    leaderboard: kyLeaderboard,
    problemStats: [
      { value: 14, suffix: '', prefix: '', label: 'Companies Tracked', detail: 'Kentucky towing operators with verified BBB profiles' },
      { value: 56, suffix: '', prefix: '', label: 'BBB Complaints', detail: 'Total across tracked companies — synced June 2026' },
      { value: 8, suffix: '', prefix: '', label: 'Campus Markets', detail: 'All 8 KY public universities — UK · UofL · WKU · EKU · NKU · Murray State · Morehead State · Kentucky State' },
      { value: 2, suffix: '', prefix: '', label: 'Active Litigation', detail: 'Class actions and municipal fee-cap lawsuits on record' },
    ],
    rightsData,
    dataSources: baseDataSources,
  },
  TX: {
    region: 'Rio Grande Valley',
    leaderboardTitle: 'Rio Grande Valley towing companies, ranked by BBB complaints.',
    leaderboardSub: 'Covering McAllen, Edinburg, Harlingen, Pharr, San Benito, and Donna. Filter by UTRGV or STC campus area. Houston and Dallas not yet included.',
    rightsTitle: 'Know your rights in Texas.',
    leaderboard: txRgvLeaderboard,
    problemStats: [
      { value: 8, suffix: '', prefix: '', label: 'RGV Companies', detail: 'Towing operators with verified BBB profiles in the Valley' },
      { value: 7, suffix: '', prefix: '', label: 'BBB Complaints', detail: 'Total across tracked RGV companies — synced June 2026' },
      { value: 5, suffix: '', prefix: '', label: 'Campus Markets', detail: 'UTRGV and STC campus areas tagged' },
      { value: 14, suffix: ' days', prefix: '', label: 'Tow Hearing Deadline', detail: 'Request a justice court hearing within 14 days of the tow (TX Occ. Code §2308.456)' },
    ],
    rightsData: txRightsData,
    dataSources: [
      ...baseDataSources.filter(s => !['ky-courts', 'state-licensing', 'state-ag'].includes(s.id)),
      {
        id: 'tdlr',
        name: 'Texas TDLR',
        icon: '🪪',
        description: 'Texas Department of Licensing and Regulation oversees all tow truck operators and vehicle storage facilities in Texas. Primary regulator for nonconsensual towing complaints and license verification.',
        dataProvided: 'License status, complaint filings, tow hearing rules, consumer rights',
        status: 'active',
        url: 'https://www.tdlr.texas.gov/towing/',
      },
      {
        id: 'tx-ag',
        name: 'Texas Attorney General',
        icon: '📜',
        description: 'Consumer Protection Division handles deceptive trade practice complaints, including towing fee disputes and property manager kickback schemes.',
        dataProvided: 'Consumer complaints, enforcement actions',
        status: 'active',
        url: 'https://www.texasattorneygeneral.gov/consumer-protection',
      },
    ],
  },
  MO: {
    region: 'University Markets',
    leaderboardTitle: 'Missouri towing companies, ranked by BBB complaints.',
    leaderboardSub: 'Covering Columbia (Mizzou), Springfield (Missouri State), Kansas City (UMKC), St. Louis (UMSL/SLU), and Rolla (Missouri S&T). BBB-listed operators here are mostly accredited — apartment-contracted and city-impound operators often do not file with BBB and are not yet captured.',
    rightsTitle: 'Know your rights in Missouri.',
    leaderboard: moLeaderboard,
    problemStats: [
      { value: 21, suffix: '', prefix: '', label: 'MO Companies', detail: 'BBB-listed towing operators across 5 university markets' },
      { value: 18, suffix: '', prefix: '', label: 'BBB Complaints', detail: 'Total across tracked MO companies — synced June 2026' },
      { value: 5, suffix: '', prefix: '', label: 'Campus Markets', detail: 'Mizzou · Missouri State · UMKC · UMSL/SLU · Missouri S&T' },
      { value: 17, suffix: '×22"', prefix: '', label: 'Sign Min Size', detail: 'RSMo § 304.157 — required at every lot entrance' },
    ],
    rightsData: moRightsData,
    dataSources: [
      ...baseDataSources.filter(s => !['ky-courts', 'state-licensing', 'state-ag'].includes(s.id)),
      {
        id: 'mo-ag',
        name: 'Missouri Attorney General',
        icon: '📜',
        description: 'Consumer Protection Division handles deceptive trade practice complaints, including towing fee disputes and signage-violation tows under RSMo § 304.157.',
        dataProvided: 'Consumer complaints, enforcement actions',
        status: 'active',
        url: 'https://ago.mo.gov/file-a-complaint',
      },
      {
        id: 'mo-revisor',
        name: 'Missouri Revised Statutes',
        icon: '📚',
        description: 'Full text of RSMo § 304.157 — Missouri\'s private-property towing statute. Signage rules, time thresholds, and notification requirements.',
        dataProvided: 'Statutory text, legislative updates',
        status: 'active',
        url: 'https://revisor.mo.gov/main/OneSection.aspx?section=304.157',
      },
    ],
  },
  MI: {
    region: 'University Markets',
    leaderboardTitle: 'Michigan towing companies, ranked by BBB complaints.',
    leaderboardSub: 'Michigan has 15 public 4-year universities, but BBB coverage of MI towing is sparse — only 3 of those university cities (Kalamazoo/WMU, Grand Rapids/GVSU, Houghton/Michigan Tech) have any BBB-listed primary towing operator. The other 12 — including Ann Arbor (UM), East Lansing (MSU), Detroit (Wayne State), Ypsilanti (EMU), Mt. Pleasant (CMU), Dearborn, Flint, Rochester, Marquette, Big Rapids, Saginaw, and Sault Ste. Marie — have zero BBB-listed primary towing companies in-city. For Detroit specifically, see Robertson v. Breakthrough Towing on the Issue page.',
    rightsTitle: 'Know your rights in Michigan.',
    leaderboard: miLeaderboard,
    problemStats: [
      { value: 6, suffix: '', prefix: '', label: 'MI Companies', detail: 'BBB-listed primary towing operators in MI university cities' },
      { value: 5, suffix: '', prefix: '', label: 'BBB Complaints', detail: 'Total across tracked MI companies — synced June 2026' },
      { value: 15, suffix: '', prefix: '', label: 'MI Public Universities', detail: 'Only 3 of 15 have BBB-listed primary towing operators in-city' },
      { value: 20, suffix: ' days', prefix: '', label: 'Hearing Window', detail: 'MCL § 257.252a — 20-day petition deadline after SOS notice' },
    ],
    rightsData: miRightsData,
    dataSources: [
      ...baseDataSources.filter(s => !['ky-courts', 'state-licensing', 'state-ag'].includes(s.id)),
      {
        id: 'mi-ag',
        name: 'Michigan Attorney General',
        icon: '📜',
        description: 'Consumer Protection Division — primary state agency for towing-related consumer complaints in Michigan.',
        dataProvided: 'Consumer complaints, enforcement actions',
        status: 'active',
        url: 'https://www.michigan.gov/ag/complaints',
      },
      {
        id: 'mi-sos',
        name: 'Michigan Secretary of State',
        icon: '🏛️',
        description: 'Maintains the public abandoned-vehicle registry — every private-property tow must be entered here within 24 hours by the police agency that received the tow notice.',
        dataProvided: 'Abandoned-vehicle registry, titled-owner notice records',
        status: 'active',
        url: 'https://www.michigan.gov/sos',
      },
      {
        id: 'mi-statutes',
        name: 'Michigan Legislature',
        icon: '📚',
        description: 'Full text of MCL § 257.252a–§ 257.252i — Michigan\'s private-property towing and abandoned-vehicle statutes.',
        dataProvided: 'Statutory text, procedural rules, fee schedules',
        status: 'active',
        url: 'https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-257-252a',
      },
    ],
  },
  TN: {
    region: 'University Markets',
    leaderboardTitle: 'Tennessee towing companies, ranked by BBB complaints.',
    leaderboardSub: 'Covers 7 of Tennessee\'s 9 public 4-year universities — UT Knoxville, UT Chattanooga, UT Martin, University of Memphis, Tennessee State (Nashville), Austin Peay (Clarksville), and Tennessee Tech (Cookeville). Two are not yet covered: Middle Tennessee State (Murfreesboro) and East Tennessee State (Johnson City) — neither city has BBB-listed in-city primary towing operators. Memphis dominates the leaderboard with 13 of 27 tracked operators, including Superior Automotive & Towing (43 complaints — the highest count tracked anywhere on TowedYa).',
    rightsTitle: 'Know your rights in Tennessee.',
    leaderboard: tnLeaderboard,
    problemStats: [
      { value: 27, suffix: '', prefix: '', label: 'TN Companies', detail: 'BBB-listed primary towing operators across TN university markets' },
      { value: 75, suffix: '', prefix: '', label: 'BBB Complaints', detail: 'Total across tracked TN companies — synced June 2026' },
      { value: 7, suffix: '', prefix: '', label: 'Universities Covered', detail: '7 of 9 TN public 4-year universities — MTSU and ETSU still uncovered' },
      { value: 25, suffix: 'K', prefix: '$', label: 'Small Claims Cap', detail: 'TN General Sessions handles disputes up to $25,000 — no attorney needed' },
    ],
    rightsData: tnRightsData,
    dataSources: [
      ...baseDataSources.filter(s => !['ky-courts', 'state-licensing', 'state-ag'].includes(s.id)),
      {
        id: 'tn-ag',
        name: 'Tennessee Attorney General',
        icon: '📜',
        description: 'Consumer Protection & Advocate Division — primary state agency for towing-related consumer complaints in Tennessee.',
        dataProvided: 'Consumer complaints, enforcement actions, deceptive practices investigations',
        status: 'active',
        url: 'https://www.tn.gov/attorneygeneral.html',
      },
      {
        id: 'tn-commerce',
        name: 'TN Department of Commerce & Insurance',
        icon: '🪪',
        description: 'Regulates motor carriers including some towing operations. Handles licensing complaints for commercially-registered tow operators under TCA Title 55, Chapter 16.',
        dataProvided: 'Motor carrier registration, licensing enforcement',
        status: 'active',
        url: 'https://www.tn.gov/commerce.html',
      },
      {
        id: 'tn-statutes',
        name: 'Tennessee Code Annotated',
        icon: '📚',
        description: 'TCA Title 55, Chapter 16 — Tennessee\'s tow truck and abandoned-vehicle statutes. Note: most private-property tow protections are in local city ordinances, not state law.',
        dataProvided: 'State statutory text — Title 55 Chapter 16',
        status: 'active',
        url: 'https://www.tn.gov/sos/effective-dates-of-acts.html',
      },
    ],
  },
  IN: {
    region: 'University Markets',
    leaderboardTitle: 'Indiana towing companies, ranked by BBB complaints.',
    leaderboardSub: 'Covers operators tagged to all 12 IU/Purdue public-university markets. Indianapolis dominates with 7 BBB-listed operators (serving IU Indianapolis and Purdue Indianapolis, formerly IUPUI). Seven IN university cities have ZERO BBB-listed primary towing operators in-city — Muncie (Ball State), Terre Haute (Indiana State), South Bend (IU South Bend), New Albany (IU Southeast), Evansville (USI), Kokomo (IU Kokomo), Fort Wayne (Purdue Fort Wayne). For those campuses, we tag the nearest-metro BBB-listed operator and call out the geography in each entry.',
    rightsTitle: 'Know your rights in Indiana.',
    leaderboard: inLeaderboard,
    problemStats: [
      { value: 18, suffix: '', prefix: '', label: 'IN Companies', detail: 'BBB-listed primary towing operators across IN university markets' },
      { value: 5, suffix: '', prefix: '', label: 'BBB Complaints', detail: 'Total across tracked IN companies — synced June 2026' },
      { value: 12, suffix: '', prefix: '', label: 'Campus Markets', detail: 'All 12 IU/Purdue public-university markets — 5 have in-city operators, 7 use nearest-metro' },
      { value: 8, suffix: 'K', prefix: '$', label: 'Marion Small Claims', detail: 'Marion County (Indianapolis) small claims handles disputes up to $8,000' },
    ],
    rightsData: inRightsData,
    dataSources: [
      ...baseDataSources.filter(s => !['ky-courts', 'state-licensing', 'state-ag'].includes(s.id)),
      {
        id: 'in-ag',
        name: 'Indiana Attorney General',
        icon: '📜',
        description: 'Consumer Protection Division — primary state agency for towing-related consumer complaints in Indiana.',
        dataProvided: 'Consumer complaints, enforcement actions',
        status: 'active',
        url: 'https://www.in.gov/attorneygeneral/consumer-protection-division/',
      },
      {
        id: 'in-bmv',
        name: 'Indiana BMV',
        icon: '🏛️',
        description: 'Bureau of Motor Vehicles — mails abandoned-vehicle notices to last registered owner under IC 9-22-1. Track your vehicle\'s abandoned status here.',
        dataProvided: 'Abandoned-vehicle records, owner notice tracking',
        status: 'active',
        url: 'https://www.in.gov/bmv/',
      },
    ],
  },
  OH: {
    region: 'University Markets',
    leaderboardTitle: 'Ohio towing companies, ranked by BBB complaints.',
    leaderboardSub: 'Covers operators tagged to all 13 OH public 4-year university markets. 7 cities have in-city BBB-listed operators (Columbus/OSU, Cincinnati/UC, Toledo/UToledo, Akron/UAkron, Bowling Green/BGSU, Cleveland/CSU, Dayton/Wright State). 6 university cities have ZERO BBB-listed in-city primary towing operators — Kent (Kent State), Athens (Ohio U), Oxford (Miami), Youngstown (YSU), Wilberforce (Central State), Portsmouth (Shawnee State) — those campuses are tagged on the nearest-metro operator.',
    rightsTitle: 'Know your rights in Ohio.',
    leaderboard: ohLeaderboard,
    problemStats: [
      { value: 30, suffix: '', prefix: '', label: 'OH Companies', detail: 'BBB-listed primary towing operators across OH university markets' },
      { value: 14, suffix: '', prefix: '', label: 'BBB Complaints', detail: 'Total across tracked OH companies — synced June 2026' },
      { value: 13, suffix: '', prefix: '', label: 'Campus Markets', detail: 'All 13 OH public-university markets — 7 in-city + 6 nearest-metro' },
      { value: 6, suffix: 'K', prefix: '$', label: 'Small Claims Cap', detail: 'Ohio Municipal Court small claims handles disputes up to $6,000' },
    ],
    rightsData: ohRightsData,
    dataSources: [
      ...baseDataSources.filter(s => !['ky-courts', 'state-licensing', 'state-ag'].includes(s.id)),
      {
        id: 'oh-ag',
        name: 'Ohio Attorney General',
        icon: '📜',
        description: 'Consumer Protection Section — primary state agency for towing-related consumer complaints in Ohio. Enforces ORC § 4513.69 (payment method requirements) and other tow statutes.',
        dataProvided: 'Consumer complaints, enforcement actions',
        status: 'active',
        url: 'https://www.ohioattorneygeneral.gov/about-ag/service-divisions/consumer-protection',
      },
      {
        id: 'oh-revised-code',
        name: 'Ohio Revised Code',
        icon: '📚',
        description: 'Full text of ORC § 4513.60 et seq. — Ohio\'s nonconsensual towing and abandoned-vehicle statutes. Includes the credit-card-acceptance requirement in § 4513.69.',
        dataProvided: 'Statutory text, procedural rules, fee disclosure requirements',
        status: 'active',
        url: 'https://codes.ohio.gov/ohio-revised-code/chapter-4513',
      },
    ],
  },
};

// ── Problem Stats ────────────────────────────────────────────
export const problemStats = [
  { value: 6, suffix: '', prefix: '', label: 'Companies Tracked', detail: 'Kentucky towing operators with verified BBB profiles' },
  { value: 37, suffix: '', prefix: '', label: 'BBB Complaints', detail: 'Total across tracked companies — synced June 2026' },
  { value: 2, suffix: '', prefix: '', label: 'Active Litigation', detail: 'Class actions and municipal fee-cap lawsuits on record' },
  { value: 0, suffix: '', prefix: '', label: 'Federal Oversight', detail: 'No national towing complaint database exists' },
];

// ── Complaint Trend Data (for chart) ─────────────────────────
export const complaintTrends = [
  { month: 'Jan', complaints: 14 },
  { month: 'Feb', complaints: 19 },
  { month: 'Mar', complaints: 27 },
  { month: 'Apr', complaints: 34 },
  { month: 'May', complaints: 25 },
  { month: 'Jun', complaints: 41 },
  { month: 'Jul', complaints: 48 },
  { month: 'Aug', complaints: 56 },
  { month: 'Sep', complaints: 44 },
  { month: 'Oct', complaints: 37 },
  { month: 'Nov', complaints: 29 },
  { month: 'Dec', complaints: 21 },
];

// ── KY City Complaint Breakdown ──────────────────────────────
export const kyCityData = [
  { city: 'Lexington', complaints: 112, university: 'UK', perCapita: 3.48 },
  { city: 'Louisville', complaints: 98, university: 'UofL', perCapita: 1.55 },
  { city: 'Bowling Green', complaints: 57, university: 'WKU', perCapita: 7.31 },
  { city: 'Covington', complaints: 28, university: 'NKU (nearby)', perCapita: 6.83 },
  { city: 'Owensboro', complaints: 11, university: '—', perCapita: 1.83 },
  { city: 'Richmond', complaints: 18, university: 'EKU', perCapita: 4.86 },
  { city: 'Highland Heights', complaints: 11, university: 'NKU', perCapita: 15.71 },
];

// ── Notable KY Cases (for reference in UI) ───────────────────
export const notableCases = [
  {
    id: 'chicago-santiago',
    title: 'Chicago "Towing Without Telling"',
    subtitle: 'Santiago v. City of Chicago — 1:19-cv-04652 (N.D. Ill.)',
    description: 'Federal class action under 42 U.S.C. § 1983 after the city towed and scrapped a wheelchair-accessible van without mailed notice. Certified two classes covering thousands of abandoned-vehicle tows since 2014. Settlement (~$2M, Feb 2026) requires advance mailed notice before towing or disposing of vehicles.',
    status: 'Settled / Reforms',
    type: 'federal',
    url: 'https://www.courtlistener.com/docket/15931970/santiago-v-city-of-chicago/',
  },
  {
    id: 'brookside-coleman',
    title: 'Brookside Policing-for-Profit',
    subtitle: 'Coleman v. Town of Brookside — 2:22-cv-00423 (N.D. Ala.)',
    description: 'Federal § 1983 class action against a town and Jett\'s Towing for a revenue-driven impound system: $175 mandatory town fees plus $160+ towing charges after traffic stops. DOJ filed a statement of interest. Proposed $1.5M settlement (Feb 2026) would eliminate retrieval fees and cap policing revenue.',
    status: 'Settlement Pending',
    type: 'federal',
    url: 'https://clearinghouse.net/case/43263/',
  },
  {
    id: 'breakthrough-robertson',
    title: 'Detroit Predatory Towing Scheme',
    subtitle: 'Robertson v. Breakthrough Towing — 2:19-cv-10266 (E.D. Mich.)',
    description: 'Federal class action alleging Breakthrough Towing ran an illegal impound racket with police and business partners — towing legally parked cars, skipping required notice, and demanding cash ransoms. Brought under § 1983 and RICO. Court granted summary judgment for defendants in 2024, but the complaint documents the pattern in detail.',
    status: 'Dismissed (2024)',
    type: 'federal',
    url: 'https://www.courtlistener.com/docket/14964563/robertson-v-breakthrough-towing-llc/',
  },
  {
    id: 'louisville-class-action',
    title: 'Louisville Class Action',
    subtitle: 'O\'Loughlin et al. v. Dave\'s Towing Service — No. 17-CI-5454',
    description: 'State-court class action certified in Jefferson Circuit Court covering June 2012 through November 2021. Violations include towing without proper authorization, refusing credit card payments, and failing to notify law enforcement agencies.',
    status: 'Certified / Active',
    type: 'lawsuit',
  },
  {
    id: 'bg-ordinance',
    title: 'Bowling Green Fee Cap Ordinance',
    subtitle: 'Ordinance BG2026-3 — Passed unanimously March 2026',
    description: 'City cut maximum tow fee from $175 to $125, eliminated after-hours fees, capped drop fee at $75 and boot fee at $50. The towing company sued the city claiming the ordinance is unconstitutional — federal claims dismissed, state claims pending in Warren Circuit Court.',
    status: 'Litigation Ongoing',
    type: 'legislative',
  },
  {
    id: 'fountain-square-vs-bg',
    title: 'Fountain Square v. City of Bowling Green',
    subtitle: 'Fountain Square Towing and Recovery, LLC v. City of Bowling Green, KY — W.D. Ky.',
    description: 'Federal lawsuit filed March 2026 by Fountain Square Towing challenging the constitutionality of city ordinance BG2026-3 (the $125 fee cap). Federal claims were dismissed; state-law claims remain pending in Warren Circuit Court. Surfaced from the CourtListener / RECAP federal court archive.',
    status: 'Federal Claims Dismissed',
    type: 'federal',
    url: 'https://www.courtlistener.com/docket/72362440/fountain-square-towing-and-recovery-llc-v-city-of-bowling-green-kentucky/',
  },
  {
    id: 'lanham-vs-metro-towing',
    title: 'Lexington FLSA Wage Case',
    subtitle: 'Lanham v. Metro Towing, LLC — E.D. Ky. (2013)',
    description: 'Federal Fair Labor Standards Act wage-and-hour case against Metro Towing LLC in Lexington. Filed June 2013 in the Eastern District of Kentucky, terminated October 2014. Documents internal labor-practice claims separate from consumer towing complaints. Surfaced from the CourtListener / RECAP federal court archive.',
    status: 'Terminated (2014)',
    type: 'federal',
    url: 'https://www.courtlistener.com/docket/5095040/lanham-v-metro-towing-llc/',
  },
];
