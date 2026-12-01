import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { site } from './site';

export type PageSeo = { title?: string; description?: string; noindex?: boolean; image?: string | null };

@Injectable({ providedIn: 'root' })
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private doc = inject(DOCUMENT);

  set(path: string, seo: PageSeo) {
    const fullTitle = seo.title ? `${seo.title} | AVYU Digitech` : site.title;
    const description = seo.description ?? site.description;
    const url = `${site.url}${path === '/' ? '' : path.split(/[?#]/)[0]}`;
    const image = seo.image || `${site.url}/og-image.png`;

    this.title.setTitle(fullTitle);
    const tags: [string, string, boolean][] = [
      ['description', description, false],
      ['robots', seo.noindex ? 'noindex, nofollow' : 'index, follow', false],
      ['og:type', 'website', true],
      ['og:site_name', 'AVYU Digitech', true],
      ['og:locale', 'en_IN', true],
      ['og:title', fullTitle, true],
      ['og:description', description, true],
      ['og:url', url, true],
      ['og:image', image, true],
      ['twitter:card', 'summary_large_image', false],
      ['twitter:title', fullTitle, false],
      ['twitter:description', description, false],
      ['twitter:image', image, false],
    ];
    for (const [key, content, isProperty] of tags) {
      this.meta.updateTag(isProperty ? { property: key, content } : { name: key, content });
    }

    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  /** Adds or replaces a JSON-LD block in <head>. Pass null to remove it. */
  jsonLd(id: string, data: object | null) {
    this.doc.getElementById(id)?.remove();
    if (!data) return;
    const script = this.doc.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data);
    this.doc.head.appendChild(script);
  }
}
