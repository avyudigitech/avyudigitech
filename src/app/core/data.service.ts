import { Injectable, inject, signal } from '@angular/core';
import { seedProjects, seedSettings, seedTeam, seedTestimonials } from './seed';
import { SupabaseService } from './supabase.service';
import type { Project, SiteSettings, TeamMember, Testimonial } from './types';

/**
 * Site content as signals. Before Supabase is connected, the seed content is shown.
 * Once connected, content loads in the browser and `null` means "still loading".
 */
@Injectable({ providedIn: 'root' })
export class DataService {
  private sb = inject(SupabaseService);

  readonly projects = signal<Project[] | null>(this.sb.configured ? null : seedProjects);
  readonly testimonials = signal<Testimonial[] | null>(this.sb.configured ? null : seedTestimonials);
  readonly team = signal<TeamMember[] | null>(this.sb.configured ? null : seedTeam);
  readonly settings = signal<SiteSettings>(seedSettings);
  readonly error = signal('');

  constructor() {
    this.load();
  }

  async load() {
    const clientPromise = this.sb.client();
    if (!clientPromise) return;
    const db = await clientPromise;

    const [projects, testimonials, team, settings] = await Promise.all([
      db.from('projects').select('*').eq('published', true).order('sort_order').order('created_at', { ascending: false }),
      db.from('testimonials').select('*').eq('published', true).order('sort_order'),
      db.from('team_members').select('*').order('sort_order'),
      db.from('site_settings').select('*').eq('id', 1).maybeSingle(),
    ]);

    if (projects.error) {
      console.error('Loading projects failed:', projects.error.message);
      this.error.set(projects.error.message);
    }
    this.projects.set((projects.data as Project[]) ?? []);
    this.testimonials.set((testimonials.data as Testimonial[]) ?? []);
    this.team.set(team.data?.length ? (team.data as TeamMember[]) : seedTeam);
    if (settings.data) this.settings.set({ ...seedSettings, ...(settings.data as SiteSettings) });
  }
}
