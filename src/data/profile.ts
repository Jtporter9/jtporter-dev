// Single source of truth for the site and the printable /resume page.

export const profile = {
  name: 'JT Porter',
  role: 'Senior Software Engineer',
  location: 'Utah · Open to remote',
  email: 'jtporter9@gmail.com',
  // Leave empty to hide the phone number on the resume.
  phone: '(801) 623-7839',
  github: 'https://github.com/jtporter9',
  linkedin: 'https://linkedin.com/in/jtporter9',
  tagline: 'Ten years of product UI people rely on. Now building AI agents, voice AI, and the tools around them.',
  summary:
    'Senior full-stack engineer, frontend-leaning, with 10 years building React and TypeScript products. ' +
    'Since November 2026 I’ve built and run AI systems full time: ' +
    'a voice agent on a live phone line, a self-hosted team of Hermes agents with 260+ merged pull requests, ' +
    'self-hosted MCP servers for agent memory and tools, and a tuned local model. Former lead of a 7-person team. Fluent Spanish.',
  openTo:
    'Product, full-stack, and forward-deployed engineering roles at companies building AI. ' +
    'Also senior frontend and engineering lead roles. Remote preferred.',
};

export type Job = {
  company: string;
  url?: string;
  location: string;
  title: string;
  start: string;
  end: string;
  blurb: string;
  highlights: string[];
  caseStudy?: string;
};

export const experience: Job[] = [
  {
    company: 'Pixel Peak Labs',
    url: 'https://pixelpeaklabs.dev',
    location: 'Vineyard, UT · Remote',
    title: 'Founder & AI Engineer',
    start: 'Nov 2026',
    end: 'Present',
    blurb: 'My own software studio, built AI-first: voice agents, agent teams, and the tools they share.',
    highlights: [
      'Built Pip, a voice AI receptionist that answers a live phone line and books appointments: a Pipecat pipeline (Twilio, Deepgram, Claude Haiku, Speechify) with booking tools, per-business profiles, call caps, and 177 tests.',
      'Chose Pip’s model and voice by measurement: a 7-model bake-off over 17 call scenarios (Haiku at ~97% accuracy for about 1/20 of Sonnet’s cost per call) and a 5-provider test of time to first audio.',
      'Run a self-hosted team of Hermes agents (planner, builder, QA) that ships pixelpeaklabs.dev (TypeScript on Cloudflare Workers) through GitHub: 260+ merged pull requests, a rule-based gate for risky changes, and models routed by job.',
      'Contribute to Hermes Desktop (Electron, React): four open pull requests, one drag-and-drop feature and three bug fixes.',
      'Open-sourced the memory my agents share (agent-memory-stack): a self-hosted MCP server with a nightly job that proposes edits as pull requests, 15-minute git snapshots, and a secret scan before every commit.',
      'Built and open-sourced mcp-toolbox, a Python MCP server that gives Claude and my agents research tools on web and phone.',
      'Tuned a local model (llama.cpp, OpenAI-compatible API) on an 8 GB GPU from 13.8 to 19.4 tokens/sec with quality gates held.',
    ],
    caseStudy: '/work/agent-team',
  },
  {
    company: 'TimeShareWare',
    location: 'Kaysville, UT',
    title: 'Senior Software Engineer',
    start: 'Aug 2022',
    end: 'Nov 2026',
    blurb: 'Enterprise timeshare and resort management platform used by 7–10 resort companies, including Vidanta and Hyatt, across hundreds of resorts.',
    highlights: [
      'Rebuilt the Room Matrix in about 2 months, cutting load times from 30–90 seconds to 1–10 seconds with a faster data API and lazy loading, across hundreds of resorts and thousands of rooms.',
      'Added drag-and-drop for reservations, dates, and room blocks, and built key booking-flow screens.',
      'Go-to UI engineer for the modernized design; ran releases for a ~7-person UI team and taught it Claude Code and Skills.',
    ],
    caseStudy: '/work/room-matrix',
  },
  {
    company: 'Readeo',
    url: 'https://readeo.com',
    location: 'Vineyard, UT',
    title: 'Engineering Team Lead',
    start: 'Dec 2020',
    end: 'May 2022',
    blurb: 'Video-chat reading app that lets families read children’s books together from anywhere.',
    highlights: [
      'Hired as engineering lead of 7 engineers; reviewed code and ran sprints and planning like a product manager.',
      'Helped launch the Readeo app on iOS and Android with React Native, alongside the React web app, Redux, and Node.js.',
    ],
    caseStudy: '/work/readeo',
  },
  {
    company: 'Principal Financial Group',
    url: 'https://principal.com',
    location: 'Des Moines, IA',
    title: 'Software Engineer',
    start: 'Aug 2019',
    end: 'Dec 2020',
    blurb: 'Fortune 250 investment and retirement company.',
    highlights: [
      'Helped build the company-wide design library, shipped updates to principal.com, and built and hosted WordPress themes.',
    ],
  },
  {
    company: 'RetailMeNot · Rx Saver',
    location: 'Austin, TX',
    title: 'Software Engineer',
    start: 'Mar 2018',
    end: 'May 2019',
    blurb: 'Prescription price-comparison tool, later acquired by GoodRx.',
    highlights: [
      'Helped migrate the frontend from Angular to React/Redux and raised unit-test coverage by 40%.',
    ],
    caseStudy: '/work/rx-saver',
  },
  {
    company: 'LowestMed',
    location: 'Draper, UT',
    title: 'Full-Stack Engineer',
    start: 'Jul 2016',
    end: 'Mar 2018',
    blurb: 'Prescription discount startup, acquired by RetailMeNot in 2018.',
    highlights: [
      'One of five initial employees; helped grow monthly transactions from 7,000 to 50,000+ through the acquisition by RetailMeNot.',
      'Built search-as-you-type drug lookup, and helped build a system that faxed files to pharmacies and doctors.',
    ],
    caseStudy: '/work/lowestmed',
  },
];

// Projects shown on the resume. The homepage lists its own cards.
export const projects = [
  {
    name: 'PowDex',
    url: 'https://powdex.app',
    detail: 'Free 15-day snow forecast app; cut its next-day miss 17% in testing.',
  },
  {
    name: 'agent-memory-stack',
    url: 'https://github.com/Jtporter9/agent-memory-stack',
    detail: 'Self-hosted shared memory for AI agents over MCP.',
  },
  {
    name: 'Physician knowledge model (in progress)',
    detail: 'Fine-tuning plan and eval design for a local model on a doctor’s published work.',
  },
];

export const skills = {
  'AI engineering': ['Hermes Agent', 'Claude API', 'Claude Code', 'MCP servers', 'Pipecat', 'LLM evals', 'llama.cpp'],
  Frontend: ['React', 'React Native', 'TypeScript', 'Redux', 'Performance', 'Design systems', 'CSS / Sass'],
  Backend: ['Node.js', 'Python', 'C# / .NET', 'SQL Server / Postgres', 'REST APIs'],
  Tools: ['Git', 'CI/CD', 'Docker', 'Linux', 'Cloudflare Workers', 'Azure / AWS', 'Jest', 'WordPress / PHP'],
  Other: ['Team leadership', 'Code review & releases', 'Scrum / Agile', 'Fluent Spanish'],
};

export const education = [
  {
    school: 'Utah Valley University',
    location: 'Orem, UT',
    detail: 'Bachelor’s, Web Design & Development',
    year: '2018',
    note: 'PHP, Laravel, WordPress & hosting coursework · Lacrosse club VP',
  },
  {
    school: 'DevMountain',
    location: 'Provo, UT',
    detail: 'Web Development Immersive',
    year: '2016',
    note: 'Most Improved Student; Most Technical Group Project',
  },
];

export const now = {
  updated: 'December 2026',
  items: [
    'Looking for my next long-term role at a company building AI: product, full-stack, or forward-deployed engineering, ideally remote.',
    'Running Pixel Peak Labs, where a team of Hermes agents plans, builds, and reviews the work and I approve what ships.',
    'Contributing to Hermes Desktop, the app for the open source agent I run every day. Four pull requests are in review.',
    'Getting Pip, my voice AI receptionist, in front of local businesses.',
    'Building Wrenchbook, a service-manual assistant that cites the exact page. The eval set came first: a 44-page test manual generated from 159 facts, with 30 questions tied to them.',
    'Planning a local model trained on a local doctor’s published material: retrieval for cited facts plus fine-tuning on my 8 GB GPU. I’m waiting on his answers before the first training run.',
    'Planning an offline in-car voice assistant that runs on a small local model.',
    'Away from the keyboard: travel and action sports.',
  ],
};
