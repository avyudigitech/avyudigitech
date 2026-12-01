import { Component, input } from '@angular/core';
import { PageHeader } from '../shared/sections';

type Section = { h: string; p: string };
export type LegalContent = { heading: string; intro: string; sections: Section[] };

// Templates only. Have them reviewed before launch and replace the {{placeholders}}.
export const privacyContent: LegalContent = {
  heading: 'Privacy policy',
  intro: 'How AVYU collects and uses the information you share through this website.',
  sections: [
    {
      h: 'What we collect',
      p: 'When you send an enquiry we collect the details you enter: your name, phone number, email address, business name and project description. If you allow analytics, Google Analytics records anonymous usage data such as pages visited.',
    },
    {
      h: 'How we use it',
      p: 'We use your details only to reply to your enquiry and discuss your project. We do not sell your information or share it with third parties for their marketing.',
    },
    {
      h: 'Storage',
      p: 'Enquiries are stored securely with our hosting and database providers. We keep them only as long as needed to respond and maintain a record of our work with you.',
    },
    {
      h: 'Your choices',
      p: 'You can ask us to see, correct or delete the details you shared by writing to {{email}}. You can decline analytics in the banner shown on your first visit.',
    },
  ],
};

export const termsContent: LegalContent = {
  heading: 'Terms of use',
  intro: 'The terms that apply when you use this website.',
  sections: [
    {
      h: 'Using this website',
      p: 'This website describes the services offered by AVYU. Information here is general and does not form an agreement. Each project is governed by the written scope and quote agreed with the client.',
    },
    {
      h: 'Projects and quotes',
      p: 'Quotes are prepared from the requirements you share and are valid for {{validity period}}. Work begins only after you approve the scope and quote.',
    },
    {
      h: 'Client work shown',
      p: 'Projects in our portfolio are shown with the permission of our clients. Names and trademarks belong to their owners.',
    },
    { h: 'Contact', p: 'Questions about these terms can be sent to {{email}}.' },
  ],
};

@Component({
  selector: 'app-legal-page',
  imports: [PageHeader],
  template: `
    <app-page-header eyebrow="Legal" [heading]="content().heading" [text]="content().intro" />
    <section class="pb-24">
      <div class="container-site">
        <div class="max-w-hero space-y-8">
          @for (s of content().sections; track s.h) {
            <div>
              <h2 class="heading-6">{{ s.h }}</h2>
              <p class="body-3 mt-3 text-muted">{{ s.p }}</p>
            </div>
          }
          <p class="caption-2 text-muted">Last updated: {{ updated }}</p>
        </div>
      </div>
    </section>
  `,
})
export class LegalPage {
  /** Bound from the route's data.content */
  readonly content = input.required<LegalContent>();
  protected updated = '{{date}}';
}
