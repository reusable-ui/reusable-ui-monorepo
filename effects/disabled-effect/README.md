# @reusable-ui/disabled-effect 📦

**disabled-effect** styles and animates disabled components to show that interaction is unavailable.

It de-emphasizes the entire component surface with smooth fading, desaturation, and a restrictive cursor — rather than abrupt state jumps or inconsistent visual changes.

Without disabled-effect, coordinating opacity and saturation transitions alongside cursor toggling takes complex `calc()` formulas and repetitive wiring.  
With disabled-effect, everything is coordinated out of the box through your `options` while `disabled-state` supplies `disabledFactor` under the hood.

Following that `disabledFactor` progression and your `options`, it smoothly interpolates configured effects (default: reducing opacity and saturation) along the progression and toggles a restrictive cursor,
manipulating CSS `filter` and `cursor` under the hood.

With **disabled-effect**, you can:

- **Signal unavailable controls clearly** by fading and desaturating component surfaces.
- **Customize the muted look and cursor** by overriding `opacity`, `saturate`, `cursor`, or any filter effect options (or setting them to `null` / `0` / `1` to neutralize).
- **Integrate seamlessly** with `filter-feature` to form a unified CSS `filter` stack.

## ✨ Features
✔ Ready-to-use disabled effect with sensible defaults (fading, desaturation, and restrictive cursor), while staying extensible for custom effects  
✔ Full customization and opt-in/opt-out for `cursor`, `opacity`, `invert`, `sepia`, `brightness`, `contrast`, `saturate`, `hueRotate`, `blur`, and `dropShadow`  
✔ Smoothly interpolates filter values between neutral (`0`) and target (`1`) as the factor progresses  
✔ Adapts brightness automatically across light and dark modes  
✔ Discrete restrictive cursor toggling that switches cleanly without interpolation  
✔ Blocks element interactions behind the disabled component (no `pointer-events: none`)  
✔ Composes cleanly with the unified `filter` stack across state-driven effects  
✔ CSS-first reactivity — browser's CSS engine handles interpolation with zero JS runtime overhead  
✔ Powered by `@cssfn/core` — supports AOT for fast page loads and JIT for dynamic styling  

## 📦 Installation
Install **@reusable-ui/disabled-effect** via npm or yarn:

```sh
npm install @reusable-ui/disabled-effect
# or
yarn add @reusable-ui/disabled-effect
```

## 🧩 Exported CSS Hooks

### `usingDisabledEffect(options?: CssDisabledEffectOptions): CssDisabledEffect`

Applies disabled-state effects that de-emphasize the entire component surface,
making components **visually muted** when disabled.

Exposes strongly typed CSS variables for transitional effects.

Smoothly transitions between enabled and disabled states by animating filter effects.
Preserves the current theme colors and variants while reducing emphasis
through opacity and/or desaturation.

#### 💡 Usage Example

```ts
// Features:
import { usingAnimationFeature } from '@reusable-ui/animation-feature';
import { usingFilterFeature } from '@reusable-ui/filter-feature';

// States:
import { usingDisabledState } from '@reusable-ui/disabled-state';

// Effects:
import { usingDisabledEffect } from '@reusable-ui/disabled-effect';

// CSS-in-JS:
import { style, vars, keyframes, switchOf } from '@cssfn/core';

export const disableableBoxStyle = () => {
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
    
    // Enabled/disabled lifecycle:
    // - Exposes `disabledFactor` (0 → 1) to represent transition progress
    // - Associates enabling/disabling animations to drive `disabledFactor` smoothly
    const {
        disabledStateRule,
        disabledStateVars: { disabledFactor },
    } = usingDisabledState({
        enablingAnimation  : 'var(--box-enabling)',
        disablingAnimation : 'var(--box-disabling)',
    });
    
    // Enabled/disabled visual effect:
    // - Consumes `disabledFactor` from disabled state
    // - Gradually adjusts opacity and saturation based on transition progress
    // - Cursor switches discretely when disabled
    // - Allows customization of how the "disabled" appearance should look
    const {
        disabledEffectRule,
        disabledEffectVars: { disabledCursor },
    } = usingDisabledEffect({
        // Opacity:
        // Values between `0` and `1` → partially transparent
        // Values `= 0` → fully transparent
        // Values `= 1` → fully opaque (no fade)
        opacity  : 0.5, // half opacity when disabled
        
        // Saturation:
        // Values `< 1` → muted colors
        // Values `> 1` → more vivid colors (not typical for disabled)
        saturate : 0.5, // muted colors when disabled
        
        cursor   : 'not-allowed', // restrictive cursor when disabled
    });
    
    return style({
        display  : 'grid',
        fontSize : '1rem',
        // Base styling for the component goes here.
        
        // Attach feature rules (animation, filter):
        ...animationFeatureRule(),
        ...filterFeatureRule(),
        
        // Attach disabled state rules (tracks enabled/disabled):
        ...disabledStateRule(),
        
        // Attach disabled effect rules (visual muting when disabled):
        ...disabledEffectRule(),
        
        // Define animations for enabling/disabling:
        
        // 🔽 Enabling: smoothly interpolate disabledFactor from 1 → 0
        ...vars({
            '--box-enabling': [
                ['0.3s', 'ease-out', 'both', 'effect-enabling'],
            ],
        }),
        ...keyframes('effect-enabling', {
            from : { [disabledFactor]: 1 },
            // '10%': { [disabledFactor]: -0.2 }, // Optional undershoot for a "bounce back" effect
            to   : { [disabledFactor]: 0 },
        }),
        
        // 🔼 Disabling: smoothly interpolate disabledFactor from 0 → 1
        ...vars({
            '--box-disabling': [
                ['0.3s', 'ease-out', 'both', 'effect-disabling'],
            ],
        }),
        ...keyframes('effect-disabling', {
            from : { [disabledFactor]: 0 },
            // '90%': { [disabledFactor]: 1.2 }, // Optional overshoot for a "bump" effect
            to   : { [disabledFactor]: 1 },
        }),
        
        // Example usage of composed variables:
        
        // Apply animations (from animation feature):
        animation,
        
        // Apply filters (from filter feature):
        filter,
        
        // Apply disabled cursor conditionally:
        cursor : switchOf(disabledCursor, 'pointer'), // Default to 'pointer' when not disabled
    });
};
```

#### 🧠 How CSS Disabled Effect Works

The [`@reusable-ui/disabled-state`](https://www.npmjs.com/package/@reusable-ui/disabled-state) package drives the `disabledFactorCond` CSS variable, which reflects the progression of the disabled state (from enabled → fully disabled).  

`disabled-effect` consumes this factor and applies coordinated formulas that de-emphasize the entire component surface,
making components **visually muted** when disabled.

##### 1. **Filter Formula**

- Gradually adjusts **opacity and saturation** toward the configured target values.  
- At `factor = 0` → neutral values (no adjustment).  
- At `factor = 1` → configured target values.  
- Between `0` and `1` → smooth interpolation.  

##### 2. **Cursor Switching**

- Cursor changes discretely when disabled.  
- Default cursor is `not-allowed`, but this can be customized.  
- Disabled components continue to block interaction with elements behind them (no `pointer-events: none`).  

##### ✨ Key Idea

- **Disabled-state** provides the *progress factor*.  
- **Disabled-effect** applies *filter formulas* (opacity and saturation) and *cursor switching* based on that factor.  
- Together, they ensure components smoothly fade and desaturate when disabled.  

## 📚 Related Packages

- [`@reusable-ui/disabled-state`](https://www.npmjs.com/package/@reusable-ui/disabled-state) – Provides disabled state tracking for components.

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/disabled-effect** is a core utility within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/disabled-effect**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/disabled-effect delivers predictable, reusable visual muting for disabled states in your UI.**  
Give it a ⭐ on GitHub if you find it useful!  
