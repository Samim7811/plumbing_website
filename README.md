# AquaFlow Plumbing Co.

Premium responsive plumbing business website featuring a custom CSS 3D pipe illustration, scroll-linked GSAP motion, service listings, company story, process steps, customer review section and a callback enquiry form.

## Tech stack
- Next.js 15, React 19 and TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger
- Lucide React icons

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy to Vercel
Import this GitHub repository into Vercel. Keep the framework preset as Next.js and use the default build settings.

## Before using for a real business
- Replace the demo phone number `+1 (555) 123-4567` and `tel:+15551234567`.
- Update service area, business details, reviews and licensing claims to match the real company.
- The contact form currently demonstrates a local success state only. Connect it to an email provider, CRM or backend API before accepting real customer enquiries.
- Add the real address, privacy policy and terms.
- Confirm licensing and insurance before claiming the company is licensed and insured.

The hero pipe artwork is made with CSS 3D styling and animated on scroll. No external 3D model is required.


## Supabase booking requests
1. Create a Supabase project.
2. Open the Supabase SQL Editor and run `supabase/schema.sql`.
3. Copy the Project URL and anon/public key from Project Settings → API.
4. Add them to Vercel → Project → Settings → Environment Variables using the names in `.env.example`.
5. Redeploy the Vercel project.

Bookings submitted from the service popup are inserted into `public.plumbing_bookings`. Public visitors can insert requests but cannot read booking records. Review requests from the Supabase Table Editor or build a protected admin area before giving staff access.

The animated repair scene is a CSS 3D-style illustration: a plumber approaches a leaking pipe, turns the valve with a wrench, the leak stops and clean water flow resumes. It is a visual animation, not a real-world simulation.

Set `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, and a long random `ADMIN_SESSION_SECRET` in Vercel for the private booking dashboard. After deployment, open `/admin` and sign in with the admin password. Keep the service-role key and admin secrets server-side only; never use a `NEXT_PUBLIC_` prefix for them or commit real credentials. The admin dashboard lists recent requests; public visitors cannot read booking records.
