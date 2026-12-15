# AzkiVIP Web Components

A lightweight, framework-free component collection for the AzkiVIP website.

## Structure

- `index.html` — minimal preview entry point. It contains only the mount target and required assets/scripts.
- `styles.css` — shared design tokens, typography, reset, and preview layout.
- `component-loader.js` — reusable loader/renderer and shared interaction bindings.
- `app.js` — loads the catalog for this preview page and mounts the component examples.
- `components/*.html` — one component per HTML file; each file owns its component CSS, reusable `<template>`, and preview template.

## Run locally

Because the loader uses `fetch()`, open the project through a local HTTP server rather than `file://`.

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Reuse a component

After `component-loader.js` is loaded, the shared renderer is available as `window.AzkiComponents`. Load only the components needed by the page:

```js
await window.AzkiComponents.loadAll(["button", "work-card"]);

const button = window.AzkiComponents.render("button", {
  label: "Save changes",
  variant: "secondary"
});

document.querySelector("#target").append(button);
```

The renderer supports text `slots`, `variant`, `href`, `placeholder`, `type`, `value`, `disabled`, `imageUrl`/`imageAlt`, and `className`. Use `bindInteractions(root)` for the shared navbar, tabs, accordion, dropdown, and toast-dismiss behaviors.

## Current component set

Button, IconButton, Badge, Divider, Navbar, WorkCard, Footer, Input, Textarea, Select, Checkbox, Radio, Switch, Toast, Skeleton, Tabs, Accordion, Dropdown, and Tooltip.

The Works and Projects card share `work-card.html`. A separate Gallery component is intentionally omitted; gallery entries can reuse the same card design. The Navbar logo slot is intentionally empty, square, and has no border radius.
