# TO TRANS — Premium Transfer

Static, responsive Ukrainian-language website with a branded visual identity and a cinematic loading intro.

## Run locally

Open `index.html` directly in a browser, or run:

```bash
python -m http.server 8080
```

Then visit http://localhost:8080.

## Brand assets

- `logo.svg` — primary vector logo for the dark website header, footer and loader.
- `logo-dark.svg` — dark-text version for light backgrounds.
- `logo-mark.svg` — standalone van-and-road mark.
- `favicon.svg` — compact browser icon.

## Loading screen

The full-screen loader is built with HTML/CSS/SVG animations (not a static screenshot). It uses the same logo, a moving route trace, a red light pulse and a swept progress beam. It closes after the page load event and has a 4.2-second hard timeout so it cannot trap visitors on slow connections. Users with reduced-motion preferences skip the loader.

## Existing website features

- Responsive single-page layout with mobile navigation.
- Full-viewport cinematic hero, scroll progress, reveal-on-scroll and subtle pointer motion.
- Services, routes, fleet, booking, travel conditions, FAQ and contact sections.
- Booking form validates required fields and opens WhatsApp with a pre-filled message to +380 68 181 91 99. The customer confirms sending the message in WhatsApp.
- All images and local assets are in the repository root and use relative paths. The package matches the current flat structure of `Mikhd5/to.trans`.

## Content notes

Generated vehicle imagery is a visual concept and should be confirmed against the actual fleet before being presented as documentary photography. Main-route fares and confirmed seat counts are omitted because the business has not supplied them. The source refund policy includes an ambiguity in the time brackets; the current site keeps a note about that clarification.


`loading-screen-concept.jpg` is a visual direction preview only. The actual website loader is the responsive, animated HTML/CSS/SVG component and does not display a fake static percentage.
