import { Component, inject } from '@angular/core';
import { ActivatedRoute, NavigationEnd, NavigationStart, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { SeoService, type PageSeo } from './core/seo.service';
import { site } from './core/site';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class App {
  constructor() {
    const router = inject(Router);
    const route = inject(ActivatedRoute);
    const seo = inject(SeoService);

    seo.jsonLd('ld-org', {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'AVYU Digitech',
      url: site.url,
      description: site.description,
      areaServed: ['India', 'Worldwide'],
    });

    // Page specific structured data is re-added by the page that needs it
    router.events.pipe(filter((e) => e instanceof NavigationStart)).subscribe(() => seo.jsonLd('ld-faq', null));

    router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => {
      let r = route;
      while (r.firstChild) r = r.firstChild;
      const data = r.snapshot.data['seo'] as PageSeo | undefined;
      if (data) seo.set((e as NavigationEnd).urlAfterRedirects, data); // pages without seo data set their own
    });
  }
}
