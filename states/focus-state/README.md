# @reusable-ui/focus-state 📦

**focus-state** allows components to become focused to show which element is currently targeted for interaction.

It tracks focus state and exposes CSS variables (`--isFocused`, `--isBlurred`, `--focusFactor`) for conditional styling and animation.
It does not implement visual styling or animation itself — styling authors and downstream features consume these variables to drive conditional focus appearance and supporting transitions.

With **focus-state**, you can:

- **Indicate focused targets** clearly on inputs, buttons, selects, and interactive controls with supporting transition animations.
- **Support flexible `focused` prop modes** with explicit control (`true` / `false`), or let the system manage focus (`'auto'`) using internal or external `computedFocus`.
- **Drive conditional styles** using boolean-like flag gates or a numeric factor formula.

## ✨ Features
✔ Tracks focused and blurred state changes  
✔ Runs transition animations toward the latest state  
✔ Boolean-like flag variables for conditional, gated styling and animations  
✔ Numeric factor variable for conditional, formula-driven styling and animations  
✔ Explicit focus control (`true` / `false`), or system-managed focus (`'auto'`)  
✔ Override the internal focus observer via `computedFocus`  
✔ Enforces focus ring visibility via `inputLikeFocus` for text inputs and keyboard-heavy controls  
✔ CSS selectors and conditional rule helpers for focus-aware styling  

## 📦 Installation
Install **@reusable-ui/focus-state** via npm or yarn:

```sh
npm install @reusable-ui/focus-state
# or
yarn add @reusable-ui/focus-state
```

## 🧩 Exported Hooks

### `useFocusState(props, options?)`

Resolves the focus state, current transition phase, associated CSS classname, and animation event handlers based on component props, optional default configuration, and animation lifecycle.

- Supports controlled focus state, when `focused` is set to `true` or `false`.
- Supports diagnostic mode, when `focused` is set to `'auto'`, which derives the effective focus from `computedFocus`.
- Supports input-like styling behavior via `inputLikeFocus`, which forces a focus ring to appear when focused—mimicking native `<input>` semantics even on mouse click.

#### 💡 Usage Example

```tsx
import React, { FC, useState, useEffect } from 'react';
import {
    useFocusState,
    FocusStateProps,
} from '@reusable-ui/focus-state';
import styles from './CustomButton.module.css';

export interface CustomButtonProps extends
    FocusStateProps
{}

// A button with custom focus logic.
export const CustomButton: FC<CustomButtonProps> = (props) => {
    const [internalComputedFocus, setInternalComputedFocus] = useState<boolean>(false);
    
    const {
        // Allows derived components to override the internal focus logic:
        computedFocus : externalComputedFocus,
        
        ...restProps,
    } = props;
    
    const isExternallyComputed = (externalComputedFocus !== undefined);
    const computedFocus        = isExternallyComputed ? externalComputedFocus : internalComputedFocus;
    
    useEffect(() => {
        if (isExternallyComputed) return;
        
        // Perform internal focus logic here:
        // setInternalComputedFocus(true);
    }, [isExternallyComputed]);
    
    const {
        focused,
        actualFocused,
        focusPhase,
        focusClassname,
        
        handleAnimationStart,
        handleAnimationEnd,
        handleAnimationCancel,
        
        // Use these ref and handlers to use built-in focus observer when `computedFocus` is not provided:
        ref,
        handleFocus,
        handleBlur,
        handleKeyDown,
    } = useFocusState({
        computedFocus,
        ...restProps,
    }, {
        defaultFocused    : 'auto',                   // Defaults to diagnostic mode.
        inputLikeFocus    : false,                    // Disables input-like focus styling behavior.
        animationPattern  : ['focusing', 'blurring'], // Matches animation names ending with 'focusing' or 'blurring'.
        bubblingAnimation : false,                    // Ignores bubbling animation events from children.
    });
    
    return (
        <div
            className={`${styles.button} ${focusClassname}`}
            
            onAnimationStart={handleAnimationStart}
            onAnimationEnd={handleAnimationEnd}
        >
            {focused  && <p className={styles.focused}>Focused</p>}
            {!focused && <p className={styles.blurred}>Blurred</p>}
        </div>
    );
};
```

#### 🧠 Transition Animation Behavior

The hook manages transitions between `focused` and `blurred` states using a unified animation flow:

- If a transition is already in progress, new intent (e.g., switching from focused to blurred) is deferred until the current animation completes.
- Once the active animation finishes, the latest intent is resumed and the corresponding transition begins.
- This ensures animations are never interrupted mid-flight and outdated transitions are discarded.

#### 🔒 Disabled Behavior
- **Always blurred when disabled**: Components are forced into a blurred state whenever `disabled` is active, regardless of `focused` or `computedFocus` values.  
- **On re-enable**:
    - **Auto mode (internal focus observer)**: The component remains blurred until the user explicitly refocuses.  
    - **Explicit (`true`/`false`) or external (`computedFocus`) modes**: The component resumes following the provided value.  
- **Blur lock responsibility**:
    - Auto mode enforces the lock internally.  
    - In explicit/external modes, implementors must manage a persistent blur in their own state (for example, suppressing `true` until a new `focus` event is observed).  
- **Rationale**: Focus is a discrete state — past focus actions are ignored when toggling disabled, preventing phantom restoration and ensuring accessibility consistency.

### `useResolvedFocused(props, options?)`

Resolves the current focused/blurred state.

Useful for derived components that need to determine whether the base component is focused or blurred.

The resolved focus state **should** be forwarded to the base component via the `focused` prop,
allowing the base component to rely on the derived component for focus and blur handling
without observing the focus state itself.

Unlike `useFocusState()`, which handles animation and lifecycle, `useResolvedFocused()` performs a lightweight resolution of the effective focus value.

- No internal state or uncontrolled fallback.
- `'auto'` is treated as a declarative diagnostic mode.
- Ideal for components that **consume** the resolved `focused` state.

---

## 🎨 CSS Selectors & Conditional Rule Helpers

```ts
import {
    // Focus Selectors:
    isFocusedSelector,           // Targets `.is-focused` class
    isBlurredSelector,           // Targets `.is-blurred` class
    isFocusingSelector,          // Targets `.is-focusing` class
    isBlurringSelector,          // Targets `.is-blurring` class
    isFocusingOrFocusedSelector, // Targets `.is-focusing` and `.is-focused` class
    isBlurringOrBlurredSelector, // Targets `.is-blurring` and `.is-blurred` class
    
    // Conditional styling helpers:
    ifFocused,           // Applies the given `styles` to elements in the fully focused state.
    ifBlurred,           // Applies the given `styles` to elements in the fully blurred state.
    ifFocusing,          // Applies the given `styles` to elements currently in the focusing transition.
    ifBlurring,          // Applies the given `styles` to elements currently in the blurring transition.
    ifFocusingOrFocused, // Applies the given `styles` to elements that are either focusing or fully focused.
    ifBlurringOrBlurred, // Applies the given `styles` to elements that are either blurring or fully blurred.
} from '@reusable-ui/focus-state';
import { style, rule } from '@cssfn/core';

export const componentStyle = () => style({
    fontSize: '1rem',
    ...ifFocusingOrFocused({
        outline: '2px solid blue',
    }),
    ...ifBlurringOrBlurred({
        outline: 'none',
    }),
    
    // Alternative approach using explicit selectors:
    ...rule(isFocusingOrFocusedSelector, { // equivalent to `ifFocusingOrFocused`
        boxShadow: '0 0 0 2px blue',
    }),
    ...rule(isBlurringOrBlurredSelector, { // equivalent to `ifBlurringOrBlurred`
        boxShadow: 'none',
    }),
});
```

---

## 🧩 Exported CSS Hooks

### `usingFocusState(options?: CssFocusStateOptions): CssFocusState`

Generates CSS rules that conditionally apply the focus/blur animations based on current focused state, and exposes focus/blur-related CSS variables for conditional animation.

#### Supporting Variables (Advanced Use)

These variables are only active during their respective transition phases.  
Use `switchOf(...)` to ensure graceful fallback when inactive.

| Variable             | Active When...                    | Purpose                                                                      |
|----------------------|-----------------------------------|------------------------------------------------------------------------------|
| `focusingAnimation`  | `.is-focusing`                    | Runs the focusing animation sequence                                         |
| `blurringAnimation`  | `.is-blurring`                    | Runs the blurring animation sequence                                         |
| `isBlurred`          | `.is-blurred` or `.is-blurring`   | Conditional variable for the blurred state                                   |
| `isFocused`          | `.is-focused` or `.is-focusing`   | Conditional variable for the focused state                                   |
| `focusFactor`        | Always available (animatable)     | Normalized factor: 0 = blurred, 1 = focused, interpolates during transitions |
| `focusFactorCond`    | Not fully blurred                 | Conditional mirror of `focusFactor`, drops to `unset` when fully blurred     |

#### 💡 Usage Example

```ts
// Animation feature:
import { usingAnimationFeature } from '@reusable-ui/animation-feature';

// Focused/blurred state:
import { usingFocusState } from '@reusable-ui/focus-state';

// CSS-in-JS:
import { style, vars, keyframes, fallback } from '@cssfn/core';

export const focusableBoxStyle = () => {
    // Feature: animation handling
    const {
        animationFeatureRule,
        animationFeatureVars: { animation },
    } = usingAnimationFeature();
    
    // Feature: focus/blur lifecycle
    const {
        focusStateRule,
        focusStateVars: { isFocused, isBlurred, focusFactor },
    } = usingFocusState({
        focusingAnimation : 'var(--box-focusing)',
        blurringAnimation : 'var(--box-blurring)',
    });
    
    return style({
        display: 'flex',
        // Define component styling here.
        
        // Apply animation feature rules:
        ...animationFeatureRule(),
        
        // Apply focused/blurred state rules:
        ...focusStateRule(),
        
        // Focusing animation: interpolate focusFactor from 0 → 1
        ...vars({
            '--box-focusing': [
                ['0.3s', 'ease-out', 'both', 'transition-focusing'],
            ],
        }),
        ...keyframes('transition-focusing', {
            from : { [focusFactor]: 0 },
            to   : { [focusFactor]: 1 },
        }),
        
        // Blurring animation: interpolate focusFactor from 1 → 0
        ...vars({
            '--box-blurring': [
                ['0.3s', 'ease-out', 'both', 'transition-blurring'],
            ],
        }),
        ...keyframes('transition-blurring', {
            from : { [focusFactor]: 1 },
            to   : { [focusFactor]: 0 },
        }),
        
        // Example usage:
        // - Outline thickness interpolates with `focusFactor`.
        // - 0 → none, 1 → 2px solid blue.
        outline: `calc(${focusFactor} * 2px) solid blue`,
        
        // Apply composed animations:
        animation,
    });
};
```

#### 🧠 Resolution Logic

The `focusingAnimation` and `blurringAnimation` variables are only defined during **focusing** and **blurring** phases.

These variables are registered to `@reusable-ui/animation-feature`, so you typically don’t need to consume them directly.  
Instead, use `animationFeatureVars.animation` from `usingAnimationFeature()` to apply the unified animation stack—combining focus/blur animations with other state-driven transitions.

---

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/focus-state** is a variant utility within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/focus-state**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/focus-state brings expressive, adaptive focus styling to your UI.**  
Give it a ⭐ on GitHub if you find it useful!  
