// Every case study, in the order they are read on the site. Used by the case study layout and the llms files.
type Front = { title: string; company: string; years: string; summary: string; role: string; stack: string; result: string };
const mods = import.meta.glob<{ frontmatter: Front; rawContent: () => string }>('../pages/work/*.md', { eager: true });

const order = ['pip', 'agent-team', 'hermes-desktop', 'shared-memory', 'mcp-toolbox', 'local-model', 'room-matrix', 'mike-biggins', 'detent', 'powdex', 'pixel-peak-labs', 'lowestmed', 'rx-saver', 'readeo'];
const ai = new Set(order.slice(0, 6));
const rank = (slug: string) => (order.includes(slug) ? order.indexOf(slug) : order.length);

export const work = Object.entries(mods)
  .map(([path, m]) => {
    const slug = path.split('/').pop()!.replace('.md', '');
    return { slug, url: `/work/${slug}/`, ai: ai.has(slug), ...m.frontmatter, raw: m.rawContent() };
  })
  .sort((a, b) => rank(a.slug) - rank(b.slug));
