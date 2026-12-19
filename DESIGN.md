# Design Direction — AzkiVIP Web

## 1. Product and brand

AzkiVIP Web is the personal portfolio and digital home of **AzkiVIP**, a creator identity — not an agency or company website.

The site should communicate:
- **Primary craft:** Minecraft visual production, including renders, thumbnails, cinematic artwork, illustrations, and posters.
- **Supporting craft:** creative technology such as Blender tools, Minecraft mods, utilities, and creative web applications.
- **Personality:** professional, creative, meticulous, skilled, innovative, approachable, and quality-first.

**Brand line:** “Crafted to Stand Out.”

The experience should make the work itself the strongest proof of skill. Avoid presenting the site as a generic software startup or a multi-service agency.

## 2. Design concept

**Direction: Cinematic creative portfolio with a restrained digital-editorial interface.**

Use a confident, art-directed layout that gives featured work room to breathe. The interface should feel considered and crafted, while artwork can carry more expressive color, lighting, and atmosphere.

The visual language is:
- Creative, cinematic, elegant, and awe-inspiring.
- Dark and minimal as the interface foundation.
- Strong composition, deliberate hierarchy, and purposeful negative space.
- Distinctive typography and controlled asymmetry where it improves storytelling.
- Refined details rather than decorative effects.

Do not make every section dramatic. Let quiet sections create contrast with the featured artwork.

## 3. Visual principles

1. **Work first.** Give renders and projects enough space to be understood. Do not bury them beneath oversized UI chrome.
2. **Hierarchy before decoration.** Solve layout, typography, spacing, and contrast before adding gradients, shadows, or motion.
3. **One coherent system.** Reuse the same spacing, type, color, border, and interaction rules across pages.
4. **Intentional variation.** Sections may use different compositions, but must still feel like one brand.
5. **Restraint.** Avoid glow, blur, gradients, and animation unless they communicate depth, focus, or state.
6. **Responsive by design.** Re-compose content for narrow screens; do not merely shrink desktop layouts.
7. **Performance is part of craft.** Prioritize fast loading, optimized images, and lightweight interactions.

## 4. Color system

Use these brand tokens as the starting point:

| Token | Hex | Use |
|---|---|---|
| Primary accent | `#3B82F6` | Main interactive accent and selected emphasis |
| Secondary accent | `#60A5FA` | Hover, subtle emphasis, supporting accent |
| Background | `#08090B` | Main page background |
| Surface | `#141518` | Cards, navigation surfaces, panels |
| Surface raised | `#1C1D21` | Raised elements and hover surfaces |
| Surface elevated hover | `#25272D` | Stronger hover/active surface |
| Text | `#F8FAFC` | Primary text |
| Muted text | `#94A3B8` | Secondary text and metadata |
| Border | `#27282C` | Default separators and outlines |
| Strong border | `#353840` | Emphasized boundaries |
| Success | `#22C55E` | Success feedback |
| Warning | `#F59E0B` | Warning feedback |
| Error | `#EF4444` | Error feedback |

### Color rules

- Keep the interface mostly neutral; blue is an accent, not a background treatment for every section.
- Do not force blue lighting, blue overlays, or blue gradients onto portfolio artwork.
- Preserve the original color grading and intent of each artwork.
- Use semantic status colors only for actual status feedback.
- Maintain readable contrast for text, controls, borders, and focus indicators.
- Do not introduce purple as a secondary brand accent.

## 5. Typography

- **Headings and display:** Space Grotesk.
- **Body, controls, and supporting text:** Inter.
- Use a clear scale with a small number of deliberate sizes and weights.
- Headlines may be large, but avoid oversized text that competes with the featured artwork.
- Body copy should remain comfortable to read, with restrained line lengths.
- Use sentence case for interface labels and actions.
- Avoid using multiple unrelated font families or decorative type treatments.

If the preferred font files are not available locally, use sensible sans-serif fallbacks and preserve the intended hierarchy. Do not add a font dependency without checking the project constraints first.

## 6. Layout and composition

- Use a consistent content container and spacing scale across pages.
- Let featured visual work use larger, editorial compositions where appropriate.
- Prefer asymmetric layouts when they create a clear focal point; do not make asymmetry a gimmick.
- Use grids for collections of works and projects, with card proportions chosen for the content.
- Keep section transitions clear through spacing, alignment, subtle separators, or background changes.
- Avoid repetitive rows of identical cards when a more suitable gallery or featured layout exists.
- Keep navigation clear and secondary to the content.

### Responsive behavior

- Desktop: use the available width for strong composition and larger artwork.
- Tablet: reduce columns and adjust text/artwork balance before elements become cramped.
- Mobile: prioritize readable content, touch-friendly controls, and artwork that remains legible; stack or recompose layouts intentionally.
- Prevent horizontal overflow at all supported widths.
- Respect reduced-motion preferences.

Exact breakpoints and spacing values should be established when the implementation is created; do not invent a complex token scale prematurely.

## 7. Content and information architecture

The website is a creator portfolio. Keep the main experience focused on:

- **Home:** a concise introduction, selected work, creative focus, featured projects, about, and a clear contact action.
- **Works:** visual portfolio entries, especially Minecraft renders and other creative output.
- **Projects:** tools, mods, applications, and technical experiments.
- **Support:** a clear way to support the creator, separate from product orders or customer service.
- **Links:** a useful destination for external profiles and platforms; it does not need to be a primary navigation item.

Do not imply that unfinished features, products, services, or integrations are already available. Use real work where possible and clearly distinguish placeholders from published content.

## 8. Components and interaction style

- Use the repository's reusable components when they are available in the working environment; do not recreate an existing component just to bypass its API.
- Treat component styles as the source of truth for component appearance. Page styles should control composition and layout, not silently replace the component's visual design.
- Keep variants explicit and owned by the component that defines them.
- Interactive elements need visible hover, focus, active, disabled, and loading states where applicable.
- Use semantic HTML and keyboard-accessible controls.
- Make navigation and calls to action visually clear without turning every link into a prominent button.
- Avoid excessive corner rounding; use radii consistently and purposefully.
- Avoid glassmorphism as a default surface treatment.

The component collection previously stored in this repository has been removed at the owner's request. Its local downloaded copy may be used only when it is available in the current development environment; do not assume it exists in this repository.

## 9. Motion and effects

- Motion should clarify hierarchy, state changes, or transitions — not decorate every element.
- Prefer short, subtle transitions for controls and small interface changes.
- Reserve larger cinematic motion for a specific storytelling moment.
- Avoid scroll hijacking, constant looping animations, parallax-heavy layouts, and motion that delays access to content.
- Support `prefers-reduced-motion`.
- Do not use glow or blur to compensate for weak contrast or hierarchy.

## 10. Asset direction

Existing assets are stored in:
- `assets/images/`
- `assets/icons/`

Inspect each asset before assigning it a role. Filenames are hints, not proof of intended usage.

Asset rules:
- Prefer original creator artwork over stock imagery or generic illustrations.
- Preserve image aspect ratio and avoid destructive cropping.
- Use appropriately sized, compressed formats for the web.
- Provide meaningful alternative text for informative images; use empty alt text for purely decorative images.
- Use existing SVG icons when they fit; do not redraw an existing brand mark.
- The crown is the primary brand symbol. The creator's Minecraft character can support recognition, but should not replace the work as the main focus.

## 11. Avoid

- Generic SaaS or agency templates.
- Purple gradients and generic blue-purple glow.
- Glass cards everywhere, excessive blur, and excessive rounded corners.
- Decorative blobs, random floating shapes, and meaningless icon grids.
- Overloaded sections, dense card walls, and repeated identical layouts.
- Unnecessary animation or heavy visual effects.
- Forcing one color grade or lighting style onto every artwork.
- Making the site look like a company or agency rather than an individual creator's portfolio.

## 12. Design acceptance checklist

Before considering a page visually ready, verify:

- [ ] The page clearly represents a personal creator portfolio.
- [ ] The visual hierarchy makes the work easy to discover and view.
- [ ] The palette, typography, spacing, and surfaces are consistent.
- [ ] Blue is used as a controlled accent, not forced onto every visual.
- [ ] Components retain their own styles and documented variants.
- [ ] Desktop, tablet, and mobile layouts are intentionally composed.
- [ ] Keyboard focus, contrast, and reduced-motion behavior are considered.
- [ ] Images are optimized and have appropriate alternative text.
- [ ] The design avoids the listed generic patterns.
- [ ] The page has been visually checked in a browser at representative viewport sizes.

---

This document defines visual direction. `ROADMAP.md` remains the source of truth for implementation stages and technical progress.
