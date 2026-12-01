import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

/** Dark is the default. The visitor's choice is saved under "avyu-theme". */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private doc = inject(DOCUMENT);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly dark = signal(true);

  constructor() {
    if (this.isBrowser) this.dark.set(this.doc.documentElement.classList.contains('dark'));
  }

  toggle() {
    const next = !this.dark();
    this.dark.set(next);
    this.doc.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('avyu-theme', next ? 'dark' : 'light');
    } catch {}
  }
}
