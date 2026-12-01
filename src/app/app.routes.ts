import { Routes } from '@angular/router';
import { ContactPage } from './pages/contact';
import { HomePage } from './pages/home';
import { LegalPage, privacyContent, termsContent } from './pages/legal';
import { NotFoundPage } from './pages/not-found';
import { SiteLayout } from './pages/site-layout';
import { WorkPage } from './pages/work';

/** `seo` data sets the page title and description (see App). */
export const routes: Routes = [
  {
    path: 'admin',
    loadComponent: () => import('./admin/admin-page').then((m) => m.AdminPage),
    data: { seo: { title: 'Admin', noindex: true } },
  },
  {
    path: '',
    component: SiteLayout,
    children: [
      { path: '', component: HomePage, data: { seo: {} } },
      { path: 'services', redirectTo: '', pathMatch: 'full' },
      { path: 'about', redirectTo: '', pathMatch: 'full' },
      {
        path: 'work',
        component: WorkPage,
        data: { seo: { title: 'Our work', description: 'Business websites, ecommerce stores and custom web projects built by AVYU Digitech for businesses in India and worldwide.' } },
      },
      { path: 'work/:slug', loadComponent: () => import('./pages/project').then((m) => m.ProjectPage) },
      {
        path: 'contact',
        component: ContactPage,
        data: {
          seo: {
            title: 'Start your project',
            description: 'Tell AVYU Digitech about your business and get a written scope with a custom quote for your website, online store or web app.',
          },
        },
      },
      { path: 'privacy', component: LegalPage, data: { content: privacyContent, seo: { title: 'Privacy policy' } } },
      { path: 'terms', component: LegalPage, data: { content: termsContent, seo: { title: 'Terms' } } },
      { path: '**', component: NotFoundPage, data: { seo: { title: 'Page not found', noindex: true } } },
    ],
  },
];
