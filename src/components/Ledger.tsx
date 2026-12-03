import type { Education, Experience } from '../data/portfolioData';

const toId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
/** Anchor id of an entry on the /experience page. */
export const experienceId = (e: Experience) => toId(`${e.organization}-${e.role}`);
/** Anchor id of an entry on the /education page. */
export const educationId = (ed: Education) => toId(ed.institution);

/** "Aug 2024 – Present" */
export function dateRange(start: string, end: string) {
  return start === end ? start : `${start} – ${end}`;
}

/** "Aug 2024 – Present · Bandung, Indonesia" */
export function metaLine(start: string, end: string, location?: string) {
  return [dateRange(start, end), location].filter(Boolean).join(' · ');
}
