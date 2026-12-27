import { profile, now } from '../data/profile';
import { work } from '../lib/work';

const site = 'https://jtporter.dev';
const line = (w: (typeof work)[number]) => `- [${w.title}](${site}${w.url}): ${w.company}, ${w.years}. ${w.summary}`;

export const GET = () =>
  new Response(`# ${profile.name}

> Portfolio and resume of ${profile.name}, a senior software and AI engineer in Utah who is open to remote work. The site is written in the first person; "I" means ${profile.name}.

${profile.summary}

Open to: ${profile.openTo}

Contact: ${profile.email}, [LinkedIn](${profile.linkedin}), [GitHub](${profile.github})

## Core pages

- [Home](${site}/): Overview, AI work, TimeShareWare work, experience, projects and contact.
- [Resume](${site}/resume/): Full work history, skills and education on one printable page.
- [Now](${site}/now/): What JT is working on and looking for. Updated ${now.updated}.

## AI engineering case studies

${work.filter((w) => w.ai).map(line).join('\n')}

## Product and frontend case studies

${work.filter((w) => !w.ai).map(line).join('\n')}

## Optional

- [Full text of this site in one file](${site}/llms-full.txt): Resume and every case study as Markdown.
`);
