// Runs first on every build. If the Vercel environment variables are set, it writes them into
// src/environments/environment.ts so the site uses them. If they are not set (for example on your
// own computer), it leaves environment.ts exactly as it is.
import { writeFileSync } from 'node:fs';

const { SITE_URL, SUPABASE_URL, SUPABASE_ANON_KEY, GA_ID } = process.env;

if (!SUPABASE_URL && !SUPABASE_ANON_KEY && !SITE_URL) {
  console.log('env: no Vercel variables found, using src/environments/environment.ts as it is');
} else {
  const q = (v) => JSON.stringify((v || '').trim()).replace(/"/g, "'");
  writeFileSync(
    'src/environments/environment.ts',
    `// Written by scripts/env.mjs from the Vercel environment variables.
export const environment = {
  siteUrl: ${q((SITE_URL || '').replace(/\/$/, ''))},
  supabaseUrl: ${q(SUPABASE_URL)},
  supabaseAnonKey: ${q(SUPABASE_ANON_KEY)},
  gaId: ${q(GA_ID)},
};
`,
  );
  console.log('env: environment.ts written from Vercel variables');
}
