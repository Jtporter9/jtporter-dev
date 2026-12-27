import { profile, now, experience, projects, skills, education } from '../data/profile';
import { work } from '../lib/work';

const site = 'https://jtporter.dev';
const clean = (md: string) =>
  md
    .replace(/<figure>[\s\S]*?<\/figure>\s*/g, '')
    .replace(/\]\(\//g, `](${site}/`)
    .replace(/^## /gm, '### ')
    .trim();

export const GET = () =>
  new Response(`# ${profile.name}, ${profile.role}

> ${profile.tagline}

Source: ${site}/ (built from the same data as the site). Updated ${now.updated}.

- Location: ${profile.location}
- Email: ${profile.email}
- LinkedIn: ${profile.linkedin}
- GitHub: ${profile.github}

## Summary

${profile.summary}

## Open to

${profile.openTo}

## Now (updated ${now.updated})

${now.items.map((i) => `- ${i}`).join('\n')}

## Experience

${experience
  .map(
    (j) => `### ${j.title}, ${j.company} (${j.start} to ${j.end})

${j.blurb}

${j.highlights.map((h) => `- ${h}`).join('\n')}${j.caseStudy ? `\n\nCase study: ${site}${j.caseStudy}/` : ''}`,
  )
  .join('\n\n')}

## Projects

${projects.map((p) => `- ${p.name}${p.url ? ` (${p.url})` : ''}: ${p.detail}`).join('\n')}

## Skills

${Object.entries(skills).map(([g, l]) => `- ${g}: ${l.join(', ')}`).join('\n')}

## Education

${education.map((e) => `- ${e.school}, ${e.location}: ${e.detail} (${e.year}). ${e.note}`).join('\n')}

${work
  .map(
    (w) => `## ${w.title}

URL: ${site}${w.url}

- Company: ${w.company}
- Years: ${w.years}
- Role: ${w.role}
- Stack: ${w.stack}
- Result: ${w.result}

${w.summary}

${clean(w.raw)}`,
  )
  .join('\n\n')}
`);
