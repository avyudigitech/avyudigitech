import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { faqs, industries, plans, processSteps, serviceGroups, services, technologies } from '../core/content';
import { RevealDirective } from '../core/reveal.directive';
import { isPlaceholder } from '../core/site';
import type { TeamMember, Testimonial } from '../core/types';

@Component({
  selector: 'app-section-header',
  template: `
    <div class="max-w-2xl" [class.mx-auto]="center()" [class.text-center]="center()">
      <p class="caption-1 text-accent">{{ eyebrow() }}</p>
      <h2 class="heading-4 md:heading-2 mt-3">{{ heading() }}</h2>
      @if (text()) {
        <p class="body-3 mt-4 text-muted">{{ text() }}</p>
      }
    </div>
  `,
})
export class SectionHeader {
  readonly eyebrow = input.required<string>();
  readonly heading = input.required<string>();
  readonly text = input('');
  readonly center = input(false);
}

@Component({
  selector: 'app-page-header',
  imports: [RevealDirective],
  template: `
    <section id="hero" class="pt-6">
      <div class="container-site pb-12 pt-16 md:pb-16" reveal>
        <p class="caption-1 text-accent">{{ eyebrow() }}</p>
        <h1 class="hero-gradient heading-3 md:heading-2 mt-4 max-w-hero pb-1">{{ heading() }}</h1>
        @if (text()) {
          <p class="body-7 mt-6 max-w-hero text-muted">{{ text() }}</p>
        }
      </div>
    </section>
  `,
})
export class PageHeader {
  readonly eyebrow = input.required<string>();
  readonly heading = input.required<string>();
  readonly text = input('');
}

@Component({
  selector: 'app-service-grid',
  imports: [RouterLink, RevealDirective],
  template: `
    <div class="space-y-16">
      @for (g of groups; track g.id; let gi = $index) {
        <div>
          <div reveal class="flex flex-col gap-2 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
            <div class="flex items-center gap-3">
              <span class="caption-3 grid h-8 w-8 place-items-center rounded-full bg-accent text-[#18222C]">{{ gi + 1 }}</span>
              <h3 class="heading-5">{{ g.title }}</h3>
            </div>
            <p class="body-6 max-w-md text-muted md:text-right">{{ g.text }}</p>
          </div>
          <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            @for (s of g.items; track s.slug; let i = $index) {
              <div reveal [revealDelay]="(i % 4) * 60">
                <a routerLink="/services" [fragment]="s.slug"
                   class="card focus-ring group flex h-full flex-col p-6 transition duration-500 hover:-translate-y-1 hover:border-accent/50 hover:bg-surface">
                  <span class="grid h-10 w-10 place-items-center rounded-lg bg-surface2 text-accent transition duration-500 group-hover:bg-accent group-hover:text-[#18222C]">
                    <i [class]="'ph text-xl ph-' + s.icon" aria-hidden="true"></i>
                  </span>
                  <h4 class="title-2 mt-6">{{ s.title }}</h4>
                  <p class="body-6 mt-2 text-muted">{{ s.short }}</p>
                  <span class="title-4 mt-auto inline-flex items-center gap-1 pt-6 text-text">
                    Details <i class="ph ph-arrow-right transition duration-500 group-hover:translate-x-1" aria-hidden="true"></i>
                  </span>
                </a>
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class ServiceGrid {
  protected groups = serviceGroups.map((g) => ({ ...g, items: services.filter((s) => s.group === g.id) }));
}

@Component({
  selector: 'app-process-steps',
  imports: [RevealDirective],
  template: `
    <ol class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      @for (s of steps; track s.title; let i = $index) {
        <li class="card relative flex h-full flex-col overflow-hidden p-6 md:p-8" reveal [revealDelay]="(i % 3) * 80">
          <span class="heading-4 text-accent">{{ (i + 1).toString().padStart(2, '0') }}</span>
          <h3 class="heading-6 mt-4">{{ s.title }}</h3>
          <p class="body-6 mt-3 text-muted">{{ s.text }}</p>
          <div class="mt-auto pt-6">
            <p class="caption-4 text-muted">What you get</p>
            <ul class="mt-3 space-y-2">
              @for (d of s.deliverables; track d) {
                <li class="body-5 flex gap-2"><i class="ph-bold ph-check mt-0.5 shrink-0 text-accent" aria-hidden="true"></i>{{ d }}</li>
              }
            </ul>
          </div>
        </li>
      }
    </ol>
  `,
})
export class ProcessSteps {
  protected steps = processSteps;
}

@Component({
  selector: 'app-plans-grid',
  imports: [RouterLink, RevealDirective],
  template: `
    <div class="grid gap-4 lg:grid-cols-3">
      @for (p of plans; track p.name; let i = $index) {
        <article reveal [revealDelay]="i * 80" class="card flex h-full flex-col p-6 md:p-8"
                 [class]="p.highlight ? 'border-accent/60 ring-1 ring-accent/30' : ''">
          <div class="flex items-center justify-between gap-4">
            <h3 class="heading-5">{{ p.name }}</h3>
            @if (p.highlight) {
              <span class="caption-4 rounded-full bg-accent/10 px-3 py-1 text-accent">{{ p.highlight }}</span>
            }
          </div>
          <p class="body-6 mt-2 text-muted">{{ p.tagline }}</p>
          <div class="mt-6 rounded-lg bg-surface px-4 py-3">
            <p class="title-3">Custom quote</p>
            <p class="caption-5 text-muted">Based on your requirements</p>
          </div>
          <ul class="mt-6 space-y-3">
            @for (f of p.features; track f) {
              <li class="body-6 flex gap-3"><i class="ph-bold ph-check mt-0.5 shrink-0 text-accent" aria-hidden="true"></i>{{ f }}</li>
            }
          </ul>
          <div class="mt-auto pt-8">
            <a routerLink="/contact" [queryParams]="{ plan: p.name.toLowerCase() }" class="btn w-full"
               [class]="p.highlight ? 'btn-primary' : 'btn-secondary'">Get a quote for {{ p.name }}</a>
          </div>
        </article>
      }
    </div>
  `,
})
export class PlansGrid {
  protected plans: { name: string; tagline: string; highlight?: string; features: string[] }[] = plans;
}

@Component({
  selector: 'app-industries-grid',
  imports: [RevealDirective],
  template: `
    <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      @for (ind of industries; track ind.title; let i = $index) {
        <li class="flex h-full gap-4 rounded-2xl border border-border p-6" reveal [revealDelay]="(i % 4) * 60">
          <i [class]="'ph text-2xl shrink-0 text-accent ph-' + ind.icon" aria-hidden="true"></i>
          <div>
            <h3 class="title-3">{{ ind.title }}</h3>
            <p class="body-6 mt-1 text-muted">{{ ind.text }}</p>
          </div>
        </li>
      }
    </ul>
  `,
})
export class IndustriesGrid {
  protected industries = industries;
}

@Component({
  selector: 'app-faq-list',
  template: `
    <div class="space-y-3">
      @for (f of items(); track f.q) {
        <details class="card group p-6 open:bg-surface">
          <summary class="title-2 focus-ring flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg [&::-webkit-details-marker]:hidden">
            {{ f.q }}
            <i class="ph ph-plus shrink-0 text-xl transition duration-500 group-open:rotate-45" aria-hidden="true"></i>
          </summary>
          <p class="body-3 mt-4 text-muted">{{ f.a }}</p>
        </details>
      }
    </div>
  `,
})
export class FaqList {
  readonly items = input(faqs);
}

@Component({
  selector: 'app-testimonials-grid',
  imports: [RevealDirective],
  template: `
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      @for (t of items(); track t.id; let i = $index) {
        <figure class="card flex h-full flex-col p-6 md:p-8" reveal [revealDelay]="(i % 3) * 80">
          <i class="ph-fill ph-quotes text-2xl text-accent" aria-hidden="true"></i>
          <blockquote class="body-3 mt-4">{{ t.quote }}</blockquote>
          <figcaption class="mt-auto flex items-center gap-3 pt-6">
            @if (t.photo_url) {
              <img [src]="t.photo_url" [alt]="t.name" width="40" height="40" loading="lazy" class="h-10 w-10 rounded-full object-cover" />
            } @else {
              <span class="grid h-10 w-10 place-items-center rounded-full bg-surface2 text-muted"><i class="ph ph-user text-xl" aria-hidden="true"></i></span>
            }
            <span>
              <span class="title-4 block">{{ t.name }}</span>
              <span class="caption-5 text-muted">{{ byline(t) }}</span>
            </span>
          </figcaption>
        </figure>
      }
    </div>
  `,
})
export class TestimonialsGrid {
  readonly items = input.required<Testimonial[]>();
  protected byline = (t: Testimonial) => [t.role, t.company].filter((x) => !!x).join(', ');
}

@Component({
  selector: 'app-team-grid',
  imports: [RevealDirective],
  template: `
    <div class="grid gap-4 sm:grid-cols-2">
      @for (m of members(); track m.id; let i = $index) {
        <article class="card flex h-full flex-col p-2" reveal [revealDelay]="i * 80">
          <div class="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface2">
            @if (m.photo_url) {
              <img [src]="m.photo_url" [alt]="m.name + ', ' + m.role" loading="lazy" class="h-full w-full object-cover" />
            } @else {
              <div class="grid h-full place-items-center text-muted"><i class="ph ph-user text-5xl" aria-hidden="true"></i></div>
            }
          </div>
          <div class="flex items-start justify-between gap-4 p-4">
            <div>
              <h3 class="title-1">{{ m.name }}</h3>
              <p class="caption-1 mt-1 text-accent">{{ m.role }}</p>
              @if (m.bio) {
                <p class="body-6 mt-3 text-muted">{{ m.bio }}</p>
              }
            </div>
            @if (!placeholder(m.linkedin_url)) {
              <a [href]="m.linkedin_url" target="_blank" rel="noopener noreferrer" [attr.aria-label]="m.name + ' on LinkedIn'"
                 class="focus-ring grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border transition duration-300 hover:bg-surface2">
                <i class="ph ph-linkedin-logo text-xl" aria-hidden="true"></i>
              </a>
            }
          </div>
        </article>
      }
    </div>
  `,
})
export class TeamGrid {
  readonly members = input.required<TeamMember[]>();
  protected placeholder = isPlaceholder;
}

@Component({
  selector: 'app-final-cta',
  imports: [RouterLink, RevealDirective],
  template: `
    <section class="section">
      <div class="container-site">
        <div reveal class="rounded-2xl bg-text px-6 py-16 text-center text-bg md:px-12 md:py-20">
          <h2 class="heading-4 md:heading-2 mx-auto max-w-hero">Tell us what you want to build</h2>
          <p class="body-7 mx-auto mt-4 max-w-hero opacity-75">
            Share a few details and we will come back with a written scope and a custom quote. Nothing starts until you approve it.
          </p>
          <a routerLink="/contact" class="btn mt-8 bg-accent text-[#18222C] hover:bg-accent/85 focus-visible:ring-offset-text">
            Start your project <i class="ph ph-arrow-right" aria-hidden="true"></i>
          </a>
          <p class="caption-2 mt-4 opacity-60">Includes 10 to 15 days of free support after launch</p>
        </div>
      </div>
    </section>
  `,
})
export class FinalCta {}

/** Skeleton shaped like the project grid, shown while projects load. */
@Component({
  selector: 'app-project-skeleton',
  template: `
    <ul class="grid gap-6 md:grid-cols-2" aria-label="Loading projects">
      @for (i of [0, 1]; track i) {
        <li class="card p-2">
          <div class="skeleton aspect-[16/10]"></div>
          <div class="space-y-2 px-2 pb-2 pt-4">
            <div class="skeleton h-3 w-24"></div>
            <div class="skeleton h-6 w-1/2"></div>
            <div class="skeleton h-4 w-3/4"></div>
          </div>
        </li>
      }
    </ul>
  `,
})
export class ProjectSkeleton {}

@Component({
  selector: 'app-tech-stack',
  imports: [RevealDirective],
  template: `
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      @for (t of technologies; track t.group; let i = $index) {
        <div class="card h-full p-6" reveal [revealDelay]="(i % 3) * 80"
             [class]="(i < 3 ? 'lg:col-span-2' : 'lg:col-span-3') + (i === 4 ? ' sm:col-span-2' : '')">
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-lg bg-surface2 text-accent">
              <i [class]="'ph text-xl ph-' + t.icon" aria-hidden="true"></i>
            </span>
            <h3 class="title-2">{{ t.group }}</h3>
          </div>
          <ul class="mt-6 flex flex-wrap gap-2">
            @for (item of t.items; track item) {
              <li class="caption-1 rounded-full border border-border bg-surface px-3 py-1">{{ item }}</li>
            }
          </ul>
        </div>
      }
    </div>
  `,
})
export class TechStack {
  protected technologies = technologies;
}
