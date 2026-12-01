import { Component, input } from '@angular/core';

/** The AVYU DIGITECH vector logo. Letters use the light text colour; swoosh, leaf and DIGITECH follow the chosen accent. */
@Component({
  selector: 'app-wordmark',
  host: { style: 'display:contents' },
  template: `
    <svg viewBox="0 0 152 70" [attr.height]="height()" [style.height.px]="height()" style="width:auto;display:block" aria-hidden="true">
      <g fill="none" stroke="#F3F0E9" stroke-width="8" stroke-linejoin="bevel">
        <path d="M4 47 L19 5 L34 47" /><path d="M41 5 L56 47 L71 5" /><path d="M77 5 L90 26 L90 47" /><path d="M116 5 L116 33 A14 14 0 0 0 144 33 L144 5" />
      </g>
      <path class="ac" d="M0 51 C11 37 26 30 46 33 C29 34 14 40 0 51 Z" />
      <path class="ac" d="M92 24 C94 13 100 5 111 1 C109 12 102 20 92 24 Z" />
      <text class="ac" x="1" y="68" textLength="147" lengthAdjust="spacing" style="font: 600 10.5px Geist, 'Geist Variable', sans-serif">DIGITECH</text>
    </svg>
  `,
})
export class Wordmark {
  readonly height = input(42);
}
