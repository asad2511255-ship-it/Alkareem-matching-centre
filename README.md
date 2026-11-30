# Alkareem Matching Centre

A responsive English clothing and fabric storefront with WhatsApp ordering and a Supabase-powered admin dashboard.

## Preview
Open `index.html` in a browser or deploy the repository as a static website.

## Admin
Admin route: `/admin-alkareem-panel/`

Configure Supabase first. See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) and run [supabase/schema.sql](supabase/schema.sql) in your Supabase SQL Editor.

## Store contact
- Phone: 03011536251 / 03067341386
- WhatsApp: 03067341386
- Address: Moti Bazar, Link Masjid Wali Gali, Fateh Pur

## Notes
The website uses a public Supabase anon/publishable key in `config.js`; never commit a service-role secret. WhatsApp checkout opens a pre-filled message and the customer must press Send.