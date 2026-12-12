# @reusable-ui/read-only-state 📦

**read-only-state** allows components to enter read-only mode to signal that content cannot be edited.

It tracks read-only state and exposes CSS variables (`--isEditable`, `--isReadOnly`, `--readOnlyFactor`) for conditional styling and animation.
It does not implement visual styling or animation itself — styling authors and downstream features consume these variables to drive conditional read-only appearance and supporting transitions.

With **read-only-state**, you can:

- **Signal non-editable content** clearly on inputs, text areas, form fields, and editable controls with supporting transition animations.
- **Propagate or override read-only state** cleanly across component hierarchies with context cascading and controlled prop.
- **Drive conditional styles** using boolean-like flag gates or a numeric factor formula.

## ✨ Features
✔ Tracks editable and read-only state changes  
✔ Runs transition animations toward the latest state  
✔ Boolean-like flag variables for conditional, gated styling and animations  
✔ Numeric factor variable for conditional, formula-driven styling and animations  
✔ Supports context propagation and per-component overrides for parent-driven read-only state  
✔ CSS selectors and conditional rule helpers for read-only-aware styling  

## 📦 Installation
Install **@reusable-ui/read-only-state** via npm or yarn:

```sh
npm install @reusable-ui/read-only-state
# or
yarn add @reusable-ui/read-only-state
```

## 🧩 Exported Hooks

### `useReadOnlyState(props, options?)`

Resolves the editable/read-only state, current transition phase, associated CSS classname, and animation event handlers based on component props, optional default configuration, and animation lifecycle.

- Supports controlled read-only state.
- Supports contextual override via `cascadeReadOnly`.

#### 💡 Usage Example

```tsx
import React, { FC } from 'react';
import {
    useReadOnlyState,
    ReadOnlyStateProps,
} from '@reusable-ui/read-only-state';
import styles from './CustomEditor.module.css';

export interface CustomEditorProps extends
    ReadOnlyStateProps
{}

// An editor that can be editable or read-only.
export const CustomEditor: FC<CustomEditorProps> = (props) => {
    const {
        readOnly,
        actualReadOnly,
        readOnlyPhase,
        readOnlyClassname,
        
        handleAnimationStart,
        handleAnimationEnd,
        handleAnimationCancel,
    } = useReadOnlyState(props, {
        defaultReadOnly        : false,                   // Defaults to editable.
        defaultCascadeReadOnly : true,                    // Defaults to allow contextual read-only.
        animationPattern       : ['thawing', 'freezing'], // Matches animation names ending with 'thawing' or 'freezing'.
        bubblingAnimation      : false,                   // Ignores bubbling animation events from children.
    });
    
    return (
        <input
            type='text'
            className={`${styles.box} ${readOnlyClassname}`}
            readOnly={readOnly}
            
            onAnimationStart={handleAnimationStart}
            onAnimationEnd={handleAnimationEnd}
        />
    );
};
```

### `useResolvedReadOnly(props, options?)`

Resolves the current editable/read-only state.

Useful for derived components that need to determine whether the base component is editable or read-only.

Unlike `useReadOnlyState()`, which handles animation and lifecycle, `useResolvedReadOnly()` performs a lightweight resolution of the effective read-only value.

- No internal state or uncontrolled fallback.
- Ideal for components that **consume** the resolved `readOnly` state.

#### 🧠 Transition Animation Behavior

The hook manages transitions between `editable` and `readonly` states using a unified animation flow:

- If a transition is already in progress, new intent (e.g., switching from editable to read-only) is deferred until the current animation completes.
- Once the active animation finishes, the latest intent is resumed and the corresponding transition begins.
- This ensures animations are never interrupted mid-flight and outdated transitions are discarded.

#### 🧬 Context Propagation

Use `<ReadOnlyStateProvider>` to share read-only state with descendant components:

```tsx
import React, { ReactNode, FC } from 'react';
import {
    ReadOnlyStateProps,
    ReadOnlyStateProvider,
    useReadOnlyState,
    useResolvedReadOnly,
} from '@reusable-ui/read-only-state';

export interface ParentComponentProps extends ReadOnlyStateProps {
    children ?: ReactNode
}

// A component that shares its read-only state with descendant components.
export const ParentComponent: FC<ParentComponentProps> = (props) => {
    // Resolve read-only state from props and handle animation phases:
    const {
        readOnly,
        readOnlyPhase,
        readOnlyClassname,
        
        handleAnimationStart,
        handleAnimationEnd,
        handleAnimationCancel,
    } = useReadOnlyState(props, {
        defaultReadOnly        : false,                   // Defaults to editable.
        defaultCascadeReadOnly : true,                    // Defaults to allow contextual read-only.
        animationPattern       : ['thawing', 'freezing'], // Matches animation names ending with 'thawing' or 'freezing'.
        bubblingAnimation      : false,                   // Ignores bubbling animation events from children.
    });
    
    // Or use `useResolvedReadOnly()` if not concerned with animation phases:
    // const readOnly = useResolvedReadOnly(props, {
    //     defaultReadOnly        : false, // Defaults to editable.
    //     defaultCascadeReadOnly : true,  // Defaults to allow contextual read-only.
    // });
    
    // Propagate read-only state to descendants:
    return (
        <ReadOnlyStateProvider readOnly={readOnly}>
            {props.children}
        </ReadOnlyStateProvider>
    );
};
```

---

## 🎨 CSS Selectors & Conditional Rule Helpers

```ts
import {
    // Read-only Selectors:
    isEditableSelector,           // Targets `.is-editable` class
    isReadOnlySelector,           // Targets `.is-readonly` class
    isThawingSelector,            // Targets `.is-thawing` class
    isFreezingSelector,           // Targets `.is-freezing` class
    isThawingOrEditableSelector,  // Targets `.is-thawing` and `.is-editable` class
    isFreezingOrReadOnlySelector, // Targets `.is-freezing` and `.is-readonly` class
    
    // Conditional styling helpers:
    ifEditable,           // Applies the given `styles` to elements in the fully editable state.
    ifReadOnly,           // Applies the given `styles` to elements in the fully read-only state.
    ifThawing,            // Applies the given `styles` to elements currently in the thawing transition.
    ifFreezing,           // Applies the given `styles` to elements currently in the freezing transition.
    ifThawingOrEditable,  // Applies the given `styles` to elements that are either thawing or fully editable.
    ifFreezingOrReadOnly, // Applies the given `styles` to elements that are either freezing or fully read-only.
} from '@reusable-ui/read-only-state';
import { style, rule } from '@cssfn/core';

export const componentStyle = () => style({
    fontSize: '1rem',
    ...ifThawingOrEditable({
        color: 'blue',
    }),
    ...ifFreezingOrReadOnly({
        color: 'gray',
    }),
    
    // Alternative approach using explicit selectors:
    ...rule(isThawingOrEditableSelector, { // equivalent to `ifThawingOrEditable`
        backgroundColor: 'lightblue',
    }),
    ...rule(isFreezingOrReadOnlySelector, { // equivalent to `ifFreezingOrReadOnly`
        backgroundColor: 'lightgray',
    }),
});
```

---

## 🧩 Exported CSS Hooks

### `usingReadOnlyState(options?: CssReadOnlyStateOptions): CssReadOnlyState`

Generates CSS rules that conditionally apply the editable/read-only animations based on current read-only state, and exposes editable/read-only-related CSS variables for conditional animation.

#### Supporting Variables (Advanced Use)

These variables are only active during their respective transition phases.  
Use `switchOf(...)` to ensure graceful fallback when inactive.

| Variable             | Active When...                    | Purpose                                                                         |
|----------------------|-----------------------------------|---------------------------------------------------------------------------------|
| `thawingAnimation`   | `.is-thawing`                     | Runs the thawing animation sequence                                             |
| `freezingAnimation`  | `.is-freezing`                    | Runs the freezing animation sequence                                            |
| `isEditable`         | `.is-editable` or `.is-thawing`   | Conditional variable for the editable state                                     |
| `isReadOnly`         | `.is-read-only` or `.is-freezing` | Conditional variable for the read-only state                                    |
| `readOnlyFactor`     | Always available (animatable)     | Normalized factor: 0 = editable, 1 = read-only, interpolates during transitions |
| `readOnlyFactorCond` | Not fully editable                | Conditional mirror of `readOnlyFactor`, drops to `unset` when fully editable    |

#### 💡 Usage Example

```ts
// Animation feature:
import { usingAnimationFeature } from '@reusable-ui/animation-feature';

// Editable/read-only state:
import { usingReadOnlyState } from '@reusable-ui/read-only-state';

// CSS-in-JS:
import { style, vars, keyframes, fallback } from '@cssfn/core';

export const readOnlyBoxStyle = () => {
    // Feature: animation handling
    const {
        animationFeatureRule,
        animationFeatureVars: { animation },
    } = usingAnimationFeature();
    
    // Feature: editable/read-only lifecycle
    const {
        readOnlyStateRule,
        readOnlyStateVars: { isEditable, isReadOnly, readOnlyFactor },
    } = usingReadOnlyState({
        thawingAnimation  : 'var(--box-thawing)',
        freezingAnimation : 'var(--box-freezing)',
    });
    
    return style({
        display: 'flex',
        // Define component styling here.
        
        // Apply animation feature rules:
        ...animationFeatureRule(),
        
        // Apply editable/read-only state rules:
        ...readOnlyStateRule(),
        
        // Thawing animation: interpolate readOnlyFactor from 1 → 0
        ...vars({
            '--box-thawing': [
                ['0.3s', 'ease-out', 'both', 'transition-thawing'],
            ],
        }),
        ...keyframes('transition-thawing', {
            from : { [readOnlyFactor]: 1 },
            to   : { [readOnlyFactor]: 0 },
        }),
        
        // Freezing animation: interpolate readOnlyFactor from 0 → 1
        ...vars({
            '--box-freezing': [
                ['0.3s', 'ease-out', 'both', 'transition-freezing'],
            ],
        }),
        ...keyframes('transition-freezing', {
            from : { [readOnlyFactor]: 0 },
            to   : { [readOnlyFactor]: 1 },
        }),
        
        // Example usage:
        // - Opacity interpolates with `readOnlyFactor`.
        // - 0 → fully visible (editable), 1 → dimmed (read-only).
        opacity: `calc(1 - (${readOnlyFactor} * 0.5))`,
        
        // Apply composed animations:
        animation,
    });
};
```

#### 🧠 Resolution Logic

The `thawingAnimation` and `freezingAnimation` variables are only defined during **thawing** and **freezing** phases.

These variables are registered to `@reusable-ui/animation-feature`, so you typically don’t need to consume them directly.  
Instead, use `animationFeatureVars.animation` from `usingAnimationFeature()` to apply the unified animation stack—combining editable/read-only animations with other state-driven transitions.

---

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/read-only-state** is a variant utility within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/read-only-state**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/read-only-state brings expressive, adaptive interactivity control to your UI.**  
Give it a ⭐ on GitHub if you find it useful!  
