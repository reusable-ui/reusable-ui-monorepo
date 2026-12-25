# Phrasing Patterns by Package Family

## `*-config`
- **Pattern**: `Configures <system/tokens> across all UI components.` (optionally noting key dimensions in parentheses).

## `*-variant`
- **Bases / resolvers**: Typically `Resolves effective variant values ...` or `Applies the selected variant option by <switching / overriding / other-method> ...`.
- **Implementations**: Typically `Varies component appearance by <dimension or mode> ...` or `Varies component appearance for <purpose> ...`.

## `*-feature`
- **Simple / value features**: Typically `Resolves the appropriate <property/values> ...` (noting relevant variants/states/overrides).
- **Stack / registry features**: Typically `Composes a unified <effect> stack from custom and registered state packages.`

## `*-state`
- **Bases / factories / observers**: Typically `Resolves ...`, `Observes ...`, `Animates ...`, `Signals ...`, `Switches ...`, or `Tracks ...`.
- **Concrete states**: Typically `Allows components to <become / enter / switch / collapse ...> to <purpose/visual signal>.` (or `Allows component items to ...` when scoped to items).

## `*-effect`
- **Bases / factor appliers**: Typically `Applies <configured CSS/effect values> ...` (such as factor-driven or proportional application).
- **Implementations**: Typically `Styles and animates <components/items/transitions> ... to <purpose/visual signal>.` (often pairing directly with a corresponding `*-state` package).

## Other / Utility / Core / Layout (Fallback)
When a package does not belong to one of the five families above:
- **General pattern**: `Provides/Enables <utilities/helpers/primitives/structures> to <purpose or benefit>.` or `<verb> <capability> to <purpose or benefit>.`
- **Examples**:
  - `Provides low-level utilities to validate props, handle directionality, and simplify CSS-in-JS authoring.`
  - `Provides layout primitives to arrange UI elements and interactions cleanly.`

## Formatting Pairing
- **`package.json` `"description"`**:
  `Allows components to become disabled to signal that interaction is unavailable.`
- **`README.md` opening sentence**:
  `**@reusable-ui/disabled-state** allows components to become disabled to signal that interaction is unavailable.`
