# Brillo's Salon — Website

A premium, multi-page marketing website for **Brillo's Salon**, Surat — built as a
fast, dependency-light static site with elegant 3D parallax and scroll animations.

> **Design direction:** light pastel palette (warm cream · blush · lavender) with a deep
> plum + whisper-of-gold luxe accent · Playfair Display + Inter typography · "Soft UI
> Evolution" style. Built using the UI/UX Pro Max design intelligence engine.

---

## Pages

| File | Page |
|------|------|
| `index.html` | Home — 3D parallax hero, image service cards, experience, stats, **before/after transformations**, testimonials |
| `services.html` | Full service menu with photos & pricing (6 real categories) |
| `about.html` | Brand story, values & **"Inside Brillo's" interior gallery** |
| `gallery.html` | Filterable **before/after transformation** gallery + interior shots |
| `contact.html` | Booking form (→ WhatsApp), contact details & map |

```
Salon 3.0/
├── index.html  services.html  about.html  gallery.html  contact.html
├── css/styles.css        ← full design system (tokens, components, responsive, motion)
├── js/main.js            ← motion engine + interactions (no build step)
├── assets/
│   ├── logo/             ← Brillo's logo (logo.png + circular transparent logo-mark)
│   ├── images/
│   │   ├── salon/        ← real interior / hero shots
│   │   ├── services/     ← real service photos
│   │   └── transformations/ ← real before & after client photos
│   └── README.md         ← how to swap logo / photos / text
└── README.md             ← you are here
```

> **Real brand assets are already integrated** — the Brillo's logo, salon interiors,
> service photos and before/after client transformations are all wired in. The site is
> fully populated, not placeholder.

---

## Run it locally

It's plain HTML/CSS/JS — **no build step, no install.**

- **Easiest:** double-click `index.html` to open it in your browser.
- **Recommended (so smooth-scroll & all features behave exactly like production):** serve it
  over a tiny local server:

  ```bash
  # Python 3 (already on most machines)
  python -m http.server 8000
  # then open http://localhost:8000
  ```

  ```bash
  # or, with Node
  npx serve .
  ```

---

## Deploy (free options)

Because it's static, it hosts anywhere:

- **Netlify / Vercel / Cloudflare Pages:** drag-and-drop the folder, or connect a Git repo. Done.
- **GitHub Pages:** push to a repo → Settings → Pages → deploy from branch.
- **Any shared cPanel host:** upload the files to `public_html/`.

No environment variables, database or server code required.

---

## The animations

Crafted to feel premium **and** stay smooth on any device:

- **Smooth scroll** via [Lenis](https://github.com/darkroomengineering/lenis) (loaded from a CDN,
  ~3 KB). If the CDN is ever unreachable, the site **automatically falls back** to native scrolling —
  nothing breaks.
- **3D hero parallax** (multi-layer depth that responds to mouse + scroll), **card tilt**, and
  **scroll parallax** — all written in lightweight `requestAnimationFrame` code using only
  `transform`/`opacity` (GPU-friendly, no layout thrash).
- **Scroll reveals** use `IntersectionObserver` (built into the browser, no library).
- **Animated counters**, **marquee**, **gallery filter**.

**Accessibility & performance baked in:**
- Fully respects **`prefers-reduced-motion`** — all parallax, tilt and reveals are disabled and
  content shows immediately for users who request reduced motion.
- Works **without JavaScript** (content is visible; reveals just show instantly).
- Images are lazy-loaded with graceful gradient fallbacks; fonts use `display=swap`.
- Mobile-first, responsive at 375 / 768 / 1024 / 1440, all touch targets ≥ 44px.

---

## ✅ Already integrated (your real assets)

- [x] **Logo** — the Brillo's badge is in the nav, footer & favicon (cropped to a clean circle with transparent corners)
- [x] **Salon photos** — real interiors used for the hero, about, experience, CTA backgrounds & "Inside Brillo's" gallery
- [x] **Service photos** — real photos on the home service cards and every services-page category
- [x] **Before/After** — real client transformations power the home highlights and the full gallery

## ⚠️ Before you go live — update these details

Search-and-replace across all `.html` files:

- [ ] **Phone / WhatsApp number** — replace `919876543210` and `+91 98765 43210` with your real number
      (the `919876543210` form is the international format used by WhatsApp links and the booking form's `data-wa-number`)
- [ ] **Address** — replace `123 Luxe Avenue, Vesu, Surat, Gujarat 395007`
- [ ] **Email** — replace `hello@brillossalon.in`
- [ ] **Opening hours** — replace `Mon–Sun · 10:00 AM – 8:00 PM`
- [ ] **Social links** — set the Instagram & Facebook `href="#"` in each footer
- [ ] **Google Map** — in `contact.html`, swap the `<iframe src>` for your exact location embed
- [ ] **Services & prices** — confirm the menu in `services.html` and the cards on `index.html` reflect real rates
- [ ] **Stats** — the `data-count` numbers (years, clients, etc.) on `index.html` & `about.html`
- [ ] **Testimonials** — the three quotes on the home page are sample copy; swap for real reviews
- [ ] **Brand spelling** — confirmed as **"Brillo's Salon"** throughout

---

## How the WhatsApp booking works

The form on `contact.html` doesn't need a backend. On submit it validates the fields, then opens
WhatsApp pre-filled with a neatly formatted booking message addressed to your number
(`data-wa-number` on the `<form>`). The client just taps **send**. To change the destination
number, edit `data-wa-number="919876543210"` on that form.

If you'd rather collect bookings by email or a tool like Fresha/Calendly later, the form is a
single, self-contained block that's easy to repoint.
