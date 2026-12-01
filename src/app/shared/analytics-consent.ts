import { Component, afterNextRender, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { inject } from '@angular/core';
import { filter } from 'rxjs';
import { environment } from '../../environments/environment';

const KEY = 'avyu-analytics-consent';

/** Loads Google Analytics only after the visitor allows it. Hidden when no GA ID is set. */
@Component({
  selector: 'app-analytics-consent',
  template: `
    @if (ask()) {
      <div role="dialog" aria-label="Analytics consent" class="fixed bottom-4 left-4 right-4 z-40 sm:right-auto sm:max-w-sm">
        <div class="card p-4 shadow-lg">
          <p class="body-6 text-muted">We use Google Analytics to see which pages help visitors. It only runs if you allow it.</p>
          <div class="mt-4 flex gap-2">
            <button type="button" (click)="choose('granted')" class="btn btn-primary btn-sm">Allow analytics</button>
            <button type="button" (click)="choose('denied')" class="btn btn-secondary btn-sm">Decline</button>
          </div>
        </div>
      </div>
    }
  `,
})
export class AnalyticsConsent {
  protected ask = signal(false);
  private router = inject(Router);
  private loaded = false;

  constructor() {
    afterNextRender(() => {
      if (!environment.gaId) return;
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(KEY);
      } catch {}
      if (saved === 'granted') this.load();
      else if (saved !== 'denied') this.ask.set(true);
    });
  }

  protected choose(v: 'granted' | 'denied') {
    this.ask.set(false);
    try {
      localStorage.setItem(KEY, v);
    } catch {}
    if (v === 'granted') this.load();
  }

  private load() {
    if (this.loaded) return;
    this.loaded = true;
    const id = environment.gaId;
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(s);
    const w = window as any;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () {
      w.dataLayer.push(arguments);
    };
    w.gtag('js', new Date());
    w.gtag('config', id);
    // Single page app: report each route change as a page view
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => {
      w.gtag('event', 'page_view', { page_path: (e as NavigationEnd).urlAfterRedirects });
    });
  }
}
