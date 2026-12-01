import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

/**
 * The moving strip of mini apps under the hero. Each tile plays a short loop in the real brand colours
 * (store and UPI checkout, Google search and Maps, Instagram reel, WhatsApp chat, Meta ad, analytics,
 * a website being built, code being deployed, an email campaign). Pure CSS animation, see avyu.css.
 * The set is rendered twice so the loop is seamless; the copy is hidden from screen readers.
 */
@Component({
  selector: 'app-service-reel',
  imports: [NgTemplateOutlet],
  template: `
    <div class="reel" aria-label="Our services in action">
      <div class="track">
        <ng-container *ngTemplateOutlet="tiles" />
        <div style="display:contents" aria-hidden="true"><ng-container *ngTemplateOutlet="tiles" /></div>
      </div>
    </div>

    <ng-template #tiles>

          <!-- 1 Online store + payment -->
          <div class="tile t-store">
            <div class="top"><b>Maison</b><span class="bag">Bag<i class="b1">1</i><i class="b2">2</i></span></div>
            <div class="img"><span>New season</span></div>
            <div class="row"><div><small>Kanchi silk saree</small><b>₹4,349</b></div><span class="add">Add to bag</span></div>
            <div class="sheet">
              <div class="rz-head"><span>Secure checkout</span><b>₹4,349</b></div>
              <div class="rz-opts"><span class="on">UPI</span><span>Cards</span><span>Netbanking</span></div>
              <div class="rz-pay">Pay ₹4,349</div>
              <div class="rz-ok"><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></i>Payment successful</div>
            </div>
            <span class="tag">Online store · Payments</span>
          </div>

          <!-- 2 Google search + maps -->
          <div class="tile t-search">
            <div class="dots" aria-hidden="true"><i style="background:#4285F4"></i><i style="background:#EA4335"></i><i style="background:#FBBC04"></i><i style="background:#34A853"></i></div>
            <div class="sbar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><span class="typed">boutique near me</span><span class="caret"></span></div>
            <div class="map"><i class="pin" style="left:22%;top:30%"></i><i class="pin" style="left:70%;top:52%"></i><i class="pin me" style="left:46%;top:24%"></i></div>
            <div class="gcard"><div><b>Your Boutique</b><span class="stars">★★★★★</span><small> Open now</small></div><span class="gbtn">Directions</span></div>
            <span class="tag">SEO · Google Maps</span>
          </div>

          <!-- 3 Instagram reel -->
          <div class="tile t-reel">
            <div class="in">
              <div class="vid"></div>
              <div class="prog"></div>
              <div class="r-user"><i></i>yourbrand <em>Follow</em></div>
              <span class="heart">♥</span><span class="heart hx2">♥</span><span class="heart hx3">♥</span>
              <div class="r-side" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="#fff"><path d="M12 21s-7-4.4-9.3-9A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 9.3 6c-2.3 4.6-9.3 9-9.3 9z"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M22 3L2 10l8 3 3 8z"/></svg>
              </div>
              <p class="r-cap">New festive collection is here. Tap to shop.</p>
              <span class="tag">Reels · Content</span>
            </div>
          </div>

          <!-- 4 WhatsApp -->
          <div class="tile t-wa">
            <div class="wa-h"><i>YS</i><div>Your Store<small>online</small></div></div>
            <div class="wa-b">
              <div class="msg in m1">Is this saree available in red?<small>10:42</small></div>
              <div class="typing"><span></span><span></span><span></span></div>
              <div class="msg out m2">Yes! Here it is <small>10:42 <span class="tk">✓✓</span></small></div>
              <div class="msg out m3"><div class="prod"><i></i><div>Silk saree, red<br><b>₹4,349 · Order now</b></div></div></div>
              <div class="msg in m4">Ordered. Thank you!<small>10:44</small></div>
            </div>
            <span class="tag">WhatsApp marketing</span>
          </div>

          <!-- 5 Social ad -->
          <div class="tile t-ad">
            <div class="toast"><i><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></i>New order from your ad</div>
            <div class="ad-h"><i></i><div>yourstore<small>Sponsored</small></div></div>
            <div class="ad-img"><div><b>Festive sale</b><small>Up to 30% off</small></div></div>
            <div class="ad-cta"><span>yourstore.in</span><span class="ad-btn">Shop now</span></div>
            <svg class="cursor" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l16 9-7 2-3 7z" fill="#111" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>
            <span class="tag">Meta Ads · Instagram, Facebook</span>
          </div>

          <!-- 6 Analytics -->
          <div class="tile t-ana">
            <div class="hd"><div><small>Leads this month</small><div class="kpi" aria-label="128"></div></div><span class="up">▲ growing</span></div>
            <svg viewBox="0 0 270 100" aria-hidden="true">
              <g style="fill:rgba(var(--ac-rgb),.25)"><rect class="bar" x="6" y="60" width="22" height="40" rx="3"/><rect class="bar" x="44" y="50" width="22" height="50" rx="3" style="animation-delay:.1s"/><rect class="bar" x="82" y="56" width="22" height="44" rx="3" style="animation-delay:.2s"/><rect class="bar" x="120" y="38" width="22" height="62" rx="3" style="animation-delay:.3s"/><rect class="bar" x="158" y="30" width="22" height="70" rx="3" style="animation-delay:.4s"/><rect class="bar" x="196" y="20" width="22" height="80" rx="3" style="animation-delay:.5s"/><rect class="bar" x="234" y="10" width="22" height="90" rx="3" style="animation-delay:.6s"/></g>
              <path class="ln" d="M17 70 L55 58 L93 64 L131 44 L169 36 L207 24 L245 12" fill="none" stroke="var(--ac)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="tag">Analytics · Sample data</span>
          </div>

          <!-- 7 Website being built -->
          <div class="tile t-build">
            <div class="bw">
              <div class="bw-top"><i></i><i></i><i></i><span>yourbusiness.in</span></div>
              <div class="bw-body"><div class="blk bnav"></div><div class="blk bhero"></div><div class="blk row"><i></i><i></i><i></i></div></div>
            </div>
            <span class="live">● LIVE</span>
            <span class="tag">Website design and build</span>
          </div>

          <!-- 8 Code to deploy -->
          <div class="tile t-code">
            <div class="tabs"><i></i><i></i><i></i></div>
            <span class="cl"><span class="k">const</span> store = <span class="f">avyu</span>.build(&#123;</span>
            <span class="cl">  pages: <span class="s">"fast"</span>,</span>
            <span class="cl">  seo: <span class="k">true</span>,</span>
            <span class="cl">  payments: <span class="s">"upi"</span>,</span>
            <span class="cl">&#125;);</span>
            <div class="deploy"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>Deployed to yourstore.in</div>
            <span class="tag">Web apps · Next.js, Angular</span>
          </div>

          <!-- 9 Email campaign -->
          <div class="tile t-mail">
            <div class="mh">Inbox <small>Promotions</small></div>
            <div class="mrow new"><i></i><span><b>Your Store</b> · Festive offer just for you</span><em></em></div>
            <div class="mrow"><i></i><span><b>Bank alerts</b> · Statement ready</span></div>
            <div class="mrow"><i></i><span><b>Travel</b> · Your trip itinerary</span></div>
            <div class="mrow"><i></i><span><b>Newsletter</b> · Weekly digest</span></div>
            <span class="tag">Email marketing</span>
          </div>
    </ng-template>
  `,
})
export class ServiceReel {}
