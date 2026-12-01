import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { services } from '../core/content';
import { emailPattern } from '../core/site';
import { SupabaseService } from '../core/supabase.service';

type Values = { name: string; phone: string; email: string; business: string; service: string; message: string; website: string };
type Key = keyof Values;
type Errors = Partial<Record<Key, string>>;

const empty: Values = { name: '', phone: '', email: '', business: '', service: '', message: '', website: '' };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Enter your name.';
  const digits = v.phone.replace(/\D/g, '');
  if (!digits) e.phone = 'Enter a phone or WhatsApp number.';
  else if (digits.length < 8 || digits.length > 15) e.phone = 'Enter a valid phone number with country code, for example +91 98765 43210.';
  if (v.email.trim() && !emailPattern.test(v.email.trim())) e.email = 'Enter a valid email address, like name@business.com.';
  if (v.message.trim().length < 10) e.message = 'Tell us a little about the project, at least a sentence.';
  return e;
}

@Component({
  selector: 'app-enquiry-form',
  template: `
    @if (status() === 'sent') {
      <div class="done" role="status">
        <h3>Enquiry sent, {{ firstName() }}</h3>
        <p>We will review your requirements and get back to you on {{ v().phone }}. If it is urgent, message us on WhatsApp.</p>
        <button type="button" (click)="reset()" class="abtn ghost" style="margin-top:18px">Send another enquiry</button>
      </div>
    } @else {
      <form (submit)="submit($event)" novalidate>
        <div class="fgrid">
          <div class="fld">
            <label for="f-name">Your name *</label>
            <input id="f-name" autocomplete="name" placeholder="Priya Reddy"
                   [value]="v().name" (input)="set('name', $event)" [attr.aria-invalid]="!!errors().name || null" [attr.aria-describedby]="errors().name ? 'e-name' : null" />
            @if (errors().name) { <span id="e-name" class="err">{{ errors().name }}</span> }
          </div>
          <div class="fld">
            <label for="f-phone">Phone or WhatsApp, with country code *</label>
            <input id="f-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+91 98765 43210"
                   [value]="v().phone" (input)="set('phone', $event)" [attr.aria-invalid]="!!errors().phone || null" [attr.aria-describedby]="errors().phone ? 'e-phone' : null" />
            @if (errors().phone) { <span id="e-phone" class="err">{{ errors().phone }}</span> }
          </div>
          <div class="fld">
            <label for="f-email">Email</label>
            <input id="f-email" type="email" autocomplete="email" placeholder="you&#64;business.com"
                   [value]="v().email" (input)="set('email', $event)" [attr.aria-invalid]="!!errors().email || null" [attr.aria-describedby]="errors().email ? 'e-email' : null" />
            @if (errors().email) { <span id="e-email" class="err">{{ errors().email }}</span> }
          </div>
          <div class="fld">
            <label for="f-business">Business name</label>
            <input id="f-business" autocomplete="organization" placeholder="Your business" [value]="v().business" (input)="set('business', $event)" />
          </div>
          <div class="fld full">
            <label for="f-service">What do you need?</label>
            <select id="f-service" (change)="set('service', $event)">
              <option value="" [selected]="!v().service">Choose a service</option>
              @for (s of serviceTitles; track s) {
                <option [value]="s" [selected]="v().service === s">{{ s }}</option>
              }
            </select>
          </div>
          <div class="fld full">
            <label for="f-message">About your project *</label>
            <textarea id="f-message" placeholder="What does your business do, and what should the website help you achieve?"
                      [value]="v().message" (input)="set('message', $event)" [attr.aria-invalid]="!!errors().message || null" [attr.aria-describedby]="errors().message ? 'e-message' : null"></textarea>
            @if (errors().message) { <span id="e-message" class="err">{{ errors().message }}</span> }
          </div>
          <!-- Honeypot field, hidden from people -->
          <div style="display:none" aria-hidden="true">
            <label for="f-website">Website</label>
            <input id="f-website" tabindex="-1" autocomplete="off" [value]="v().website" (input)="set('website', $event)" />
          </div>
        </div>

        @if (status() === 'error') {
          <p role="alert" class="err" style="display:block;margin-top:14px">{{ serverError() }}</p>
        }

        <button type="submit" [disabled]="status() === 'sending'" class="abtn wide">
          {{ status() === 'sending' ? 'Sending enquiry' : sendLabel() }}
        </button>
        <p class="note" style="margin-top:12px;font-size:12px">Fields marked * are required. We only use your details to reply to this enquiry.</p>
      </form>
    }
  `,
})
export class EnquiryForm {
  /** wa.me base link without text, or null when no WhatsApp number is set */
  readonly whatsapp = input<string | null>(null);
  readonly prefill = input<string | undefined>(undefined);
  readonly sendLabel = input('Send enquiry');

  private sb = inject(SupabaseService);
  protected serviceTitles = [...services.map((s) => s.title), 'Not sure yet'];
  protected v = signal<Values>({ ...empty });
  protected errors = signal<Errors>({});
  protected status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');
  protected serverError = signal('');
  protected firstName = computed(() => this.v().name.trim().split(' ')[0]);

  protected waHref = computed(() => {
    const base = this.whatsapp();
    if (!base) return null;
    const v = this.v();
    const text = `Hi AVYU Digitech, I am ${v.name}${v.business ? ` from ${v.business}` : ''}. ${v.service ? `I am looking for: ${v.service}. ` : ''}${v.message}`;
    return `${base}?text=${encodeURIComponent(text)}`;
  });

  constructor() {
    effect(() => {
      const p = this.prefill();
      if (p && !this.v().message) this.v.update((v) => ({ ...v, message: p }));
    });
  }

  protected set(key: Key, event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.v.update((v) => ({ ...v, [key]: value }));
    if (this.errors()[key]) this.errors.update((e) => ({ ...e, [key]: undefined }));
  }

  protected reset() {
    this.v.set({ ...empty });
    this.status.set('idle');
  }

  protected async submit(event: Event) {
    event.preventDefault();
    const v = this.v();
    const found = validate(v);
    this.errors.set(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    if (v.website) {
      this.status.set('sent'); // honeypot filled: quietly ignore bots
      return;
    }
    this.status.set('sending');
    this.serverError.set('');

    const clientPromise = this.sb.client();
    if (!clientPromise) {
      const wa = this.waHref();
      if (wa) {
        window.open(wa, '_blank', 'noopener');
        this.status.set('sent');
      } else {
        this.serverError.set('Enquiries are not connected yet. Please try again later.');
        this.status.set('error');
      }
      return;
    }
    const db = await clientPromise;
    const { error } = await db.from('enquiries').insert({
      name: v.name.trim(),
      phone: v.phone.trim(),
      email: v.email.trim() || null,
      business: v.business.trim() || null,
      service: v.service || null,
      message: v.message.trim(),
    });
    if (error) {
      this.serverError.set('Sending failed. Check your connection and try again, or message us on WhatsApp.');
      this.status.set('error');
      return;
    }
    this.status.set('sent');
  }
}
