# Supabase cloud backend setup

The storefront works in preview mode with sample products. Connect Supabase to enable live product and stock management.

1. Create a project at https://supabase.com/ and choose a strong database password.
2. Open **SQL Editor** in the Supabase dashboard. Paste and run `supabase/schema.sql`.
3. Open **Project Settings → API** (or API Keys). Copy the Project URL and the publishable/anon key.
4. Put those two public values in the matching fields in `config.js`. Never use or publish the `service_role` secret key.
5. In **Authentication → Users**, create an administrator user with an email and a strong password. Turn off public sign-ups in Authentication settings if they are not needed.
6. Visit `/admin-alkareem-panel/` on your deployed website and sign in with that administrator account.

## Current features
- Responsive English storefront and product cards.
- Product categories, search, stock labels and price display.
- Direct product-level WhatsApp order links.
- Shopping bag with WhatsApp order summary.
- Supabase product catalogue, authenticated admin sign-in, add/edit/delete products and stock toggle.
- Demo catalogue remains visible until Supabase is configured.

## Important security notes
- The admin path is a convenient non-obvious URL, not a security boundary. Supabase Auth and database Row Level Security protect management operations.
- Browser code must contain only the Supabase project URL and public anon/publishable key. Never put service-role keys or database passwords in GitHub.
- The starter SQL permits any authenticated Supabase user to manage products. Keep administrator account creation restricted. Before adding staff accounts, use a dedicated admin allowlist/role policy.
- WhatsApp orders are sent by the customer's WhatsApp app; the customer reviews and presses Send. This starter does not store orders in a database or process online payments.

## Store details
- Business: Alkareem Matching Centre
- Phone: 03011536251 / 03067341386
- WhatsApp: 03067341386
- Address: Moti Bazar, Link Masjid Wali Gali, Fateh Pur

## Deployment
For a custom domain and simple static hosting, connect this GitHub repository to Netlify or Cloudflare Pages. Set the publish directory to the repository root. Add your domain in the hosting dashboard. Ensure the admin path is deployed as a directory. GitHub Pages is also suitable for this static starter, but Supabase must be configured separately.

## Next improvements
Product image upload to Supabase Storage, order tracking/history, delivery charges, size/colour variants, banners and coupons can be added after confirming the store's workflow.