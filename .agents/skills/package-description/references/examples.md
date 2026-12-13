# Approved Description Examples by Package Family

## `*-config`
- `Configures the theme color system (color palettes and shades) across all UI components.`
- `Configures border strokes (thickness, styling, and colors) across all UI components.`
- `Configures corner rounding (border radii) across all UI components.`
- `Configures the spacing system (margins, paddings, and gaps) across all UI components.`
- `Configures the breakpoint system (responsive layouts) across all UI components.`
- `Configures the typography system (font sizes, font families, font weights, line heights, and text wrapping rules) across all UI components.`

## `*-variant`
### Bases & Resolvers
- `Resolves effective variant values from component props — with optional contextual inheritance and inversion.`
- `Creates switch-based variants for driving boolean-like flag variables and a numeric factor variable.`
- `Creates config-driven variants that override base CSS configuration variables with variant-specific counterparts.`

### Implementations
- `Varies component appearance by horizontal or vertical orientation.`
- `Varies component appearance by flow direction toward the start or end edge.`
- `Varies component appearance by size options (sm, md, lg, or custom sizes).`
- `Varies component appearance by theme color options (primary, secondary, success, warning, danger, etc.).`
- `Varies component appearance by visual emphasis.`
- `Varies component appearance by mild mode (reading-friendly presentation).`
- `Varies component appearance by outlined mode (backgroundless, sharp border presentation).`
- `Varies component appearance for seamless embedding (frameless, minimal layout) within parent layouts.`

## `*-feature`
### Simple / Value Features
- `Resolves the appropriate background color based on the currently active variants — including theme, emphasize, mild, outlined, and stripped.`
- `Resolves the appropriate foreground color based on the currently active variants — including theme, mild, and outlined.`
- `Resolves the appropriate decoration color (icons, graphics color) based on the currently active variants — including theme, mild, and outlined.`
- `Resolves the appropriate border color, geometry, and radius based on the currently active variants — including theme, mild, outlined, and stripped.`
- `Resolves the appropriate ring color (focus indicator) based on the currently active theme variant.`
- `Resolves the appropriate padding values based on active stripped mode and framework-level overrides.`

### Stack / Registry Features
- `Composes a unified animation stack from custom and registered state packages.`
- `Composes a unified filter stack from custom and registered state packages.`
- `Composes a unified transform stack from custom and registered state packages.`
- `Composes a unified box shadow stack from custom and registered state packages.`

## `*-state`
### Bases, Factories & Observers
- `Resolves effective state values from component props — with optional range clamping, contextual cascading, and external observation.`
- `Observes live DOM or external conditions and reactively emits state updates — with controlled-mode and restriction handling.`
- `Tracks animation lifecycle phases (started, running, ended, canceled) to coordinate state progression.`
- `Creates one-shot notification states for brief events or completions (e.g., saved, copied, deleted).`
- `Creates ongoing states while an operation or condition remains in progress (e.g., saving, downloading, processing).`
- `Creates discrete transition states that track value changes between distinct modes or statuses.`
- `Creates system-driven feedback states that reflect external or system condition updates (e.g., offline → online, enabled → disabled).`
- `Creates user-driven interaction states that respond to direct user intent to change (e.g., unselected → selected, collapsed → expanded).`

### Concrete States
- `Allows component items to reorder smoothly to give users clear visual confirmation of sorting.`
- `Allows components to enter an excited state to draw user attention.`
- `Allows components to become disabled to signal that interaction is unavailable.`
- `Allows components to enter read-only mode to signal that content cannot be edited.`
- `Allows components to become focused to show which element is currently targeted for interaction.`
- `Allows components to enter a hovered state to signal interactivity and distinguish them from static content.`
- `Allows components to enter a pressed state to give visual confirmation of a user action.`
- `Allows components to enter a valid or invalid state to show whether user input or selection is valid or invalid.`
- `Allows components to enter a drag state to show that the element is actively being moved or repositioned.`
- `Allows components to enter an active state to show that the element is currently engaged.`
- `Allows components to collapse into a compact form to save space cleanly.`
- `Allows components to switch between views for in-component navigation and stepped flows.`

## `*-effect`
### Bases / Factor Appliers
- `Applies configured CSS filter values proportionally to the given active factor (0 → unapplied, 0.5 → partially applied, 1 → fully applied), smoothly animating as the factor progresses.`

### Implementations
- `Styles and animates item reordering smoothly to give users clear visual confirmation of sorting.`
- `Styles and animates components to draw user attention with lively visual emphasis.`
- `Styles and animates disabled components to show that interaction is unavailable.`
- `Styles and animates focused components to show which element is currently targeted for interaction.`
- `Styles and animates hovered components to signal interactivity and distinguish them from static content.`
- `Styles and animates pressed components to give visual confirmation of a user action.`
- `Styles and animates editable components to show whether user input or selection is valid or invalid.`
- `Styles and animates dragged components to show that the element is actively being moved or repositioned.`
- `Styles and animates active components to show that the element is currently engaged.`
- `Styles and animates collapsed components to save space cleanly.`
- `Styles and animates view transitions to support clear in-component navigation.`
