import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Wordmark } from './wordmark';

/** Logo link used in the admin dashboard. Same vector AVYU DIGITECH mark as the public site. */
@Component({
  selector: 'app-logo',
  imports: [RouterLink, Wordmark],
  template: `
    <a routerLink="/" aria-label="AVYU Digitech home" class="focus-ring inline-flex items-center rounded-lg bg-[#050608] p-2">
      <app-wordmark [height]="height()" />
    </a>
  `,
})
export class Logo {
  /** Kept for older templates; size is set with height */
  readonly imgClass = input('');
  readonly height = input(36);
}
