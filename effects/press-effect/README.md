# @reusable-ui/press-effect 📦

**press-effect** styles and animates pressed components to confirm user input.

It highlights the entire component surface with smooth brightness shifts — rather than abrupt state jumps or inconsistent visual changes.

Without press-effect, coordinating brightness transitions with a press factor takes complex `calc()` formulas and repetitive wiring.  
With press-effect, everything is coordinated out of the box through your `options` while `press-state` supplies `pressFactor` under the hood.

Following that `pressFactor` progression and your `options`, it smoothly interpolates configured effects (default: reducing brightness),
manipulating CSS `filter` under the hood.

With **press-effect**, you can:

- **Confirm pressed controls clearly** with responsive surface feedback when clicked or activated.
- **Customize the pressed look** by overriding `brightness` or any filter effect options (or setting them to `null` / `0` / `1` to neutralize).
- **Integrate seamlessly** with `filter-feature` to form a unified CSS `filter` stack.

## ✨ Features
✔ Ready-to-use press effect with sensible default (brightness shift), while staying extensible for custom effects  
✔ Full customization and opt-in/opt-out for `opacity`, `invert`, `sepia`, `brightness`, `contrast`, `saturate`, `hueRotate`, `blur`, and `dropShadow`  
✔ Smoothly interpolates filter values between neutral (`0`) and target (`1`) as the press state progresses  
✔ Adapts brightness automatically across light and dark modes  
✔ Supports **reverse intent** (negative configurations gradually withdraw as the component becomes pressed)  
✔ Composes cleanly with the unified `filter` stack across state-driven effects  
✔ CSS-first reactivity — browser's CSS engine handles interpolation with zero JS runtime overhead  
✔ Powered by `@cssfn/core` — supports AOT for fast page loads and JIT for dynamic styling  

## 📦 Installation
Install **@reusable-ui/press-effect** via npm or yarn:

```sh
npm install @reusable-ui/press-effect
# or
yarn add @reusable-ui/press-effect
```

## 🧩 Exported CSS Hooks

### `usingPressEffect(options?: CssPressEffectOptions): CssPressEffect`

Applies press-state effects that acknowledge user input,
making components **visually confirming command** when pressed (clicked).

Exposes strongly typed CSS variables for transitional effects.

Smoothly transitions between press and release states by animating filter effects.
Preserves the current theme colors and variants while enhancing emphasis
through responsive visual cues.

#### 💡 Usage Example

```ts
// Features:
import { usingAnimationFeature } from '@reusable-ui/animation-feature';
import { usingFilterFeature } from '@reusable-ui/filter-feature';

// States:
import { usingPressState } from '@reusable-ui/press-state';

// Effects:
import { usingPressEffect } from '@reusable-ui/press-effect';

// CSS-in-JS:
import { style, vars, keyframes } from '@cssfn/core';

export const pressableBoxStyle = () => {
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
    
    // Press/release lifecycle:
    // - Exposes `pressFactor` (0 → 1) to represent transition progress
    // - Associates pressing/releasing animations to drive `pressFactor` smoothly
    const {
        pressStateRule,
        pressStateVars: { pressFactor },
    } = usingPressState({
        pressingAnimation   : 'var(--box-pressing)',
        releasingAnimation : 'var(--box-releasing)',
    });
    
    // Press/release visual effect:
    // - Consumes `pressFactor` from press state
    // - Gradually adjusts filter effects based on transition progress
    // - Allows customization of how the "pressed" appearance should look
    const {
        pressEffectRule,
    } = usingPressEffect({
        // Brightness:
        // Values `< 1` → darken  in light mode, lighten in dark mode
        // Values `> 1` → lighten in light mode, darken  in dark mode
        brightness : 0.6, // fairly darken in light mode, fairly lighten in dark mode
        
        // Contrast:
        // Values `< 1` → softer contrast
        // Values `> 1` → stronger contrast
        contrast   : 1.1, // slightly stronger contrast when pressed
        
        // Saturation:
        // Values `< 1` → muted colors
        // Values `> 1` → more vivid colors
        saturate   : 1.2, // slightly more vibrant colors when pressed
    });
    
    return style({
        display  : 'grid',
        fontSize : '1rem',
        // Base styling for the component goes here.
        
        // Attach feature rules (animation, filter):
        ...animationFeatureRule(),
        ...filterFeatureRule(),
        
        // Attach press state rules (tracks press/release):
        ...pressStateRule(),
        
        // Attach press effect rules (visual feedback when pressed):
        ...pressEffectRule(),
        
        // Define animations for pressing/releasing:
        
        // 🔼 Pressing: smoothly interpolate pressFactor from 0 → 1
        ...vars({
            '--box-pressing': [
                ['0.3s', 'ease-out', 'both', 'effect-pressing'],
            ],
        }),
        ...keyframes('effect-pressing', {
            from : { [pressFactor]: 0 },
            // '90%': { [pressFactor]: 1.2 }, // Optional overshoot for a "bump" effect
            to   : { [pressFactor]: 1 },
        }),
        
        // 🔽 Releasing: smoothly interpolate pressFactor from 1 → 0
        ...vars({
            '--box-releasing': [
                ['0.3s', 'ease-out', 'both', 'effect-releasing'],
            ],
        }),
        ...keyframes('effect-releasing', {
            from : { [pressFactor]: 1 },
            // '10%': { [pressFactor]: -0.2 }, // Optional undershoot for a "bounce back" effect
            to   : { [pressFactor]: 0 },
        }),
        
        // Example usage of composed variables:
        
        // Apply animations (from animation feature):
        animation,
        
        // Apply filters (from filter feature):
        filter,
    });
};
```

#### 🧠 How CSS Press Effect Works

The [`@reusable-ui/press-state`](https://www.npmjs.com/package/@reusable-ui/press-state) package drives the `pressFactorCond` CSS variable, which reflects the progression of the press state (from released → fully pressed).  

`press-effect` consumes this factor and applies a filter formula that acknowledges user input,
making components **visually confirming command** when pressed (clicked).

##### **Filter Formula**

- Gradually adjusts **visual filters** toward the configured target values.  
- At `factor = 0` → neutral values (no adjustment).  
- At `factor = 1` → configured target values.  
- Between `0` and `1` → smooth interpolation.  
- Negative configs reverse the direction (fade out instead of fade in).  

##### ✨ Key Idea

- **Press-state** provides the *progress factor*.  
- **Press-effect** applies the *filter formulas* based on that factor.  
- Together, they ensure components smoothly highlight and emphasize when pressed.  

## 📚 Related Packages

- [`@reusable-ui/press-state`](https://www.npmjs.com/package/@reusable-ui/press-state) – Provides press state tracking for components.

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/press-effect** is a core utility within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/press-effect**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/press-effect delivers predictable, reusable visual feedback for press states in your UI.**  
Give it a ⭐ on GitHub if you find it useful!  
