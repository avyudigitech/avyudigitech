import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/** Rises 32px and fades in once when it enters the viewport. */
@Directive({ selector: '[reveal]', host: { class: 'reveal' } })
export class RevealDirective {
  readonly revealDelay = input(0);

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const delay = this.revealDelay();
      if (delay) el.style.transitionDelay = `${delay}ms`;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
            io.disconnect();
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
      );
      io.observe(el);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }
}
