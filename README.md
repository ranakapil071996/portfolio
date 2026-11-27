# Kapil Rana — Interactive Portfolio

Premium single-page portfolio with **Three.js** ambient 3D, **particles.js**, and employer-focused interactions.

## Resume positioning

Content is **frontend-forward** (React/TypeScript UI ownership) with natural backend/platform depth (Node.js, API collab, Kong, observability) — no artificial “70/30” labels.

Highlights at Airtel Payments Bank:
- ~**1M users/day** Internet Banking
- Team management via **Jira**
- Production: **Kibana** · **Grafana**
- **Kong**, JWT, CORS (listed under skills)
- Backend architecture collaboration & API contracts

| Issue | Fix |
|-------|-----|
| Pure “Frontend” title branding | SDE III with balanced bullets |
| DotPe + Airtel both “Present” | DotPe ends **May 2025** |
| Ops/gateway skills | Kong, JWT, CORS, Kibana, Grafana, Jira in skills |
| Two pages | Condensed to **1-page** PDF |

Files:
- `SE3KapilEU.pdf` — original
- `Kapil_Rana_Resume.pdf` / `assets/Kapil_Rana_Resume.pdf` — improved

## Run locally

```bash
cd resume-build
python3 -m http.server 8080
# open http://localhost:8080
```

> Use a local server (not `file://`) so modules/CDN and PDF download behave correctly.

## Analytics & Search Console

Google Analytics 4 is installed on every HTML entry point with Measurement ID `G-WRFZ938B98`.

After deployment:

1. Open GA4 → **Reports → Realtime** and confirm your visit appears.
2. In Search Console, add `https://www.kapilrana.in/` as a property.
3. Because verification is already configured through Cloudflare, no HTML verification tag is required.
4. Submit `https://www.kapilrana.in/sitemap.xml`.

## Host online (free)

### GitHub Pages
1. Create a repo, push this folder to `main`
2. Settings → Pages → Deploy from branch `main` / root
3. Site URL: `https://<user>.github.io/<repo>/`

### Netlify / Vercel
- Drag-and-drop this folder, or connect the Git repo
- Publish directory: `/` (project root)
- No build command required

### Cloudflare Pages
- Connect repo → framework preset **None** → output directory `/`

## Performance notes

- Three.js DPR capped (1.25–1.5), low-poly meshes, pause on tab hide
- particles.js density reduced on mobile / low-power devices
- Animations use `transform` + `opacity` only; `prefers-reduced-motion` respected
- `perf-lite` class disables heavy blur / cursor glow on weak hardware
- IntersectionObserver reveals; counters animate once

## Theme

Sun/moon toggle in the nav switches **light / dark** mode. **Dark is the default.** Preference is stored in `localStorage` (`theme`); first visit and any invalid stored value use dark.

## Customize

- Contact & content: `index.html`, `js/main.js` (skills catalog)
- Colors: `css/styles.css` (`:root` / `[data-theme="light"]` variables)
- 3D scene: `js/three-scene.js`
- Particles: `js/particles-config.js`

## Stack

HTML · CSS · Vanilla JS · Three.js r128 · particles.js 2.0


## Internationalization (i18n)

**Languages:** English, German, French, Spanish, Japanese, Arabic (RTL), Hindi  

**Single component tree** — no duplicated page bodies. UI uses `data-i18n` keys; copy lives in `i18n/locales/*.json`.

| Requirement | Implementation |
|-------------|----------------|
| RTL | `dir="rtl"` + `.rtl` CSS for Arabic |
| SEO per language | Routes `/en/`, `/de/`, `/fr/`, `/es/`, `/ja/`, `/ar/`, `/hi/` with baked meta |
| Localized metadata | `meta.title` / `meta.description` per locale |
| Localized Open Graph | `og:title`, `og:description`, `og:locale`, image alt |
| Localized sitemap | `sitemap.xml` with `xhtml:link` hreflang alternates |
| Localized structured data | JSON-LD Person / WebSite / ProfilePage updated by `js/i18n.js` |

Examples:
- `https://www.kapilrana.in/de/`
- `https://www.kapilrana.in/ar/` (RTL)
- Company pages: `/company/?company=wolt&lang=de` (shared resume component + locale)

## Company-themed resume themes

Share a branded resume URL per company. All themes live in `js/companies-data.json`; adding a company requires only adding another object to that JSON array.

| Route | Company |
|-------|---------|
| `/for/` | Hub — all company links |
| `/company/?company=wolt` | Wolt |
| `/company/?company=bolt` | Bolt |
| `/company/?company=zalando` | Zalando |

Theme entries contain colors, layout, effects, copy, and font definitions. Fonts support Google Fonts:

```json
"fonts": {
  "body": { "type": "google", "family": "Inter", "weights": [400, 600, 700], "display": "swap" },
  "heading": { "type": "google", "family": "Inter", "weights": [400, 600, 700, 800], "display": "swap" }
}
```

Or local font files:

```json
"fonts": {
  "body": {
    "type": "local",
    "family": "Acme Sans",
    "src": [{ "url": "assets/fonts/acme-sans.woff2", "format": "woff2" }],
    "weight": "400 800",
    "display": "swap"
  }
}
```

Theme data: `js/companies-data.json` · Resume content: `js/resume-content.js`

## Performance, SEO & Accessibility

### Performance
- **Critical path**: only `main.js` loads with the page
- **Three.js + particles.js** load after idle / first interaction (`js/perf-loader.js`)
- Reduced particle counts, lower-poly 3D, `content-visibility` on below-fold sections
- Fonts: system stack first; Inter 400/600/700 with `display=swap` (non-blocking)
- Skips heavy effects when `prefers-reduced-motion` or Save-Data is on

### SEO & link sharing
- Semantic landmarks, unique title/description
- **Open Graph + Twitter large image card** (`assets/og-image.jpg` — profile + name)
- Favicons + Apple touch icon from `profile.jpeg` (`icons/`, `favicon.ico`)
- `site.webmanifest` + `browserconfig.xml` for install / tiles
- JSON-LD `Person` + `WebSite` + `ProfilePage` (profile + OG image)
- `robots.txt` + `sitemap.xml` use `https://www.kapilrana.in/`
- After deploy, validate with [opengraph.xyz](https://www.opengraph.xyz/) or LinkedIn Post Inspector

**Note:** WhatsApp / LinkedIn / Slack only fetch previews from a **public HTTPS** URL. Localhost will not show rich cards.

### Accessibility
- Skip link, `:focus-visible` rings, keyboard menu (Escape closes)
- `aria-expanded` / `aria-pressed` / `aria-current` / section `aria-labelledby`
- Decorative canvas/particles marked `aria-hidden`
