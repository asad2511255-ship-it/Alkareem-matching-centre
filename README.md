# Alkareem Matching Centre

The original website is preserved at the repository root while a modern migration is being built and tested in `/modern`.

## Modern application (React + TypeScript + Node.js 26 LTS)

- App directory: [modern/](modern/)
- Setup guide: [modern/README.md](modern/README.md)
- Framework: Next.js with React and TypeScript
- Backend runtime: Node.js 26
- Database and authentication: existing Supabase project
- Product photos: existing `product-images` Storage bucket
- Customer orders: WhatsApp only

To run locally, install Node.js 26, copy `modern/.env.example` to `modern/.env.local`, fill in the existing Supabase project URL and publishable key, then run `npm install` and `npm run dev` from `modern/`.

## Existing application (kept during migration)

The previous static storefront and admin dashboard remain at the repository root. Do not delete them until the modern application has passed build, feature, and deployment tests.

## Supabase

See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) and [supabase/schema.sql](supabase/schema.sql). The browser publishable key is not a secret; never commit a Supabase service-role key, database password, or other private credential.

## Store details

- Alkareem Matching Centre
- Phone: 03011536251 / 03067341386
- WhatsApp: 03067341386
- Address: Moti Bazar, Link Masjid Wali Gali, Fateh Pur
