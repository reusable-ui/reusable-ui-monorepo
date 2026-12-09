// Reusable-ui configs:
// - Provides shared global configuration tokens across all UI components for consistent theming.
// - Exposes configured values via CSS variables for component styling consumption.
// - Exposes object modeling and helper APIs to perform CRUD operations on the underlying configuration variables from JavaScript code.
// - Acts as the single source of truth and must be installed as peer dependencies.
/*peer*/ export * from '@reusable-ui/color-config'              // Configures the theme color system (color palettes and shades) across all UI components.
/*peer*/ export * from '@reusable-ui/border-config'             // Configures border strokes (thickness, styling, and colors) across all UI components.
/*peer*/ export * from '@reusable-ui/radius-config'             // Configures corner rounding (border radii) across all UI components.
/*peer*/ export * from '@reusable-ui/spacing-config'            // Configures the spacing system (margins, paddings, and gaps) across all UI components.
/*peer*/ export * from '@reusable-ui/breakpoint-config'         // Configures the breakpoint system (responsive layouts) across all UI components.
/*peer*/ export * from '@reusable-ui/typo-config'               // Configures the typography system (font sizes, font families, font weights, line heights, and text wrapping rules) across all UI components.



// Reusable-ui utilities:
// - Provides common utilities for building any UI components.
export * from '@reusable-ui/strict-props'                       // Prevents forgotten or foreign props from leaking into base components and identifies them as errors at development/compile time.
export * from '@reusable-ui/numbers'                            // Handles numeric precision, decimal formatting, and clamping.
export * from '@reusable-ui/nodes'                              // Manages React nodes, fragments, forward refs, and nested structures.
export * from '@reusable-ui/resets'                             // Resets default browser styles, ensuring a clean and customizable foundation for UI design.
export * from '@reusable-ui/runtime-checks'                     // Determines whether JavaScript is running on the client-side or server-side, including JSDOM environments.
export * from '@reusable-ui/isomorphics'                        // Provides isomorphic (universal) polyfilled React hooks designed to work seamlessly across both client and server environments.
export * from '@reusable-ui/lifecycles'                         // Manages component lifecycles, ensuring stable effects, and optimizing state updates.
export * from '@reusable-ui/callbacks'                          // Manages stable callbacks and event handlers.
export * from '@reusable-ui/styles'                             // Merges styles and class names.
export * from '@reusable-ui/references'                         // Merges React refs.
export * from '@reusable-ui/directionality'                     // Handles directionality (RTL/LTR) in UI components.
export * from '@reusable-ui/timers'                             // Provides timing utilities for UI components.
export * from '@reusable-ui/controllable'                       // Provides control strategies for sharing values and updates between components and their parents — controlled, uncontrolled, and controllable (hybrid).
export * from '@reusable-ui/events'                             // Generates synthetic events from underlying native events.
export * from '@reusable-ui/semantics'                          // Resolves semantic tag and role from component's props.



// Reusable-ui variants:
// - Provides common variation of component's appearances.
// - Does not change the semantic state, just for styling purpose.
// - Exposes the toggled variant state via css factor variables (numeric 0 ↔ 1).
// - Does not drive visual styling, just expose the toggled variant state.
//   The "Reusable-ui features" consumes the factors and drive the appropriate colors.

// Variant resolvers:
// - Not directly ready-to-use to be implemented in components.
export * from '@reusable-ui/effective-variant'                  // Resolves effective variant values from component props — with optional contextual inheritance and inversion.

// Variant bases:
// - Not directly ready-to-use to be implemented in components.
// - Used for creating any variant implementations with minimal code.
export * from '@reusable-ui/switch-variant'                     // Creates switch-based variants for driving boolean-like flag variables and a numeric factor variable.
export * from '@reusable-ui/config-variant'                     // Creates config-driven variants that override base CSS configuration variables with variant-specific counterparts.

// Variant implementations:
// - Ready-to-use to be implemented in components.
// - Requires to be installed as peer dependencies as these variants act as single source of truth and may contain React Context for inheritance mechanism.
/*peer*/ export * from '@reusable-ui/orientation-variant'       // Varies component appearance by horizontal or vertical orientation.
/*peer*/ export * from '@reusable-ui/flow-direction-variant'    // Varies component appearance by flow direction toward the start or end edge.
/*peer*/ export * from '@reusable-ui/size-variant'              // Varies component appearance by size options (sm, md, lg, or custom sizes).
/*peer*/ export * from '@reusable-ui/theme-variant'             // Varies component appearance by theme color options (primary, secondary, success, warning, danger, etc.).
/*peer*/ export * from '@reusable-ui/emphasized-variant'        // Varies component appearance by visual emphasis.
/*peer*/ export * from '@reusable-ui/mild-variant'              // Varies component appearance by mild mode (reading-friendly presentation).
/*peer*/ export * from '@reusable-ui/outlined-variant'          // Varies component appearance by outlined mode (backgroundless, sharp border presentation).
/*peer*/ export * from '@reusable-ui/stripped-variant'          // Varies component appearance for seamless embedding (frameless, minimal layout) within parent layouts.



// Reusable-ui features:
// - A set of visual properties (css properties) that their values
//   are managed by this framework based on configurations,
//   selected variants, and active states.
// - Consumes the toggled variant states of their exposed css factor variables (numeric 0 ↔ 1).
// - The styling authors should not assign the values directly (except for very specific reason).
//   The framework provides css variables to be applied (driven by one/more variant's/state's css variables and config's css variables).
// - For example: theme='danger' mild={true} disabled={true} → produces grayed pink background by:
//   - theme='danger' → gives red color.
//   - mild={true} → desaturate the color.
//   - disabled={true} → grays out the color.

// Simple features:
// - Resoves from configs, variants, and exposed override variables:
export * from '@reusable-ui/background-feature'                 // Resolves the appropriate background color based on the currently active variants — including theme, emphasize, mild, outlined, and stripped.
export * from '@reusable-ui/foreground-feature'                 // Resolves the appropriate foreground color based on the currently active variants — including theme, mild, and outlined.
export * from '@reusable-ui/decoration-feature'                 // Resolves the appropriate decoration color (icons, graphics color) based on the currently active variants — including theme, mild, and outlined.
export * from '@reusable-ui/border-feature'                     // Resolves the appropriate border color, geometry, and radius based on the currently active variants — including theme, mild, outlined, and stripped.
export * from '@reusable-ui/ring-feature'                       // Resolves the appropriate ring color (focus indicator) based on the currently active theme variant.
export * from '@reusable-ui/padding-feature'                    // Resolves the appropriate padding values based on active stripped mode and framework-level overrides.

// Registry-based features:
// - Resolves from registered animations, filters, transforms, box-shadows.
// - Contains registry to hold the registered items.
// - Requires to be installed as peer dependencies as these registries act as single source of truth.
/*peer*/ export * from '@reusable-ui/animation-feature'         // Composes a unified animation stack from custom and registered state packages.
/*peer*/ export * from '@reusable-ui/filter-feature'            // Composes a unified filter stack from custom and registered state packages.
/*peer*/ export * from '@reusable-ui/transform-feature'         // Composes a unified transform stack from custom and registered state packages.
/*peer*/ export * from '@reusable-ui/box-shadow-feature'        // Composes a unified box shadow stack from custom and registered state packages.



// Reusable-ui states:
// - Tracks semantic component conditions.
// - Do change the semantic state, reflecting the currently happened components.
// - Exposes the animation progression state via css factor variables (numeric 0 ↔ 1).
// - Does not drive visual styling, just expose the animation progression state.
//   The "Reusable-ui effects" define the animation to run and consumes the factors (animation progress)
//   for driving the appropriate visual effects (e.g, an opacity driven by the factor).

// State resolvers:
// - Not directly ready-to-use to be implemented in components.
export * from '@reusable-ui/effective-state'                    // Resolves effective state values from component props — with optional behaviors like range clamping, contextual cascading, and external observation.
export * from '@reusable-ui/observer-state'                     // Observes live conditions (such as DOM events or external signals) and reactively emits state updates.

// State bases:
// - Not directly ready-to-use to be implemented in components.
// - Used for creating any state implementations with minimal code.

// Animation state bases:
export * from '@reusable-ui/animation-state'                    // Tracks animation lifecycle phases (started, running, ended, canceled) to coordinate state progression.

// Status & activity state bases:
export * from '@reusable-ui/ephemeral-state'                    // Creates one-shot notification states for brief events or completions (e.g., saved, copied, deleted).
export * from '@reusable-ui/activity-state'                     // Creates ongoing states while an operation or condition remains in progress (e.g., saving, downloading, processing).

// Transition state bases:
export * from '@reusable-ui/transition-state'                   // Creates discrete transition states that track value changes between distinct modes or statuses.
export * from '@reusable-ui/feedback-state'                     // Creates system-driven feedback states that reflect external or system condition updates (e.g., offline → online, enabled → disabled).
export * from '@reusable-ui/interaction-state'                  // Creates user-driven interaction states that respond to direct user intent to change (e.g., unselected → selected, collapsed → expanded).

// State implementations:
// - Ready-to-use to be implemented in components.
// - Requires to be installed as peer dependencies as these states act as single source of truth and may contain React Context for inheritance mechanism.
// - Helping users understand what's happening on the component (user-aided state).
/*peer*/ export * from '@reusable-ui/sort-state'                // Allows components to reorder items smoothly to give users clear visual confirmation of sorting.
/*peer*/ export * from '@reusable-ui/excited-state'             // Allows components to enter an excited state to draw user attention.
/*peer*/ export * from '@reusable-ui/disabled-state'            // Allows components to become disabled to show that interaction is unavailable.
/*peer*/ export * from '@reusable-ui/read-only-state'           // Allows components to enter read-only mode to show that content cannot be edited.
/*peer*/ export * from '@reusable-ui/focus-state'               // Allows components to become focused to show which element is currently targeted for interaction.
/*peer*/ export * from '@reusable-ui/hover-state'               // Allows components to enter a hovered state to signal interactivity and distinguish them from static content.
/*peer*/ export * from '@reusable-ui/press-state'               // Allows components to enter a pressed state to give visual confirmation of a user action.
/*peer*/ export * from '@reusable-ui/validity-state'            // Allows components to enter a valid or invalid state to show whether user input or selection is valid or invalid.
/*peer*/ export * from '@reusable-ui/drag-state'                // Allows components to enter a drag state to show that the element is actively being moved or repositioned.
/*peer*/ export * from '@reusable-ui/active-state'              // Allows components to enter an active state to show that the element is currently engaged.
/*peer*/ export * from '@reusable-ui/collapse-state'            // Allows components to collapse into a compact form to save space cleanly.
/*peer*/ export * from '@reusable-ui/view-state'                // Allows components to switch between views for in-component navigation.



// Reusable-ui effects:
// - Provides default visual effects and styling reflecting the component states.
// - Do not alter the semantic state, as it already handled by the corresponding state packages.
// - Consumes the progression state of their exposed css factor variables (numeric 0 ↔ 1).
//   to smoothly drive the configured effects (e.g, a saturation driven by the factor).

// Effect interpolations:
// - Not directly ready-to-use to be implemented in components.
export * from '@reusable-ui/filter-effect'                      // Applies the configured CSS-filter values proportional to the given active factor (0 → unapplied, 0.5 → partially applied, 1 → fully applied).

// Effect implementations:
// - Ready-to-use to be implemented in components.
export * from '@reusable-ui/sort-effect'                        // Animates items into their new sorted order to make components visually rearranged during sorting.
export * from '@reusable-ui/excited-effect'                     // Blinks the component surface by zooming in and flashing color to make components visually highlighted when excited. Base: filter-effect.
export * from '@reusable-ui/disabled-effect'                    // De-emphasizes the entire component surface to make components visually muted when disabled. Base: filter-effect.
export * from '@reusable-ui/focus-effect'                       // Highlights components with a ring indicator to make components visually distinct and signaling readiness for interaction.
export * from '@reusable-ui/hover-effect'                       // Signals interactivity to make components visually responsive and clearly distinguishable from static content. Base: filter-effect.
export * from '@reusable-ui/press-effect'                       // Acknowledges user input to make components visually confirming command when pressed (clicked). Base: filter-effect.
export * from '@reusable-ui/validity-effect'                    // Switches component's theme colors to success/danger to make components visually verified when valid/invalid.
export * from '@reusable-ui/drag-effect'                        // Follows the cursor movement to make components visually carried and repositioned while being dragged. Base: filter-effect.
export * from '@reusable-ui/active-effect'                      // Emphasizes theme colors to make components visually stand out when active. Base: filter-effect.
export * from '@reusable-ui/collapse-effect'                    // Slides-down/up the entire component surface to make components visually revealed or hidden as they expand or collapse.
export * from '@reusable-ui/view-effect'                        // Slides between views to make components visually transitioned to the next view or step.



// Reusable-ui layouts:
export * from '@reusable-ui/stacked-layout'                     // Stacks multiple components into a unified container. Makes individual sub-elements visually appear as a single composite component.



// Reusable-ui interactions:
/*peer*/ export * from '@reusable-ui/drag-drop-interaction'     // Orchestrates the transaction logic for building rich drag-and-drop workflows. Enabling cross-component interactions with data exchange, live UX feedback, and reliable commit events.
export * from '@reusable-ui/focus-interaction'                  // Enhances native keyboard navigation and focus management with robust utilities such as focus traps and cyclic wrap-around navigation.



// Reusable-ui routes:
export * from '@reusable-ui/link-compat'                        // Transforms nested <Link> structures into clean, anchorless interactive elements.
// export * from '@reusable-ui/next-link-compat'                // A Next.js-compatible <Link> alternative with anchorless support and improved semantic navigation.
// export * from '@reusable-ui/router-link-compat'              // A React Router-compatible <Link> and <NavLink> alternative with anchorless support and improved semantic navigation.
export * from '@reusable-ui/links'                              // Enhances clickable elements (e.g. buttons, menu items) with soft-navigation capability, — whether a <Link> component is present.
export * from '@reusable-ui/navigations'                        // Navigates between pages and determines current page location.
