# @reusable-ui/excited-effect 📦

**excited-effect** styles and animates components to draw user attention with lively visual emphasis.

It highlights active moments with rhythmic color flashes and scale pulses — rather than relying on static emphasis that is easy to miss.

Without excited-effect, coordinating filter and scale effects with a motion factor takes complex `calc()` formulas.  
With excited-effect, everything is coordinated out of the box through your `options` while `excited-state` supplies `excitedFactor` under the hood.

Following that `excitedFactor` motion and your `options`, it smoothly interpolates configured effects (default: color invert and subtle zoom) along the rhythm,
manipulating CSS `filter` and `scale` under the hood.

With **excited-effect**, you can:

- **Draw attention to lively cues** such as alerts, unread badges, modal dialog blinks, or celebratory actions.
- **Customize the pulse and flash** by overriding `scale`, `invert`, or any filter effect options (or setting them to `null` / `0` / `1` to disable).
- **Integrate seamlessly** with `filter-feature` and `transform-feature` to form unified CSS `filter` and `transform` stacks.

## ✨ Features
✔ Ready-to-use excitement effect with sensible defaults (color flash and subtle zoom pulse), while staying extensible for custom effects  
✔ Full customization and opt-in/opt-out for `scale`, `opacity`, `invert`, `sepia`, `brightness`, `contrast`, `saturate`, `hueRotate`, `blur`, and `dropShadow`  
✔ Smoothly interpolates filter values between neutral (`0`) and target (`1`) as the factor oscillates  
✔ Adapts brightness automatically across light and dark modes  
✔ Supports **reverse intent** (negative configurations gradually withdraw as the motion factor peaks)  
✔ Composes cleanly with unified `filter` and `transform` stacks across state-driven effects  
✔ CSS-first reactivity — browser's CSS engine handles interpolation with zero JS runtime overhead  
✔ Powered by `@cssfn/core` — supports AOT for fast page loads and JIT for dynamic styling  

## 📦 Installation
Install **@reusable-ui/excited-effect** via npm or yarn:

```sh
npm install @reusable-ui/excited-effect
# or
yarn add @reusable-ui/excited-effect
```

## 🧩 Exported CSS Hooks

### `usingExcitedEffect(options?: CssExcitedEffectOptions): CssExcitedEffect`

Applies excited-state effects that blink by zooming in and flashing color,
making components **visually highlighted** when excited.

Exposes strongly typed CSS variables for activity-driven effects.

Runs continuously while the component is in the excited state by animating filter effects.

#### 💡 Usage Example

```ts
// Features:
import { usingAnimationFeature } from '@reusable-ui/animation-feature';
import { usingFilterFeature } from '@reusable-ui/filter-feature';
import { usingTransformFeature } from '@reusable-ui/transform-feature';

// States:
import { usingExcitedState } from '@reusable-ui/excited-state';

// Effects:
import { usingExcitedEffect } from '@reusable-ui/excited-effect';

// CSS-in-JS:
import { style, vars, keyframes } from '@cssfn/core';

export const excitableBoxStyle = () => {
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
        transformFeatureRule,
        transformFeatureVars: { transform },
    } = usingTransformFeature();
    
    // States:
    
    // Excitement activity:
    // - Exposes `excitedFactor` (oscillates between 0 ↔ 1) to represent rhythmic excitement
    // - Associates exciting animations to drive `excitedFactor` smoothly
    const {
        excitedStateRule,
        excitedStateVars: { excitedFactor },
    } = usingExcitedState({
        excitingAnimation : 'var(--box-exciting)',
    });
    
    // Excitement visual effect:
    // - Consumes `excitedFactor` from excited state
    // - Gradually adjusts filter effects and scale following the factor's rhythmic movement
    // - Allows customization of how the "excited" appearance should look
    const {
        excitedEffectRule,
    } = usingExcitedEffect({
        // Invert:
        // Values `0` → no inversion
        // Values `1` → fully inverted
        invert  : 1, // fully inverted when excited, creating a strong highlight effect
        
        // Scale:
        // Values `< 1` → scale down (shrink)
        // Values `> 1` → scale up (enlarge)
        scale   : 1.2, // slightly zoomed in when excited
    });
    
    return style({
        display  : 'grid',
        fontSize : '1rem',
        // Base styling for the component goes here.
        
        // Attach feature rules (animation, filter, transform):
        ...animationFeatureRule(),
        ...filterFeatureRule(),
        ...transformFeatureRule(),
        
        // Attach excitement state rules (tracks excitement activity):
        ...excitedStateRule(),
        
        // Attach excitement effect rules (visual feedback while excited):
        ...excitedEffectRule(),
        
        // Define animations for excitement:
        
        // 🏃 Exciting animation: oscillate excitedFactor between 0 ↔ 1 several times
        ...vars({
            '--box-exciting': [
                ['0.3s', 'ease-out', 'both', 'alternate', 4, 'effect-exciting'],
            ],
        }),
        ...keyframes('effect-exciting', {
            from : { [excitedFactor]: 0 },
            // '90%': { [excitedFactor]: 1.2 }, // Optional overshoot for a "bump" effect
            to   : { [excitedFactor]: 1 },
        }),
        
        // Example usage of composed variables:
        
        // Apply animations (from animation feature):
        animation,
        
        // Apply filters (from filter feature):
        filter,
        
        // Apply transformation (from transform feature):
        transform,
    });
};
```

#### 🧠 How CSS Excitement Effect Works

The [`@reusable-ui/excited-state`](https://www.npmjs.com/package/@reusable-ui/excited-state) package drives the `excitedFactorCond` CSS variable, which reflects the dynamic rhythm of the excitement state (a continuously oscillating activity driver).  

`excited-effect` consumes this factor and applies a filter formula designed to grab user attention,
making components **visually highlighted** while excited.

##### **Filter Formula**

- Gradually adjusts **visual filters** toward the configured target values.  
- At `factor = 0` → neutral values (no adjustment, idle state).  
- As `factor` oscillates between `0 ↔ 1` → target values are applied, following the factor's rhythmic movement.  
- Negative configs flip the effect's progression, causing it to fade out rather than fade in.  

##### ✨ Key Idea

- **Excited-state** provides the *rhythm factor*.  
- **Excited-effect** applies the *filter formulas* based on that factor.  
- Together, they ensure components pulse, zoom, and flash in a way that draws attention while excited.  

## 📚 Related Packages

- [`@reusable-ui/excited-state`](https://www.npmjs.com/package/@reusable-ui/excited-state) – Provides excitement state tracking for components.

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/excited-effect** is a core utility within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/excited-effect**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/excited-effect delivers predictable, reusable visual feedback for excitement states in your UI.**  
Give it a ⭐ on GitHub if you find it useful!  
