import { Component, OnInit, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import type { SupabaseClient } from '@supabase/supabase-js';
import { ListSkeleton } from './collection-editor';

type Enquiry = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  business: string | null;
  service: string | null;
  message: string;
  status: string;
  created_at: string;
};

@Component({
  selector: 'app-enquiries-view',
  imports: [ListSkeleton, DatePipe],
  template: `
    @if (error()) { <p role="alert" class="field-error mb-4">{{ error() }}</p> }
    @if (rows() === null) {
      <app-list-skeleton />
    } @else if (rows()!.length === 0) {
      <div class="card flex flex-col items-center px-6 py-16 text-center">
        <i class="ph ph-tray text-3xl text-accent" aria-hidden="true"></i>
        <p class="title-2 mt-4">No enquiries yet</p>
        <p class="body-6 mt-2 max-w-sm text-muted">Enquiries sent from the contact page will appear here. Share your site link on WhatsApp and Instagram to start getting them.</p>
      </div>
    } @else {
      <ul class="space-y-3">
        @for (e of rows(); track e.id) {
          <li class="card p-6">
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p class="title-2">{{ e.name }}@if (e.business) {<span class="text-muted">, {{ e.business }}</span>}</p>
                <p class="caption-5 mt-1 text-muted">{{ e.created_at | date: 'medium' }}{{ e.service ? ' · ' + e.service : '' }}</p>
              </div>
              <div class="flex items-center gap-2">
                <label [for]="'st-' + e.id" class="sr-only">Status</label>
                <select [id]="'st-' + e.id" class="field w-auto py-1 capitalize" (change)="setStatus(e.id, $any($event.target).value)">
                  @for (s of statuses; track s) { <option [value]="s" [selected]="e.status === s">{{ s }}</option> }
                </select>
                <button type="button" (click)="remove(e.id)" [attr.aria-label]="confirmId() === e.id ? 'Confirm delete' : 'Delete enquiry from ' + e.name"
                        class="focus-ring rounded-full transition duration-300"
                        [class]="confirmId() === e.id ? 'button-xsm bg-red-600 px-3 py-2 text-white' : 'grid h-10 w-10 place-items-center hover:bg-surface2'">
                  @if (confirmId() === e.id) { Confirm delete } @else { <i class="ph ph-trash text-lg" aria-hidden="true"></i> }
                </button>
              </div>
            </div>
            <p class="body-6 mt-4 whitespace-pre-line">{{ e.message }}</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <a [href]="'tel:' + e.phone" class="btn btn-secondary btn-sm"><i class="ph ph-phone" aria-hidden="true"></i>{{ e.phone }}</a>
              <a [href]="wa(e.phone)" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm"><i class="ph ph-whatsapp-logo" aria-hidden="true"></i>WhatsApp</a>
              @if (e.email) {
                <a [href]="'mailto:' + e.email" class="btn btn-secondary btn-sm"><i class="ph ph-envelope-simple" aria-hidden="true"></i>{{ e.email }}</a>
              }
            </div>
          </li>
        }
      </ul>
    }
  `,
})
export class EnquiriesView implements OnInit {
  readonly db = input.required<SupabaseClient>();
  protected rows = signal<Enquiry[] | null>(null);
  protected error = signal('');
  protected confirmId = signal<string | null>(null);
  protected statuses = ['new', 'contacted', 'quoted', 'won', 'closed'];

  ngOnInit() {
    this.load();
  }

  async load() {
    const { data, error } = await this.db().from('enquiries').select('*').order('created_at', { ascending: false });
    if (error) this.error.set(`Loading failed. ${error.message}`);
    this.rows.set((data as Enquiry[]) ?? []);
  }

  protected wa(phone: string) {
    const d = phone.replace(/\D/g, '');
    return `https://wa.me/${d.length === 10 ? '91' + d : d}`;
  }

  protected async setStatus(id: string, status: string) {
    this.rows.update((r) => r!.map((x) => (x.id === id ? { ...x, status } : x)));
    const { error } = await this.db().from('enquiries').update({ status }).eq('id', id);
    if (error) this.error.set(`Status change failed. ${error.message}`);
  }

  protected async remove(id: string) {
    if (this.confirmId() !== id) return this.confirmId.set(id);
    const { error } = await this.db().from('enquiries').delete().eq('id', id);
    this.confirmId.set(null);
    if (error) return this.error.set(`Delete failed. ${error.message}`);
    this.load();
  }
}
