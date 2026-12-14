# @reusable-ui/animation-state 📦

**animation-state** animates component state changes to give users clear visual confirmation of what changed.

It makes state changes feel visible and intuitive by animating transitions toward the latest state, rather than toggling UI appearance abruptly with no feedback.

Without animation-state, updating state directly (e.g., `setExpanded(true)`) switches state immediately without showing *how* the UI changed.  
With animation-state, UI appearances transition smoothly — clearly conveying what changed.

It tracks the target `intent` alongside the active `running` transition state to coordinate animation progression.
It does not execute animations itself — styling layers or components react to `intent` and `running` and decide *which* animation to play and *which* state to settle into afterward.
Implementers typically map combinations of `intent` and `running` to state class names (such as `.expanding`, `.expanded`, `.collapsing`, and `.collapsed`).

`animation-state` also provides the `usingAnimationState()` utility for building stylesheet rules that map state class names to active animations
and expose CSS variables (such as `--isExpanded`, `--isCollapsed`, and `--expandFactor`) for conditional styling and motion.

With **animation-state**, you can:

- **Give clear visual confirmation on state changes** across toggles, switches, indicators, and stateful UI controls.
- **Keep overlapping state updates predictable** by deferring new intent while an animation is active and keeping only the latest target.
- **Coordinate CSS class toggles and animation variables** using `usingAnimationState()` utility.

## ✨ Features
✔ Tracks latest intent and transition state changes  
✔ Runs transition animations toward the latest state  
✔ Separates target `intent` from active `running` transition state  
✔ Avoids interrupting in-flight animations mid-transition  
✔ Settles automatically if no matching animation starts within 3 frames  
✔ Boolean-like flag variables for conditional, gated styling and animations  
✔ Numeric factor variable for conditional, formula-driven styling and animations  
✔ Uses CSS state class toggles to drive animations cleanly  
✔ Provides `usingAnimationState()` to map state class names to animations and expose CSS variables  
✔ CSS selectors and conditional rule helpers for state-aware styling  

## 📦 Installation
Install **@reusable-ui/animation-state** via npm or yarn:

```sh
npm install @reusable-ui/animation-state
# or
yarn add @reusable-ui/animation-state
```

## 🔁 Exported Hooks

### `useAnimationState(options: AnimationStateOptions): AnimationStateApi`

Tracks animation-aware intent and transition state.

#### Lifecycle Principles

- 🚫 Never interrupts animations mid-flight.
- 🕒 Defers new intent until the current animation completes.
- 🧹 Discards outdated transitions during overlapping changes.
- 🔁 Resumes the latest intent once prior animation finishes.

#### 🔧 Usage Example

```tsx
import React, { useEffect } from 'react';
import { useAnimationState } from '@reusable-ui/animation-state';
import { useMergedEventHandlers } from '@reusable-ui/callbacks';
import styles from './styles.module.css';

export const AnimatedComponent = () => {
    // Initialize animation-aware expanded/collapsed state:
    const [isExpanded, setExpanded, isExpanding, expandHandlers] = useAnimationState<boolean, HTMLDivElement>({
        initialIntent    : false, // Initial state is collapsed.
        animationPattern : ['expand', 'collapse'], // Matches animation names ending with 'expand' or 'collapse'.
    });
    
    // Initialize animation-aware focus/blur state:
    const [isFocused, setFocused, isFocusing, focusHandlers] = useAnimationState<boolean, HTMLInputElement>({
        initialIntent    : false, // Initial state is blurred.
        animationPattern : ['focus', 'blur'], // Matches animation names ending with 'focus' or 'blur'.
    });
    
    // Example state transitions:
    useEffect(() => {
        setExpanded(true); // Example trigger
        setFocused(true);  // Example trigger
    }, []);
    
    // Determine appropriate animation class based on lifecycle state:
    const expandClass = (
        isExpanding !== undefined
        ? isExpanding ? 'expanding' : 'collapsing' // In-progress animations
        : isExpanded  ? 'expanded'  : 'collapsed'  // Final states
    );
    const focusClass = (
        isFocusing !== undefined
        ? isFocusing ? 'focusing'  : 'blurring'   // In-progress animations
        : isFocused  ? 'focused'   : 'blurred'    // Final states
    );
    
    // Combine event handlers for animation lifecycle:
    const handleAnimationStart = useMergedEventHandlers(
        expandHandlers.handleAnimationStart,
        focusHandlers.handleAnimationStart,
    );
    const handleAnimationEnd = useMergedEventHandlers(
        expandHandlers.handleAnimationEnd,
        focusHandlers.handleAnimationEnd,
    );
    
    return (
        <div
            className={`${styles.main} ${expandClass} ${focusClass}`}
            onAnimationStart={handleAnimationStart}
            onAnimationEnd={handleAnimationEnd}
        />
    );
};
```

CSS example for animations:

```css
/* ========== Expand/Collapse ========== */

/* In-progress animation states */
.expanding {
    animation: expand 0.3s forwards;
}
.collapsing {
    animation: collapse 0.3s forwards;
}

/* Final resting states */
.expanded {
    /* Styles for fully expanded */
}
.collapsed {
    /* Styles for fully collapsed */
}

/* Keyframes for expand/collapse */
@keyframes expand {
    from { height: 0; }
    to   { height: 100px; }
}
@keyframes collapse {
    from { height: 100px; }
    to   { height: 0; }
}



/* ========== Focus/Blur ========== */

/* In-progress animation states */
.focusing {
    animation: focus 0.2s forwards;
}
.blurring {
    animation: blur 0.2s forwards;
}

/* Final resting states */
.focused {
    /* Styles for focused input */
}
.blurred {
    /* Styles for blurred input */
}

/* Keyframes for focus/blur */
@keyframes focus {
    from { border-color: gray; }
    to   { border-color: blue; }
}
@keyframes blur {
    from { border-color: blue; }
    to   { border-color: gray; }
}
```

---

#### 🧠 Animation Behavior

The hook manages animations between states using a unified lifecycle flow.  
When the implementator of `useAnimationState()` toggles a classname (e.g. `.is-preparing`, `.is-shipping`, `.is-delivering`), the corresponding case in `usingAnimationState()` activates, and the browser's CSS engine runs the assigned animation.

The lifecycle flow ensures:

- If an animation is already in progress, any new intent (e.g., switching from one state to another) is deferred until the current animation completes.  
- Once the active animation finishes, the latest intent is resumed.  
- This ensures animations are never interrupted mid-flight and outdated animations are discarded.  

#### 🧠 How Animation State Works

`animation-state` separates the target state (**intent**) from the currently active transition (**running**) so state updates stay predictable without cutting off an animation mid-flight.

When intent changes to a new value:
- If no animation is currently running, the new animation starts right away for that intent.
- If an animation is already running, the target intent updates to the latest value while the current animation keeps playing.
  Any intermediate changes are replaced by newer ones, keeping only the latest target.

Once an animation starts, the hook waits up to **3 animation frames** for a matching animation start event (respecting the configured animation pattern and bubbling rules).
If no matching animation begins within 3 frames, it treats the transition as finished immediately.

When a matching animation ends or is canceled:
- If the active animation already matches the latest intent, it stops and clears the running state.
- If the intent changed while that animation was playing, it starts animating toward the newest intent next.

`animation-state` does not render or animate visuals itself.
Instead, it exposes the current intent, intent setter, active running state, and animation lifecycle handlers,
so components or styling layers can trigger animations (via CSS, `element.animate(...)`, or a third-party animation library)
and report when they start, finish, or cancel — along with the animation name so matching animations can be identified.

## 🧩 Exported CSS Hook

### `usingAnimationState(animationBehavior: CssAnimationBehavior): CssRule`

Applies live CSS variables for animation styling, including:
- **Animation variables** for *visual effects* whenever the corresponding state becomes active
- **Factor variables** for *movement drivers* of the animation's motion.

**`CssAnimationBehavior` interface:**
- **`animations`**
  Defines transitional animation cases for *visual effects* whenever the corresponding state becomes active
- Optional **factor variables**:
  Provides numeric drivers that represent the movement of the active animation.
  - **`factorVar`**
    Specifies a CSS variable for smooth transitions.
  - **`factorCondVar`**
    Specifies a CSS variable for smooth transitions with inactive fallback.
  - **`ifInactiveState`**
    Defines the condition for the inactive baseline state.
  - **`activeFactors`**
    Defines active factor cases for holding final numeric values once a transition settles.

#### 💡 Usage Example

```ts
// Describe how order animations should behave:
const orderAnimations : CssRule = usingAnimationState({
    {
        ifState   : ifPreparing,
        variable  : orderStateVars.preparingAnimation,
        animation : options.preparingAnimation,
    },
    {
        ifState   : ifShipping,
        variable  : orderStateVars.shippingAnimation,
        animation : options.shippingAnimation,
    },
    {
        ifState   : ifDelivering,
        variable  : orderStateVars.deliveringAnimation,
        animation : options.deliveringAnimation,
    },
    
    // Optional factor variables for movement drivers of animation:
    factorVar       : orderStateVars.orderFactor,
    factorCondVar   : orderStateVars.orderFactorCond,
    ifInactiveState : ifIdle,
    baselineFactor  : 0,
});

// Apply order animations alongside other styles:
return style({
    display  : 'grid',
    fontSize : '1rem',
    
    // Apply animations:
    animation: `${switchOf(orderStateVars.preparingAnimation, 'none')}, ${switchOf(orderStateVars.shippingAnimation, 'none')}, ${switchOf(orderStateVars.deliveringAnimation, 'none')}`,
    
    // Apply animation state rule:
    ...orderAnimations,
    // `CssRule` is an object with a unique symbol property (`{ [Symbol()]: CssRuleData }`),
    // so it can be safely spread without risk of overriding other styles.
});

// Define conditional selectors:
const ifIdle       = (styles: CssStyleCollection) => rule('.is-idle'      , styles);
const ifPreparing  = (styles: CssStyleCollection) => rule('.is-preparing' , styles);
const ifShipping   = (styles: CssStyleCollection) => rule('.is-shipping'  , styles);
const ifDelivering = (styles: CssStyleCollection) => rule('.is-delivering', styles);
```

#### 🎨 Rendered CSS
```css
.the-component-scope {
    display   : grid;
    font-size : 1rem;
    
    animation: var(--order-preparing, none), var(--order-shipping, none), var(--order-delivering, none);
    
    &.is-preparing {
        --order-preparing: var(--anim-preparing);
    }
    &.is-shipping {
        --order-shipping: var(--anim-shipping);
    }
    &.is-delivering {
        --order-delivering: var(--anim-delivering);
    }
}
```

#### 🧠 How CSS Animation State Works
Each **`CssAnimationCase`** defines a mapping between:
- **Condition (`ifState`)** → determines when the case is active (e.g. `ifPreparing`).
- **Variable (`variable`)** → the CSS variable to assign.
- **Animation (`animation`)** → the animation value or reference applied to the variable.

When the implementator of `useAnimationState()` (React side) toggles a classname (e.g. `.is-preparing`, `.is-shipping`, `.is-delivering`), the corresponding case in `usingAnimationState()` (CSS side) activates. The browser's CSS engine then applies the animation by assigning the variable to the provided value.  

This separation ensures:
- **React hook** orchestrates runtime state (`intent`, `running`, lifecycle handlers).  
- **CSS hook** declares how those states map to animations at the stylesheet level.  
- Together they form a predictable, declarative animation system.

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/animation-state** is a foundational module within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/animation-state**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/animation-state makes motion lifecycle a predictable part of your state model.**  
Give it a ⭐ on GitHub if you find it useful!  
