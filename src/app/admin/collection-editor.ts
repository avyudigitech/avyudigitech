import { Component, OnInit, input, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { serviceGroups, services } from '../core/content';
import { groupTitles, projectServiceSlugs } from '../core/project-services';
import type { SupabaseClient } from '@supabase/supabase-js';

export type Field = {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'url' | 'select' | 'tags' | 'image' | 'images' | 'checkbox' | 'number' | 'services';
  options?: { value: string; label: string }[];
  required?: boolean;
  hint?: string;
  wide?: boolean;
};
export type Row = Record<string, any>;

const MAX_MB = 5;

@Component({
  selector: 'app-list-skeleton',
  template: `
    <div class="space-y-3" aria-label="Loading">
      @for (i of [0, 1, 2]; track i) {
        <div class="card flex items-center gap-4 p-4">
          <div class="skeleton h-12 w-16"></div>
          <div class="flex-1 space-y-2"><div class="skeleton h-4 w-1/3"></div><div class="skeleton h-3 w-1/2"></div></div>
        </div>
      }
    </div>
  `,
})
export class ListSkeleton {}

@Component({
  selector: 'app-collection-editor',
  imports: [ListSkeleton, NgTemplateOutlet],
  template: `
    @if (editing(); as row) {
      <div class="card p-6 md:p-8">
        <h2 class="heading-6">{{ row['id'] ? 'Edit ' + noun() : 'New ' + noun() }}</h2>
        <div class="mt-6 grid gap-6 md:grid-cols-2">
          @for (f of fields(); track f.key) {
            <div [class]="f.wide || f.type === 'textarea' || f.type === 'images' || f.type === 'services' ? 'md:col-span-2' : ''">
              @switch (f.type) {
                @case ('checkbox') {
                  <label [for]="'fld-' + f.key" class="flex cursor-pointer items-center gap-3 rounded-lg border border-border px-3 py-2">
                    <input [id]="'fld-' + f.key" type="checkbox" [checked]="!!row[f.key]" (change)="setValue(f.key, $any($event.target).checked)" class="h-4 w-4 accent-[rgb(var(--accent))]" />
                    <span class="title-4">{{ f.label }}</span>
                  </label>
                }
                @default {
                  <label [for]="'fld-' + f.key" class="label">{{ f.label }}{{ f.required ? ' *' : '' }}</label>
                  @switch (f.type) {
                    @case ('textarea') {
                      <textarea [id]="'fld-' + f.key" class="field" rows="5" [value]="row[f.key] ?? ''" (input)="setValue(f.key, $any($event.target).value)"></textarea>
                    }
                    @case ('select') {
                      <select [id]="'fld-' + f.key" class="field" (change)="setValue(f.key, $any($event.target).value)">
                        @for (o of f.options; track o.value) {
                          <option [value]="o.value" [selected]="row[f.key] === o.value">{{ o.label }}</option>
                        }
                      </select>
                    }
                    @case ('services') {
                      <!-- Pick from the 16 services on the website. The first ticked is the main service. -->
                      <div class="space-y-5 rounded-lg border border-border p-4">
                        @for (g of groups; track g.id) {
                          <fieldset>
                            <legend class="caption-4 text-muted">{{ groupTitles[g.id] }}</legend>
                            <div class="mt-2 grid gap-2 sm:grid-cols-2">
                              @for (sv of servicesIn(g.id); track sv.slug) {
                                @let picked = (row[f.key] || []).indexOf(sv.slug);
                                <div class="flex items-center gap-2 rounded-lg border px-3 py-2 transition duration-300"
                                     [class]="picked >= 0 ? 'border-accent bg-accent/10' : 'border-border'">
                                  <label class="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                                    <input type="checkbox" class="h-4 w-4 shrink-0 accent-[rgb(var(--accent))]" [checked]="picked >= 0"
                                           (change)="toggleService(f.key, sv.slug, $any($event.target).checked)" />
                                    <i [class]="'ph ph-' + sv.icon" aria-hidden="true"></i>
                                    <span class="title-4 truncate">{{ sv.title }}</span>
                                  </label>
                                  @if (picked === 0) {
                                    <span class="caption-5 shrink-0 rounded-full bg-accent px-2 py-1 text-bg">Main</span>
                                  } @else if (picked > 0) {
                                    <button type="button" (click)="makeMain(f.key, sv.slug)" class="caption-5 shrink-0 rounded-full border border-border px-2 py-1 text-muted hover:text-text">Make main</button>
                                  }
                                </div>
                              }
                            </div>
                          </fieldset>
                        }
                        <p class="caption-5 text-muted">{{ (row[f.key] || []).length }} selected</p>
                      </div>
                    }
                    @case ('number') {
                      <input [id]="'fld-' + f.key" type="number" class="field" [value]="row[f.key] ?? 0" (input)="setValue(f.key, +$any($event.target).value)" />
                    }
                    @case ('image') {
                      @if (row[f.key]) {
                        <div class="relative aspect-[16/10] w-full max-w-xs overflow-hidden rounded-lg border border-border bg-surface2">
                          <img [src]="row[f.key]" alt="" class="h-full w-full object-cover" />
                          <button type="button" (click)="setValue(f.key, null)" aria-label="Remove image"
                                  class="focus-ring absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-bg/90 transition duration-300 hover:bg-bg">
                            <i class="ph ph-x" aria-hidden="true"></i>
                          </button>
                        </div>
                      } @else {
                        <ng-container *ngTemplateOutlet="uploadBox; context: { f: f, multiple: false }" />
                      }
                    }
                    @case ('images') {
                      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        @for (src of row[f.key] || []; track src) {
                          <div class="relative aspect-[16/10] overflow-hidden rounded-lg border border-border bg-surface2">
                            <img [src]="src" alt="" class="h-full w-full object-cover" />
                            <button type="button" (click)="removeFromList(f.key, src)" aria-label="Remove image"
                                    class="focus-ring absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-bg/90 hover:bg-bg">
                              <i class="ph ph-x" aria-hidden="true"></i>
                            </button>
                          </div>
                        }
                        <ng-container *ngTemplateOutlet="uploadBox; context: { f: f, multiple: true }" />
                      </div>
                    }
                    @default {
                      <input [id]="'fld-' + f.key" [type]="f.type === 'url' ? 'url' : 'text'" class="field" [value]="row[f.key] ?? ''"
                             (input)="setValue(f.key, $any($event.target).value)" [placeholder]="f.type === 'tags' ? 'Next.js, Supabase, Razorpay' : ''" />
                    }
                  }
                  @if (uploadError()[f.key]) {
                    <p class="field-error">{{ uploadError()[f.key] }}</p>
                  }
                  @if (f.hint || f.type === 'tags') {
                    <p class="caption-5 mt-2 text-muted">{{ f.hint || 'Separate items with commas.' }}</p>
                  }
                }
              }
            </div>
          }
        </div>
        @if (error()) {
          <p role="alert" class="field-error mt-6">{{ error() }}</p>
        }
        <div class="mt-8 flex gap-3">
          <button type="button" (click)="save()" [disabled]="saving()" class="btn btn-primary">{{ saving() ? 'Saving' : 'Save ' + noun() }}</button>
          <button type="button" (click)="cancel()" class="btn btn-secondary">Cancel</button>
        </div>
      </div>

      <ng-template #uploadBox let-f="f" let-multiple="multiple">
        <label [for]="'up-' + f.key"
               class="flex aspect-[16/10] w-full max-w-xs cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-surface text-muted transition duration-300 hover:bg-surface2"
               [class.skeleton]="uploading() === f.key" [class.pointer-events-none]="uploading() === f.key">
          <i class="ph ph-upload-simple text-xl" aria-hidden="true"></i>
          <span class="caption-4">{{ uploading() === f.key ? 'Uploading' : multiple ? 'Add screenshots' : 'Upload image' }}</span>
          <input [id]="'up-' + f.key" type="file" accept="image/*" [multiple]="multiple" class="sr-only" (change)="upload(f.key, $event, multiple)" />
        </label>
      </ng-template>
    } @else {
      <div class="flex items-center justify-between gap-4">
        <p class="body-6 text-muted">{{ rows() ? rows()!.length + ' ' + noun() + (rows()!.length === 1 ? '' : 's') : 'Loading' }}</p>
        <button type="button" (click)="startNew()" class="btn btn-primary btn-sm"><i class="ph ph-plus" aria-hidden="true"></i> Add {{ noun() }}</button>
      </div>
      @if (notice()) {
        <p role="status" class="caption-2 mt-4 rounded-lg bg-accent/10 px-3 py-2 text-text">{{ notice() }}</p>
      }
      @if (error()) {
        <p role="alert" class="field-error">{{ error() }}</p>
      }
      <div class="mt-6">
        @if (rows() === null) {
          <app-list-skeleton />
        } @else if (rows()!.length === 0) {
          <div class="card flex flex-col items-center px-6 py-16 text-center">
            <p class="title-2">No {{ noun() }}s yet</p>
            <p class="body-6 mt-2 max-w-sm text-muted">{{ emptyText() }}</p>
            <button type="button" (click)="startNew()" class="btn btn-primary btn-sm mt-6">Add your first {{ noun() }}</button>
          </div>
        } @else {
          <ul class="space-y-3">
            @for (r of rows(); track r['id']) {
              <li class="card flex items-center gap-4 p-4">
                @if (imageKey()) {
                  <div class="h-12 w-16 shrink-0 overflow-hidden rounded-md bg-surface2">
                    @if (r[imageKey()]) { <img [src]="r[imageKey()]" alt="" class="h-full w-full object-cover" /> }
                  </div>
                }
                <div class="min-w-0 flex-1">
                  <p class="title-3 truncate">{{ r[titleKey()] }}</p>
                  <p class="caption-5 truncate text-muted">
                    {{ subtitleKey() ? r[subtitleKey()] : '' }}{{ r['published'] === false ? ' · Hidden' : '' }}{{ r['featured'] ? ' · Featured' : '' }}
                  </p>
                </div>
                <button type="button" (click)="edit(r)" [attr.aria-label]="'Edit ' + r[titleKey()]"
                        class="focus-ring grid h-10 w-10 place-items-center rounded-full transition duration-300 hover:bg-surface2">
                  <i class="ph ph-pencil-simple text-lg" aria-hidden="true"></i>
                </button>
                <button type="button" (click)="remove(r)" [attr.aria-label]="confirmId() === r['id'] ? 'Confirm delete' : 'Delete ' + r[titleKey()]"
                        class="focus-ring rounded-full transition duration-300"
                        [class]="confirmId() === r['id'] ? 'button-xsm bg-red-600 px-3 py-2 text-white' : 'grid h-10 w-10 place-items-center hover:bg-surface2'">
                  @if (confirmId() === r['id']) { Confirm delete } @else { <i class="ph ph-trash text-lg" aria-hidden="true"></i> }
                </button>
              </li>
            }
          </ul>
        }
      </div>
    }
  `,
})
export class CollectionEditor implements OnInit {
  readonly db = input.required<SupabaseClient>();
  readonly table = input.required<string>();
  readonly noun = input.required<string>();
  readonly fields = input.required<Field[]>();
  readonly titleKey = input.required<string>();
  readonly subtitleKey = input('');
  readonly imageKey = input('');
  readonly defaults = input<Row>({});
  readonly beforeSave = input<((r: Row) => Row) | null>(null);
  readonly emptyText = input('');

  protected rows = signal<Row[] | null>(null);
  protected editing = signal<Row | null>(null);
  protected error = signal('');
  protected notice = signal('');
  protected saving = signal(false);
  protected confirmId = signal<string | null>(null);
  protected uploading = signal<string | null>(null);
  protected uploadError = signal<Record<string, string>>({});

  ngOnInit() {
    this.load();
  }

  async load() {
    const { data, error } = await this.db()
      .from(this.table())
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });
    if (error) this.error.set(`Loading failed. ${error.message}`);
    this.rows.set(data ?? []);
  }

  /** Tags are edited as comma separated text and saved as arrays */
  private toForm(r: Row): Row {
    const out = { ...r };
    for (const f of this.fields()) {
      if (f.type === 'tags') out[f.key] = (r[f.key] || []).join(', ');
      // Older projects without service tags start with the service matching their old category
      if (f.type === 'services') out[f.key] = r[f.key]?.length ? [...r[f.key]] : r['id'] ? projectServiceSlugs(r as any) : [];
    }
    return out;
  }
  private fromForm(r: Row): Row {
    const out = { ...r };
    for (const f of this.fields()) {
      if (f.type === 'tags') out[f.key] = String(r[f.key] || '').split(',').map((s) => s.trim()).filter((s) => s);
    }
    return out;
  }

  protected startNew() {
    this.notice.set('');
    this.error.set('');
    this.editing.set(this.toForm({ ...this.defaults() }));
  }
  protected edit(r: Row) {
    this.notice.set('');
    this.error.set('');
    this.editing.set(this.toForm(r));
  }
  protected cancel() {
    this.editing.set(null);
    this.error.set('');
    this.uploadError.set({});
  }
  protected groups = serviceGroups;
  protected groupTitles = groupTitles;
  protected servicesIn(group: string) {
    return services.filter((s) => s.group === group);
  }
  protected toggleService(key: string, slug: string, on: boolean) {
    this.editing.update((e) => {
      const list: string[] = [...(e![key] || [])].filter((s) => s !== slug);
      if (on) list.push(slug);
      return { ...e!, [key]: list };
    });
  }
  protected makeMain(key: string, slug: string) {
    this.editing.update((e) => ({ ...e!, [key]: [slug, ...(e![key] || []).filter((s: string) => s !== slug)] }));
  }
  protected setValue(key: string, value: unknown) {
    this.editing.update((e) => ({ ...e!, [key]: value }));
  }
  protected removeFromList(key: string, src: string) {
    this.editing.update((e) => ({ ...e!, [key]: (e![key] || []).filter((s: string) => s !== src) }));
  }

  protected async upload(key: string, event: Event, multiple: boolean) {
    const files = Array.from((event.target as HTMLInputElement).files || []);
    if (!files.length) return;
    this.uploadError.update((u) => ({ ...u, [key]: '' }));
    this.uploading.set(key);
    try {
      const urls: string[] = [];
      for (const file of files) {
        if (file.size > MAX_MB * 1024 * 1024) throw new Error(`Upload failed. The file is over ${MAX_MB} MB.`);
        if (!file.type.startsWith('image/')) throw new Error('Upload failed. Choose a JPG, PNG or WebP image.');
        const ext = file.name.split('.').pop() || 'jpg';
        const path = `${this.table()}/${crypto.randomUUID()}.${ext}`;
        const { error } = await this.db().storage.from('media').upload(path, file, { cacheControl: '31536000', upsert: false });
        if (error) throw new Error(`Upload failed. ${error.message}`);
        urls.push(this.db().storage.from('media').getPublicUrl(path).data.publicUrl);
      }
      this.editing.update((e) => ({ ...e!, [key]: multiple ? [...(e![key] || []), ...urls] : urls[0] }));
    } catch (err: any) {
      this.uploadError.update((u) => ({ ...u, [key]: err.message }));
    } finally {
      this.uploading.set(null);
      (event.target as HTMLInputElement).value = '';
    }
  }

  protected async save() {
    const row = this.editing();
    if (!row) return;
    const missing = this.fields().find((f) => f.required && !String(row[f.key] ?? '').trim());
    if (missing) return this.error.set(missing.type === 'services' ? 'Tick at least one service for this project.' : `${missing.label} is required.`);

    let payload = this.fromForm(row);
    const hook = this.beforeSave();
    if (hook) payload = hook(payload);
    const { id, created_at, ...rest } = payload;

    this.saving.set(true);
    this.error.set('');
    const res = id
      ? await this.db().from(this.table()).update(rest).eq('id', id)
      : await this.db().from(this.table()).insert(rest);
    this.saving.set(false);
    if (res.error) return this.error.set(`Save failed. ${res.error.message}`);
    this.notice.set(`${payload[this.titleKey()]} saved. Refresh the website to see it.`);
    this.editing.set(null);
    this.load();
  }

  protected async remove(r: Row) {
    if (this.confirmId() !== r['id']) return this.confirmId.set(r['id']);
    const { error } = await this.db().from(this.table()).delete().eq('id', r['id']);
    this.confirmId.set(null);
    if (error) return this.error.set(`Delete failed. ${error.message}`);
    this.notice.set(`${r[this.titleKey()]} deleted.`);
    this.load();
  }
}
