import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Session, SupabaseClient } from '@supabase/supabase-js';
import { emailPattern } from '../core/site';
import { categoryFor } from '../core/project-services';
import { SupabaseService } from '../core/supabase.service';
import { Logo } from '../shared/logo';
import { ThemeToggle } from '../shared/theme-toggle';
import { CollectionEditor, ListSkeleton, type Field, type Row } from './collection-editor';
import { EnquiriesView } from './enquiries-view';
import { SettingsEditor } from './settings-editor';

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-').slice(0, 80);

const projectFields: Field[] = [
  { key: 'name', label: 'Project name', type: 'text', required: true },
  { key: 'client', label: 'Client name', type: 'text' },
  { key: 'slug', label: 'Page address', type: 'text', hint: 'Used in the project link. Leave empty to create it from the name.' },
  { key: 'summary', label: 'Short summary', type: 'text', wide: true, hint: 'One sentence shown on project cards.' },
  { key: 'description', label: 'Full description', type: 'textarea' },
  {
    key: 'service_slugs',
    label: 'Services provided',
    type: 'services',
    required: true,
    hint: 'Tick every service you delivered on this project. The Main one is shown on the project card. Visitors can filter your work by these services.',
  },
  { key: 'technologies', label: 'Technologies used', type: 'tags' },
  { key: 'live_url', label: 'Live website link', type: 'url', wide: true },
  { key: 'cover_url', label: 'Cover image', type: 'image', hint: 'Landscape screenshot, 1600 by 1000 works well. Up to 5 MB.' },
  { key: 'gallery', label: 'More screenshots', type: 'images' },
  { key: 'featured', label: 'Show on the homepage', type: 'checkbox' },
  { key: 'published', label: 'Visible on the website', type: 'checkbox' },
  { key: 'sort_order', label: 'Order', type: 'number', hint: 'Lower numbers appear first.' },
];

const testimonialFields: Field[] = [
  { key: 'name', label: 'Client name', type: 'text', required: true },
  { key: 'role', label: 'Role', type: 'text' },
  { key: 'company', label: 'Business', type: 'text' },
  { key: 'quote', label: 'What they said', type: 'textarea', required: true, hint: "Use the client's own words, with their permission." },
  { key: 'photo_url', label: 'Photo', type: 'image', hint: 'Small round photo next to the review. Optional.' },
  { key: 'rating', label: 'Stars (1 to 5)', type: 'number' },
  { key: 'published', label: 'Visible on the website', type: 'checkbox' },
  { key: 'sort_order', label: 'Order', type: 'number' },
];

const teamFields: Field[] = [
  { key: 'name', label: 'Name', type: 'text', required: true },
  { key: 'role', label: 'Role', type: 'text', required: true, hint: 'For example: Co-founder · Technology' },
  { key: 'bio', label: 'Tagline', type: 'textarea', hint: 'One line in your own voice. Shown in italics on the card.' },
  { key: 'skills', label: 'Skills', type: 'tags', hint: 'Short chips, for example: Lead generation, Meta Ads' },
  { key: 'photo_url', label: 'Photo', type: 'image' },
  { key: 'linkedin_url', label: 'LinkedIn link', type: 'url' },
  { key: 'sort_order', label: 'Order', type: 'number' },
];

const tabs = ['Projects', 'Testimonials', 'Team', 'Contact details', 'Enquiries'] as const;
type Tab = (typeof tabs)[number];

@Component({
  selector: 'app-admin-page',
  imports: [RouterLink, Logo, ThemeToggle, ListSkeleton, CollectionEditor, SettingsEditor, EnquiriesView],
  template: `
    <div class="min-h-screen bg-surface">
      @if (!configured) {
        <main class="grid min-h-screen place-items-center px-4">
          <div class="card w-full max-w-md p-6 md:p-8">
            <app-logo />
            <h1 class="heading-5 mt-8">Connect Supabase to use the dashboard</h1>
            <p class="body-6 mt-3 text-muted">
              Add your Supabase URL and anon key to src/environments/environment.ts, run supabase/schema.sql, then reload this page.
              The README has the full steps.
            </p>
            <a routerLink="/" class="btn btn-secondary btn-sm mt-6">Back to website</a>
          </div>
        </main>
      } @else if (!ready()) {
        <div class="container-site py-24"><app-list-skeleton /></div>
      } @else if (!session()) {
        <main class="grid min-h-screen place-items-center px-4">
          <div class="card w-full max-w-md p-6 md:p-8">
            <app-logo />
            <h1 class="heading-5 mt-8">Sign in to AVYU admin</h1>
            <form (submit)="signIn($event)" novalidate class="mt-6 space-y-4">
              <div>
                <label for="a-email" class="label">Email</label>
                <input id="a-email" type="email" autocomplete="email" class="field" [value]="email()" (input)="email.set($any($event.target).value)" />
              </div>
              <div>
                <label for="a-pass" class="label">Password</label>
                <input id="a-pass" type="password" autocomplete="current-password" class="field" [value]="password()" (input)="password.set($any($event.target).value)" />
              </div>
              @if (loginError()) { <p role="alert" class="field-error">{{ loginError() }}</p> }
              <button type="submit" [disabled]="busy()" class="btn btn-primary w-full">{{ busy() ? 'Signing in' : 'Sign in' }}</button>
            </form>
          </div>
        </main>
      } @else {
        <header class="sticky top-0 z-20 border-b border-border bg-bg/80 backdrop-blur-xl">
          <div class="container-site flex items-center justify-between gap-4 py-3">
            <div class="flex items-center gap-3">
              <app-logo />
              <span class="caption-4 rounded-full bg-surface2 px-2 py-0.5 text-muted">Admin</span>
            </div>
            <div class="flex items-center gap-1">
              <span class="caption-5 hidden text-muted sm:inline">{{ session()?.user?.email }}</span>
              <a routerLink="/" target="_blank" class="btn btn-secondary btn-sm ml-2 hidden sm:inline-flex">
                View site <i class="ph ph-arrow-square-out" aria-hidden="true"></i>
              </a>
              <app-theme-toggle />
              <button type="button" (click)="signOut()" aria-label="Sign out"
                      class="focus-ring grid h-10 w-10 place-items-center rounded-full transition duration-300 hover:bg-surface2">
                <i class="ph ph-sign-out text-xl" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </header>

        <main class="container-site py-10">
          <nav aria-label="Admin sections" class="flex gap-2 overflow-x-auto pb-2">
            @for (t of tabs; track t) {
              <button type="button" (click)="tab.set(t)" [attr.aria-current]="tab() === t ? 'page' : null"
                      class="btn btn-sm shrink-0" [class]="tab() === t ? 'btn-primary' : 'btn-secondary'">{{ t }}</button>
            }
          </nav>

          <div class="mt-8">
            @switch (tab()) {
              @case ('Projects') {
                <app-collection-editor [db]="db()!" table="projects" noun="project" [fields]="projectFields"
                  titleKey="name" subtitleKey="client" imageKey="cover_url" [defaults]="projectDefaults" [beforeSave]="projectBeforeSave"
                  emptyText="Add your client projects with screenshots and live links. They appear on the Work page and homepage." />
              }
              @case ('Testimonials') {
                <app-collection-editor [db]="db()!" table="testimonials" noun="testimonial" [fields]="testimonialFields"
                  titleKey="name" subtitleKey="company" imageKey="photo_url" [defaults]="{ published: true, sort_order: 10 }"
                  emptyText="Until you add a real client review here, the website shows sample reviews marked Sample. Your first published review replaces them." />
              }
              @case ('Team') {
                <app-collection-editor [db]="db()!" table="team_members" noun="team member" [fields]="teamFields"
                  titleKey="name" subtitleKey="role" imageKey="photo_url" [defaults]="{ sort_order: 10 }"
                  emptyText="Add the founder and cofounder with photos and short descriptions." />
              }
              @case ('Contact details') {
                <app-settings-editor [db]="db()!" />
              }
              @case ('Enquiries') {
                <app-enquiries-view [db]="db()!" />
              }
            }
          </div>
        </main>
      }
    </div>
  `,
})
export class AdminPage {
  private sb = inject(SupabaseService);
  protected configured = this.sb.configured;
  protected db = signal<SupabaseClient | null>(null);
  protected session = signal<Session | null>(null);
  protected ready = signal(false);

  protected email = signal('');
  protected password = signal('');
  protected loginError = signal('');
  protected busy = signal(false);

  protected tabs = tabs;
  protected tab = signal<Tab>('Projects');
  protected projectFields = projectFields;
  protected testimonialFields = testimonialFields;
  protected teamFields = teamFields;
  protected projectDefaults: Row = { category: 'business', technologies: [], services: [], service_slugs: [], gallery: [], featured: false, published: true, sort_order: 10 };
  protected projectBeforeSave = (r: Row) => ({
    ...r,
    slug: slugify(r['slug'] || r['name']),
    // Keep the older category column in step with the main service
    category: categoryFor(r['service_slugs'] || []),
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(async () => {
      const promise = this.sb.client();
      if (!promise) return this.ready.set(true);
      const db = await promise;
      this.db.set(db);
      const { data } = await db.auth.getSession();
      this.session.set(data.session);
      this.ready.set(true);
      const { data: sub } = db.auth.onAuthStateChange((_e, s) => this.session.set(s));
      destroyRef.onDestroy(() => sub.subscription.unsubscribe());
    });
  }

  protected async signIn(event: Event) {
    event.preventDefault();
    if (!emailPattern.test(this.email())) return this.loginError.set('Enter a valid email address.');
    if (!this.password()) return this.loginError.set('Enter your password.');
    this.busy.set(true);
    this.loginError.set('');
    const { error } = await this.db()!.auth.signInWithPassword({ email: this.email(), password: this.password() });
    this.busy.set(false);
    if (error) this.loginError.set('Sign in failed. Check your email and password.');
  }

  protected signOut() {
    this.db()?.auth.signOut();
  }
}
