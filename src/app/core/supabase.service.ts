import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import type { SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

/** Loads the Supabase client lazily, in the browser only, so it stays out of the first page load. */
@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private platformId = inject(PLATFORM_ID);
  private promise: Promise<SupabaseClient> | null = null;

  readonly configured = Boolean(environment.supabaseUrl && environment.supabaseAnonKey);
  readonly isBrowser = isPlatformBrowser(this.platformId);

  client(): Promise<SupabaseClient> | null {
    if (!this.configured || !this.isBrowser) return null;
    this.promise ??= import('@supabase/supabase-js').then((m) =>
      m.createClient(environment.supabaseUrl, environment.supabaseAnonKey),
    );
    return this.promise;
  }
}
