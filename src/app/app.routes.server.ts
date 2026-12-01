import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Static pages are prerendered to HTML at build time for fast loading and SEO.
 * Project pages and the admin dashboard render in the browser, so new projects
 * added in /admin appear without a rebuild.
 */
export const serverRoutes: ServerRoute[] = [
  { path: 'admin', renderMode: RenderMode.Client },
  { path: 'work/:slug', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender },
];
