# DoodleLand – The Magical Art & Painting Playground for Kids

**"Imagine It. Draw It. Color It. Make It Magical!"**

DoodleLand is a colorful, ad-free, browser-based art and painting application built for children aged 3–12 using React, Vite, Tailwind CSS, Framer Motion, Lucide React, and the HTML5 Canvas API.

## Features

- **Homepage (`/`)**: Animated hero with Dino & smiling rainbow, 6 creative adventure cards, interactive Doodle Friends mascots (Dino, Bunny, Pip, Robot, Unicorn), Today's Creative Challenge, and local My Creative Gallery preview.
- **Drawing Studio (`/draw`)**: 13 real HTML5 Canvas tools (Pencil, Paint Brush, Marker, Crayon, Spray Paint, Rainbow Brush, Neon Glow Brush, Watercolor Brush, Eraser, Line, Rectangle, Circle, Fill Bucket), custom color picker, brush size & opacity sliders, undo/redo history, stickers, paper backgrounds, fullscreen mode, PNG export, and printing.
- **Coloring Book (`/coloring`)**: 29 original closed-path coloring templates across Animals, Fantasy, Vehicles, Nature, and Food with scanline flood-fill (`FloodFill.js`), brush touch-ups, undo/redo, PNG download, and printing.
- **Magic Painting (`/magic-paint`)**: 9 animated special brushes (Rainbow Trail, Star Sparkles, Bubble Brush, Firework Brush, Heart Brush, Flower Brush, Glitter Brush, Galaxy Brush, Confetti Brush) with a dedicated animation FX overlay that never clutters exported artwork.
- **Learn to Draw (`/learn`)**: 14 step-by-step animated SVG tutorials with trace guide mode, replayable stroke animations, and a live practice canvas.
- **Sticker World (`/stickers`)**: Drag, resize, rotate, duplicate, and delete stickers over themed scenes and export as PNG.
- **Drawing Challenges (`/challenges`)**: Kid-friendly creative quests with an optional countdown timer and celebration animations.
- **My Art Gallery (`/my-art`)**: Local-only IndexedDB persistence (with localStorage fallback), continue editing, PNG download, print, and delete.
- **Parent Info (`/parents`)**: Privacy details and kid-safe design notes (no accounts, no ads, no external uploads).

---

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

This creates the production bundle in `dist/`, including `.htaccess`, `robots.txt`, `sitemap.xml`, and `favicon.svg`.

---

## Hostinger Shared Hosting Deployment Guide

Follow these steps to deploy DoodleLand to Hostinger shared hosting:

1. **Install dependencies and build production files:**
   ```bash
   npm install
   npm run build
   ```
2. **Verify `dist/` output:**
   Open the generated `dist/` folder and confirm it contains:
   - `index.html`
   - `.htaccess` (copied automatically from `public/.htaccess` for React Router SPA fallback)
   - `assets/` (JavaScript & CSS bundles)
   - `favicon.svg`, `robots.txt`, `sitemap.xml`
3. **Upload to Hostinger:**
   - Log into **hPanel** on Hostinger.
   - Open **File Manager** and navigate to `public_html/` (or your subdomain's root directory).
   - Remove any default placeholder `default.php` or `index.html` if present.
   - Upload **all contents inside `dist/`** directly into `public_html/` (ensure `.htaccess` is included — enable "Show Hidden Files" in Hostinger File Manager if needed).
4. **Connect Domain & Enable SSL:**
   - Ensure your domain points to your Hostinger hosting plan.
   - In hPanel, go to **Security → SSL** and install/force HTTPS (SSL) for your domain.
5. **Verify Live Routes & Canvas Features:**
   Test direct navigation and page refreshes on every route:
   - `/`
   - `/draw`
   - `/coloring`
   - `/magic-paint`
   - `/learn`
   - `/stickers`
   - `/challenges`
   - `/my-art`
   - `/parents`
   Confirm all drawing brushes, coloring fill-bucket, magic brushes, stickers, and local gallery saving work cleanly over HTTPS.
