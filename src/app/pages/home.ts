import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { faqs, sampleReviews, showSampleReviews } from '../core/content';
import { DataService } from '../core/data.service';
import { I18nService } from '../core/i18n';
import { SeoService } from '../core/seo.service';
import { type Testimonial } from '../core/types';
import { projectLabel } from '../core/project-services';
import { ContactBlock } from '../shared/contact-block';
import { ServiceReel } from '../shared/service-reel';

/** Torn paper edge for the Scale plan, generated once with a fixed seed so it is identical on every load */
function tornEdge(): string {
  const pts: string[] = [];
  const n = 22;
  let seed = 7;
  const r = () => ((seed = (seed * 9301 + 49297) % 233280), seed / 233280);
  for (let i = 0; i <= n; i++) pts.push(`${((i / n) * 100).toFixed(2)}% ${(r() * 1.6).toFixed(2)}%`);
  for (let j = 0; j <= n * 1.6; j++) pts.push(`${(98.6 + r() * 1.4).toFixed(2)}% ${((j / (n * 1.6)) * 100).toFixed(2)}%`);
  for (let k = n; k >= 0; k--) pts.push(`${((k / n) * 100).toFixed(2)}% ${(98.4 + r() * 1.6).toFixed(2)}%`);
  for (let m = Math.round(n * 1.6); m >= 0; m--) pts.push(`${(r() * 1.4).toFixed(2)}% ${((m / (n * 1.6)) * 100).toFixed(2)}%`);
  return `polygon(${pts.join(',')})`;
}

const avatarColors = ['#9D174D', '#1D4ED8', '#B45309', '#047857', '#7C3AED', '#0E7490', '#BE123C', '#4338CA', '#A16207'];

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, ServiceReel, ContactBlock],
  template: `
    <header class="ahero" id="top">
      <div class="wrap">
        <p class="kicker serif">{{ i18n.t('kicker') }}</p>
        <h1>{{ i18n.t('h1') }}</h1>
        <p class="lede">{{ i18n.t('lede') }}</p>
        <div class="cta">
          <a class="abtn" routerLink="/" fragment="contact">{{ i18n.t('start') }}</a>
          <a class="abtn ghost" routerLink="/work">{{ i18n.t('see_work') }}</a>
        </div>
      </div>

      <app-service-reel />
    </header>

    <!-- STATEMENT + ORBIT -->
    <section class="sec statement" id="why">
      <div class="wrap">
        <p class="small">{{ i18n.t('st_small') }}</p>
        <h2><b>{{ i18n.t('st_big') }}</b><span> {{ i18n.t('st_rest') }}</span></h2>
        <p class="sub">{{ i18n.t('st_sub') }}</p>
        <a class="abtn" routerLink="/" fragment="contact">{{ i18n.t('start') }}</a>

        <div class="orbit">
          <div class="oring r2" aria-hidden="true"></div>
          <div class="oring r1" aria-hidden="true"></div>
          <div class="core" aria-hidden="true">
            <svg viewBox="0 0 152 70"><g fill="none" stroke="#F3F0E9" stroke-width="8" stroke-linejoin="bevel"><path d="M4 47 L19 5 L34 47"/><path d="M41 5 L56 47 L71 5"/><path d="M77 5 L90 26 L90 47"/><path d="M116 5 L116 33 A14 14 0 0 0 144 33 L144 5"/></g><path class="ac" d="M0 51 C11 37 26 30 46 33 C29 34 14 40 0 51 Z"/><path class="ac" d="M92 24 C94 13 100 5 111 1 C109 12 102 20 92 24 Z"/><text class="ac" x="1" y="68" textLength="147" lengthAdjust="spacing" style="font:600 10.5px Geist,sans-serif">DIGITECH</text></svg>
          </div>
          <div class="chip c1"><span class="ic" style="background:#1B3FC2"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M8 21h8"/></svg></span><div><b>Websites</b><span>Next.js · Angular</span></div></div>
          <div class="chip c2"><span class="ic" style="background:#3395FF"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg></span><div><b>Online stores</b><span>UPI · Razorpay</span></div></div>
          <div class="chip c3"><span class="ic" style="background:#fff"><svg viewBox="0 0 24 24" fill="none" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="#4285F4"/><path d="M20 20l-3.5-3.5" stroke="#EA4335"/></svg></span><div><b>Found on Google</b><span>SEO · Maps</span></div></div>
          <div class="chip c4"><span class="ic" style="background:#25D366"><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></span><div><b>WhatsApp</b><span>Chats that sell</span></div></div>
          <div class="chip c5"><span class="ic" style="background:linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#fff"/></svg></span><div><b>Social media</b><span>Reels · Posts</span></div></div>
          <div class="chip c6"><span class="ic" style="background:#0866FF"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l14-6v14L3 13z"/><path d="M7 13v5h3"/></svg></span><div><b>Ads that sell</b><span>Meta · Google Ads</span></div></div>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section class="sec" id="services" style="padding-top:40px">
      <div class="wrap">
        <h2 class="hh2">{{ i18n.t('svc_h2') }}</h2>
        <div class="bento">
          <article class="cell big">
            <div>
              <div class="cell-head"><span class="num">1</span><h3>Websites and<br>online stores</h3></div>
              <p>Fast, mobile first websites and stores with payments and an admin panel your team can run without a developer.</p>
              <a class="abtn" routerLink="/" fragment="contact">{{ i18n.t('start') }}</a>
            </div>
            <div>
              <div class="tools" aria-label="Technology we use"><span class="tool">Next.js</span><span class="tool" style="color:#FF5A5F">Angular</span><span class="tool" style="color:#3ECF8E">Supabase</span></div>
              <div class="listbox"><ul class="plus"><li>Business and corporate websites</li><li>Ecommerce stores with UPI, cards and international payments</li><li>Custom web apps and dashboards</li><li>Automation and integrations</li></ul></div>
            </div>
          </article>
          <article class="cell">
            <div class="cell-head"><span class="num">2</span><h3>Digital<br>marketing</h3></div>
            <ul class="plus"><li>SEO and Google Business Profile</li><li>Social media management</li><li>Meta Ads and Google Ads</li><li>WhatsApp and email marketing</li><li>Influencer campaigns</li></ul>
            <div class="mini" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
          </article>
          <article class="cell">
            <div class="cell-head"><span class="num">3</span><h3>Brand and<br>content</h3></div>
            <ul class="plus"><li>Logo and visual identity</li><li>Reels and short videos</li><li>Product and shop photography</li><li>Website copy and blogs</li><li>Online reputation management</li></ul>
          </article>
          <article class="cell" style="background:radial-gradient(120% 90% at 100% 100%,rgba(var(--ac-rgb),.18),transparent 60%),var(--card)">
            <div class="cell-head"><span class="num">4</span><h3>Care and<br><span class="serif ac-text" style="font-size:1.15em">growth</span></h3></div>
            <p>We stay after launch. Free support first, then maintenance, reports and improvements if you want them.</p>
            <ul class="plus"><li>Free support after launch</li><li>Analytics and monthly reports</li><li>Updates and security</li></ul>
          </article>
        </div>
      </div>
    </section>

    <!-- JOURNEY -->
    <section class="sec" style="padding-top:40px">
      <div class="wrap">
        <div class="journey" aria-label="From idea to revenue">
          <div class="ellipse" aria-hidden="true"><span class="dot"></span></div>
          <p class="jn l">Start with<span class="serif">an idea</span></p>
          <p class="jn t">Get found<br>on Google</p>
          <p class="jn c">Win<br>trust</p>
          <p class="jn b">Convert<br>and sell</p>
          <p class="jn r">Grow<span class="serif">revenue</span></p>
        </div>
        <div class="handle">
          <h3>{{ i18n.t('handle') }}</h3>
          <a class="abtn wide" routerLink="/" fragment="contact">{{ i18n.t('start') }}</a>
          <p>Not just a website. The design, the store, the Google listing, the ads, the reels and the reports, so you can focus on running your business.</p>
        </div>
      </div>
    </section>

    <!-- PLANS -->
    <section class="sec plans-band" id="plans">
      <div class="wrap">
        <h2 class="hh2">{{ i18n.t('plans_h2') }}</h2>
        <p class="sub" style="color:#C9D3FF">{{ i18n.t('plans_sub') }}</p>
        <div class="plans">
          <article class="plan p1">
            <h3>Essential</h3>
            <div class="price"><b>{{ i18n.t('quote') }}</b></div>
            <p class="for">For businesses that need a simple, professional presence online.</p>
            <a class="abtn wide" routerLink="/" fragment="contact">{{ i18n.t('get_quote') }}</a>
            <p class="inc">What's included</p>
            <ul class="plus"><li>Business website with core pages</li><li>Mobile, tablet and desktop ready</li><li>Enquiry form and WhatsApp button</li><li>Basic SEO and Google Business Profile</li></ul>
          </article>
          <article class="plan p2">
            <span class="badge">Our core focus</span>
            <h3>Growth</h3>
            <div class="price"><b>{{ i18n.t('quote') }}</b></div>
            <p class="for">For shops and brands ready to sell online and be found.</p>
            <a class="abtn wide" routerLink="/" fragment="contact">{{ i18n.t('get_quote') }}</a>
            <p class="inc">What's included</p>
            <ul class="plus"><li>Everything in Essential</li><li>Online store with cart and checkout</li><li>UPI, card and international payments</li><li>Admin panel for products and orders</li><li>On page SEO and Google Analytics</li></ul>
          </article>
          <article class="plan p3 torn" [style.clip-path]="torn">
            <h3>Scale</h3>
            <div class="price"><b>{{ i18n.t('quote') }}</b></div>
            <p class="for">For businesses that want build and marketing handled together.</p>
            <a class="abtn wide" routerLink="/" fragment="contact">{{ i18n.t('get_quote') }}</a>
            <p class="inc">What's included</p>
            <ul class="plus"><li>Everything in Growth</li><li>Custom web apps and dashboards</li><li>Automation and integrations</li><li>Meta Ads and Google Ads</li><li>Ongoing SEO and maintenance</li></ul>
          </article>
        </div>
      </div>
    </section>

    <!-- INDUSTRIES -->
    <section class="sec industries" aria-labelledby="ind-h">
      <span class="bubble" style="left:6%;top:14%" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><path d="M4 9l2-5h12l2 5M4 9v11h16V9M4 9h16"/></svg></span>
      <span class="bubble" style="left:14%;top:64%;animation-delay:-2s" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><path d="M12 3l8 6-8 12L4 9z"/></svg></span>
      <span class="bubble" style="right:8%;top:20%;animation-delay:-4s" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><path d="M3 21V8l9-5 9 5v13M9 21v-6h6v6"/></svg></span>
      <span class="bubble" style="right:14%;top:66%;animation-delay:-1s" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><rect x="2" y="7" width="13" height="10" rx="1"/><path d="M15 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg></span>
      <div class="wrap">
        <h2 class="hh2" id="ind-h">{{ i18n.t('ind_h2') }}</h2>
        <div class="wall">
          <span class="brand s">Boutiques</span><span class="brand w">Fashion</span><span class="brand g">Jewellery</span><span class="brand m">D2C brands</span>
          <span class="brand w">Real estate</span><span class="brand">Restaurants</span><span class="brand s">Clinics</span><span class="brand m">Education</span>
          <span class="brand">Logistics</span><span class="brand s g">Hotels</span><span class="brand w">Startups</span><span class="brand m">Manufacturing</span>
        </div>
      </div>
    </section>

    <!-- WORK: featured projects from /admin -->
    <section class="sec" id="work">
      <div class="wrap">
        <h2 class="hh2" [innerHTML]="i18n.t('work_h2')"></h2>
        <div class="work">
          @if (featured(); as list) {
            @for (p of list; track p.id; let i = $index) {
              <a class="proj" [routerLink]="['/work', p.slug]">
                <div class="shot" [style.background]="gradients[i % gradients.length]">
                  @if (p.cover_url) { <img [src]="p.cover_url" [alt]="p.name + ' website'" loading="lazy" /> } @else { Project screenshot }
                </div>
                <div class="meta"><b>{{ p.name }}</b><small>{{ label(p) }}</small></div>
              </a>
            }
          } @else {
            @for (i of [0, 1]; track i) { <div class="proj"><div class="shot skeleton"></div><div class="meta"><b>&nbsp;</b></div></div> }
          }
          <a class="proj next" routerLink="/" fragment="contact"><div class="shot">Your business, next</div><div class="meta"><b>{{ i18n.t('start') }}</b><small>Get a quote</small></div></a>
        </div>
        <div class="see-all"><a class="abtn ghost" routerLink="/work">{{ i18n.t('see_work') }}</a></div>
      </div>
    </section>

    <!-- ABOUT: founders from /admin > Team -->
    <section class="sec" id="about" style="padding-top:40px">
      <div class="wrap">
        <h2 class="hh2" [innerHTML]="i18n.t('about_h2')"></h2>
        <p class="sub">{{ i18n.t('about_sub') }}</p>
        <div class="team">
          @for (m of team(); track m.id; let i = $index) {
            <article class="person">
              <div class="photo" [class.p-tech]="i % 2 === 0" [class.p-biz]="i % 2 === 1">
                @if (m.photo_url) {
                  <img [src]="m.photo_url" [alt]="'Photo of ' + m.name" loading="lazy" />
                } @else {
                  <span class="ini">PHOTO</span>
                  <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="38" r="18" fill="rgba(255,255,255,.22)" /><path d="M14 100 C14 72 30 62 50 62 C70 62 86 72 86 100 Z" fill="rgba(255,255,255,.22)" /></svg>
                }
              </div>
              <div>
                <p class="role">{{ m.role }}</p>
                <h3>{{ m.name }}</h3>
                @if (m.bio) { <p class="tagline">"{{ m.bio }}"</p> }
                @if (m.skills?.length) { <ul class="skills">@for (s of m.skills; track s) { <li>{{ s }}</li> }</ul> }
                @if (m.linkedin_url) {
                  <a class="li-btn" [href]="m.linkedin_url" target="_blank" rel="noopener noreferrer" [attr.aria-label]="m.name + ' on LinkedIn'">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z" /></svg>LinkedIn
                  </a>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- REVIEWS: real ones from /admin > Testimonials; samples (tagged) only until you add real ones -->
    @if (reviewColumns().length) {
      <section class="sec" id="reviews" style="padding-top:40px">
        <div class="wrap">
          <h2 class="hh2">{{ i18n.t('rev_h2') }}</h2>
          @if (usingSamples()) { <p class="sub">{{ i18n.t('rev_sub') }}</p> }
          <div class="reviews">
            @for (col of reviewColumns(); track $index; let c = $index) {
              <div class="rcol" [class.slow]="c === 1" [class.fast]="c === 2" [class.hide-sm]="c === 2">
                @for (copy of [0, 1]; track copy) {
                  @for (r of col; track r.id) {
                    <article class="rev" [attr.aria-hidden]="copy === 1 ? 'true' : null">
                      <span class="stars" [attr.aria-label]="(r.rating || 5) + ' out of 5'">{{ stars(r.rating) }}</span>
                      <p>{{ r.quote }}</p>
                      <div class="who">
                        <span class="av" [style.background]="avatarColor(r.name)">
                          @if (r.photo_url) { <img [src]="r.photo_url" alt="" loading="lazy" /> } @else { {{ initials(r.name) }} }
                        </span>
                        <div><b>{{ r.name }}</b><small>{{ subtitle(r) }}</small></div>
                        @if (usingSamples()) { <span class="sample">Sample</span> }
                      </div>
                    </article>
                  }
                }
              </div>
            }
          </div>
        </div>
      </section>
    }

    <!-- FAQ -->
    <section class="sec" id="faq" style="padding-top:40px">
      <div class="wrap">
        <h2 class="hh2">{{ i18n.t('faq_h2') }}</h2>
        <div class="faq">
          @for (f of faqs; track f.q; let first = $first) {
            <details [open]="first"><summary>{{ f.q }}<i aria-hidden="true">+</i></summary><p>{{ f.a }}</p></details>
          }
        </div>
      </div>
    </section>

    <!-- SPOTLIGHT -->
    <section class="spot" aria-labelledby="spot-h">
      <div class="beam" aria-hidden="true"></div>
      <div class="floor" aria-hidden="true"></div>
      <div class="wrap inner">
        <h2 id="spot-h" [innerHTML]="i18n.t('spot_h2')"></h2>
        <span class="bracket"><a class="abtn" routerLink="/" fragment="contact">{{ i18n.t('start') }}</a></span>
      </div>
    </section>


    <app-contact-block />
  `,
})
export class HomePage {
  protected i18n = inject(I18nService);
  protected data = inject(DataService);
  protected faqs = faqs;
  protected label = projectLabel;
  protected torn = tornEdge();
  protected gradients = ['linear-gradient(150deg,#7A2E3A,#2a0d14)', 'linear-gradient(150deg,#123A9C,#071640)', 'linear-gradient(150deg,#14532D,#05200F)'];

  /** Projects ticked "Show on the homepage" in /admin, up to two, then the "Your business, next" card */
  protected featured = computed(() => {
    const all = this.data.projects();
    if (!all) return null;
    const f = all.filter((p) => p.featured);
    return (f.length ? f : all).slice(0, 2);
  });

  protected team = computed(() => this.data.team() ?? []);

  private real = computed(() => this.data.testimonials() ?? []);
  protected usingSamples = computed(() => this.real().length === 0 && showSampleReviews);

  /** Reviews split into up to three scrolling columns */
  protected reviewColumns = computed(() => {
    const list: Testimonial[] = this.real().length ? this.real() : showSampleReviews ? sampleReviews : [];
    if (!list.length) return [];
    const cols = Math.min(3, list.length);
    const out: Testimonial[][] = Array.from({ length: cols }, () => []);
    list.forEach((r, i) => out[i % cols].push(r));
    return out;
  });

  protected stars(rating?: number | null) {
    const n = Math.max(1, Math.min(5, rating || 5));
    return '★'.repeat(n) + '☆'.repeat(5 - n);
  }
  protected initials(name: string) {
    return name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  }
  protected avatarColor(name: string) {
    let h = 0;
    for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return avatarColors[h % avatarColors.length];
  }
  protected subtitle(r: Testimonial) {
    return [r.role, r.company].filter(Boolean).join(', ');
  }

  constructor() {
    inject(SeoService).jsonLd('ld-faq', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
}
