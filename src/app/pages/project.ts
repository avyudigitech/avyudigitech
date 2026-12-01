import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../core/data.service';
import { RevealDirective } from '../core/reveal.directive';
import { SeoService } from '../core/seo.service';
import { projectLabel, projectServices } from '../core/project-services';
import { ProjectCover } from '../shared/project-card';
import { FinalCta } from '../shared/sections';

@Component({
  selector: 'app-project-page',
  imports: [RouterLink, RevealDirective, ProjectCover, FinalCta],
  template: `
    @if (data.projects() === null) {
      <!-- Loading skeleton shaped like the page -->
      <section class="pt-24" aria-label="Loading project">
        <div class="container-site space-y-4 pb-12 pt-16">
          <div class="skeleton h-4 w-24"></div>
          <div class="skeleton h-12 w-2/3"></div>
          <div class="skeleton h-6 w-1/2"></div>
          <div class="skeleton mt-8 aspect-[16/9] w-full"></div>
        </div>
      </section>
    } @else if (project(); as p) {
      <article>
        <section id="hero" class="pt-24">
          <div class="container-site pb-12 pt-16">
            <a routerLink="/work" class="title-4 focus-ring inline-flex items-center gap-2 rounded-full text-muted transition duration-300 hover:text-text">
              <i class="ph ph-arrow-left" aria-hidden="true"></i> All projects
            </a>
            <div reveal>
              <p class="caption-1 mt-8 text-accent">{{ label(p) }}</p>
              <h1 class="hero-gradient heading-3 md:heading-2 mt-4 max-w-hero pb-1">{{ p.name }}</h1>
              @if (p.summary) {
                <p class="body-7 mt-6 max-w-hero text-muted">{{ p.summary }}</p>
              }
              @if (p.live_url) {
                <a [href]="p.live_url" target="_blank" rel="noopener noreferrer" class="btn btn-primary mt-8">
                  Visit live website <i class="ph ph-arrow-up-right" aria-hidden="true"></i>
                </a>
              }
            </div>
          </div>
        </section>

        <section class="container-site">
          <div class="card p-2" reveal>
            <div class="relative aspect-[16/9] overflow-hidden rounded-lg bg-surface2">
              <app-project-cover [project]="p" [eager]="true" />
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container-site grid gap-12 md:grid-cols-12">
            <aside class="md:col-span-4">
              <dl class="space-y-6">
                @for (m of meta(); track m.label) {
                  <div>
                    <dt class="caption-4 text-muted">{{ m.label }}</dt>
                    <dd class="body-5 mt-1">{{ m.value }}</dd>
                  </div>
                }
                <div>
                  <dt class="caption-4 text-muted">Services</dt>
                  <dd class="mt-2 flex flex-wrap gap-2">
                    @for (s of services(); track s.slug) {
                      <a routerLink="/work" [queryParams]="{ group: s.group, service: s.slug }"
                         class="caption-2 focus-ring inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 transition duration-300 hover:border-accent hover:text-text">
                        <i [class]="'ph ph-' + s.icon" aria-hidden="true"></i>{{ s.title }}
                      </a>
                    }
                  </dd>
                </div>
              </dl>
            </aside>
            <div class="md:col-span-8">
              <h2 class="heading-5">About the project</h2>
              <p class="body-3 mt-4 whitespace-pre-line text-muted">{{ p.description || p.summary }}</p>
            </div>
          </div>
        </section>

        @if (p.gallery.length) {
          <section class="pb-20">
            <div class="container-site grid gap-6 md:grid-cols-2">
              @for (src of p.gallery; track src; let i = $index) {
                <div class="card p-2" reveal [revealDelay]="(i % 2) * 80">
                  <div class="relative aspect-[16/10] overflow-hidden rounded-lg bg-surface2">
                    <img [src]="src" [alt]="p.name + ' screenshot ' + (i + 1)" loading="lazy" class="h-full w-full object-cover object-top" />
                  </div>
                </div>
              }
            </div>
          </section>
        }
      </article>
      <app-final-cta />
    } @else {
      <section id="hero" class="pt-24">
        <div class="container-site pb-24 pt-16">
          <p class="caption-1 text-accent">Project not found</p>
          <h1 class="hero-gradient heading-3 md:heading-2 mt-4 max-w-hero pb-1">This project is not available</h1>
          <p class="body-7 mt-6 max-w-hero text-muted">It may have been renamed or hidden. See all our current work instead.</p>
          <a routerLink="/work" class="btn btn-primary mt-8"><i class="ph ph-arrow-left" aria-hidden="true"></i> All projects</a>
        </div>
      </section>
    }
  `,
})
export class ProjectPage {
  /** Bound from the route parameter :slug */
  readonly slug = input.required<string>();

  protected data = inject(DataService);
  protected label = projectLabel;
  protected services = computed(() => (this.project() ? projectServices(this.project()!) : []));
  protected project = computed(() => this.data.projects()?.find((p) => p.slug === this.slug()) ?? null);
  protected meta = computed(() => {
    const p = this.project();
    if (!p) return [];
    return [
      { label: 'Client', value: p.client },
      { label: 'Technology', value: p.technologies.join(', ') },
    ].filter((m) => m.value);
  });

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const p = this.project();
      if (p) {
        seo.set(`/work/${p.slug}`, {
          title: p.name,
          description: p.summary ?? `${projectLabel(p)} project by AVYU Digitech.`,
          image: p.cover_url,
        });
      } else if (this.data.projects() !== null) {
        seo.set(`/work/${this.slug()}`, { title: 'Project not found', noindex: true });
      }
    });
  }
}
