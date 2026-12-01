import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { projectLabel, projectServices } from '../core/project-services';
import type { Project } from '../core/types';

@Component({
  selector: 'app-project-cover',
  template: `
    @if (project().cover_url) {
      <img [src]="project().cover_url" [alt]="project().name + ' website preview'"
           [attr.loading]="eager() ? 'eager' : 'lazy'"
           class="motion-move h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]" />
    } @else {
      <div class="flex h-full flex-col items-center justify-center gap-2 text-muted">
        <span class="heading-3">{{ initials() }}</span>
        <span class="caption-5">Preview coming soon</span>
      </div>
    }
  `,
  host: { class: 'block h-full' },
})
export class ProjectCover {
  readonly project = input.required<Project>();
  readonly eager = input(false);
  protected initials = computed(() =>
    this.project()
      .name.split(' ')
      .map((w) => w[0])
      .slice(0, 2)
      .join(''),
  );
}

@Component({
  selector: 'app-project-card',
  imports: [RouterLink, ProjectCover],
  template: `
    <a [routerLink]="['/work', project().slug]" class="card focus-ring group block h-full p-2 transition duration-500 hover:-translate-y-1">
      <div class="relative aspect-[16/10] overflow-hidden rounded-lg bg-surface2">
        <app-project-cover [project]="project()" />
      </div>
      <div class="flex items-start justify-between gap-4 px-2 pb-2 pt-4">
        <div>
          <p class="caption-4 text-accent">{{ label() }}</p>
          <h3 class="title-1 mt-1">{{ project().name }}</h3>
          @if (project().summary) {
            <p class="body-6 mt-2 line-clamp-2 text-muted">{{ project().summary }}</p>
          }
          @if (extra().length) {
            <ul class="mt-3 flex flex-wrap gap-1.5" aria-label="Services">
              @for (s of extra(); track s) { <li class="caption-5 rounded-full border border-border px-2 py-1 text-muted">{{ s }}</li> }
            </ul>
          }
        </div>
        <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border transition duration-500 group-hover:bg-text group-hover:text-bg">
          <i class="ph ph-arrow-up-right" aria-hidden="true"></i>
        </span>
      </div>
    </a>
  `,
  host: { class: 'block h-full' },
})
export class ProjectCard {
  readonly project = input.required<Project>();
  protected label = computed(() => projectLabel(this.project()));
  /** Other services on this project, up to three, shown as small chips */
  protected extra = computed(() => projectServices(this.project()).slice(1, 4).map((s) => s.title));
}
