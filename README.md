# 🐰 BookBunny — Website

Multi-page, glowing, 3D-animated portfolio & lead-generation site for BookBunny
(hand-drawn kawaii coloring books, KDP interiors, covers and A+ content).

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · Framer Motion · three.js / React Three Fiber

**Pages:** Home · Services · Portfolio · Pricing · About · Contact (+ sitemap, robots, 404, contact API)

---

## 1. Run it locally

```bash
npm install
cp .env.example .env.local     # then fill in your WhatsApp number
npm run dev                    # http://localhost:3000
```

Requires Node 20.9+ (Node 22 recommended — see `.nvmrc`).

## 2. Set your WhatsApp number (important)

The WhatsApp buttons need your number in **international format, digits only**
(no `+`, spaces or dashes). For example, a Bangladesh mobile number `01712-345678`
becomes `8801712345678`.

- Locally: put it in `.env.local` → `NEXT_PUBLIC_WHATSAPP_NUMBER=8801712345678`
- On Vercel: **Project → Settings → Environment Variables** (see step 4), then **redeploy**.

Until it is set, the WhatsApp buttons fall back to opening an email to
`bookbunnycoloring@gmail.com`, and the build prints a warning.

## 3. Push to GitHub

```bash
git init
git add .
git commit -m "BookBunny website"
git branch -M main
git remote add origin https://github.com/<your-username>/bookbunny-site.git
git push -u origin main
```

`.env.local` and `node_modules` are git-ignored, so no secrets are uploaded.

## 4. Deploy on Vercel

1. Go to <https://vercel.com/new> and **Import** your GitHub repo.
2. Framework is detected automatically as **Next.js** — leave build settings as they are.
3. Open **Environment Variables** and add:

| Name | Value | Required |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | e.g. `8801712345678` | ✅ yes |
| `NEXT_PUBLIC_SITE_URL` | your live URL, e.g. `https://www.yourdomain.com` | recommended (SEO/sitemap) |
| `RESEND_API_KEY` | from resend.com | optional (see below) |
| `CONTACT_TO_EMAIL` | `bookbunnycoloring@gmail.com` | optional |

4. Click **Deploy**. Add your custom domain under **Settings → Domains**.

> `NEXT_PUBLIC_*` values are baked in at build time — after changing them, trigger a redeploy.

## 5. Make the contact form land in your Gmail (optional)

Without any setup the form still works: it opens the visitor's email app with the
message pre-filled to `bookbunnycoloring@gmail.com`.

For a proper "send straight to my inbox" form:

1. Create a free account at <https://resend.com> **using `bookbunnycoloring@gmail.com`**.
2. Create an API key and add it as `RESEND_API_KEY` on Vercel.
3. Redeploy. Submissions now arrive in your Gmail, and replying goes to the visitor.

(With Resend's free test sender, mail can only be delivered to the address your Resend
account was created with — which is why step 1 matters. To send from your own domain later,
verify the domain in Resend and change the `from` address in `app/api/contact/route.ts`.)

---

## Customising

| I want to change… | Edit |
|---|---|
| Email, Fiverr links, site name | `lib/config.ts` |
| Services, prices, FAQ, process, testimonials, stats, portfolio list | `lib/data.ts` |
| **Portfolio images** | drop your files into `public/portfolio/` and update the `src` paths in `lib/data.ts` |
| Colours & glow effects | `app/globals.css` (CSS variables at the top) and `tailwind.config.ts` |
| The 3D bunny | `components/three/Bunny.tsx` |
| Floating 3D shapes behind pages | `components/three/BackdropScene.tsx` |
| Logo / favicon | `public/logo.png`, `app/icon.png`, `app/apple-icon.png` |

### ⚠️ Placeholders to replace before launch

- **Portfolio samples** in `public/portfolio/*.svg` are simple stand-in drawings. Replace them with your real coloring pages (JPG/PNG/WebP work too).
- **Stats & testimonials** in `lib/data.ts` were taken from your Fiverr profile — re-check them and update as your numbers grow.
- **Pricing** shows the two starter prices from your Fiverr gigs plus a custom-quote tier for full books.

## Performance & accessibility notes

- The 3D scenes load lazily, pause when off-screen, and fall back to the static logo if WebGL is unavailable.
- The floating 3D background is disabled on small screens and for visitors who prefer reduced motion.
- Custom cursor and tilt/magnetic effects only run for real mouse pointers — touch devices keep native behaviour.
- All animations respect `prefers-reduced-motion`.
