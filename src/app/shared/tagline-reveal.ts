import { Component, DestroyRef, ElementRef, afterNextRender, inject, input, viewChild } from '@angular/core';

/**
 * Each word moves from muted to full colour in reading order as the block scrolls
 * through the viewport. One scroll listener, throttled with requestAnimationFrame,
 * active only while the section is near the screen.
 */
@Component({
  selector: 'app-tagline-reveal',
  template: `
    <h2 #heading class="heading-4 sm:heading-2 max-w-hero">
      @for (line of lines(); track $index) {
        <span class="block">
          @for (word of line.split(' '); track $index) {
            <span data-word class="tw">{{ word + ' ' }}</span>
          }
        </span>
      }
    </h2>
  `,
})
export class TaglineReveal {
  readonly lines = input.required<string[]>();
  private heading = viewChild.required<ElementRef<HTMLHeadingElement>>('heading');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const root = this.heading().nativeElement;
      const words = Array.from(root.querySelectorAll<HTMLElement>('[data-word]'));

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        words.forEach((w) => w.classList.add('on'));
        return;
      }

      let ticking = false;
      let active = false;
      const update = () => {
        ticking = false;
        const rect = root.getBoundingClientRect();
        const vh = window.innerHeight;
        const start = vh * 0.85;
        const end = vh * 0.35;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (rect.height + start - end)));
        const count = Math.round(progress * words.length);
        words.forEach((w, i) => w.classList.toggle('on', i < count));
      };
      const onScroll = () => {
        if (!active || ticking) return;
        ticking = true;
        requestAnimationFrame(update);
      };
      const io = new IntersectionObserver(
        ([entry]) => {
          active = entry.isIntersecting;
          if (active) update();
        },
        { rootMargin: '20% 0px 20% 0px' },
      );
      io.observe(root);
      window.addEventListener('scroll', onScroll, { passive: true });
      update();
      destroyRef.onDestroy(() => {
        io.disconnect();
        window.removeEventListener('scroll', onScroll);
      });
    });
  }
}
