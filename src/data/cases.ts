export type Level = 'GP' | 'Ouro' | 'Prata' | 'Bronze';

export type Award = {
  category: string;
  level: Level;
  count?: number;
};

export type Case = {
  slug: string;
  name: string;
  ptName?: string;
  brand: string;
  agency: string;
  highest: Level;
  total: number;
  awards: Award[];
  note?: string;
  videoUrl?: string | null;
};

export const LEVEL_ORDER: Level[] = ['GP', 'Ouro', 'Prata', 'Bronze'];
export const LEVEL_WEIGHT: Record<Level, number> = { GP: 0, Ouro: 1, Prata: 2, Bronze: 3 };

export const LEVEL_LABEL: Record<Level, string> = {
  GP: 'Grand Prix',
  Ouro: 'Ouro',
  Prata: 'Prata',
  Bronze: 'Bronze',
};

export const FESTIVAL = {
  year: 2026,
  totalLions: 62,
  gp: 3,
  gold: 13,
  silver: 20,
  bronze: 26,
  sourceUrl: 'https://www.b9.com.br/cannes-lions-2026-leoes-brasil/',
  sourceLabel: 'B9',
};

export const CASES: Case[] = [
  {
    slug: 'could-have-been-a-heineken',
    name: 'Could Have Been a Heineken',
    brand: 'Heineken',
    agency: 'LePub',
    highest: 'GP',
    total: 9,
    awards: [
      { category: 'Social & Creator', level: 'GP' },
      { category: 'Outdoor', level: 'Ouro' },
      { category: 'Direct', level: 'Ouro', count: 2 },
      { category: 'Media', level: 'Ouro', count: 2 },
      { category: 'Brand Experience & Activation', level: 'Ouro' },
      { category: 'Audio & Radio', level: 'Prata' },
      { category: 'Direct', level: 'Prata' },
      { category: 'Brand Experience & Activation', level: 'Bronze' },
    ],
    note: 'Co-inscrição Itália e Brasil entre LePub Milão e São Paulo. O case mais premiado do Brasil no ano.',
    videoUrl: 'https://www.youtube.com/embed/fnjwj-5IWNM',
  },
  {
    slug: 'field-barcode',
    name: 'Field Barcode',
    ptName: 'Cupom em Campo',
    brand: 'Mercado Libre',
    agency: 'GUT',
    highest: 'GP',
    total: 4,
    awards: [
      { category: 'Outdoor', level: 'GP' },
      { category: 'Outdoor', level: 'Bronze' },
      { category: 'Direct', level: 'Prata' },
      { category: 'Media', level: 'Prata' },
    ],
    note: 'Campo de estádio virou código de barras de 104 metros. Quarto Grand Prix da parceria GUT e Mercado Libre.',
    videoUrl: 'https://www.youtube.com/embed/tOZsrXjjyLI',
  },
  {
    slug: 'nigrum-corpus',
    name: 'Nigrum Corpus',
    brand: 'IDOMED / Instituto YDUQS',
    agency: 'Artplan',
    highest: 'GP',
    total: 2,
    awards: [
      { category: 'Glass: The Lion for Change', level: 'GP' },
      { category: 'Creative Data', level: 'Bronze' },
    ],
    note: 'Estudo que transforma o racismo no atendimento médico em conteúdo clínico para educação. Primeiro Glass GP do Brasil.',
    videoUrl: 'https://www.youtube.com/embed/_pGUYFyL2Ys',
  },

  {
    slug: 'pedigree-caramelo',
    name: 'Pedigree Caramelo',
    brand: 'Pedigree',
    agency: 'AlmapBBDO',
    highest: 'Ouro',
    total: 6,
    awards: [
      { category: 'Creative Effectiveness', level: 'Ouro' },
      { category: 'Creative Effectiveness', level: 'Prata' },
      { category: 'Creative Effectiveness', level: 'Bronze', count: 3 },
      { category: 'Health & Wellness', level: 'Bronze' },
      { category: 'Brand Experience & Activation', level: 'Bronze' },
    ],
    note: 'Reconhecimento do vira-lata brasileiro. Mesmo case que levou Titanium em 2025.',
    videoUrl: 'https://www.youtube.com/embed/tW-1tixDG4w',
  },
  {
    slug: 'cif-clean-my-name',
    name: 'Cif Clean My Name',
    brand: 'Cif',
    agency: 'Droga5',
    highest: 'Ouro',
    total: 4,
    awards: [
      { category: 'Brand Experience & Activation', level: 'Ouro' },
      { category: 'Brand Experience & Activation', level: 'Prata' },
      { category: 'Social & Creator', level: 'Bronze' },
      { category: 'Creative Commerce', level: 'Bronze' },
    ],
    note: 'Ativação de marca mais forte do Brasil no festival.',
    videoUrl: 'https://www.youtube.com/embed/iQjOPZfp1jM',
  },
  {
    slug: 'donate-to-play',
    name: 'Donate to Play',
    ptName: 'Save the Day',
    brand: 'Grupo Pulsa',
    agency: 'Publicis Brasil',
    highest: 'Ouro',
    total: 3,
    awards: [
      { category: 'Health & Wellness', level: 'Ouro' },
      { category: 'Health & Wellness', level: 'Prata' },
      { category: 'Social & Creator', level: 'Prata' },
    ],
    videoUrl: 'https://www.youtube.com/embed/XlhntBvtUo8',
  },
  {
    slug: 'last-coke-in-the-desert',
    name: 'The Last Coke in the Desert',
    brand: 'Coca-Cola',
    agency: 'VML',
    highest: 'Ouro',
    total: 2,
    awards: [
      { category: 'Outdoor', level: 'Ouro' },
      { category: 'Brand Experience & Activation', level: 'Prata' },
    ],
    note: 'Co-inscrição multi-mercado (NYC, São Paulo, Cidade do México) com VML São Paulo entre os criadores.',
    videoUrl: 'https://www.youtube.com/embed/QdBpDFxpKHE',
  },
  {
    slug: 'dancebook-brasil',
    name: 'Dancebook Brasil',
    brand: 'Bradesco',
    agency: 'Lovely',
    highest: 'Ouro',
    total: 2,
    awards: [
      { category: 'Design', level: 'Ouro' },
      { category: 'Industry Craft', level: 'Bronze' },
    ],
    note: 'Primeiro registro dos ritmos brasileiros em partituras coreográficas pelo método Benesh.',
    videoUrl: 'https://www.youtube.com/embed/GvGkF_2SYEw',
  },
  {
    slug: 'searching-for-birds-on-wires',
    name: 'Searching for Birds on Wires',
    ptName: 'Sinfonia da Energia',
    brand: 'Abradee',
    agency: 'Africa Creative',
    highest: 'Ouro',
    total: 1,
    awards: [{ category: 'Audio & Radio', level: 'Ouro' }],
    videoUrl: 'https://www.youtube.com/embed/HqkFgP-T7oQ',
  },
  {
    slug: 'uberlandia-ec',
    name: 'Uberlândia E.C.',
    brand: 'Uber',
    agency: 'Wieden+Kennedy',
    highest: 'Ouro',
    total: 1,
    awards: [{ category: 'Social & Creator', level: 'Ouro' }],
    videoUrl: 'https://www.youtube.com/embed/hUAAcgumMRU',
  },
  {
    slug: 'chicken-screams-for-coke',
    name: 'Chicken Screams for Coke',
    brand: 'Coca-Cola',
    agency: 'VML',
    highest: 'Ouro',
    total: 1,
    awards: [{ category: 'Social & Creator', level: 'Ouro' }],
    note: 'Co-inscrição EUA e Brasil (NYC e São Paulo).',
    videoUrl: 'https://www.youtube.com/embed/beftpQZ26xk',
  },

  {
    slug: 'amazonia',
    name: 'Amazonia',
    brand: 'Embratur',
    agency: 'FutureBrand',
    highest: 'Prata',
    total: 3,
    awards: [
      { category: 'Design', level: 'Prata' },
      { category: 'Industry Craft', level: 'Prata' },
      { category: 'Digital Craft', level: 'Prata' },
    ],
    note: 'Marca da Amazônia como destino de viagem, premiada em três disciplinas de craft.',
    videoUrl: 'https://www.youtube.com/embed/pS6dBzQDncw',
  },
  {
    slug: 'code-for-black-consumers',
    name: 'Code for the Protection and Inclusion of Black Consumers',
    brand: "L'Oréal Luxe",
    agency: 'Beta Collective',
    highest: 'Prata',
    total: 2,
    awards: [
      { category: 'Creative Business Transformation', level: 'Prata' },
      { category: 'Luxury', level: 'Prata' },
    ],
    note: 'Código de proteção e inclusão do consumidor negro no varejo de beleza. Parceria com Black Sisters in Law e Mover.',
    videoUrl: 'https://www.youtube.com/embed/htR67-YetC8',
  },
  {
    slug: 'uncovering-racism',
    name: 'Uncovering Racism',
    brand: 'Corinthians',
    agency: 'AlmapBBDO',
    highest: 'Prata',
    total: 2,
    awards: [
      { category: 'Print & Publishing', level: 'Prata' },
      { category: 'PR', level: 'Bronze' },
    ],
    note: 'Camisa do Corinthians expondo o racismo no futebol.',
    videoUrl: 'https://www.youtube.com/embed/w04XYvAPNgU',
  },
  {
    slug: 'code-her',
    name: 'Code Her',
    brand: 'O Boticário',
    agency: 'AlmapBBDO',
    highest: 'Prata',
    total: 2,
    awards: [
      { category: 'Social & Creator', level: 'Prata' },
      { category: 'Digital Craft', level: 'Bronze' },
    ],
    videoUrl: 'https://www.youtube.com/embed/TsI-pSheA4A',
  },
  {
    slug: 'no-blue-no-green',
    name: 'No Blue, No Green',
    brand: 'SOS Oceano',
    agency: 'Droga5',
    highest: 'Prata',
    total: 1,
    awards: [{ category: 'Print & Publishing', level: 'Prata' }],
    videoUrl: 'https://www.youtube.com/embed/HCM7nkDKSTA',
  },
  {
    slug: 'the-paid-relief',
    name: 'The Paid Relief',
    ptName: 'Na Conta da Dor',
    brand: 'Dorflex / Opella',
    agency: 'Publicis Brasil',
    highest: 'Prata',
    total: 1,
    awards: [{ category: 'Health & Wellness', level: 'Prata' }],
    videoUrl: 'https://www.youtube.com/embed/_zjJHxdqcJo',
  },
  {
    slug: 'unwatched-goals',
    name: 'Unwatched Goals',
    brand: 'Brahma',
    agency: 'Africa Creative',
    highest: 'Prata',
    total: 1,
    awards: [{ category: 'Creative Data', level: 'Prata' }],
    videoUrl: 'https://www.youtube.com/embed/QaWRtdE1pa8',
  },
  {
    slug: 'amazonia-alive-book',
    name: 'Amazônia Alive: Book',
    brand: 'Vale',
    agency: 'Artplan + Rock in Rio',
    highest: 'Prata',
    total: 1,
    awards: [{ category: 'Industry Craft', level: 'Prata' }],
    note: 'Livro sobre a Amazônia.',
    videoUrl: 'https://www.youtube.com/embed/7VfKTg4drfc',
  },

  {
    slug: 'the-triangle-theory',
    name: 'The Triangle Theory',
    brand: 'Doritos',
    agency: 'AlmapBBDO',
    highest: 'Bronze',
    total: 2,
    awards: [
      { category: 'Entertainment', level: 'Bronze' },
      { category: 'Sport', level: 'Bronze' },
    ],
    note: 'Obsessão dos fãs pelo formato triangular virou teoria.',
    videoUrl: 'https://www.youtube.com/embed/RI4ArHEI_Q8',
  },
  {
    slug: 'scratch-your-data',
    name: 'Scratch Your Data',
    brand: 'Mercado Libre',
    agency: 'GUT',
    highest: 'Bronze',
    total: 2,
    awards: [{ category: 'Direct', level: 'Bronze', count: 2 }],
    videoUrl: 'https://www.youtube.com/embed/WFWMauhQK5w',
  },
  {
    slug: 'you-must-love-coke',
    name: 'You Must Love Coke',
    brand: 'Coca-Cola',
    agency: 'Grey + VML',
    highest: 'Bronze',
    total: 3,
    awards: [
      { category: 'Brand Experience & Activation', level: 'Bronze' },
      { category: 'Industry Craft', level: 'Bronze', count: 2 },
    ],
    note: 'Co-inscrições multi-mercado com VML São Paulo entre os criadores.',
    videoUrl: 'https://www.youtube.com/embed/yp5xJWpejxU',
  },
  {
    slug: 'the-shakespeare-bic',
    name: 'The Shakespeare BIC',
    brand: 'BIC',
    agency: 'VML',
    highest: 'Bronze',
    total: 1,
    awards: [{ category: 'Brand Experience & Activation', level: 'Bronze' }],
    videoUrl: 'https://www.youtube.com/embed/zW50IqYU20M',
  },
  {
    slug: 'an-agent-como-a-gente',
    name: "An Agent 'Como a Gente'",
    brand: 'Magazine Luiza',
    agency: 'Ogilvy',
    highest: 'Bronze',
    total: 1,
    awards: [{ category: 'Creative Commerce', level: 'Bronze' }],
    note: 'Agente de IA com jeito brasileiro. Citado pela presidência do júri como bom uso de IA em shopping.',
    videoUrl: 'https://www.youtube.com/embed/r38mD1vwF3k',
  },
  {
    slug: 'socializing-billboards',
    name: 'Socializing Billboards',
    brand: 'Heineken / iFood / Misci',
    agency: 'LePub',
    highest: 'Bronze',
    total: 1,
    awards: [{ category: 'Outdoor', level: 'Bronze' }],
    videoUrl: 'https://www.youtube.com/embed/6KJ-SvB5db4',
  },
  {
    slug: 'departures',
    name: 'Departures',
    brand: 'O Boticário',
    agency: 'AlmapBBDO',
    highest: 'Bronze',
    total: 1,
    awards: [{ category: 'Film Craft', level: 'Bronze' }],
    note: 'Filme de Dia das Mães.',
    videoUrl: 'https://www.youtube.com/embed/TCesRiu_CRc',
  },
  {
    slug: 'dirt-is-glory',
    name: 'Dirt Is Glory',
    brand: 'OMO / Dirt Is Good',
    agency: 'FRANK + Drum Brasil',
    highest: 'Bronze',
    total: 1,
    awards: [{ category: 'Sport', level: 'Bronze' }],
    note: 'Co-inscrição Reino Unido, Brasil e EUA (FRANK Londres e Drum Brasil como cocriadores).',
    videoUrl: 'https://www.youtube.com/embed/37RmytY_iT4',
  },
  {
    slug: 'r2r',
    name: 'R2R',
    brand: 'Brahma',
    agency: 'Africa Creative',
    highest: 'Bronze',
    total: 1,
    awards: [{ category: 'Gaming', level: 'Bronze' }],
    videoUrl: 'https://www.youtube.com/embed/a2NJyHuqPqQ',
  },
  {
    slug: 'cover-it',
    name: 'Cover It',
    brand: 'UNAIDS',
    agency: 'Africa Creative',
    highest: 'Bronze',
    total: 1,
    awards: [{ category: 'Social & Creator', level: 'Bronze' }],
    videoUrl: 'https://www.youtube.com/embed/HVxi1ffLfy4',
  },
  {
    slug: 're-commerce-atacama',
    name: 'Re-Commerce Atacama',
    brand: 'VTEX / Desierto Vestido / Fashion Revolution',
    agency: 'Artplan',
    highest: 'Bronze',
    total: 1,
    awards: [{ category: 'Social & Creator', level: 'Bronze' }],
    videoUrl: 'https://www.youtube.com/embed/N3hUu6TmONc',
  },
];

export const AGENCIES = [
  { rank: 1, name: 'LePub', total: 10, breakdown: '1 GP · 5 Ouros · 2 Pratas · 2 Bronzes' },
  { rank: 2, name: 'AlmapBBDO', total: 12, breakdown: '1 Ouro · 3 Pratas · 8 Bronzes' },
  { rank: 3, name: 'GUT', total: 6, breakdown: '1 GP · 2 Pratas · 3 Bronzes' },
  { rank: 4, name: 'VML', total: 7, breakdown: '2 Ouros · 1 Prata · 4 Bronzes' },
  { rank: 5, name: 'Artplan', total: 4, breakdown: '1 GP · 1 Prata · 2 Bronzes' },
  { rank: 6, name: 'Publicis Brasil', total: 4, breakdown: '1 Ouro · 3 Pratas' },
  { rank: 7, name: 'Droga5', total: 5, breakdown: '1 Ouro · 2 Pratas · 2 Bronzes' },
  { rank: 8, name: 'Africa Creative', total: 4, breakdown: '1 Ouro · 1 Prata · 2 Bronzes' },
  { rank: 9, name: 'FutureBrand', total: 3, breakdown: '3 Pratas' },
  { rank: 10, name: 'Lovely', total: 2, breakdown: '1 Ouro · 1 Bronze' },
  { rank: 11, name: 'Wieden+Kennedy', total: 1, breakdown: '1 Ouro' },
  { rank: 12, name: 'Beta Collective', total: 2, breakdown: '2 Pratas' },
  { rank: 13, name: 'Ogilvy', total: 1, breakdown: '1 Bronze' },
  { rank: 14, name: 'Drum Brasil', total: 1, breakdown: '1 Bronze' },
];

export const CASES_BY_LEVEL: Record<Level, Case[]> = {
  GP: CASES.filter((c) => c.highest === 'GP'),
  Ouro: CASES.filter((c) => c.highest === 'Ouro'),
  Prata: CASES.filter((c) => c.highest === 'Prata'),
  Bronze: CASES.filter((c) => c.highest === 'Bronze'),
};

/* Canonical ordered list used for prev/next navigation:
   GP first, then Ouro, Prata, Bronze — within each level, more lions first. */
export const CASES_ORDERED: Case[] = [...CASES].sort((a, b) => {
  const lvl = LEVEL_WEIGHT[a.highest] - LEVEL_WEIGHT[b.highest];
  if (lvl !== 0) return lvl;
  return b.total - a.total;
});

/* Top 10 mais premiados — sorted by total lions desc, tie broken by highest level. */
export const TOP_10: Case[] = [...CASES]
  .sort((a, b) => {
    if (b.total !== a.total) return b.total - a.total;
    return LEVEL_WEIGHT[a.highest] - LEVEL_WEIGHT[b.highest];
  })
  .slice(0, 10);

/* All unique agencies mentioned across cases, sorted alphabetically. */
export const ALL_AGENCIES: string[] = [...new Set(CASES.map((c) => c.agency))].sort((a, b) =>
  a.localeCompare(b, 'pt-BR')
);

/* All unique categories across all award entries, sorted alphabetically. */
export const ALL_CATEGORIES: string[] = [
  ...new Set(CASES.flatMap((c) => c.awards.map((a) => a.category))),
].sort((a, b) => a.localeCompare(b, 'pt-BR'));

/* Helper: does a case satisfy the given filter? */
export type CaseFilter = {
  levels?: Level[];
  agencies?: string[];
  categories?: string[];
  q?: string;
};

export function matchesFilter(c: Case, f: CaseFilter): boolean {
  if (f.levels && f.levels.length > 0) {
    const has = c.awards.some((a) => f.levels!.includes(a.level));
    if (!has) return false;
  }
  if (f.agencies && f.agencies.length > 0 && !f.agencies.includes(c.agency)) return false;
  if (f.categories && f.categories.length > 0) {
    const has = c.awards.some((a) => f.categories!.includes(a.category));
    if (!has) return false;
  }
  if (f.q && f.q.trim()) {
    const needle = f.q.trim().toLowerCase();
    const hay = `${c.name} ${c.ptName ?? ''} ${c.brand} ${c.agency}`.toLowerCase();
    if (!hay.includes(needle)) return false;
  }
  return true;
}
