# Agent Instructions

## Project scope
- This repository is the foundation for the AzkiVIP personal portfolio website.
- Read `README.md`, `ROADMAP.md`, and `DESIGN.md` before making structural or visual changes.
- `ROADMAP.md` owns implementation stages and progress; `DESIGN.md` owns visual direction.
- Do not present AzkiVIP as an agency or company.

## Current repository state
- Keep existing `assets/images/` and `assets/icons/` intact unless the task explicitly changes them.
- The former `components/` directory was intentionally removed; do not assume its files or loader exist here.
- There is currently no page entry point, application source, package manifest, build script, or test suite. Inspect the repository before choosing commands or architecture.

## Implementation constraints
- Follow the framework-free HTML, CSS, and Vanilla JavaScript direction in `ROADMAP.md` unless the owner explicitly changes it.
- Keep runtime dependencies minimal; do not add a framework or library without explaining the concrete need.
- Reuse the owner's downloaded components only when they are actually present in the working environment; preserve their APIs and styles.
- Keep page composition separate from reusable component styling. Do not override component internals with page-level CSS.
- Do not add backend, commerce, payment, account, or download-entitlement behavior unless the relevant roadmap scope is approved.

## Design and quality
- Follow `DESIGN.md`; inspect existing assets instead of guessing their intended role.
- Prioritize responsive composition, accessibility, image performance, and reduced-motion support.
- Do not claim visual or functional verification unless the relevant browser checks or tests were actually run.
- Verify changed paths and commands against the repository before documenting or invoking them.
