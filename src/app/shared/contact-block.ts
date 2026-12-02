import { Component, computed, inject, input } from '@angular/core';
import { DataService } from '../core/data.service';
import { I18nService } from '../core/i18n';
import { gmailCompose, isPlaceholder, whatsappGreeting, whatsappLink } from '../core/site';
import { EnquiryForm } from './enquiry-form';

/** Poster, quick WhatsApp and email buttons, and the enquiry form that saves to Supabase (shown in /admin > Enquiries). */
@Component({
  selector: 'app-contact-block',
  imports: [EnquiryForm],
  template: `
    <section class="sec" id="contact" style="overflow:hidden">
      <div class="wrap contact">
        <div class="poster" aria-hidden="true">
          <div class="top"><span>avyudigitech</span><span>◆</span></div>
          <h3>Tailored.<br />Built.<br />Grown.<br />Ready to<br />launch.</h3>
          <p>"One team for your whole online presence."</p>
        </div>
        <div class="stack">
          <div class="echo" aria-hidden="true">Start a project<br />Start a project<br />Start a project</div>
          <div class="formbox">
            <h2 style="font-size:26px;font-weight:600;letter-spacing:-.02em;text-align:center">{{ i18n.t('form_h3') }}</h2>
            <p class="note">{{ i18n.t('form_note') }}</p>
            <div class="quick">
              <a class="q-wa" [href]="waHello()" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>{{ i18n.t('wa_us') }}
              </a>
              <a class="q-mail" [href]="mailHref()" [attr.target]="emailText() ? '_blank' : null" rel="noopener noreferrer">
                <svg viewBox="52 42 88 66" aria-hidden="true"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" /><path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" /><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" /><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" /><path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" /></svg>{{ i18n.t('email_us') }}
              </a>
            </div>
            @if (emailText(); as e) { <p class="note" style="font-family:var(--mono);font-size:12px">{{ e }}</p> }
            <p class="or">{{ i18n.t('or') }}</p>
            <app-enquiry-form [whatsapp]="waBase()" [prefill]="prefill()" [sendLabel]="i18n.t('send')" />
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactBlock {
  readonly prefill = input<string | undefined>(undefined);
  protected i18n = inject(I18nService);
  private data = inject(DataService);

  protected waBase = computed(() => whatsappLink(this.data.settings().whatsapp));
  protected waHello = computed(() => whatsappLink(this.data.settings().whatsapp, whatsappGreeting) ?? '#contact');
  protected emailText = computed(() => (isPlaceholder(this.data.settings().email) ? null : this.data.settings().email));
  protected mailHref = computed(() => (this.emailText() ? gmailCompose(this.emailText()!) : '#contact'));
}
