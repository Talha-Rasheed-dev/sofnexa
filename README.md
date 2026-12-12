# Sofnexa

Company website with admin panel. **React** frontend + **Laravel** JSON API + MySQL.
Same modules as the TechSpherePK site: Home, About, Services (+ one page per service), Portfolio, Products (search, filters, compare, license plans, purchase, demo request), Blog, Start a Project, Contact, legal pages, and the admin panel (dashboard, services, portfolio, products, plans, orders + invoices, project leads, blog, customers, licenses, legal pages, settings, sitemap generator, password change). Dark / light theme on the site and in the admin.

```
sofnexa/
  api/        Laravel 12 backend (API + serves the built React app + SEO meta injection)
  frontend/   React 18 + Vite source
  backend/    (leftover temporary copy - safe to delete, not used)
```

## Run locally

Requirements: PHP 8.2+, MySQL, Node 18+, Composer packages are already in `api/vendor`.

```
# 1. database: create an empty MySQL database called "sofnexa", then
cd api
php artisan migrate --seed          # tables + sample data + admin user
php artisan serve --port=8010       # API on http://127.0.0.1:8010

# 2. frontend (second terminal)
cd frontend
npm install
npm run dev                         # http://localhost:5173  (proxies /api and /uploads to :8010)
```

Admin: `/admin/login`  ·  `admin@sofnexa.com` / `Admin@12345` (change it from **Change password** right after the first login).

## Build and deploy

```
cd frontend
npm run deploy      # builds React and copies it into api/public (index.html -> app.html, assets/, icons)
```

Then upload the **contents of the `api` folder** to the server (document root = that folder, the included `.htaccess` + `index.php` route everything through `public/`). If your host lets you point the domain at `api/public`, do that instead.

1. Create a MySQL database + user in cPanel, open phpMyAdmin, **Import** `api/database/sofnexa.sql` (all tables and the sample content; no command line needed).
2. Copy `.env.production.example` to `.env` and fill `APP_URL` (https), `APP_KEY` (any `base64:` 32-byte key, e.g. generate one locally with `php artisan key:generate --show`), `DB_*`. Keep `APP_DEBUG=false`.
3. Make `storage/`, `bootstrap/cache/` and `public/uploads/` writable.
4. Do not upload `database/sofnexa.sql` (import it, then delete it), `tests/`, or the `frontend/` folder.
5. Admin > **Sitemap / SEO** > Generate, then submit `https://your-domain/sitemap.xml` in Google Search Console.

## SEO with React

A plain React app would show Google an empty page. Here the Laravel server (`app/Http/Controllers/SpaController.php`) injects the real `<title>`, description, canonical, Open Graph / Twitter tags, JSON-LD (organization, breadcrumbs, service, product, blog post) and a `<noscript>` fallback into every page before it is sent, returns a real **404** status for unknown pages, and serves `/sitemap.xml` and `/robots.txt`. Inside the app the same data is kept up to date while visitors navigate.

## Tests

```
cd api && php artisan test          # API, admin auth/CRUD, sitemap, server-side SEO (run `npm run deploy` first)
```

## Things to set in Admin > Settings

Contact details, logo, colours, social links, Google Business URL, map coordinates, Search Console code, and the three home-page numbers (projects / clients / years). The seeded contact numbers and `info@sofnexa.com` are placeholders copied from the previous site.
