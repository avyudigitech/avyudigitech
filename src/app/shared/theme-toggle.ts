import { Component, inject } from '@angular/core';
import { ThemeService } from '../core/theme.service';

@Component({
  selector: 'app-theme-toggle',
  template: `
    <button
      type="button"
      (click)="theme.toggle()"
      [attr.aria-label]="theme.dark() ? 'Switch to light theme' : 'Switch to dark theme'"
      class="focus-ring relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full text-text transition duration-300 hover:bg-surface2 active:scale-[0.98]"
    >
      <i aria-hidden="true" class="ph ph-moon motion-move absolute text-xl transition duration-500"
         [class]="theme.dark() ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'"></i>
      <i aria-hidden="true" class="ph ph-sun motion-move absolute text-xl transition duration-500"
         [class]="theme.dark() ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'"></i>
    </button>
  `,
})
export class ThemeToggle {
  protected theme = inject(ThemeService);
}
