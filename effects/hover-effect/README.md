# @reusable-ui/hover-effect 📦

**hover-effect** styles and animates hovered components to signal interactivity and distinguish them from static content.

It highlights the entire component surface with subtle brightness shifts and optional text decoration — rather than abrupt state jumps or inconsistent visual changes.

Without hover-effect, coordinating brightness transitions alongside text-decoration toggling takes complex `calc()` formulas and repetitive wiring.  
With hover-effect, everything is coordinated out of the box through your `options` while `hover-state` supplies `hoverFactor` under the hood.

Following that `hoverFactor` progression and your `options`, it smoothly interpolates configured effects (default: reducing brightness),
manipulating CSS `filter` and `text-decoration` (optional) under the hood.

With **hover-effect**, you can:

- **Signal interactive controls clearly** with responsive surface highlights and optional text cues.
- **Customize the hover look and decoration** by overriding `brightness`, `textDecoration`, or any filter effect options (or setting them to `null` / `0` / `1` to neutralize).
- **Integrate seamlessly** with `filter-feature` to form a unified CSS `filter` stack.

## ✨ Features
✔ Ready-to-use hover effect with sensible defaults (brightness shift and text-decoration toggling), while staying extensible for custom effects  
✔ Full customization and opt-in/opt-out for `textDecoration`, `opacity`, `invert`, `sepia`, `brightness`, `contrast`, `saturate`, `hueRotate`, `blur`, and `dropShadow`  
✔ Smoothly interpolates filter values between neutral (`0`) and target (`1`) as the hover state progresses  
✔ Adapts brightness automatically across light and dark modes  
✔ Supports **reverse intent** (negative configurations gradually withdraw as the component becomes hovered)  
✔ Discrete text-decoration toggling that switches cleanly without interpolation  
✔ Composes cleanly with the unified `filter` stack across state-driven effects  
✔ CSS-first reactivity — browser's CSS engine handles interpolation with zero JS runtime overhead  
✔ Powered by `@cssfn/core` — supports AOT for fast page loads and JIT for dynamic styling  

## 📦 Installation
Install **@reusable-ui/hover-effect** via npm or yarn:

```sh
npm install @reusable-ui/hover-effect
# or
yarn add @reusable-ui/hover-effect
```

## 🧩 Exported CSS Hooks

### `usingHoverEffect(options?: CssHoverEffectOptions): CssHoverEffect`

Applies hover-state effects that signal interactivity,
making components **visually responsive and clearly distinguishable from static content**.

Hover effects convey clickability, editability, or other available actions
by providing subtle visual feedback during interaction.

Exposes strongly typed CSS variables for transitional effects.

Smoothly transitions between unhover and hover states by animating filter effects.
Preserves the current theme colors and variants while enhancing emphasis
through responsive visual cues.

#### 💡 Usage Example

```ts
// Features:
import { usingAnimationFeature } from '@reusable-ui/animation-feature';
import { usingFilterFeature } from '@reusable-ui/filter-feature';

// States:
import { usingHoverState } from '@reusable-ui/hover-state';

// Effects:
import { usingHoverEffect } from '@reusable-ui/hover-effect';

// CSS-in-JS:
import { style, vars, keyframes, switchOf } from '@cssfn/core';

export const hoverableBoxStyle = () => {
    // Features:
    const {
        animationFeatureRule,
        animationFeatureVars: { animation },
    } = usingAnimationFeature();
    const {
        filterFeatureRule,
        filterFeatureVars: { filter },
    } = usingFilterFeature();
    
    // States:
    
    // Hover/unhover lifecycle:
    // - Exposes `hoverFactor` (0 → 1) to represent transition progress
    // - Associates hovering/unhovering animations to drive `hoverFactor` smoothly
    const {
        hoverStateRule,
        hoverStateVars: { hoverFactor },
    } = usingHoverState({
        hoveringAnimation   : 'var(--box-hovering)',
        unhoveringAnimation : 'var(--box-unhovering)',
    });
    
    // Hover/unhover visual effect:
    // - Consumes `hoverFactor` from hover state
    // - Gradually adjusts filter effects based on transition progress
    // - Text decoration switches discretely when hovered
    // - Allows customization of how the "hovered" appearance should look
    const {
        hoverEffectRule,
        hoverEffectVars: { hoverTextDecoration },
    } = usingHoverEffect({
        // Brightness:
        // Values `< 1` → darken  in light mode, lighten in dark mode
        // Values `> 1` → lighten in light mode, darken  in dark mode
        brightness     : 0.95, // slightly darken in light mode, slightly lighten in dark mode
        
        // Contrast:
        // Values `< 1` → softer contrast
        // Values `> 1` → stronger contrast
        contrast       : 1.1,  // slightly stronger contrast when hovered
        
        // Saturation:
        // Values `< 1` → muted colors
        // Values `> 1` → more vivid colors
        saturate       : 1.2,  // slightly more vibrant colors when hovered
        
        textDecoration : 'underline', // underline text when hovered
    });
    
    return style({
        display  : 'grid',
        fontSize : '1rem',
        // Base styling for the component goes here.
        
        // Attach feature rules (animation, filter):
        ...animationFeatureRule(),
        ...filterFeatureRule(),
        
        // Attach hover state rules (tracks hover/unhover):
        ...hoverStateRule(),
        
        // Attach hover effect rules (visual feedback when hovered):
        ...hoverEffectRule(),
        
        // Define animations for hovering/unhovering:
        
        // 🔼 Hovering: smoothly interpolate hoverFactor from 0 → 1
        ...vars({
            '--box-hovering': [
                ['0.3s', 'ease-out', 'both', 'effect-hovering'],
            ],
        }),
        ...keyframes('effect-hovering', {
            from : { [hoverFactor]: 0 },
            // '90%': { [hoverFactor]: 1.2 }, // Optional overshoot for a "bump" effect
            to   : { [hoverFactor]: 1 },
        }),
        
        // 🔽 Unhovering: smoothly interpolate hoverFactor from 1 → 0
        ...vars({
            '--box-unhovering': [
                ['0.3s', 'ease-out', 'both', 'effect-unhovering'],
            ],
        }),
        ...keyframes('effect-unhovering', {
            from : { [hoverFactor]: 1 },
            // '10%': { [hoverFactor]: -0.2 }, // Optional undershoot for a "bounce back" effect
            to   : { [hoverFactor]: 0 },
        }),
        
        // Example usage of composed variables:
        
        // Apply animations (from animation feature):
        animation,
        
        // Apply filters (from filter feature):
        filter,
        
        // Apply hover text decoration conditionally:
        textDecoration : switchOf(hoverTextDecoration, 'none'), // Default to 'none' when not hovered
    });
};
```

#### 🧠 How CSS Hover Effect Works

The [`@reusable-ui/hover-state`](https://www.npmjs.com/package/@reusable-ui/hover-state) package drives the `hoverFactorCond` CSS variable, which reflects the progression of the hover state (from unhovered → fully hovered).  

`hover-effect` consumes this factor and applies coordinated formulas that signal interactivity,
making components **visually responsive and clearly distinguishable from static content**.

##### 1. **Filter Formula**

- Gradually adjusts **visual filters** toward the configured target values.  
- At `factor = 0` → neutral values (no adjustment).  
- At `factor = 1` → configured target values.  
- Between `0` and `1` → smooth interpolation.  
- Negative configs reverse the direction (fade out instead of fade in).  

##### 2. **Text Decoration Switching**

- Text decoration (such as underline) changes discretely when hovered.  
- Provides a clear cue for interactive text elements.  

##### ✨ Key Idea

- **Hover-state** provides the *progress factor*.  
- **Hover-effect** applies *filter formulas* and *text decoration switching* based on that factor.  
- Together, they ensure components smoothly highlight and emphasize when hovered.  

## 📚 Related Packages

- [`@reusable-ui/hover-state`](https://www.npmjs.com/package/@reusable-ui/hover-state) – Provides hover state tracking for components.

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/hover-effect** is a core utility within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/hover-effect**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/hover-effect delivers predictable, reusable visual feedback for hover states in your UI.**  
Give it a ⭐ on GitHub if you find it useful!  
