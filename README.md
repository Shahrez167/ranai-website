# Ranai — Clothing Brand Website

A static, premium, minimalist website for **Ranai** (رعنائی) — luxury clothing
by Ayesha & Khadija. Pure HTML / CSS / JavaScript. No build step, no framework,
no dependencies. Hosts anywhere (open the file directly, or deploy to GitHub
Pages / Netlify / Vercel by dragging the folder in).

## Pages
- `index.html` — Home (intro animation, hero, featured edit, categories, brand story, lookbook, Instagram, newsletter)
- `shop.html` — Collection grid with category filters
- `about.html` — Brand story, philosophy, craft, founders
- `contact.html` — Contact form + details

## Design
- **Type:** Cormorant Garamond (display) + Montserrat (UI) — loaded from Google Fonts
- **Palette:** charcoal `#0e0e10` · cream `#f6f1e9` · champagne gold `#c9a24b` (matches the logo)
- **Motion:** intro loader, scroll-reveal fades, hover zoom, subtle hero parallax, marquee — all respect `prefers-reduced-motion`
- Fully responsive (375 / 768 / 1024 / 1440), accessible, semantic markup

## Add your real images
See **`assets/README-IMAGES.md`** — save your Instagram / AI photos with the
listed filenames and they appear automatically. Until then, elegant on-brand
placeholders are shown.

## Run locally
Just open `index.html` in a browser. (For the loader + fonts to behave exactly,
a tiny local server is nicer:)

```bash
cd ranai-website
python3 -m http.server 8080
# then open http://localhost:8080
```

## Customise quickly
- Colours / fonts: top of `css/styles.css` (`:root` tokens)
- Products, prices, copy: directly in the HTML
- Instagram link / email: search the HTML for `ranaiclothing` / `hello@ranai.com`
