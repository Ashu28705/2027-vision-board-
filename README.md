# 2027 — Interactive Vision Board

> *A year of growth, freedom and becoming.*

A light-luxury, editorial single-page interactive vision board built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed to feel like a personal digital dream journal, luxury magazine, and interactive scrapbook combined.

---

## Six Themes

1. **`MONEY & FREEDOM`** — Luxury architecture, warm sunlit interiors, fine horology & gold, and quiet financial independence.
2. **`DREAM GARAGE`** — Dedicated gallery featuring seven iconic vehicles with origin filters and technical specs:
   - Toyota Supra MK4
   - Nissan Skyline GT-R R34
   - Lamborghini Aventador
   - Lamborghini Sián
   - Ferrari 12Cilindri
   - Ferrari Luce
   - Bugatti Chiron
3. **`STUDY ABROAD`** — Rome, Italy: the Colosseum, historic streets, European university cloisters, and quiet library study.
4. **`SOLO ADVENTURE`** — Mount Fuji, Japan: sunrise vistas, solo hiking trails, quiet Japanese streets, and Lake Kawaguchiko.
5. **`HEALTH & FITNESS`** — Consistent strength training, morning outdoor miles, balanced nutrition, and calm daily routines.
6. **`SUCCESS`** — Minimalist multi-monitor software & AI engineering workspace, meaningful work, career growth, and making family proud.

---

## Interactive Features

- **Scrapbook Mode (Default)**: Drag cards freely across each section, resize any photo from its bottom-right gold handle, bring cards to the front, and reset individual cards or the full board.
- **Editorial Grid Mode**: Switch to an aligned magazine grid where cards can be dragged to swap positions.
- **Hover / Tap Captions**: Reveal descriptions and automotive specs on hover or tap, or toggle captions globally from the navbar.
- **Fullscreen Gallery**: Toggle browser fullscreen mode or double-click / click expand on any card to open a fullscreen lightbox with keyboard navigation (`←`, `→`, `Esc`).
- **Local Persistence**: Positions, sizes, view mode, caption visibility, and wallpaper palette auto-save to `localStorage`.
- **High-Resolution Exports**:
  - **Board Snapshot PNG** (`2400 × 1500 px`) — full six-theme collage or any individual section.
  - **9:16 Mobile Wallpaper PNG** (`1080 × 1920 px`) — lock-screen-ready composition with 4 light-luxury palettes (`Warm Ivory`, `Muted Sage`, `Soft Lavender`, `Champagne Gold`) and custom photo selection per theme.
- **Responsive Layout**: Optimized for desktop, tablet, and mobile with a slide-out mobile drawer.

---

## Color Palette

| Role | Color | Hex |
| --- | --- | --- |
| Warm Ivory | Background canvas | `#F5F0E8` |
| Soft Beige | Frames & warm borders | `#D9C7AE` |
| Muted Sage Green | Nature & wellness accent | `#B9C5B5` |
| Soft Lavender | Study abroad accent | `#C6B8D8` |
| Champagne Gold | Luxury highlights & grips | `#B99A72` |

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**
- HTML5 Canvas API (zero-CORS local PNG & 9:16 wallpaper exports)

---

## Project Structure

```text
├── public/
│   └── images/              # 27 local high-resolution editorial assets
├── src/
│   ├── components/
│   │   ├── DraggableCard.tsx
│   │   ├── DreamGarageSection.tsx
│   │   ├── ExportModal.tsx
│   │   ├── FooterSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── LightboxModal.tsx
│   │   ├── Navbar.tsx
│   │   └── VisionSection.tsx
│   ├── data/
│   │   └── visionData.ts    # Theme metadata, 27 cards, exact labels & specs
│   ├── types/
│   │   └── vision.ts
│   ├── utils/
│   │   ├── exportBoard.ts   # 2400×1500 board & 1080×1920 wallpaper renderer
│   │   └── storage.ts       # localStorage save / restore / reset
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Local Setup

```bash
npm install
npm run dev
```

Build and preview for production:

```bash
npm run build
npm run preview
```

---

## Saving, Exporting & Deploying

1. **Save**: Drag or resize any card — your layout saves automatically to `localStorage`.
2. **Reset**: Click the reset icon in the top bar to restore the default layout anytime.
3. **Export**:
   - Click **Export** for a crisp `2400 × 1500 px` Vision Board PNG.
   - Click **9:16** for a custom `1080 × 1920 px` smartphone wallpaper PNG.
4. **Deploy to Vercel**:
   - Import `https://github.com/Ashu28705/2027-vision-board-` at [vercel.com/new](https://vercel.com/new).
   - `vercel.json` is pre-configured (`npm run build` → `dist`).
   - Click **Deploy**.

---

`THE YEAR I TURN MY DREAMS INTO REALITY.`
