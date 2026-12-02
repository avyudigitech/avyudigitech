import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../core/data.service';
import { I18nService } from '../core/i18n';
import { isPlaceholder } from '../core/site';
import { Wordmark } from './wordmark';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, Wordmark],
  template: `
    <footer>
      <div class="wrap">
        <div class="foot">
          <div>
            <a class="logo" routerLink="/" aria-label="AVYU Digitech home"><app-wordmark [height]="52" /></a>
            <p>Websites, online stores and digital marketing for businesses in India and around the world.</p>
            @for (c of contacts(); track c.label) {
              <p>{{ c.label }}:
                @if (c.href) { <a class="ac-text" [href]="c.href" target="_blank" rel="noopener noreferrer">{{ c.value }}</a> }
                @else { <span class="ac-text">{{ c.value }}</span> }
              </p>
            }
          </div>
          <div>
            <h4>Sections</h4>
            <ul>
              <li><a routerLink="/" fragment="services">{{ i18n.t('nav_services') }}</a></li>
              <li><a routerLink="/" fragment="plans">{{ i18n.t('nav_plans') }}</a></li>
              <li><a routerLink="/work">{{ i18n.t('nav_work') }}</a></li>
              <li><a routerLink="/" fragment="reviews">{{ i18n.t('nav_reviews') }}</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a routerLink="/" fragment="about">{{ i18n.t('nav_about') }}</a></li>
              <li><a routerLink="/contact">{{ i18n.t('nav_contact') }}</a></li>
              <li><a routerLink="/privacy">Privacy</a></li>
              <li><a routerLink="/terms">Terms</a></li>
            </ul>
          </div>
        </div>
        <div class="copy"><span>© {{ year }} AVYU Digitech</span><span>Serving clients worldwide</span></div>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  protected i18n = inject(I18nService);
  private data = inject(DataService);
  protected year = new Date().getFullYear();

  /** Only real values are shown; unfilled {{placeholders}} stay hidden */
  protected contacts = computed(() => {
    const s = this.data.settings();
    const list: { label: string; value: string; href: string | null }[] = [];
    if (!isPlaceholder(s.email)) list.push({ label: 'Email', value: s.email!, href: `mailto:${s.email}` });
    if (!isPlaceholder(s.phone)) list.push({ label: 'Phone', value: s.phone!, href: `tel:${s.phone!.replace(/\s/g, '')}` });
    if (!isPlaceholder(s.instagram)) list.push({ label: 'Instagram', value: s.instagram!, href: s.instagram!.startsWith('http') ? s.instagram! : `https://instagram.com/${s.instagram!.replace('@', '')}` });
    if (!isPlaceholder(s.linkedin)) list.push({ label: 'LinkedIn', value: 'AVYU Digitech', href: s.linkedin! });
    if (!isPlaceholder(s.location)) list.push({ label: 'Location', value: s.location!, href: null });
    return list;
  });
}
