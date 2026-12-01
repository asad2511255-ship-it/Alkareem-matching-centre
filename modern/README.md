# Alkareem Matching Centre — modern application

Parallel React + TypeScript + Next.js application using Node.js 26 and the existing Supabase project.

## Existing site preserved
The original root website and admin panel remain untouched while this new app is tested. The modern app lives in /modern.

## Requirements
- Node.js 26.x and npm
- Existing Supabase project, products schema, admin_users allowlist, and public product-images bucket

## Local setup
1. Copy .env.example to .env.local.
2. Set the Supabase project URL and publishable key; never use service_role.
3. Keep WhatsApp number 923067341386.
4. Run from this folder:

```bash
npm install
npm run dev
```

Open http://localhost:3000. Admin: http://localhost:3000/admin-alkareem-panel.

## Features
- Responsive storefront, category filters and product search
- Supabase product catalogue, price, descriptions, images and stock
- Product details and individual WhatsApp ordering
- Shopping bag and WhatsApp checkout
- Supabase Auth plus admin_users allowlist verification
- Admin product create/edit/delete, stock toggle, and image upload
- Node.js health endpoint at /api/health

## Environment
NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY (publishable key only), NEXT_PUBLIC_WHATSAPP_NUMBER.

## Checks
```bash
npm run typecheck
npm run build
```

Deploy with a Next.js-capable host, project/base directory modern, Node 26 runtime, and the environment variables above. Do not use static export.