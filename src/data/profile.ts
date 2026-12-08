export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'scholar' | 'email';
}

export interface ResearchTopic {
  id: string;
  number: string;
  title: string;
  accent: 'blue' | 'teal' | 'violet' | 'amber';
  summary: string;
  tags: string[];
  filterKey: string;
}

export interface NewsItem {
  date: string;
  badge?: string;
  html: string;
}

export interface HighlightAward {
  title: string;
  subtitle: string;
  detail: string;
  year: string;
}

export interface OpenSourceProject {
  name: string;
  venue: string;
  language: string;
  repoUrl: string;
  description: string;
  tags: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  detail: string;
}

export const profile = {
  name: 'Rui Han',
  chineseName: '韩瑞',
  handle: 'Ailuras',
  avatar: '/images/avatar-github.png',
  roleLines: [
    'Ph.D. Candidate @ UCAS & ISCAS',
    'Key Lab of System Software (CAS)',
  ],
  location: 'Beijing / Hangzhou, China',
  email: 'hanrui@ios.ac.cn',
  emailDisplay: 'hanrui@ios.ac.cn',
  siteTitle: 'Rui Han (韩瑞) — Automated Reasoning & SMT Solving',
  siteDescription:
    'Academic homepage of Rui Han (UCAS & ISCAS), researching SMT solving, constraint programming, neuro-symbolic reasoning, and static program analysis.',

  hero: {
    eyebrow: 'Research Vision',
    headlineParts: [
      { text: 'Advancing ', highlight: false },
      { text: 'automated reasoning', highlight: true },
      { text: ' and ', highlight: false },
      { text: 'SMT solving', highlight: true },
      { text: ' for reliable ', highlight: false },
      { text: 'neuro-symbolic', highlight: true },
      { text: ' systems.', highlight: false },
    ],
    tags: [
      'SMT Solving',
      'String & Arithmetic Theories',
      'Constraint Programming',
      'Neuro-Symbolic Reasoning',
      'Program Analysis',
    ],
  },

  bioParagraphs: [
    'I am a researcher at the <strong>Key Laboratory of System Software (CAS)</strong>, <strong>Institute of Software, Chinese Academy of Sciences (ISCAS)</strong>, and the <strong>Hangzhou Institute for Advanced Study, University of Chinese Academy of Sciences (UCAS)</strong>, working closely with <a href="https://lcs.ios.ac.cn/~zj/" target="_blank" rel="noopener noreferrer">Prof. Jian Zhang</a> and <a href="https://people.ucas.edu.cn/~mafeifei" target="_blank" rel="noopener noreferrer">Prof. Feifei Ma</a>.',
    'My research focuses on <strong>automated reasoning</strong>, <strong>Satisfiability Modulo Theories (SMT)</strong>, and <strong>constraint satisfaction</strong>, bridging formal decision procedures, local search, and large language models to tackle challenging arithmetic, string, probabilistic, and software verification problems. My work has been published at top software engineering and AI venues including <strong>ISSTA</strong>, <strong>ASE</strong>, <strong>NeurIPS</strong>, <strong>AAAI</strong>, <strong>EMNLP</strong>, and <strong>FCS</strong>, and received an <strong>ACM SIGSOFT Distinguished Paper Award</strong> at ISSTA 2023.',
  ],

  socialLinks: [
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=TxY66swAAAAJ', icon: 'scholar' },
    { label: 'GitHub', href: 'https://github.com/Ailuras', icon: 'github' },
  ] as SocialLink[],

  venuesMarquee: [
    'ISSTA',
    'ASE',
    'NeurIPS',
    'AAAI',
    'EMNLP',
    'FCS',
    'PRICAI',
    'PACMSE',
  ],

  highlights: [
    {
      title: 'ACM SIGSOFT Distinguished Paper Award',
      subtitle: 'ISSTA 2023 · Improving Bit-Blasting for Nonlinear Integer Constraints',
      detail: 'Recognized among the top research papers at ACM SIGSOFT ISSTA 2023.',
      year: '2023',
    },
    {
      title: '12 Peer-Reviewed Publications',
      subtitle: '9 CCF-A · ISSTA · ASE · NeurIPS · AAAI · EMNLP · FCS',
      detail: 'Including first-author papers at AAAI 2027, ISSTA 2026 & FCS 2026 and co-first-author paper at ASE 2023.',
      year: '2023–2027',
    },
  ] as HighlightAward[],

  news: [
    {
      date: '2026.11',
      badge: 'AAAI 2027',
      html: '<strong>TranSMT</strong> (<em>Joint Semantic Reasoning for String Transformation Constraints</em>) is accepted to <em>AAAI 2027 Main Technical Track</em>.',
    },
    {
      date: '2026.10',
      badge: 'ISSTA 2026',
      html: '<strong>SplitSMT</strong> (<em>Solving String Split Constraints via Structural Relaxation</em>) is published in <em>PACMSE (ISSTA 2026)</em>.',
    },
    {
      date: '2026.08',
      badge: 'FCS 2026',
      html: '<strong>AllDiff-LS</strong> (<em>Solving Alldifferent Constraints with Efficient Local Search</em>) is published in <em>Frontiers of Computer Science</em>.',
    },
  ] as NewsItem[],

  researchTopics: [
    {
      id: 'smt-theories',
      number: '01',
      title: 'SMT Solving for Strings & Nonlinear Arithmetic',
      accent: 'blue',
      summary:
        'Designing SMT-LIB-compliant encodings, structural relaxation, bit-blasting improvements, gradient-guided search, and complete optimization algorithms for strings, NIA, NRA, and probabilistic constraints.',
      tags: ['String Split', 'SMT(NIA / NRA)', 'OMT', 'Prob-MCSAT'],
      filterKey: 'smt',
    },
    {
      id: 'neuro-symbolic',
      number: '02',
      title: 'Neuro-Symbolic & LLM-Guided Reasoning',
      accent: 'violet',
      summary:
        'Combining semantic intuition from large language models with sound symbolic engines for quantified SMT instantiation over uninterpreted functions and declarative geometry problem solving.',
      tags: ['LLM4SMT', 'Quantifiers / UF', 'Declarative Geometry'],
      filterKey: 'neuro-symbolic',
    },
    {
      id: 'csp-sat',
      number: '03',
      title: 'Constraint Satisfaction & Combinatorial Search',
      accent: 'teal',
      summary:
        'Developing graph-based reduction rules, symmetry breaking, and local search heuristics for large-scale global constraints (alldifferent) and open mathematical design problems.',
      tags: ['AllDifferent', 'Local Search', 'SAT Symmetry Breaking'],
      filterKey: 'csp',
    },
    {
      id: 'program-analysis',
      number: '04',
      title: 'Static Analysis & Solver Reliability',
      accent: 'amber',
      summary:
        'Applying formal resource models and complex constraint encodings to detect concurrency/thread-pool misuses in real-world Java software and uncover deep bugs in industrial SMT solvers.',
      tags: ['Static Analysis', 'Concurrency Misuses', 'Solver Testing'],
      filterKey: 'analysis',
    },
  ] as ResearchTopic[],

  projects: [
    {
      name: 'TranSMT',
      venue: 'AAAI 2027',
      language: 'C++ / Z3-Noodler',
      repoUrl: 'https://github.com/Ailuras/TranSMT',
      description:
        'SMT string solver extension built on Z3-Noodler for joint semantic reasoning across active string transformations inside DPLL(T), solving 2,455/2,854 benchmarks (86.0%).',
      tags: ['Strings', 'SMT', 'DPLL(T)'],
    },
    {
      name: 'SplitSMT',
      venue: 'ISSTA 2026',
      language: 'SMT-LIB / Python',
      repoUrl: 'https://github.com/Ailuras/SplitSMT',
      description:
        'Precise SMT-LIB-compliant encoding and structural relaxation framework for string split constraints with regex delimiters.',
      tags: ['Strings', 'SMT', 'Relaxation'],
    },
    {
      name: 'AllDiff-LS',
      venue: 'FCS 2026',
      language: 'Java',
      repoUrl: 'https://github.com/Ailuras/AllDIff-LS',
      description:
        'Graph-reduction and two-step local search solver with tabu and restart heuristics for large-scale alldifferent CSPs.',
      tags: ['CSP', 'Local Search', 'Global Constraints'],
    },
    {
      name: 'ProbSMT',
      venue: 'ASE 2023',
      language: 'C++',
      repoUrl: 'https://github.com/Ailuras/ProbSMT',
      description:
        'Prob-MCSAT solver integrating probability distributions into SMT solving for realistic test generation and constrained sampling.',
      tags: ['PSMT', 'MCSAT', 'Sampling'],
    },
  ] as OpenSourceProject[],

  education: [
    {
      period: '2024 – Present',
      degree: 'Ph.D. Candidate in Computer Science',
      institution:
        'Institute of Software, Chinese Academy of Sciences (ISCAS) & Hangzhou Institute for Advanced Study, UCAS',
      detail: 'Key Laboratory of System Software (CAS)',
    },
    {
      period: '2021 – 2024',
      degree: 'M.S. in Software Engineering',
      institution:
        'Institute of Software, Chinese Academy of Sciences (ISCAS) & University of Chinese Academy of Sciences (UCAS)',
      detail: 'State Key Laboratory of Computer Science (SKLCS)',
    },
    {
      period: '2017 – 2021',
      degree: 'B.Eng. in Software Engineering',
      institution: 'College of Software, Jilin University',
      detail: 'Changchun, China',
    },
  ] as EducationItem[],
};
