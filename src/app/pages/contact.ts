import { Component, computed, inject, input } from '@angular/core';
import { I18nService } from '../core/i18n';
import { ContactBlock } from '../shared/contact-block';

@Component({
  selector: 'app-contact-page',
  imports: [ContactBlock],
  template: `
    <header class="ahero page-top" id="hero" style="padding-bottom:0">
      <div class="wrap">
        <p class="kicker serif">{{ i18n.t('kicker') }} {{ i18n.t('h1') }}</p>
        <h1 style="font-size:clamp(44px,7vw,96px)">{{ i18n.t('start') }}</h1>
        <p class="lede">{{ i18n.t('form_note') }}</p>
      </div>
    </header>
    <app-contact-block [prefill]="prefill()" />
  `,
})
export class ContactPage {
  /** Query parameters ?plan= and ?service=, bound by the router */
  readonly plan = input<string>();
  readonly service = input<string>();
  protected i18n = inject(I18nService);

  protected prefill = computed(() => {
    const plan = this.plan();
    const service = this.service();
    if (plan) return `I am interested in the ${plan.charAt(0).toUpperCase() + plan.slice(1)} plan. `;
    if (service) return `I am interested in ${service.toLowerCase()}. `;
    return undefined;
  });
}
