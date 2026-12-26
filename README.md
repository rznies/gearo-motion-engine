# Gearo Motion Engine ⚙️🎥

> **Programmatic UI Video & Product Demo Engine for Gearo AI**  
> High-fidelity interactive browser chrome, simulated industrial machinery procurement, and B2B motion graphics rendered with code.

[![Remotion](https://img.shields.io/badge/Remotion-4.0-blue.svg)](https://remotion.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue.svg)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📌 Executive Summary

Traditional B2B industrial videos suffer from two extremes:
1. **Unedited Screen Recordings**: Static, boring, and brittle (breaks whenever a button or price changes).
2. **Generic Cartoon Explainers**: Playful, but lack enterprise credibility when selling high-ticket industrial equipment to factory owners and plant heads.

**Gearo Motion Engine** provides a programmatic, code-driven video pipeline that renders high-definition, interactive product walkthroughs directly from React components and real brand tokens.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Video Engine** | [Remotion 4.0](https://remotion.dev) | React-based frame-deterministic video rendering |
| **Language** | TypeScript 5.6 | Strict type-safety for timeline choreography and data schemas |
| **UI Framework** | React 18 | Component-based modular scenes and UI state management |
| **Styling** | Tailwind CSS 3.4 | Utilitarian styling matching Gearo AI's Shadcn design system |
| **Icons** | Lucide React | Clean, scalable technical and industrial iconography |
| **Renderer** | Headless Chromium + FFmpeg | 60 fps hardware-accelerated deterministic frame export |

---

## 📐 Architecture & Repository Layout

```
gearo-motion-engine/
├── .github/
│   └── workflows/
│       └── render.yml          # GitHub Actions automated render pipeline
├── public/
│   ├── assets/
│   │   ├── branding/           # Gearo AI official logos & stamps
│   │   ├── machinery/          # High-resolution cut-out product photos
│   │   └── audio/              # Voiceover segments and music beds
├── src/
│   ├── index.ts                # Remotion entry point (registerRoot)
│   ├── Root.tsx                # Composition registration (16:9 & 9:16)
│   ├── remotion.config.ts      # Chromium & Webpack build overrides
│   ├── theme/
│   │   ├── tokens.ts           # Gearo AI brand tokens (colors, fonts, metadata)
│   │   └── easing.ts           # Deterministic Bezier and spring curves
│   ├── types/
│   │   └── index.ts            # Product data shapes, scene props, cursor waypoints
│   ├── components/
│   │   ├── chrome/
│   │   │   └── UIChrome.tsx    # Realistic macOS / browser window container
│   │   ├── cursor/
│   │   │   └── Cursor.tsx      # Smooth geometry-aware animated cursor
│   │   └── cards/              # Product spec cards, comparison tables, GST modals
│   └── scenes/
│       ├── 01-Hook.tsx          # Problem hook: Opaque middlemen & procurement risk
│       ├── 02-CatalogSearch.tsx # Simulated live search & real-time filtering on gearo.ai
│       ├── 03-DirectPricing.tsx # Price comparison: Broker markup vs Bhosari factory rate
│       ├── 04-RiskReversal.tsx  # The 3 Guarantees: GST ITC, 1-yr Warranty, 48h Spares
│       └── 05-OutroCTA.tsx      # High-intent lead capture (WhatsApp/Call CTA)
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

---

## 🎨 Gearo AI Design Tokens

Sourced from production `gearo.ai`:

* **Primary Industrial Orange**: `#E85D24`
* **Orange Soft Tint**: `#FFF4EE`
* **Charcoal Slate**: `#1A1A1A`
* **Technical Blue**: `#1E6AC7`
* **Verified Green**: `#10B981`
* **Typography**: `Inter`, `ui-sans-serif`, system font stack

---

## 🚀 Quick Start

### Prerequisites
* Node.js 20+ (Node 22 / 24 recommended)
* FFmpeg on your system PATH

### Installation
```bash
# Clone the repository
git clone https://github.com/rznies/gearo-motion-engine.git
cd gearo-motion-engine

# Install dependencies
npm install
```

### Development & Studio Preview
Launch the interactive browser-based Remotion Studio with live scrubbing and parameter controls:
```bash
npm start
```

### Production Rendering
Export broadcast-ready MP4 files:

```bash
# Render 16:9 Landscape (1920x1080 @ 60fps) — LinkedIn / Website / YouTube
npm run build

# Render 9:16 Vertical (1080x1920 @ 60fps) — WhatsApp Broadcasts / Reels / Shorts
npm run render:vertical

# Render High-Resolution Thumbnail Still
npm run render:still
```

---

## Landing Page

A dependency-free, responsive Gearo AI landing page is available in [`landing-page/`](landing-page/). It includes an interactive machine showcase, accessible procurement tabs, and a WhatsApp quotation flow.

To preview it locally from the repository root:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/landing-page/` in a browser. The existing Remotion compositions are unchanged.

---

## 📄 License

MIT © [Gearo AI](https://gearo.ai) & Contributors.
