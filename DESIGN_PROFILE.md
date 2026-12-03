# Filament Studio UI design profile

Baseline: ELT Group Global UI Design System v1.0.0 (2026-12-03).

- Platform: dependency-free Web / PWA, existing five destinations and contextual dialogs.
- Framework: existing complete product navigation with lightweight CSS-variable implementation.
- Density: editorial overview, compact inventory and statistics, technical material reference.
- Palette: existing muted sage, warm neutral surfaces, separate light/dark semantic roles.
- Typography: system UI with CJK fallbacks; tabular numeric data.
- Shape: 8/12/16/20/24px, capsules reserved for status/progress and selected mobile icons.
- Icons: existing consistent outlined SVGs; spool logo redrawn as SVG from the existing mark.
- Navigation: desktop sidebar, tablet rail, mobile bottom navigation; routes unchanged.
- Appearance: system by default, local-only manual light/dark setting alongside language.
- Localization: existing zh-CN/en/ja catalogs retained; only new appearance labels translated.
- Version: 0.1.2 remains unchanged. Service-worker cache revision is UI-only.
- Accessibility: native controls, labeled dialog, keyboard focus, reduced motion, 44px touch target aim.
- Scope: no inventory, guide data, account, API, sync, import/export, routing, or deployment redesign.

## Verification gate

Source-level changes only; check existing CI, then compare screenshots for home, inventory,
locations, statistics, settings, material guide and all dialogs at phone/tablet/desktop widths,
in all existing languages and both themes. Check keyboard focus, zoom, offline PWA upgrade,
camera and import flows with non-production test data before merging. Swedish translation
and expanded About content are outside the requested UI-only scope. No claim of WCAG
conformance or completed browser verification is made.
