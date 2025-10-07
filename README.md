![Tampilan Project](https://image.web.id/images/Screenshot-2025-10-07-at-11.59.27.png)

> Screenshot aplikasi Express Buku dengan style colorful pixel Nintendo palette

# Buku Pixel — Express + EJS demo

## Cara Clone & Menjalankan

```bash
# Clone repository
 git clone https://github.com/gemblue/buku-kemendikdasmen-pixelite.git
 cd buku-kemendikdasmen-pixelite/express-simple

# Install dependencies
 npm install

# Jalankan aplikasi
 npm start
```

Aplikasi akan berjalan di http://localhost:3000

## Fitur
- Landing page: daftar buku populer
- Search page: /search?q=kata
- Detail page: /book/:id
- CTA "Baca" membuka url PDF dari API

## Stack
- Express.js — backend web framework
- EJS — templating engine
- node-fetch — untuk konsumsi API
- Tailwind CSS — via CDN untuk utility-first styling
- Google Fonts — font 'Press Start 2P' untuk nuansa retro
- nodemon — hot reload saat development
- Vanilla JS — logika tombol dan interaksi
- Custom CSS — efek pixel, border, dan tema 90an
- Data diambil langsung dari API Kemendikbud
- Tema: colorful pixel Nintendo palette, retro 90an
