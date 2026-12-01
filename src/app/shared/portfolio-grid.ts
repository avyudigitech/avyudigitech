import { Component, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import type { ServiceGroup } from '../core/content';
import { groupTitles, projectGroups, projectServiceSlugs, serviceBySlug, serviceGroups, services } from '../core/project-services';
import type { Project } from '../core/types';
import { ProjectCard } from './project-card';

type GroupFilter = 'all' | ServiceGroup;

/**
 * Work grid with two levels of filters:
 *   1. service area: All, Build, Marketing, Brand and support
 *   2. the individual services in that area (only those with at least one project)
 * The choice is kept in the address bar (?group=grow&service=meta-ads) so a filtered view can be shared.
 */
@Component({
  selector: 'app-portfolio-grid',
  imports: [RouterLink, ProjectCard],
  template: `
    @if (projects().length === 0) {
      <div class="card flex flex-col items-center px-6 py-16 text-center">
        <span class="grid h-12 w-12 place-items-center rounded-full bg-surface2 text-accent">
          <i class="ph ph-briefcase text-2xl" aria-hidden="true"></i>
        </span>
        <h2 class="heading-6 mt-6">New projects are being added</h2>
        <p class="body-6 mt-2 max-w-sm text-muted">Our latest client work will appear here shortly. Ask us for live links in the meantime.</p>
        <a routerLink="/contact" class="btn btn-primary mt-6">Start your project</a>
      </div>
    } @else {
      <!-- Level 1: service area -->
      <div role="group" aria-label="Filter projects by service area" class="flex flex-wrap gap-2">
        @for (g of groupTabs(); track g.value) {
          <button type="button" (click)="pickGroup(g.value)" [attr.aria-pressed]="group() === g.value"
                  class="btn btn-sm" [class]="group() === g.value ? 'btn-primary' : 'btn-secondary'">
            {{ g.label }}
            <span class="caption-5" [class]="group() === g.value ? 'opacity-70' : 'text-muted'">{{ g.count }}</span>
          </button>
        }
      </div>

      <!-- Level 2: individual services in the chosen area -->
      @if (serviceChips().length) {
        <div role="group" [attr.aria-label]="'Filter by service'" class="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
          <button type="button" (click)="pickService(null)" [attr.aria-pressed]="!service()"
                  class="caption-2 focus-ring rounded-full border px-3 py-2 transition duration-300"
                  [class]="!service() ? 'border-accent bg-accent/15 text-text' : 'border-border text-muted hover:text-text'">
            All {{ group() === 'all' ? 'services' : groupLabel().toLowerCase() }}
          </button>
          @for (s of serviceChips(); track s.slug) {
            <button type="button" (click)="pickService(s.slug)" [attr.aria-pressed]="service() === s.slug"
                    class="caption-2 focus-ring inline-flex items-center gap-2 rounded-full border px-3 py-2 transition duration-300"
                    [class]="service() === s.slug ? 'border-accent bg-accent/15 text-text' : 'border-border text-muted hover:text-text'">
              <i [class]="'ph ph-' + s.icon" aria-hidden="true"></i>{{ s.title }}
              <span class="opacity-60">{{ s.count }}</span>
            </button>
          }
        </div>
      }

      <p class="caption-4 mt-6 text-muted" aria-live="polite">
        Showing {{ shown().length }} {{ shown().length === 1 ? 'project' : 'projects' }}{{ currentLabel() ? ' for ' + currentLabel() : '' }}
      </p>

      @if (shown().length === 0) {
        <div class="card mt-6 px-6 py-12 text-center">
          <p class="title-2">No projects for {{ currentLabel() || 'this filter' }} yet</p>
          <p class="body-6 mt-2 text-muted">We offer this service. Tell us about your project, or see all our work.</p>
          <div class="mt-6 flex flex-wrap justify-center gap-3">
            <a routerLink="/contact" [queryParams]="{ service: currentLabel() }" class="btn btn-primary btn-sm">Ask about this service</a>
            <button type="button" (click)="pickGroup('all')" class="btn btn-secondary btn-sm">Show all projects</button>
          </div>
        </div>
      } @else {
        <ul class="mt-6 grid gap-6 md:grid-cols-2">
          @for (p of shown(); track p.id) {
            <li class="animate-[fadein_500ms_cubic-bezier(0.22,1,0.36,1)]"><app-project-card [project]="p" /></li>
          }
        </ul>
      }
    }
  `,
})
export class PortfolioGrid {
  readonly projects = input.required<Project[]>();

  private location = inject(Location);
  protected group = signal<GroupFilter>('all');
  protected service = signal<string | null>(null);

  constructor() {
    // Read ?group= and ?service= after hydration, so the prerendered page and the browser start the same
    const query = inject(ActivatedRoute).snapshot.queryParamMap;
    afterNextRender(() => {
      this.group.set(this.validGroup(query.get('group')));
      const s = query.get('service');
      if (s && serviceBySlug.has(s)) this.service.set(s);
    });
  }

  protected groupLabel = computed(() => (this.group() === 'all' ? 'All' : groupTitles[this.group() as ServiceGroup]));
  protected currentLabel = computed(() => {
    const s = this.service();
    if (s) return serviceBySlug.get(s)!.title;
    return this.group() === 'all' ? '' : this.groupLabel();
  });

  protected groupTabs = computed(() => [
    { value: 'all' as GroupFilter, label: 'All work', count: this.projects().length },
    ...serviceGroups.map((g) => ({
      value: g.id as GroupFilter,
      label: groupTitles[g.id],
      count: this.projects().filter((p) => projectGroups(p).has(g.id)).length,
    })),
  ]);

  /** Services in the chosen area that have at least one project, with counts */
  protected serviceChips = computed(() =>
    services
      .filter((s) => this.group() === 'all' || s.group === this.group())
      .map((s) => ({ ...s, count: this.projects().filter((p) => projectServiceSlugs(p).includes(s.slug)).length }))
      .filter((s) => s.count > 0 || s.slug === this.service()),
  );

  protected shown = computed(() => {
    const s = this.service();
    const g = this.group();
    return this.projects().filter((p) =>
      s ? projectServiceSlugs(p).includes(s) : g === 'all' ? true : projectGroups(p).has(g as ServiceGroup),
    );
  });

  protected pickGroup(g: GroupFilter) {
    this.group.set(g);
    this.service.set(null);
    this.syncUrl();
  }

  protected pickService(slug: string | null) {
    this.service.set(slug);
    if (slug && this.group() !== 'all') this.group.set(serviceBySlug.get(slug)!.group);
    this.syncUrl();
  }

  private syncUrl() {
    const params = new URLSearchParams();
    if (this.group() !== 'all') params.set('group', this.group());
    if (this.service()) params.set('service', this.service()!);
    const qs = params.toString();
    this.location.replaceState('/work', qs);
  }

  private validGroup(v: string | null): GroupFilter {
    return v === 'build' || v === 'grow' || v === 'brand' ? v : 'all';
  }
}
