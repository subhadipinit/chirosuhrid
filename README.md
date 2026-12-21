# Chirosuhrid (SUHRID) — Web Platform & Staff CMS

Official web application and Staff Content Management System for **Chirosuhrid Social Welfare Society (SUHRID)**, built with React, Vite, Tailwind CSS, and Supabase.

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

## Scripts

- `npm run dev` — Start Vite dev server on port 8080
- `npm run lint` — Run ESLint
- `npx tsc --noEmit` — Run TypeScript type check
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview production build locally

## Supabase Setup & Security

1. Run [supabase_schema.sql](./supabase_schema.sql) in **Supabase Dashboard -> SQL Editor**.
2. Under **Authentication -> Providers -> Email**, disable **Allow new users to sign up** so only invited staff accounts exist.
3. Grant Staff Portal access to authorized staff accounts in `public.admin_users`:
   ```sql
   INSERT INTO public.admin_users (user_id, email)
   SELECT id, email FROM auth.users WHERE lower(email) = 'staff@yourdomain.org'
   ON CONFLICT (email) DO NOTHING;
   ```
4. Never expose `SUPABASE_SERVICE_ROLE_KEY` in client code or `VITE_*` variables.

## Deployment

- **GitHub Pages:** Configured in [.github/workflows/deploy.yml](./.github/workflows/deploy.yml). If deploying to a project subpath (`https://<user>.github.io/<repo>/`) instead of a custom root domain, set repository variable `VITE_BASE_PATH=/<repo>/`.
- **Netlify:** Configured in [netlify.toml](./netlify.toml) with SPA fallback and security headers.
