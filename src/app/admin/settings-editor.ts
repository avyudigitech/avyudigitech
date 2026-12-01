import { Component, OnInit, input, signal } from '@angular/core';
import type { SupabaseClient } from '@supabase/supabase-js';
import { emailPattern } from '../core/site';
import type { SiteSettings } from '../core/types';
import { ListSkeleton } from './collection-editor';

const fields: { key: keyof SiteSettings; label: string; hint?: string; type?: string }[] = [
  { key: 'email', label: 'Business email', type: 'email' },
  { key: 'phone', label: 'Contact number', hint: 'Shown on the site, for example +91 98765 43210' },
  { key: 'whatsapp', label: 'WhatsApp number', hint: 'Digits with country code, for example 919876543210. Turns on all WhatsApp buttons.' },
  { key: 'location', label: 'Business location', hint: 'For example Hyderabad and Bengaluru, India' },
  { key: 'instagram', label: 'Instagram link', type: 'url' },
  { key: 'linkedin', label: 'LinkedIn link', type: 'url' },
];

@Component({
  selector: 'app-settings-editor',
  imports: [ListSkeleton],
  template: `
    @if (values(); as v) {
      <div class="card p-6 md:p-8">
        <h2 class="heading-6">Contact details</h2>
        <p class="body-6 mt-2 text-muted">These appear in the footer, the contact page and the WhatsApp buttons.</p>
        <div class="mt-6 grid gap-6 md:grid-cols-2">
          @for (f of fields; track f.key) {
            <div>
              <label [for]="'s-' + f.key" class="label">{{ f.label }}</label>
              <input [id]="'s-' + f.key" [type]="f.type || 'text'" class="field" [value]="v[f.key] ?? ''" (input)="set(f.key, $any($event.target).value)" />
              @if (f.hint) { <p class="caption-5 mt-2 text-muted">{{ f.hint }}</p> }
            </div>
          }
        </div>
        @if (status() === 'error') { <p role="alert" class="field-error mt-6">{{ error() }}</p> }
        @if (status() === 'saved') { <p role="status" class="caption-2 mt-6 text-muted">Contact details saved. Refresh the website to see them.</p> }
        <button type="button" (click)="save()" [disabled]="status() === 'saving'" class="btn btn-primary mt-8">
          {{ status() === 'saving' ? 'Saving' : 'Save contact details' }}
        </button>
      </div>
    } @else {
      <app-list-skeleton />
    }
  `,
})
export class SettingsEditor implements OnInit {
  readonly db = input.required<SupabaseClient>();
  protected fields = fields;
  protected values = signal<SiteSettings | null>(null);
  protected status = signal<'idle' | 'saving' | 'saved' | 'error'>('idle');
  protected error = signal('');

  async ngOnInit() {
    const { data } = await this.db().from('site_settings').select('*').eq('id', 1).maybeSingle();
    this.values.set({ email: '', phone: '', whatsapp: '', instagram: '', linkedin: '', location: '', ...(data || {}) });
  }

  protected set(key: keyof SiteSettings, value: string) {
    this.values.update((v) => ({ ...v!, [key]: value }));
    this.status.set('idle');
  }

  protected async save() {
    const v = this.values();
    if (!v) return;
    if (v.email && !v.email.startsWith('{{') && !emailPattern.test(v.email)) {
      this.error.set('Enter a valid email address.');
      return this.status.set('error');
    }
    this.status.set('saving');
    const { error } = await this.db().from('site_settings').upsert({ id: 1, ...v, updated_at: new Date().toISOString() });
    if (error) {
      this.error.set(`Save failed. ${error.message}`);
      return this.status.set('error');
    }
    this.status.set('saved');
  }
}
