# Assets — real assets are integrated

Your real brand assets are wired into the site. This folder is the single source of truth
for imagery — to update anything, just replace a file (keep the same name) or change the
matching `<img src>` in the HTML.

```
assets/
├── logo/
│   ├── logo.png             ← Brillo's logo, cropped to a clean circle
│   ├── logo-mark.png        ← transparent, dark — used in the header nav
│   ├── logo-mark-light.png  ← transparent, white — used in the dark footer
│   └── favicon.svg          ← (original simple mark; favicon now points to logo-mark.png)
├── images/
│   ├── salon/               ← interiors & hero shots
│   │   home-hero · about-hero · reception · cta-salon · salon-1 · salon-2 · logo-wall
│   ├── services/            ← service photos
│   │   HairCut · HairDying · Bridal · MenGrooming · Skin
│   └── transformations/     ← before & after client pairs
│       Bridal1–3 · Facial1–4 · HairColor1 · Haircut1–3 (+ haircut) · MensGrooming1–4
```

## Where each image is used

| Image(s) | Used on |
|----------|---------|
| `logo/logo-mark*.png` | Header & footer (all pages), favicon |
| `salon/home-hero.jpg` | Home hero (3D parallax stage), Gallery interior |
| `salon/about-hero.jpg` | Home "Experience" section, About interior |
| `salon/salon-1.jpg` | Home "About" split, About interior |
| `salon/reception.jpg` | Home "Spa" service card, About story, Services "Spa" block |
| `salon/cta-salon.jpg` | CTA band backgrounds (Home, Services, About, Gallery) |
| `salon/salon-2.jpg`, `logo-wall.jpg` | About + Gallery "Inside Brillo's" gallery |
| `services/*.jpeg` | Home service cards + Services page menu banners |
| `transformations/*` | Home "Before & After" highlights + full Gallery |

## To swap any image

1. Drop the new file into the right folder (same name = zero code changes), **or**
2. Add a new file and update its `<img src="assets/images/…">` path in the HTML.

> Keep photos compressed (~80% quality, ideally < 300 KB each) so the site stays fast on
> mobile — free tool: [squoosh.app](https://squoosh.app).

## To regenerate the transparent logo variants

If you replace `logo/logo.png`, recreate the transparent marks with any image editor
(remove the white background; export one dark version → `logo-mark.png`, one white version →
`logo-mark-light.png`). They're what the header and footer actually display.

See the project-level `README.md` for the full go-live checklist (phone, address, map, etc.).
