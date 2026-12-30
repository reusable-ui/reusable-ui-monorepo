# @reusable-ui/drag-effect 📦

**drag-effect** styles and animates draggable components so they continuously follow the pointer while being dragged.

It moves the element to the pointer position (plus optional filter effects when configured) — rather than abrupt jumps or manual transform math.

Without drag-effect, synchronizing component position to the pointer alongside optional filter effects takes complex `calc()` formulas and repetitive wiring.  
With drag-effect, translation is wired out of the box with your configured `options` while `drag-state` supplies `dragFactor` under the hood.

Following that `dragFactor` progression, it smoothly moves the component toward the pointer position while applying your configured `options` to the filter effects (default: no effect applied),
manipulating CSS `transform` and `filter` under the hood.

With **drag-effect**, you can:

- **Follow the pointer naturally** — translating from the original spot to the pointer position while being dragged, then restoring on release.
- **Add optional visual cues** via `options` (such as `opacity` for semi-transparency, or `null` / `0` / `1` to neutralize filters).
- **Integrate seamlessly** with `transform-feature` and `filter-feature` to form unified CSS `transform` and `filter` stacks.

## ✨ Features
✔ Follows the pointer while being dragged and smoothly leaves/restores the original or settled position  
✔ Optional filter effects — applies only when configured  
✔ Customizable filter effects — no effect applied by default; opt-in/opt-out for `opacity`, `invert`, `sepia`, `brightness`, `contrast`, `saturate`, `hueRotate`, `blur`, and `dropShadow`  
✔ Adapts brightness automatically across light and dark modes  
✔ Composes cleanly with unified `transform` and `filter` stacks across state-driven effects  
✔ CSS-first reactivity — browser's CSS engine handles interpolation with zero JS runtime overhead  
✔ Powered by `@cssfn/core` — supports AOT for fast page loads and JIT for dynamic styling  

## 📦 Installation
Install **@reusable-ui/drag-effect** via npm or yarn:

```sh
npm install @reusable-ui/drag-effect
# or
yarn add @reusable-ui/drag-effect
```

## 🧩 Exported CSS Hooks

### `usingDragEffect(options?: CssDragEffectOptions): CssDragEffect`

Applies drag-state effects that follow the cursor movement,
making components **visually carried and repositioned** while being dragged.

Exposes strongly typed CSS variables for transitional effects.

Smoothly transitions between drag and drop states by animating transform and filter effects.

#### 💡 Usage Example

```ts
// Features:
import { usingAnimationFeature } from '@reusable-ui/animation-feature';
import { usingFilterFeature } from '@reusable-ui/filter-feature';
import { usingTransformFeature } from '@reusable-ui/transform-feature';

// States:
import { usingDragState } from '@reusable-ui/drag-state';

// Effects:
import { usingDragEffect } from '@reusable-ui/drag-effect';

// CSS-in-JS:
import { style, vars, keyframes } from '@cssfn/core';

export const draggableBoxStyle = () => {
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
    
    // Drag/drop lifecycle:
    // - Exposes `dragFactor` (0 → 1) to represent transition progress
    // - Associates dragging/dropping animations to drive `dragFactor` smoothly
    const {
        dragStateRule,
        dragStateVars: { dragFactor },
    } = usingDragState({
        draggingAnimation : 'var(--box-dragging)',
        droppingAnimation : 'var(--box-dropping)',
    });
    
    // Drag/drop visual effect:
    // - Consumes `dragFactor` from drag state
    // - Gradually translates the component from its original placement toward the cursor position
    // - Allows additional customization of how the "dragged" appearance should look
    const {
        dragEffectRule,
    } = usingDragEffect({
        // Opacity:
        // Values between `0` and `1` → partially transparent
        // Values `= 0` → fully transparent
        // Values `= 1` → fully opaque (no fade)
        opacity  : 0.5, // half opacity while being dragged
    });
    
    return style({
        display  : 'grid',
        fontSize : '1rem',
        // Base styling for the component goes here.
        
        // Attach feature rules (animation, filter, transform):
        ...animationFeatureRule(),
        ...filterFeatureRule(),
        ...transformFeatureRule(),
        
        // Attach drag state rules (tracks drag/drop):
        ...dragStateRule(),
        
        // Attach drag effect rules (visual feedback when dragged):
        ...dragEffectRule(),
        
        // Define animations for dragging/dropping:
        
        // 🔼 Dragging: smoothly interpolate dragFactor from 0 → 1
        ...vars({
            '--box-dragging': [
                ['0.3s', 'ease-out', 'both', 'effect-dragging'],
            ],
        }),
        ...keyframes('effect-dragging', {
            from : { [dragFactor]: 0 },
            // '90%': { [dragFactor]: 1.2 }, // Optional overshoot for a "bump" effect
            to   : { [dragFactor]: 1 },
        }),
        
        // 🔽 Dropping: smoothly interpolate dragFactor from 1 → 0
        ...vars({
            '--box-dropping': [
                ['0.3s', 'ease-out', 'both', 'effect-dropping'],
            ],
        }),
        ...keyframes('effect-dropping', {
            from : { [dragFactor]: 1 },
            // '10%': { [dragFactor]: -0.2 }, // Optional undershoot for a "bounce back" effect
            to   : { [dragFactor]: 0 },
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

#### 🧠 How CSS Drag Effect Works

The [`@reusable-ui/drag-state`](https://www.npmjs.com/package/@reusable-ui/drag-state) package drives the `dragFactor` CSS variable, reflecting how far a component has progressed from dropped to fully dragged, along with `dragOffsetX` and `dragOffsetY` providing unitless pixel offsets relative to the component's original placement.

`drag-effect` consumes those variables to gradually move the draggable component toward the pointer while optionally applying configured filter formulas.

##### 1. **Primary Effect: Pointer-Tracking Translation (`dragTransform`)**

- Gradually translates the component from its original placement toward the cursor position.
- At `factor = 0` → original placement (no translation).
- At `factor = 1` → fully aligned with the cursor position (and continuously follows it as `dragOffsetX` and `dragOffsetY` update).
- Between `0` and `1` → smooth interpolation along the path.

##### 2. **Secondary Effect: Optional Filter Formula**

- Gradually applies filter effects toward the configured targets (default: no effect applied).
- At `factor = 0` → no adjustment.
- At `factor = 1` → configured effects.
- Between `0` and `1` → smooth interpolation.

##### ✨ Key Idea

- **`drag-state`** supplies the *progress factor* (`dragFactor`) and the `(dragOffsetX, dragOffsetY)` offsets.
- **`drag-effect`** moves the component toward the pointer and optionally applies any configured filter effects.

## 📚 Related Packages

- [`@reusable-ui/drag-state`](https://www.npmjs.com/package/@reusable-ui/drag-state) – Provides drag state tracking for components.

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/drag-effect** is a core utility within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/drag-effect**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/drag-effect delivers predictable, reusable visual feedback for drag states in your UI.**  
Give it a ⭐ on GitHub if you find it useful!  
