![Tampilan Project](https://image.web.id/images/Screenshot-2025-10-07-at-11.59.27.png)

> Screenshot aplikasi Express Buku dengan style 90-an

# Buku Pixel — Express + EJS demo

Simple project that lists books using the official SIBI API (https://api.buku.kemdikbud.go.id). If the API is not publicly reachable from your environment the app falls back to local sample data in the `data/` folder.

Features
- Landing page (popular books)
- Search page (query param `q`)
- Detail page with CTA "Baca"

Stack: Express, EJS, vanilla JS, CSS

Run

```bash
cd /private/var/www/express-simple
npm install
npm start
```

Notes
- No database used — data is fetched from the official API or from `data/sample-*.json` as fallback.
- Styling uses a colorful "pixel/Nintendo" inspired palette.
