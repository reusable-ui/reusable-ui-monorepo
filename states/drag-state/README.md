# @reusable-ui/drag-state 📦

**drag-state** allows components to enter a drag state to show that the element is actively being moved or repositioned.

It tracks drag state and pointer position, exposing CSS variables (`--isDragged`, `--isDropped`, `--dragOffsetX`, `--dragOffsetY`, and `--dragFactor`) for conditional styling and providing pointer position during dragging.
It does not implement visual styling or animation itself — styling authors and downstream features consume these variables to make the element follow the pointer position with supporting transitions.

**drag-state** does not directly track drag intent on its own and depends on **press-state** (or an equivalent source) providing `computedDrag` to drive drag state and pointer position tracking.

With **drag-state**, you can:

- **Signal active dragging** clearly on pick items, thumb buttons, grip handles, and draggable controls with supporting transition animations.
- **Support flexible `dragged` prop modes** with explicit control (`true` / `false`), or let the system manage drag (`'auto'`) using external `computedDrag` backed by `press-state`.
- **Drive conditional styles** using boolean-like flag gates, a numeric factor formula, or pointer position variables.

## ✨ Features
✔ Tracks dragged and dropped state changes  
✔ Runs transition animations toward the latest state  
✔ Boolean-like flag variables for conditional, gated styling and animations  
✔ Numeric factor variable for conditional, formula-driven styling and animations  
✔ Pointer position variables (`--dragOffsetX`, `--dragOffsetY`) for aligning dragged elements  
✔ Explicit drag control (`true` / `false`), or system-managed drag (`'auto'`)  
✔ CSS selectors and conditional rule helpers for drag-aware styling  

## 📦 Installation
Install **@reusable-ui/drag-state** via npm or yarn:

```sh
npm install @reusable-ui/drag-state
# or
yarn add @reusable-ui/drag-state
```

## 🧩 Exported Hooks

### `useDragState(props, options?)`

Resolves the drag state, current transition phase, associated CSS classname, and animation event handlers based on component props, optional default configuration, and animation lifecycle.

- Supports controlled drag state, when `dragged` is set to `true` or `false`.
- Supports diagnostic mode, when `dragged` is set to `'auto'`, which derives the effective drag from `computedDrag`.

#### 💡 Usage Example

```tsx
import React, { FC, useEffect } from 'react';
import {
    useDragState,
    DragStateProps,
} from '@reusable-ui/drag-state';
import {
    usePressState,
} from '@reusable-ui/press-state';
import styles from './DraggableOption.module.css';

export interface CustomButtonProps extends
    DragStateProps
{}

// A draggable option component with custom drag logic.
export const DraggableOption: FC<CustomButtonProps> = (props) => {
    const {
        // Allows derived components to override the internal drag logic:
        computedDrag : externalComputedDrag,
        
        ...restProps
    } = props;
    
    // Supply `computedDrag` from press-state or external override:
    const { actualPressed } = usePressState(...);
    // const actualPressed = useResolvedPressed(...); // Alternatively use `useResolvedPressed(...)`
    const internalComputedDrag = actualPressed;
    const isExternallyComputed = (externalComputedDrag !== undefined);
    const computedDrag         = isExternallyComputed ? externalComputedDrag : internalComputedDrag;
    
    useEffect(() => {
        if (isExternallyComputed) return;
        
        // Perform internal drag logic here:
        // setInternalComputedDrag(true);
    }, [isExternallyComputed]);
    
    const {
        dragged,
        dragOffset,
        actualDragged,
        dragPhase,
        dragClassname,
        dragStyle,
        
        handleAnimationStart,
        handleAnimationEnd,
        handleAnimationCancel,
        handlePointerDown,
        handlePointerMove,
    } = useDragState({
        computedDrag,
        ...restProps,
    }, {
        defaultDragged    : 'auto',                   // Defaults to diagnostic mode.
        animationPattern  : ['dragging', 'dropping'], // Matches animation names ending with 'dragging' or 'dropping'.
        bubblingAnimation : false,                    // Ignores bubbling animation events from children.
    });
    
    return (
        <div
            className={`${styles.button} ${dragClassname}`}
            style={dragStyle}
            
            onAnimationStart={handleAnimationStart}
            onAnimationEnd={handleAnimationEnd}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
        >
            <p>Drag this component to somewhere else.</p>
            {dragged  && <p className={styles.dragged}>Dragged</p>}
            {!dragged && <p className={styles.dropped}>Dropped</p>}
        </div>
    );
};
```

#### 🧠 Transition Animation Behavior

The hook manages transitions between `dragged` and `dropped` states using a unified animation flow:

- If a transition is already in progress, new intent (e.g., switching from dragged to dropped) is deferred until the current animation completes.
- Once the active animation finishes, the latest intent is resumed and the corresponding transition begins.
- This ensures animations are never interrupted mid-flight and outdated transitions are discarded.

#### 🔒 Disabled Behavior
- **Always dropped when disabled**: Components are forced into a dropped state whenever `disabled` is active, regardless of `dragged` or `computedDrag` values.  
- **On re-enable**:
    - **Auto mode**: The component remains dropped until the user explicitly re-drags (delegated by press-state or external logic).
    - **Explicit (`true`/`false`) modes**: The component resumes following the provided value.  
- **Drop lock responsibility**:
    - In explicit/external modes, implementors must manage a persistent drop in their own state (for example, suppressing `true` until a new `pointerdown` event is observed).  
- **Rationale**: Drag is a discrete state — past drag actions are ignored when toggling disabled, preventing phantom restoration and ensuring accessibility consistency.

### `useResolvedDragged(props, options?)`

Resolves the current dragged/dropped state.

Useful for derived components that need to determine whether the base component is dragged or dropped.

The resolved drag state **should** be forwarded to the base component via the `dragged` prop,
allowing the base component to rely on the derived component for drag and drop handling
without observing the drag state itself.

Unlike `useDragState()`, which handles animation and lifecycle, `useResolvedDragged()` performs a lightweight resolution of the effective drag value.

- No internal state or uncontrolled fallback.
- `'auto'` is treated as a declarative diagnostic mode.
- Ideal for components that **consume** the resolved `dragged` state.

---

## 🎨 CSS Selectors & Conditional Rule Helpers

```ts
import {
    // Drag Selectors:
    isDraggedSelector,           // Targets `.is-dragged` class
    isDroppedSelector,           // Targets `.is-dropped` class
    isDraggingSelector,          // Targets `.is-dragging` class
    isDroppingSelector,          // Targets `.is-dropping` class
    isDraggingOrDraggedSelector, // Targets `.is-dragging` and `.is-dragged` class
    isDroppingOrDroppedSelector, // Targets `.is-dropping` and `.is-dropped` class
    
    // Conditional styling helpers:
    ifDragged,           // Applies the given `styles` to elements in the fully dragged state.
    ifDropped,           // Applies the given `styles` to elements in the fully dropped state.
    ifDragging,          // Applies the given `styles` to elements currently in the dragging transition.
    ifDropping,          // Applies the given `styles` to elements currently in the dropping transition.
    ifDraggingOrDragged, // Applies the given `styles` to elements that are either in the dragging transition or fully dragged.
    ifDroppingOrDropped, // Applies the given `styles` to elements that are either in the dropping transition or fully dropped.
} from '@reusable-ui/drag-state';
import { style, rule } from '@cssfn/core';

export const componentStyle = () => style({
    fontSize: '1rem',
    ...ifDraggingOrDragged({
        opacity: 0.5,
    }),
    ...ifDroppingOrDropped({
        opacity: 1,
    }),
    
    // Alternative approach using explicit selectors:
    ...rule(isDraggingOrDraggedSelector, { // equivalent to `ifDraggingOrDragged`
        pointerEvents: 'none',
    }),
    ...rule(isDroppingOrDroppedSelector, { // equivalent to `ifDroppingOrDropped`
        pointerEvents: 'auto',
    }),
});
```

---

## 🧩 Exported CSS Hooks

### `usingDragState(options?: CssDragStateOptions): CssDragState`

Generates CSS rules that conditionally apply the drag/drop animations based on current dragged state, and exposes drag/drop-related CSS variables for use in conditional styling.

#### Supporting Variables (Advanced Use)

These variables are only active during their respective transition phases.  
Use `switchOf(...)` to ensure graceful fallback when inactive.

| Variable            | Active When...                  | Purpose                                                                      |
|---------------------|---------------------------------|------------------------------------------------------------------------------|
| `draggingAnimation` | `.is-dragging`                  | Runs the dragging animation sequence                                         |
| `droppingAnimation` | `.is-dropping`                  | Runs the dropping animation sequence                                         |
| `isDragged`         | `.is-dragged` or `.is-dragging` | Conditional variable for the dragged state                                   |
| `isDropped`         | `.is-dropped` or `.is-dropping` | Conditional variable for the dropped state                                   |
| `dragOffsetX/Y`     | Always available                | Aligns drag components to the pointer position during dragging               |
| `dragFactor`        | Always available (animatable)   | Normalized factor: 0 = dropped, 1 = dragged, interpolates during transitions |
| `dragFactorCond`    | Not fully dropped               | Conditional mirror of `dragFactor`, drops to `unset` when fully dropped      |

#### 💡 Usage Example

```ts
// Animation feature:
import { usingAnimationFeature } from '@reusable-ui/animation-feature';

// Dragged/dropped state:
import { usingDragState } from '@reusable-ui/drag-state';

// CSS-in-JS:
import { style, vars, keyframes } from '@cssfn/core';

export const draggableBoxStyle = () => {
    // Feature: animation handling
    const {
        animationFeatureRule,
        animationFeatureVars: { animation },
    } = usingAnimationFeature();
    
    // Feature: drag/drop lifecycle
    const {
        dragStateRule,
        dragStateVars: { isDragged, isDropped, dragOffsetX, dragOffsetY, dragFactor },
    } = usingDragState({
        draggingAnimation : 'var(--box-dragging)',
        droppingAnimation : 'var(--box-dropping)',
    });
    
    return style({
        display: 'flex',
        // Define component styling here.
        
        // Apply animation feature rules:
        ...animationFeatureRule(),
        
        // Apply dragged/dropped state rules:
        ...dragStateRule(),
        
        // Dragging animation: interpolate dragFactor from 0 → 1
        ...vars({
            '--box-dragging': [
                ['0.3s', 'ease-out', 'both', 'transition-dragging'],
            ],
        }),
        ...keyframes('transition-dragging', {
            from : { [dragFactor]: 0 },
            to   : { [dragFactor]: 1 },
        }),
        
        // Dropping animation: interpolate dragFactor from 1 → 0
        ...vars({
            '--box-dropping': [
                ['0.3s', 'ease-out', 'both', 'transition-dropping'],
            ],
        }),
        ...keyframes('transition-dropping', {
            from : { [dragFactor]: 1 },
            to   : { [dragFactor]: 0 },
        }),
        
        // Example usage:
        // - Smoothly move the element from its original position to the pointer position.
        // - 0 → original position, 1 → pointer position.
        transform: `translate(calc(${dragOffsetX} * 1px * ${dragFactor}), calc(${dragOffsetY} * 1px * ${dragFactor}))`,
        
        // Apply composed animations:
        animation,
    });
};
```

#### 🧠 Resolution Logic

The `draggingAnimation` and `droppingAnimation` variables are only defined during **dragging** and **dropping** phases.

These variables are registered to `@reusable-ui/animation-feature`, so you typically don’t need to consume them directly.  
Instead, use `animationFeatureVars.animation` from `usingAnimationFeature()` to apply the unified animation stack—combining drag/drop animations with other state-driven transitions.

---

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/drag-state** is a state management within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/drag-state**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/drag-state brings expressive, adaptive drag styling to your UI.**  
Give it a ⭐ on GitHub if you find it useful!  
