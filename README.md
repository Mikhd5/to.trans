# TO TRANS — premium transfer website

Static, responsive Ukrainian-language website for TO TRANS.

## Run locally

You can open `index.html` directly in a browser (double-click) or run a local server:

```bash
python -m http.server 8080
```

Then open http://localhost:8080. All local asset paths are relative, so CSS, JavaScript and images work both from `file://` and from a web server.

## Features

- Responsive single-page layout with mobile navigation.
- Custom branded intro loader, scroll progress, reveal-on-scroll, subtle hero parallax and hover motion.
- Sections: hero, about, services, routes, vehicle gallery, WhatsApp booking, travel conditions, FAQ, contacts.
- Booking form validates the required fields and opens WhatsApp with a pre-filled message to +380 68 181 91 99. The customer confirms sending the message inside WhatsApp.
- No backend or database is required for the WhatsApp flow.

## Content notes

The hero visual is a generated, photorealistic concept image. The hero and renewed fleet-card visuals are generated, photorealistic concept images; confirm them against the actual vehicles before presenting them as documentary fleet photos. Main-route fares and seat counts are intentionally omitted because they were not provided. The published refund thresholds are included with a note about unclear time brackets in the source policy.


The homepage hero uses a full-viewport cinematic background image (`assets/vw-hero-wide.webp`) with responsive dark overlays. Open `index.html` directly or deploy the folder as a static site.


### Route photography

- `assets/to-trans-poland.webp` — dedicated route-card image for Ukraine → Poland.
- `assets/to-trans-moldova.webp` — dedicated route-card image for Ukraine → Moldova.

Both image paths are relative to `index.html`, so the page works when opened locally and after deployment.


## Оновлення автопарку

- `assets/vw-fleet-new.webp` — нове широкоформатне фото Volkswagen Transporter.
- `assets/sprinter-fleet-new.webp` — нове широкоформатне фото Mercedes-Benz Sprinter.
- Фото в картках автопарку оновлені в `index.html`; зображення маршрутів Польща та Молдова залишені без змін.
