import { error } from '@sveltejs/kit';
import { PILLARS } from '$lib/data/site.js';
import { PILLAR_CONTENT } from '$lib/data/pillars-content.js';

export const prerender = true;

export function load({ params }) {
  const pillar = PILLARS.find((p) => p.slug === params.slug);
  if (!pillar) error(404, 'תחום לא נמצא');
  const content = PILLAR_CONTENT[params.slug];
  if (!content) error(404, 'תוכן לא נמצא');
  return { pillar, content };
}

export function entries() {
  return PILLARS.map((p) => ({ slug: p.slug }));
}
