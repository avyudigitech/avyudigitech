import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section id="hero" class="pt-24">
      <div class="container-site flex min-h-[70vh] flex-col items-start justify-center pb-24 pt-16">
        <p class="caption-1 text-accent">Error 404</p>
        <h1 class="hero-gradient heading-3 md:heading-1 mt-4 max-w-hero pb-2">This page does not exist</h1>
        <p class="body-7 mt-6 max-w-hero text-muted">The link may be old or mistyped. Head back to the homepage, or see the work we have built.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a routerLink="/" class="btn btn-primary"><i class="ph ph-arrow-left" aria-hidden="true"></i> Back to home</a>
          <a routerLink="/work" class="btn btn-secondary">See our work</a>
        </div>
      </div>
    </section>
  `,
})
export class NotFoundPage {}
