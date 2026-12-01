# AVYU Digitech website (Angular)

Angular 22, TypeScript, Tailwind CSS and Supabase. Static output, ready for Vercel.
Navy and gold brand colours, dark theme by default with a light theme toggle.

## What changed in the Digitech redesign

- New dark design with the opening logo animation, animated service mini apps, plans, founders, reviews and the contact block, all on the homepage.
- The nav bar has Email us, WhatsApp us, a language picker (English, Telugu, Hindi, Spanish, French, Arabic, Chinese) and 6 website colours. Visitors' choices are remembered.
- `/services` and `/about` now open the homepage, which holds that content. `/work`, `/work/<project>`, `/contact`, `/privacy`, `/terms` and `/admin` stay.
- Founders come from **/admin > Team** (name, role, tagline, skills, photo, LinkedIn). Aditya Varma and Rohan Reddy are placeholder names: change them there.
- Reviews come from **/admin > Testimonials** (photo, name, stars, review). Until you publish your first real one, the site shows sample reviews tagged "Sample". To hide the section instead, set `showSampleReviews = false` in `src/app/core/content.ts`.
- Translations live in `src/app/core/i18n.ts`. Headings, buttons and menu are translated; the longer text stays English. Ask a native speaker to check them before launch.
- Main styles: `src/avyu.css`. Admin and inner pages still use Tailwind.

**Already ran schema.sql before?** Run `supabase/update-digitech.sql` once in Supabase > SQL Editor. It adds star ratings and skills, and fills in the two founder cards.

## Folder guide

| Path | What it is |
|---|---|
| `src/environments/environment.ts` | **Your settings**: site URL, Supabase keys, Google Analytics ID |
| `src/app/core/content.ts` | Site copy: services, plans, industries, process steps, FAQ |
| `src/app/pages/` | Home, services, work, project, about, contact, legal, 404 |
| `src/app/shared/` | Nav, footer, sections, enquiry form, project cards |
| `src/app/admin/` | Admin dashboard at `/admin` |
| `src/styles.css` | Colours (top of file), text styles, buttons, motion |
| `public/logo.png` | **Replace with your logo** (transparent, cropped tight to the letters) |
| `public/icon.svg`, `public/og-image.png` | Favicon and social sharing image |
| `supabase/schema.sql` | Database, permissions, image storage, starting content |

## Run it on your computer (Windows PowerShell)

```powershell
npm install
npm start
```

Open http://localhost:4200. The site works straight away with sample content.

## Connect Supabase

1. Create a project at supabase.com.
2. SQL Editor > New query > paste `supabase/schema.sql` > Run.
3. Authentication > Users > Add user: create your admin login.
4. SQL Editor, with your email:
   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
   ```
5. Project Settings > API: copy the URL and anon key into `src/environments/environment.ts`.
6. Authentication > Sign In / Providers: turn off "Allow new users to sign up".

Stop the server (Ctrl+C) and run `npm start` again, then sign in at http://localhost:4200/admin.

## Build and preview the production version

```powershell
npm run build
npm run preview
```

`npm run build` also writes `sitemap.xml` and `robots.txt` using your `siteUrl`, and includes every published project.

## Deploy to Vercel

```powershell
npm install -g vercel
vercel login
vercel --prod
```

`vercel.json` already sets the build command and output folder. Your Supabase keys live in
`environment.ts`, so there are no environment variables to add in Vercel.

When you buy a domain, add it in Vercel under Project > Settings > Domains, update `siteUrl`
in `environment.ts`, and deploy again.

## How content updates work

- Home, services, about, contact and legal pages are prebuilt as HTML for speed and Google.
- Projects, testimonials, team and contact details load live from Supabase, so changes made
  in `/admin` appear on the next page refresh, with no rebuild needed.
- Rebuild only when you change code or copy in `content.ts`, or to refresh the sitemap.

## Before launch

- Replace `public/logo.png` with your real logo.
- Fill in contact details, team and projects in `/admin`.
- Replace the `{{placeholders}}` in `src/app/pages/legal.ts` and have the text reviewed.
