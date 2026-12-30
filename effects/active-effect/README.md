# @reusable-ui/active-effect 📦

**active-effect** styles and animates active (or selected) components to highlight them.

It shifts mild and outlined variants toward their regular styling (plus filter effects where needed) — rather than abrupt state jumps or inconsistent visual changes.

Without active-effect, interpolating between variant colors for each component surface alongside filter effects takes complex `color-mix()` and `calc()` formulas and repetitive wiring.  
With active-effect, everything is coordinated out of the box through your `options` while `active-state` supplies `activeFactor` under the hood.

Following that `activeFactor` progression, it smoothly transitions `mild` and `outlined` variants toward regular styling, while applying your `options` to the filter effects (default: reducing brightness),
manipulating both component color surfaces and CSS `filter` under the hood.

With **active-effect**, you can:

- **Highlight active or selected controls** such as toggle buttons, active menus, selectable items, and toggleable components.
- **Tune the fallback filter effect** by overriding `brightness` or any filter effect options (or setting them to `null` / `0` / `1` to neutralize).
- **Integrate seamlessly** with `regular`, `mild`, and `outlined` variants alongside `filter-feature` to form a unified CSS `filter` stack.

## ✨ Features
✔ Variant-aware highlights — smoothly transitions `mild` and `outlined` variants toward `regular` styling across component color surfaces  
✔ Conditional filter effects — applies on `regular` variants and handles `activeFactor` overshoot (`> 1`) and undershoot (`< 0`) bumps across variants  
✔ Customizable filter effects — opt-in/opt-out for `opacity`, `invert`, `sepia`, `brightness`, `contrast`, `saturate`, `hueRotate`, `blur`, and `dropShadow`  
✔ Adapts brightness automatically across light and dark modes  
✔ Composes cleanly with the unified `filter` stack across state-driven effects  
✔ CSS-first reactivity — browser's CSS engine handles interpolation with zero JS runtime overhead  
✔ Powered by `@cssfn/core` — supports AOT for fast page loads and JIT for dynamic styling  

## 📦 Installation
Install **@reusable-ui/active-effect** via npm or yarn:

```sh
npm install @reusable-ui/active-effect
# or
yarn add @reusable-ui/active-effect
```

## 🧩 Exported CSS Hooks

### `usingActiveEffect(options?: CssActiveEffectOptions): CssActiveEffect`

Applies active-state effects that emphasize the current theme colors,
making components **visually stand out** when active.

Exposes strongly typed CSS variables for transitional effects.

Behavior:
- Regular variants: darken in light mode or lighten in dark mode.
- Mild/outlined variants: interpolate from variant colors to regular colors.

Smoothly transitions between active and inactive states by animating colors and/or filter effects.
Affects background, foreground, decoration, and border colors.

#### 💡 Usage Example

```ts
// Features:
import { usingAnimationFeature } from '@reusable-ui/animation-feature';
import { usingFilterFeature } from '@reusable-ui/filter-feature';

import { usingBackgroundFeature } from '@reusable-ui/background-feature';
// For simplicity, this example demonstrates only the background feature.
// Other color-specific features are also available:
// - foreground-feature (text colors)
// - decoration-feature (icons/graphics)
// - border-feature (border colors)

// States:
import { usingActiveState } from '@reusable-ui/active-state';

// Effects:
import { usingActiveEffect } from '@reusable-ui/active-effect';

// CSS-in-JS:
import { style, vars, keyframes } from '@cssfn/core';

export const activatableBoxStyle = () => {
    // Features:
    const {
        animationFeatureRule,
        animationFeatureVars: { animation },
    } = usingAnimationFeature();
    const {
        filterFeatureRule,
        filterFeatureVars: { filter },
    } = usingFilterFeature();
    const {
        backgroundFeatureRule,
        backgroundFeatureVars: { backg },
    } = usingBackgroundFeature();
    
    // States:
    
    // Active/inactive lifecycle:
    // - Exposes `activeFactor` (0 → 1) to represent transition progress
    // - Associates activating/deactivating animations to drive `activeFactor` smoothly
    const {
        activeStateRule,
        activeStateVars: { activeFactor },
    } = usingActiveState({
        activatingAnimation   : 'var(--box-activating)',
        deactivatingAnimation : 'var(--box-deactivating)',
    });
    
    // Active/inactive visual effect:
    // - Consumes `activeFactor` from active state
    // - Gradually adjusts brightness, contrast, and saturation based on transition progress
    // - Allows customization of how the "active" appearance should look
    const {
        activeEffectRule,
    } = usingActiveEffect({
        // Brightness:
        // Values `< 1` → darken  in light mode, lighten in dark mode
        // Values `> 1` → lighten in light mode, darken  in dark mode
        brightness : 0.5, // fairly darkening in light mode, fairly lightening in dark mode
        
        // Contrast:
        // Values `< 1` → softer contrast
        // Values `> 1` → stronger contrast
        contrast   : 1.1,  // slightly stronger contrast when active
        
        // Saturation:
        // Values `< 1` → muted colors
        // Values `> 1` → more vivid colors
        saturate   : 1.2,  // slightly more vibrant colors when active
    });
    
    return style({
        display  : 'grid',
        fontSize : '1rem',
        // Base styling for the component goes here.
        
        // Attach feature rules (animation, filter, background):
        ...animationFeatureRule(),
        ...filterFeatureRule(),
        ...backgroundFeatureRule(),
        
        // Attach active state rules (tracks active/inactive):
        ...activeStateRule(),
        
        // Attach active effect rules (visual emphasis when active):
        ...activeEffectRule(),
        
        // Define animations for activating/deactivating:
        
        // 🔼 Activating: smoothly interpolate activeFactor from 0 → 1
        ...vars({
            '--box-activating': [
                ['0.3s', 'ease-out', 'both', 'effect-activating'],
            ],
        }),
        ...keyframes('effect-activating', {
            from : { [activeFactor]: 0 },
            // '90%': { [activeFactor]: 1.2 }, // Optional overshoot for a "bump" effect
            to   : { [activeFactor]: 1 },
        }),
        
        // 🔽 Deactivating: smoothly interpolate activeFactor from 1 → 0
        ...vars({
            '--box-deactivating': [
                ['0.3s', 'ease-out', 'both', 'effect-deactivating'],
            ],
        }),
        ...keyframes('effect-deactivating', {
            from : { [activeFactor]: 1 },
            // '10%': { [activeFactor]: -0.2 }, // Optional undershoot for a "bounce back" effect
            to   : { [activeFactor]: 0 },
        }),
        
        // Example usage of composed variables:
        
        // Apply background layers (from background feature):
        background: backg, // background color + layered backgrounds
        // or use `backgroundColor: backgColor` if you only need the color
        
        // Other color-specific features follow the same usage pattern:
        // color: foregColor, // text color (foreground feature)
        // ...children('.icon', {
        //     backgroundColor: decorColor, // icon/graphic color (decoration feature)
        //     maskImage: 'url("/res/thumb-up.svg")',
        // }),
        // borderColor: borderColor, // border color (border feature)
        
        // Apply animations (from animation feature):
        animation,
        
        // Apply filters (from filter feature):
        filter,
    });
};
```

#### 🧠 How CSS Active Effect Works

The [`@reusable-ui/active-state`](https://www.npmjs.com/package/@reusable-ui/active-state) package drives the `activeFactor` CSS variable, reflecting how far a component has progressed from inactive to active.

`active-effect` consumes that factor to pick the right emphasis strategy for the component's current variant — prioritizing color interpolation when available, and falling back to CSS `filter` effects where colors alone can't go further.

##### 1. **Primary Effect: Variant-to-Regular Color Interpolation**

- Gradually shifts the **color shades** (background, foreground, decoration, and border color) from lighter variants (**mild** and **outlined**) toward the stronger **regular** variant using `color-mix()`.
- At `factor = 0` → original variant color.
- At `factor = 1` → stronger regular color.
- Between `0` and `1` → smooth interpolation.
- Skipped on **regular** variants (already at full strength, so no override is needed).

##### 2. **Secondary Effect: Filter Formula & Bump Handling**

- Gradually applies filter effects toward the configured targets (default: reducing brightness in light mode, or increasing it in dark mode).
- At `factor = 0` → no adjustment.
- At `factor = 1` → configured effects.
- Between `0` and `1` → smooth interpolation.
- **On regular variants (promoted to primary):** Driven directly by `activeFactor`, since color interpolation doesn't apply.
- **On mild / outlined variants (bump-only):** Neutral (`0`) between `0` and `1`, then kicks in on overshoot (`factor > 1`, over-emphasizing) or undershoot (`factor < 0`, under-emphasizing) where color interpolation alone can't express extra travel.

##### ✨ Key Idea

- **`active-state`** supplies the *progress factor* (`activeFactor`).
- **`active-effect`** shifts **mild/outlined** colors toward **regular** first, and uses **`filter`** to carry the transition on **regular** variants or during overshoot/undershoot bumps.

## 📚 Related Packages

- [`@reusable-ui/active-state`](https://www.npmjs.com/package/@reusable-ui/active-state) – Provides active/selected state tracking for components.

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/active-effect** is a core utility within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/active-effect**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/active-effect delivers predictable, reusable state-driven effects for your UI.**  
Give it a ⭐ on GitHub if you find it useful!  
