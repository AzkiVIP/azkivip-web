# AzkiVIP Web

A lightweight, framework-free website and reusable component library built with HTML, CSS, and Vanilla JavaScript.

## Repository structure

```text
/
├── index.html                 # Home page entry
├── preview.html               # Reusable component catalog
├── assets/\n│   ├── images/                # Raster artwork and page imagery\n│   └── icons/                 # SVG brand and interface icons
├── components/                # Reusable UI component templates (preserved)\n├── sections/                  # Runtime-loaded homepage section templates
├── content/home.json          # Editable Home page content
├── css/
│   ├── base.css               # Tokens, reset, typography and shared styles
│   ├── pages/home.css         # Shared homepage layout and responsive rules\n│   └── sections/              # One stylesheet per homepage section
├── js/
│   ├── core/component-loader.js
│   └── pages/
│       ├── home.js
│       └── preview.js
└── design/home-desktop.png    # Desktop design reference
```

## Components

Reusable components remain in `components/`. Each component is stored in its own HTML file and exposes a `template[data-component]`, a `template[data-preview]`, and its component styles. The shared loader exposes `window.AzkiComponents` for loading, rendering, mounting previews, and binding interactions.

## Run locally

The site loads page content and component templates at runtime. Serve the repository over HTTP instead of opening files with `file://`.

```bash
python -m http.server 8000
```

- Home: `http://localhost:8000/`
- Component catalog: `http://localhost:8000/preview.html`

## Architecture conventions

- Keep page entry files at the root for simple static hosting.
- Keep reusable UI templates in `components/`; do not duplicate them inside pages.
- Future section templates belong in `sections/`, one file per section.
- Future section styles belong in `css/sections/`, one file per section.
- Shared loading/rendering logic belongs in `js/core/`; page orchestration belongs in `js/pages/`.
- Keep the runtime dependency-free and load only what each page needs.
- Keep content in `content/` and raster artwork in `assets/images/`.
