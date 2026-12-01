import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

export type Accent = { id: string; label: string; hex: string };

/** Website colours visitors can pick from the nav. The first one is the default brand gold. */
export const accents: Accent[] = [
  { id: 'gold', label: 'Gold', hex: '#EDB65B' },
  { id: 'emerald', label: 'Emerald', hex: '#34D399' },
  { id: 'ocean', label: 'Ocean blue', hex: '#38BDF8' },
  { id: 'rose', label: 'Rose', hex: '#FB7185' },
  { id: 'violet', label: 'Violet', hex: '#A78BFA' },
  { id: 'lime', label: 'Lime', hex: '#D9F24A' },
];

@Injectable({ providedIn: 'root' })
export class AccentService {
  private doc = inject(DOCUMENT);
  private browser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly current = signal('gold');

  constructor() {
    if (!this.browser) return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem('avyu-accent');
    } catch {}
    if (saved && accents.some((a) => a.id === saved)) this.current.set(saved);
  }

  set(id: string) {
    this.current.set(id);
    const root = this.doc.documentElement;
    if (id === 'gold') root.removeAttribute('data-accent');
    else root.setAttribute('data-accent', id);
    try {
      localStorage.setItem('avyu-accent', id);
    } catch {}
  }
}
