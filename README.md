# AzkiVIP Web Components

A lightweight, framework-free component library for the AzkiVIP website. Each reusable component lives in its own HTML file with its CSS and preview markup.

## Structure

- `index.html` — minimal preview entry point; only the mount target and required assets/scripts.
- `styles.css` — shared design tokens, typography, reset, and preview layout.
- `component-loader.js` — fetches component files, registers templates, renders instances, and binds shared interactions.
- `app.js` — loads and mounts the component catalog for this preview page.
- `components/*.html` — one component per file, containing a style block, a `template[data-component]`, and a `template[data-preview]`.

## Run locally

The loader uses `fetch()`; serve the folder over HTTP instead of opening `index.html` directly with `file://`.

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Reuse a component

Load the components required by a page, render them, then append the returned DocumentFragment:

```js
await window.AzkiComponents.loadAll(["button", "project-card"]);

const button = window.AzkiComponents.render("button", {
  label: "Get started",
  variant: "secondary"
});

const project = window.AzkiComponents.render("project-card", {
  variant: "free",
  href: "/projects/example",
  slots: {
    title: "Example project",
    description: "A short project description.",
    date: "Updated yesterday",
    price: "$0.00"
  }
});

document.querySelector("#target").append(button, project);
window.AzkiComponents.bindInteractions(document.querySelector("#target"));
```

The renderer supports text `slots`, `variant`, `href`, `placeholder`, `type`, `value`, `disabled`, `imageUrl`/`imageAlt`, and `className`. Use `bindInteractions(root)` for custom select, navbar toggles (including mobile outside-click and Escape close), carousel controls with touch scrolling and snap alignment, tabs, accordion, dropdown, toast dismissal, and code-copy behavior.

For code blocks, pass source through the `code` slot:

```js
const snippet = window.AzkiComponents.render("code-block", {
  slots: {
    language: "JavaScript",
    code: 'const message = "Hello";\\nconsole.log(message);'
  }
});
```

Clipboard copying requires the browser Clipboard API, normally available on HTTPS or localhost.

## Component catalog

- **Core:** Button, IconButton, Badge, Divider.
- **Navigation:** Navbar, Navbar Mobile.
- **Cards and media:** Works Card (`work-card.html`), Project Card (`project-card.html`), Carousel (`carousel.html`).
- **Brand and footer:** Footer, Footer Mobile, Social Links.
- **Forms:** Input, Textarea, Select, Checkbox, Radio, Switch.
- **Feedback and utility:** Toast, Skeleton, Tabs, Accordion, Dropdown, Tooltip, Code Block, Empty State, Pagination.

Works cards are image-led with the title at the bottom-left. Gallery entries should reuse the Works card design; there is no separate Gallery component. Project cards carry publish/update time, tags, description, thumbnail, and either paid pricing or a Free state. Desktop and mobile navigation/footer are separate components rather than viewport-switched versions.

The logo placeholders in navigation and footer are intentionally empty, square (1:1), and have no border radius. The AzkiVIP wordmark appears beside the navigation logo placeholder. Replace the logo placeholder with the approved SVG when ready.


## New components

- **Pagination** — accessible previous/numbered/next controls. Page changes update the selected page and emit a bubbling `paginationchange` event with `{ page, totalPages }`. The consuming page remains responsible for loading/rendering the corresponding data and configuring the page buttons/count.
- **Empty State** — reusable no-content/no-results presentation with title, description, and optional action link. Use the `title`, `description`, and `action` text slots; set the action link's `href` when mounting it. The shared renderer applies `options.href` to the first link inside a component.
