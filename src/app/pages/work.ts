import { Component, inject } from '@angular/core';
import { DataService } from '../core/data.service';
import { PortfolioGrid } from '../shared/portfolio-grid';
import { FinalCta, PageHeader, ProjectSkeleton } from '../shared/sections';

@Component({
  selector: 'app-work-page',
  imports: [PageHeader, PortfolioGrid, ProjectSkeleton, FinalCta],
  template: `
    <app-page-header eyebrow="Our work" heading="Websites and stores we have built"
      text="Each project shows what we built, the services involved, the technology behind it and a link to the live site." />
    <section class="pb-20">
      <div class="container-site">
        @if (data.projects(); as projects) {
          <app-portfolio-grid [projects]="projects" />
        } @else {
          <app-project-skeleton />
        }
      </div>
    </section>
    <app-final-cta />
  `,
})
export class WorkPage {
  protected data = inject(DataService);
}
