export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'scholar';
}

export interface ResearchTag {
  label: string;
  filterKey: string;
  tone: 'blue' | 'pink' | 'mint' | 'lavender' | 'peach';
}

export interface NewsItem {
  date: string;
  badge: string;
  tone: 'blue' | 'pink' | 'mint' | 'rose';
  paperId: string;
  title: string;
  summary: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  lab?: string;
}

export const profile = {
  name: 'Rui Han',
  handle: 'Ailuras',
  avatar: '/images/avatar-github.png',
  heroIllustration: '/images/ailuras-study.jpg',
  heroIllustrationNight: '/images/ailuras-study-night.jpg',
  tagline: 'UCAS & ISCAS · Automated Reasoning',
  eyebrow: 'Ph.D. Candidate · ISCAS & UCAS',
  location: 'Beijing / Hangzhou, China',
  email: 'hanrui@ios.ac.cn',
  siteTitle: 'Rui Han — Automated Reasoning & SMT Solving',
  siteDescription:
    'Academic homepage of Rui Han (UCAS & ISCAS), researching SMT solving, string & arithmetic theories, neuro-symbolic reasoning, and constraint programming.',

  bioParagraphs: [
    'I am a Ph.D. candidate at <strong>ISCAS</strong> &amp; <strong>UCAS</strong>, advised by <a href="https://lcs.ios.ac.cn/~zj/" target="_blank" rel="noopener noreferrer">Prof. Jian Zhang</a> and <a href="https://people.ucas.edu.cn/~mafeifei" target="_blank" rel="noopener noreferrer">Prof. Feifei Ma</a>. My research centers on <mark>SMT solving algorithms and applications</mark> — designing decision procedures and encodings for string, nonlinear arithmetic, and probabilistic constraints, as well as combining symbolic solvers with local search and LLMs for constraint satisfaction and software analysis.',
  ],

  researchTags: [
    { label: 'SMT', filterKey: 'smt', tone: 'blue' },
    { label: 'CSP & SAT', filterKey: 'csp', tone: 'mint' },
    { label: 'Neuro-Symbolic', filterKey: 'neuro-symbolic', tone: 'pink' },
    { label: 'SMT4SE', filterKey: 'analysis', tone: 'lavender' },
  ] as ResearchTag[],

  socialLinks: [
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=TxY66swAAAAJ', icon: 'scholar' },
    { label: 'GitHub', href: 'https://github.com/Ailuras', icon: 'github' },
  ] as SocialLink[],

  news: [
    {
      date: '2026.11',
      badge: 'AAAI ’27',
      tone: 'pink',
      paperId: 'han2027transmt',
      title: 'TranSMT',
      summary: 'accepted to AAAI 2027 (Main Track) on joint semantic string transformations.',
    },
    {
      date: '2026.10',
      badge: 'ISSTA ’26',
      tone: 'blue',
      paperId: 'han2026splitsmt',
      title: 'SplitSMT',
      summary: 'published in PACMSE (ISSTA 2026) on string split relaxation.',
    },
    {
      date: '2026.08',
      badge: 'FCS ’26',
      tone: 'mint',
      paperId: 'han2026alldiffls',
      title: 'AllDiff-LS',
      summary: 'published in Frontiers of Computer Science on local search for alldifferent.',
    },
  ] as NewsItem[],

  education: [
    {
      period: '2024 – Now',
      degree: 'Ph.D. Candidate, Computer Science',
      institution: 'ISCAS & HIAS, UCAS',
    },
    {
      period: '2021 – 2024',
      degree: 'M.S., Software Engineering',
      institution: 'ISCAS & UCAS',
      lab: 'State Key Lab of Computer Science',
    },
    {
      period: '2017 – 2021',
      degree: 'B.Eng., Software Engineering',
      institution: 'Jilin University',
      lab: 'College of Software',
    },
  ] as EducationItem[],
};
