import { DOCUMENT } from '@angular/common';
import { Component, afterNextRender, inject, signal } from '@angular/core';

/**
 * Opening animation: AVYU DIGITECH draws itself in the centre, then flies into the nav logo.
 * Shown once per browser session on the homepage. index.html adds .intro-skip otherwise,
 * and the CSS hides it after 5s even if scripts fail, so the page is never blocked.
 */
@Component({
  selector: 'app-intro',
  template: `
    @if (show()) {
      <div id="intro" aria-hidden="true" [class.fly]="fly()">
        <svg viewBox="0 0 152 70" [style.transform]="transform()">
          <g class="draw" fill="none" stroke="#F3F0E9" stroke-width="8" stroke-linejoin="bevel">
            <path d="M4 47 L19 5 L34 47" /><path d="M41 5 L56 47 L71 5" /><path d="M77 5 L90 26 L90 47" /><path d="M116 5 L116 33 A14 14 0 0 0 144 33 L144 5" />
          </g>
          <path class="sw ac" d="M0 51 C11 37 26 30 46 33 C29 34 14 40 0 51 Z" />
          <path class="lf ac" d="M92 24 C94 13 100 5 111 1 C109 12 102 20 92 24 Z" />
          <text class="ac" x="1" y="68" textLength="147" lengthAdjust="spacing" style="font: 600 10.5px Geist, 'Geist Variable', sans-serif">DIGITECH</text>
        </svg>
      </div>
    }
  `,
})
export class Intro {
  protected show = signal(true);
  protected fly = signal(false);
  protected transform = signal('');

  constructor() {
    const doc = inject(DOCUMENT);
    afterNextRender(() => {
      const root = doc.documentElement;
      const logo = doc.getElementById('nav-logo');
      const done = () => {
        logo?.classList.add('on');
        doc.body.classList.remove('locked');
        this.show.set(false);
      };
      if (root.classList.contains('intro-skip')) return done();
      try {
        sessionStorage.setItem('avyu-intro', '1');
      } catch {}
      doc.body.classList.add('locked');
      setTimeout(() => {
        const big = doc.querySelector('#intro svg');
        const target = logo?.querySelector('svg');
        if (big && target) {
          const r1 = big.getBoundingClientRect();
          const r2 = target.getBoundingClientRect();
          const dx = r2.left + r2.width / 2 - (r1.left + r1.width / 2);
          const dy = r2.top + r2.height / 2 - (r1.top + r1.height / 2);
          this.transform.set(`translate(${dx}px, ${dy}px) scale(${r2.width / r1.width})`);
        }
        this.fly.set(true);
      }, 1800);
      setTimeout(done, 2800);
    });
  }
}
