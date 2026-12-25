# README Intro Patterns & Irregularities

## Intro Template

```md
# @reusable-ui/<package-name> 📦

**<package-name>** <one-line-description>.

<!-- Optional contrast beat -->
It <what-it-does>, rather than <what-it-was-or-abrupt-alternative>.

<!-- Optional pain/solution beat -->
Without <package-name>, <painful-manual-wiring>.  
With <package-name>, <concise-coordinated-outcome> or <coordinated-setup-via-definition-and-inputs>.

<!-- Role-specific wiring & boundary summary (pick or adapt the closest shape) -->
[resolver]
It provides <hooks-or-helpers> — powering `<family>` packages across the ecosystem.

[base-state]
From <trigger-or-input>, it drives <state-outputs-and-classname>.  
It also exposes CSS variables — <flags-factors-or-animations> — for <styling-or-motion>.
[or]
It tracks <primary-state-or-intent> alongside <active-or-secondary-state> to <coordination-goal>.  
[optional] It does not <execute-animations-or-render> itself — <consumers> react to <outputs> to <decide-behavior>.  
[optional] `<package-name>` also provides `<usingXxxState>()` for <mapping-rules-and-transient-factors>.

[implementation-variant]
It resolves <value-or-mode> and exposes CSS variables (<vars>) for <conditional-styling-or-animation>.  
[optional] It does not implement visual styling or animation itself — <consumers> consume <outputs> to <purpose>.

[implementation-state]
It tracks <state-or-intent> and exposes CSS variables (<vars>) for <conditional-styling-or-animation>.  
[optional] It does not implement visual styling or animation itself — <consumers> consume <outputs> to <purpose>.

With **<package-name>**, you can:

- **<Capability>:** <benefit or use cases>.
- **<Capability>:** <benefit or use cases>.

<!-- Optional domain/design sections (e.g., API comparison, selective rendering, workflow rationale) -->
```

> Treat this template as a preferred starting point, not a strict contract. Adapt, merge, or drop sections whenever a package's role or mechanics would otherwise feel forced (e.g., pure CSS bases without runtime state, or resolvers without styling boundaries).

## `*-variant` Packages
- **Variant bases / helpers (`effective-variant`, `switch-variant`, `config-variant`)**:
  - Focus on the helper/hook/resolver APIs and how they power downstream `*-variant` packages and expose flags, factors, or config overrides.
  - May show concrete CSS formula examples in prose or bullets (e.g., `switch-variant`'s flag gates and `0`/`1` numeric factors).
- **Variant implementations (`orientation-variant`, `size-variant`, `theme-variant`, `mild-variant`, `outlined-variant`, `stripped-variant`)**:
  - Follow the standard flow: opening line → resolution + exposed CSS variables + "does not implement visual styling itself" boundary → `With <package>, you can:`.
  - **Irregulars to watch**:
    - `size-variant`: Overrides base CSS config variables (e.g., `--fontSize`, `--rounded` with suffixed counterparts like `--fontSizeSm`, `--roundedSm`) rather than relying only on boolean flags.
    - `theme-variant`: Maps surface colors (`regular`, `mild`, `outlined`) across background, foreground, decoration, border, and ring to active theme shades, and emphasizes theme selectors in its bullets.
    - `stripped-variant`: Exposes flag variables (`--isStripped`, `--notStripped`) without a numeric factor, and supports boolean modes plus custom string tokens (`'flat'`, `'flush'`, `'joined'`, etc.).

## `*-state` Packages
- **Standard state flow**:
  - Opening line → `"It tracks <state> and exposes CSS variables (...) for conditional styling and animation. It does not implement visual styling or animation itself — styling authors and downstream features consume these variables to ..."` → `With <package>, you can:`.
- **Irregulars to watch**:
  - `sort-state`: Includes extra explanatory paragraphs contrasting abrupt array updates with before/after position snapshots and smooth item offsets (`--sortItemOffsetX`, `--sortItemOffsetY`, `--sortFactor`), with 2 focused bullets.
  - `excited-state`: Adds a paragraph explaining repeated/looped animation while excited (`--excitedFactor` cycling), with 2 focused bullets.
  - `focus-state`, `hover-state`, `press-state`, `validity-state`, `drag-state`: Support explicit values plus `'auto'` mode backed by internal/external `computed*` (and context cascading/validation in `validity-state`).
  - `drag-state`: Includes an explicit dependency paragraph noting it does not track drag intent on its own and depends on `press-state` (or an equivalent source) providing `computedDrag` along with pointer offset variables (`--dragOffsetX`, `--dragOffsetY`).
  - `active-state`, `collapse-state`, `view-state`: Use controlled/uncontrolled `dispatch*Change` and `on*Change` (plus `cascadeActive` in `active-state`, and multi-value `--viewIndex` / `--prevViewIndex` / transition & direction flags in `view-state`).
