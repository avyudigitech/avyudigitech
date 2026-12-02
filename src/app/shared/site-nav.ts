import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { AccentService, accents } from '../core/accent.service';
import { DataService } from '../core/data.service';
import { I18nService, languages } from '../core/i18n';
import { gmailCompose, isPlaceholder, whatsappGreeting, whatsappLink } from '../core/site';
import { Wordmark } from './wordmark';

type NavItem = { key: string; label: string; path: string; fragment?: string };

@Component({
  selector: 'app-site-nav',
  imports: [RouterLink, RouterLinkActive, Wordmark],
  host: {
    style: 'display:contents', // keeps the sticky nav relative to the page, not this element
    '(document:keydown.escape)': 'closeAll()',
    '(document:click)': 'palOpen.set(false)',
  },
  template: `
    <div class="anav" [class.is-hidden]="hide()" (focusin)="hidden.set(false)">
      <div class="wrap">
        <div class="nav-in">
          <a class="logo" id="nav-logo" routerLink="/" aria-label="AVYU Digitech home"><app-wordmark [height]="42" /></a>

          <nav class="links" aria-label="Main">
            @for (l of items; track l.key) {
              <a [routerLink]="l.path" [fragment]="l.fragment" routerLinkActive="active"
                 [routerLinkActiveOptions]="l.fragment ? exactFragment(l.fragment) : { exact: false }">{{ i18n.t(l.key) }}</a>
            }
          </nav>

          <div class="tools-nav">
            <a class="ib mail" [href]="mailHref()" [attr.target]="mailHref().startsWith('http') ? '_blank' : null" rel="noopener noreferrer" [attr.aria-label]="i18n.t('email_us')" [attr.title]="i18n.t('email_us')">
              <svg viewBox="52 42 88 66" aria-hidden="true"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" /><path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" /><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" /><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" /><path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" /></svg>
            </a>
            <a class="ib wa" [href]="waHref()" target="_blank" rel="noopener noreferrer" [attr.aria-label]="i18n.t('wa_us')" [attr.title]="i18n.t('wa_us')">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path [attr.d]="waPath" /></svg>
            </a>

            <label class="lang">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
              <span class="l-full" aria-hidden="true">{{ i18n.current().label }}</span>
              <span class="l-short" aria-hidden="true">{{ i18n.current().short }}</span>
              <svg class="chev" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true"><path d="M1 3l4 4 4-4z" /></svg>
              <select aria-label="Language" (change)="i18n.set($any($event.target).value)">
                @for (l of langs; track l.code) {
                  <option [value]="l.code" [selected]="l.code === i18n.lang()">{{ l.label }}</option>
                }
              </select>
            </label>

            <div class="pal" (click)="$event.stopPropagation()">
              <button class="ib" type="button" (click)="palOpen.set(!palOpen())" [attr.aria-expanded]="palOpen()" aria-controls="pal-pop"
                      aria-label="Website colour" title="Website colour"><span class="pal-dot"></span></button>
              <div class="pal-pop" id="pal-pop" role="group" aria-label="Website colour" [hidden]="!palOpen()">
                @for (a of accentList; track a.id) {
                  <button class="sw-btn" type="button" [style.background]="a.hex" [attr.aria-label]="a.label"
                          [attr.aria-pressed]="accent.current() === a.id" (click)="accent.set(a.id); palOpen.set(false)"></button>
                }
              </div>
            </div>

            <a class="abtn" routerLink="/" fragment="contact">{{ i18n.t('start_short') }}</a>

            <button class="ib menu-btn" type="button" (click)="menuOpen.set(!menuOpen())" [attr.aria-expanded]="menuOpen()"
                    aria-controls="menu-panel" [attr.aria-label]="menuOpen() ? 'Close menu' : 'Open menu'"><span></span><span></span></button>
          </div>
        </div>

        @if (menuOpen()) {
          <nav class="menu-panel" id="menu-panel" aria-label="Mobile">
            @for (l of items; track l.key) {
              <a [routerLink]="l.path" [fragment]="l.fragment" (click)="menuOpen.set(false)">{{ i18n.t(l.key) }}</a>
            }
            <a class="abtn wide" routerLink="/" fragment="contact" (click)="menuOpen.set(false)">{{ i18n.t('start') }}</a>
          </nav>
        }
      </div>
    </div>
  `,
})
export class SiteNav {
  protected i18n = inject(I18nService);
  protected accent = inject(AccentService);
  private data = inject(DataService);

  protected langs = languages;
  protected accentList = accents;
  protected items: NavItem[] = [
    { key: 'nav_services', label: 'Services', path: '/', fragment: 'services' },
    { key: 'nav_plans', label: 'Plans', path: '/', fragment: 'plans' },
    { key: 'nav_work', label: 'Work', path: '/work' },
    { key: 'nav_about', label: 'About', path: '/', fragment: 'about' },
    { key: 'nav_reviews', label: 'Reviews', path: '/', fragment: 'reviews' },
    { key: 'nav_contact', label: 'Contact', path: '/contact' },
  ];

  protected waPath =
    'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';

  protected waHref = computed(() => whatsappLink(this.data.settings().whatsapp, whatsappGreeting) ?? '/contact');
  protected mailHref = computed(() => {
    const email = this.data.settings().email;
    return isPlaceholder(email) ? '/contact' : gmailCompose(email!);
  });

  protected menuOpen = signal(false);
  protected palOpen = signal(false);
  protected hidden = signal(false);
  protected hide = computed(() => this.hidden() && !this.menuOpen() && !this.palOpen());

  protected exactFragment(fragment: string) {
    return { paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'exact' } as const;
  }

  protected closeAll() {
    this.menuOpen.set(false);
    this.palOpen.set(false);
  }

  constructor() {
    const destroyRef = inject(DestroyRef);
    inject(Router)
      .events.pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        this.closeAll();
        this.hidden.set(false);
      });

    // Hide on scroll down, show on scroll up, throttled with requestAnimationFrame
    afterNextRender(() => {
      let lastY = window.scrollY;
      let ticking = false;
      const update = () => {
        ticking = false;
        const y = window.scrollY;
        if (Math.abs(y - lastY) < 8) return;
        this.hidden.set(y > lastY && y > 160);
        if (y > lastY) this.palOpen.set(false);
        lastY = y;
      };
      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }
}
