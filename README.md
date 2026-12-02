# Nihongo Studio (日本語スタジオ)

An interactive Japanese learning studio built with React, TypeScript, Vite, and Tailwind CSS, featuring four core pillars (**Bunpo**, **Tango**, **Dokkai**, and **Choukai**) alongside offline single-file HTML and categorized ZIP exports.

## Project Structure

```text
├── index.html                  # App entry point and initial theme script
├── package.json                # Project scripts and dependencies
├── public/
│   └── subapps/                # Standalone interactive sub-applications
│       ├── bunpou-studio.html  # Complete 152-rule JLPT N5 & N4 grammar studio
│       ├── kanjikaku.html      # N5–N3 stroke order, radicals, and SRS studio
│       └── core2000.html       # Core 2000 vocabulary and kanji lexicon
└── src/
    ├── App.tsx                 # Top-level routing and state orchestration
    ├── index.css               # Global Tailwind v4 stylesheet and Kyoto dark/light themes
    ├── components/             # Modular UI components
    │   ├── HeroSection.tsx
    │   ├── PillarGridSection.tsx
    │   ├── InspireSection.tsx
    │   ├── StudioHeader.tsx
    │   ├── StudioFooter.tsx
    │   ├── SubSectionHeader.tsx
    │   ├── EmbeddedSubAppView.tsx
    │   ├── DownloadModal.tsx
    │   ├── MainSideDrawer.tsx
    │   ├── SettingsModal.tsx
    │   ├── QuickSearchModal.tsx
    │   ├── DokkaiStudio.tsx
    │   ├── ChoukaiStudio.tsx
    │   ├── TangoStudio.tsx
    │   └── IntroCurtain.tsx
    ├── data/                   # Grammar rules, study scenes, reading & listening data
    ├── types/                  # TypeScript interfaces
    └── utils/                  # Audio engine, speech, theme sync, and offline/ZIP exporters
```

## Development & Build

```bash
npm install
npm run dev      # Starts Vite dev server on port 3000
npm run lint     # Runs TypeScript type-checking (tsc --noEmit)
npm run build    # Builds production bundle into dist/
npm run preview  # Previews the production build locally
```

### Subpath Hosting (e.g., GitHub Pages)

All internal sub-app paths respect Vite's `BASE_URL`, so building with a custom base path works directly:

```bash
npx vite build --base=/nihongo-studio/
```

## Offline & Backup Exports

From the **Download** dialog in the top bar, you can export:
- **Full Offline Interactive App (`.html`)**: Self-contained HTML with live grammar rules, Quiz, Flashcards, Dokkai, and Choukai.
- **Complete Categorized Package (`.zip`)**: Separated `index.html`, `css/studio.css`, and `js/studio.js`, plus standalone sub-apps, printable grammar book, and JSON backup.
- **Printable Grammar Book (`.html`)** & **My Practice Selected Rules (`.html`)**.
- **Progress Backup (`.json`)**: Export or restore study progress and My Practice selections.
