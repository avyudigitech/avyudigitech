import { serviceGroups, services, type ServiceGroup } from './content';
import type { Project } from './types';

/*
 * Projects are tagged with the services from content.ts (the same 16 shown on the homepage).
 * The first tagged service is the project's main service, shown on its card.
 * Projects saved before service tags existed fall back to their old category.
 */

export type Service = (typeof services)[number];

export const serviceBySlug = new Map<string, Service>(services.map((s) => [s.slug, s]));

const legacyCategory: Record<string, string> = {
  business: 'business-websites',
  ecommerce: 'ecommerce',
  custom: 'web-applications',
};

/** Service slugs for a project, main service first */
export function projectServiceSlugs(p: Project): string[] {
  const own = (p.service_slugs ?? []).filter((s) => serviceBySlug.has(s));
  return own.length ? own : [legacyCategory[p.category] ?? 'business-websites'];
}

export function projectServices(p: Project): Service[] {
  return projectServiceSlugs(p).map((s) => serviceBySlug.get(s)!);
}

/** Label shown on project cards: the main service */
export function projectLabel(p: Project): string {
  return projectServices(p)[0].title;
}

export function projectGroups(p: Project): Set<ServiceGroup> {
  return new Set(projectServices(p).map((s) => s.group));
}

/** Old category value kept in sync for the database column, from the main service */
export function categoryFor(slugs: string[]): 'business' | 'ecommerce' | 'custom' {
  const main = slugs[0];
  if (main === 'ecommerce') return 'ecommerce';
  if (main === 'business-websites') return 'business';
  return 'custom';
}

export const groupTitles: Record<ServiceGroup, string> = {
  build: 'Build',
  grow: 'Marketing',
  brand: 'Brand and support',
};

export { serviceGroups, services };
