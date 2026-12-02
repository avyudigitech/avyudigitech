import { Component, DestroyRef, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnalyticsConsent } from '../shared/analytics-consent';
import { Intro } from '../shared/intro';
import { SiteFooter } from '../shared/site-footer';
import { SiteNav } from '../shared/site-nav';
import { WhatsAppFloat } from '../shared/whatsapp-float';

@Component({
  selector: 'app-site-layout',
  imports: [RouterOutlet, SiteNav, SiteFooter, WhatsAppFloat, AnalyticsConsent, Intro],
  template: `
    <app-intro />
    <div class="progress" #bar aria-hidden="true"></div>
    <a href="#main"
       class="button-sm fixed left-4 top-4 z-[210] -translate-y-24 rounded-full bg-text px-3 py-2 text-bg transition duration-300 focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-accent">
      Skip to content
    </a>
    <app-site-nav />
    <main id="main" tabindex="-1" class="outline-none">
      <router-outlet />
    </main>
    <app-site-footer />
    <app-whatsapp-float />
    <app-analytics-consent />
  `,
})
export class SiteLayout {
  constructor() {
    const destroyRef = inject(DestroyRef);
    // Scroll progress bar along the top, throttled with requestAnimationFrame
    afterNextRender(() => {
      const bar = document.querySelector<HTMLElement>('.progress');
      if (!bar) return;
      let ticking = false;
      const update = () => {
        ticking = false;
        const h = document.documentElement.scrollHeight - innerHeight;
        bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
      };
      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      };
      addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => removeEventListener('scroll', onScroll));

      // Uploaded images: block right-click "Save image" and dragging to the desktop
      const blockImg = (e: Event) => {
        if ((e.target as HTMLElement)?.tagName === 'IMG') e.preventDefault();
      };
      document.addEventListener('contextmenu', blockImg);
      document.addEventListener('dragstart', blockImg);
      destroyRef.onDestroy(() => {
        document.removeEventListener('contextmenu', blockImg);
        document.removeEventListener('dragstart', blockImg);
      });
    });
  }
}
