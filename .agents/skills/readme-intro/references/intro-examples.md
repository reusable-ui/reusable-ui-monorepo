# README Intro Examples

Curated reference examples showing how the opening line (from `package-description`), mechanics/styling-boundary paragraph(s), and `With <package>, you can:` list look in practice.

## Variant Bases & Helpers

### `switch-variant` (Flag Gates & Numeric Factor Examples)

```md
# @reusable-ui/switch-variant 📦

**switch-variant** creates switch-based variants for driving boolean-like flag variables and a numeric factor variable.

It provides a reactive CSS helper (`usingSwitchVariant`) that exposes CSS variables signaling active variant states — powering `*-variant` packages across the ecosystem (such as `orientation-variant`, `mild-variant`, and `outlined-variant`).
Downstream features and styles can then consume either flag gates or numeric factors (`0` or `1`) to drive target CSS properties (e.g., via algebraic formulas like `opacity: calc(100% * var(--factor));`).

With **switch-variant**, you can:

- **Reduce boilerplate** when defining prop-driven, mutually exclusive variants.
- **Drive discrete conditional styles** via boolean-like variable gates (e.g., `opacity: var(--gate) 100%;`, `color: var(--gate) red;`).
- **Drive discrete algebraic styles** via binary numeric factors (`0` or `1`) in CSS formulas (e.g., `opacity: calc(100% * var(--factor));`, `color: oklch(... * var(--factor));`).
```

---

## Variant Implementations

### `orientation-variant` (Standard Boolean Flags + Factor)

```md
# @reusable-ui/orientation-variant 📦

**orientation-variant** varies component appearance by horizontal or vertical orientation.

It resolves `inline` (horizontal) and `block` (vertical) orientation and exposes CSS variables (`--isOrientationInline`, `--isOrientationBlock`, `--orientationFactor`) for conditional styling.
It does not implement visual styling itself — styling authors and downstream features consume these variables to drive conditional layout and visual rules.

With **orientation-variant**, you can:

- **Build orientation-aware components** such as dropdowns, lists, cards, tooltips, and layout-adaptive UI elements.
- **Support flexible `orientation` prop modes** including `inline`, `block`, or `inherit` / `invert` relative to the parent.
- **Drive conditional styles** using boolean-like flag gates or a numeric factor formula.
```

### `size-variant` (Irregular: Config Variable Overrides)

```md
# @reusable-ui/size-variant 📦

**size-variant** varies component appearance by size options (`sm`, `md`, `lg`, or custom sizes).

It resolves the active size and overrides base CSS configuration variables with size-specific suffixed counterparts (e.g., overriding `--fontSize` or `--rounded` with `--fontSizeSm` or `--roundedSm`).
It does not implement visual styling itself — styling authors and downstream features consume the overridden configuration variables to drive scalable layout and visual rules.

With **size-variant**, you can:

- **Build scalable components** such as buttons, cards, badges, input fields, and scalable UI elements.
- **Support flexible `size` prop options** including size tokens (`sm`, `md`, `lg`, or custom tokens) and parent inheritance (`inherit`).
- **Drive size-aware styles** using CSS selectors, conditional rule helpers, and size-mapped configuration variables.
```

### `stripped-variant` (Irregular: Flags Only, No Factor, Custom Tokens)

```md
# @reusable-ui/stripped-variant 📦

**stripped-variant** varies component appearance for seamless embedding (frameless, minimal layout) within parent layouts.

It resolves stripped state and exposes CSS variables (`--isStripped`, `--notStripped`) for conditional styling.
It does not implement visual styling itself — styling authors and downstream features consume these variables to drive conditional framing and layout rules.

With **stripped-variant**, you can:

- **Build seamlessly embedded components** such as lists, cards, tables, and frameless layout elements.
- **Support flexible `stripped` prop modes** including boolean states (`true` / `false`), or custom string tokens (`'flat'`, `'flush'`, `'joined'`, etc.).
- **Drive conditional styles** using boolean-like flag gates, CSS selectors, and conditional rule helpers.
```

---

## State Packages

### `disabled-state` (Standard State Flow)

```md
# @reusable-ui/disabled-state 📦

**disabled-state** allows components to become disabled to signal that interaction is unavailable.

It tracks disabled state and exposes CSS variables (`--isEnabled`, `--isDisabled`, `--disabledFactor`) for conditional styling and animation.
It does not implement visual styling or animation itself — styling authors and downstream features consume these variables to drive conditional disabled appearance and supporting transitions.

With **disabled-state**, you can:

- **Signal unavailable interaction** clearly on buttons, inputs, toggles, and form controls with supporting transition animations.
- **Propagate or override disabled state** cleanly across component hierarchies with context cascading and controlled prop.
- **Drive conditional styles** using boolean-like flag gates or a numeric factor formula.
```

### `drag-state` (Irregular: External Dependency + Pointer Offsets)

```md
# @reusable-ui/drag-state 📦

**drag-state** allows components to enter a drag state to show that the element is actively being moved or repositioned.

It tracks drag state and pointer position, exposing CSS variables (`--isDragged`, `--isDropped`, `--dragOffsetX`, `--dragOffsetY`, and `--dragFactor`) for conditional styling and providing pointer position during dragging.
It does not implement visual styling or animation itself — styling authors and downstream features consume these variables to make the element follow the pointer position with supporting transitions.

**drag-state** does not directly track drag intent on its own and depends on **press-state** (or an equivalent source) providing `computedDrag` to drive drag state and pointer position tracking.

With **drag-state**, you can:

- **Signal active dragging** clearly on pick items, thumb buttons, grip handles, and draggable controls with supporting transition animations.
- **Support flexible `dragged` prop modes** with explicit control (`true` / `false`), or let the system manage drag (`'auto'`) using external `computedDrag` backed by `press-state`.
- **Drive conditional styles** using boolean-like flag gates, a numeric factor formula, or pointer position variables.
```

### `sort-state` (Irregular: Extra Context Paragraphs + Two Bullets)

```md
# @reusable-ui/sort-state 📦

**sort-state** allows component items to reorder smoothly to give users clear visual confirmation of sorting.

It makes sorting transitions feel visible and intuitive by animating items from their original unsorted positions into their new sorted order, rather than reordering them abruptly with no feedback.

Without sort-state, updating items directly (e.g., `setItems(items.toSorted(...))`) reorders items immediately without showing *how* items moved.  
With sort-state, item positions are snapshotted before and after the sort, and each item smoothly animates into place — clearly conveying what changed.

It tracks sorting state and exposes CSS variables (`--sortItemOffsetX`, `--sortItemOffsetY`, `--sortFactor`) to drive item offset transitions.
It does not implement visual animation itself — styling authors and downstream features consume these variables to animate items from their previous positions into their new sorted order.

With **sort-state**, you can:

- **Animate sorting transitions smoothly** in lists, galleries, grids, and other sortable components.
- **Follow a declarative sorting workflow** using staged data, commit, and clear callbacks.
```
