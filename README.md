# HomeCare BD — Full-Stack Home Service Marketplace (Bangladesh)

Next.js 14 (App Router) + TypeScript + Tailwind CSS + MongoDB (Mongoose) + JWT auth.
Customers, providers and admins. Bookings, payments (Cash / bKash / Nagad / Rocket / Card
— online methods are recorded as `gateway_pending`, **never** faked as paid, card details
are never stored), coupons, reviews, notifications, support tickets, payouts & refunds.

## 1. MongoDB Atlas setup
1. Create a free cluster at https://cloud.mongodb.com
2. Database Access → create a user (username + password)
3. Network Access → Add IP `0.0.0.0/0` (or your Vercel IPs)
4. Copy the connection string — it looks like
   `mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/homecare-bd`

## 2. Local setup
```bash
cp .env.example .env.local
# edit .env.local: set MONGODB_URI and JWT_SECRET (long random string)
npm install
npm run seed          # seeds 16 categories, 24 services, 6 providers, 3 coupons, FAQs, banners
npm run dev           # http://localhost:3000
npm run build         # production build check
```

## 3. Create the first super admin (NO hardcoded credentials)
```bash
SEED_ADMIN_EMAIL=you@example.com SEED_ADMIN_PASSWORD='StrongPass123' SEED_ADMIN_NAME='Shoumik' npm run create-admin
# or: npm run seed   (also creates the admin if SEED_ADMIN_* env vars are set)
```
Then sign in at `/login` and open `/admin`. Further staff accounts are created
from Admin → Staff. Never commit `.env.local`.

## 4. Deploy on Vercel
1. Push this folder to GitHub (`git init`, commit, push to a new repo).
2. https://vercel.com → Add New Project → import the repo.
3. Environment Variables: add `MONGODB_URI` and `JWT_SECRET` (and
   `NEXT_PUBLIC_APP_URL=https://<your-domain>`).
4. Deploy. After deploy, run the seed once locally with the **production**
   `MONGODB_URI` in `.env.local` (`npm run seed`) to populate the live DB.
5. Create the super admin with `npm run create-admin` against the production URI.

## Demo logins (only after seeding — change passwords immediately)
- Provider demo accounts are created by the seed script from `SEED_ADMIN_*`-style
  env vars only if you set them; otherwise register a provider at `/register?role=provider`.
  A provider becomes bookable only after an admin verifies them (Admin → Providers).

## Payments — important
Cash settles when the provider marks the job completed. bKash/Nagad/Rocket/Card
bookings are stored as `gateway_pending` with a transaction reference; they must be
verified by a real server-side gateway callback before ever becoming `paid`.
See `src/lib/payments.ts` — plug the official gateway SDK/callback there.

## Project structure
```
src/app/            public pages + dashboards + API routes
src/app/api/        REST API (auth, categories, services, bookings, ...)
src/models/         Mongoose models (User, Booking, Payment, ...)
src/lib/            db connection, JWT auth, validation, seed data, payments
src/components/    Navbar, Footer, ServiceCard, CategoryCard, ...
scripts/           seed.ts, create-admin.ts
```
