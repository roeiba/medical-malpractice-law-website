import { error } from '@sveltejs/kit';
import { SPOKES, PILLARS } from '$lib/data/site.js';
import { SPOKE_CONTENT } from '$lib/data/spokes-content.js';

export const prerender = true;

export function load({ params }) {
  const spoke = SPOKES.find((s) => s.slug === params.slug);
  if (!spoke) error(404, 'מאמר לא נמצא');
  const body = SPOKE_CONTENT[params.slug];
  if (!body) error(404, 'תוכן לא נמצא');
  const pillar = PILLARS.find((p) => p.slug === spoke.pillar);
  return { spoke, body, pillar };
}

export function entries() {
  return SPOKES.map((s) => ({ slug: s.slug }));
}
