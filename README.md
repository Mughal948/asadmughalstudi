# Asad Mughal Studio — Portfolio Website

A premium, black & gold, glassmorphism portfolio website for a graphic designer /
creative freelancer. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS,
and Framer Motion.

## What's included

- 11 pages: Home, About, Services, Portfolio, Pricing, Testimonials, Blog (+ dynamic
  post pages), FAQ, Contact, Privacy Policy, Terms & Conditions
- Reusable component library (Navbar, Footer, Hero, Services grid, Portfolio grid with
  category filter + lightbox, Testimonials, Pricing table, Contact form, WhatsApp
  button, FAQ accordion, Newsletter, live chat placeholder, dark mode toggle)
- SEO: per-page metadata, Open Graph tags, `sitemap.ts`, `robots.ts`
- Mobile-first, fully responsive, scroll/entrance animations via Framer Motion
- `prefers-reduced-motion` respected, visible focus states for accessibility
- Working `/api/contact` route (logs submissions — wire up an email service, see below)

## 1. Install & run locally

Requires Node.js 18.17+.

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## 2. Add your real content

- **Images**: drop files into `public/images/...` — see `public/images/README.txt`
  for the exact filenames the code expects.
- **Copy & data**: edit the files in `src/data/` — `services.ts`, `portfolio.ts`,
  `testimonials.ts`, `pricing.ts`, `faqs.ts`, `blogPosts.ts`. These currently hold
  realistic placeholder content — replace with your real projects, prices, and reviews.
- **Contact details**: update the WhatsApp number in
  `src/components/WhatsAppButton.tsx` and `src/app/contact/page.tsx`, and the email
  address across the site (search for `hello@asadmughalstudio.com`).
- **Site URL**: update `siteUrl` in `src/app/layout.tsx` and `src/app/sitemap.ts` /
  `robots.ts` to your real domain once you have one.
- **Google Maps**: replace the `iframe src` in `src/app/contact/page.tsx` with your
  own embed URL from Google Maps (Share → Embed a map).

## 3. Connect the contact form to real email delivery

`src/app/api/contact/route.ts` currently validates and logs submissions. To send real
emails, the simplest option is [Resend](https://resend.com):

```bash
npm install resend
```

```ts
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: "Asad Mughal Studio <noreply@yourdomain.com>",
  to: "hello@asadmughalstudio.com",
  subject: `New inquiry from ${name}`,
  text: message,
});
```

Add `RESEND_API_KEY` to a `.env.local` file (never commit this file).

## 4. Blog / CMS

Blog posts currently live in `src/data/blogPosts.ts` as plain objects — this is
"CMS-ready" in the sense that you can swap that file for a fetch call to a headless
CMS (Sanity, Contentful, Notion API) or MDX files without changing any page markup.

## 5. Live chat

`src/components/LiveChatPlaceholder.tsx` is a lightweight placeholder widget. Replace
it by dropping your chosen provider's script (Crisp, Tawk.to, Intercom, Tidio) into
`src/app/layout.tsx` and removing this component.

## 6. Deployment (Vercel — recommended)

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → New Project → import the repo.
3. Vercel auto-detects Next.js — no config needed. Click Deploy.
4. Add any environment variables (e.g. `RESEND_API_KEY`) under Project Settings →
   Environment Variables.
5. Once deployed, add your custom domain under Project Settings → Domains.

### Alternative: Netlify / self-hosted

```bash
npm run build
npm run start
```

Use the `@netlify/plugin-nextjs` plugin if deploying to Netlify.

## 7. Performance & SEO checklist before launch

- [ ] Replace all placeholder images with real, compressed assets (WebP/AVIF)
- [ ] Update `metadataBase` / `siteUrl` to your real domain
- [ ] Verify `sitemap.xml` and `robots.txt` at `/sitemap.xml` and `/robots.txt`
- [ ] Add Google Search Console + submit sitemap
- [ ] Add analytics (Vercel Analytics, Plausible, or GA4)
- [ ] Run Lighthouse and confirm 90+ scores across Performance/SEO/Accessibility
- [ ] Have a lawyer review Privacy Policy & Terms before going live

## Folder structure

```
asad-mughal-studio/
├── public/
│   └── images/            # your real images go here
├── src/
│   ├── app/
│   │   ├── page.tsx        # Home
│   │   ├── about/
│   │   ├── services/
│   │   ├── portfolio/
│   │   ├── pricing/
│   │   ├── testimonials/
│   │   ├── blog/
│   │   │   └── [slug]/
│   │   ├── faq/
│   │   ├── contact/
│   │   ├── privacy-policy/
│   │   ├── terms-conditions/
│   │   ├── api/contact/     # contact form handler
│   │   ├── layout.tsx       # root layout + global SEO
│   │   ├── globals.css
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/          # all reusable UI components
│   ├── data/                 # editable content (services, portfolio, etc.)
│   └── lib/
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```
