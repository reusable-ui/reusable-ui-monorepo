# @reusable-ui/sort-state 📦

**sort-state** allows sortable items to reorder smoothly to confirm that the items have been rearranged.

In the DOM, sorting happens instantly and can easily go unnoticed by the human eye — items simply snap into place.
We need a way to animate each item so it glides smoothly from its previous position into its new spot, making the rearrangement noticeable.

`sort-state` measures each item's movement during the sort action and exposes transient CSS variables (`--sortItemOffsetX`, `--sortItemOffsetY`, and `--sortFactor`) to enable sorting animations.
It does not implement visual animation itself — styling authors and downstream features consume these variables to animate items from their previous positions into their new sorted order.

With **sort-state**, you can:

- **Animate sorting transitions smoothly** in lists, galleries, grids, and other sortable components.
- **Follow a declarative sorting workflow** using staged data, commit, and clear callbacks.

## ✨ Features
✔ Measures item positions before and after sorting to compute per-item offsets  
✔ Declarative workflow via staged sort data → commit callback → clear staged data  
✔ Queues consecutive sorting actions so rapid updates stay smooth and predictable  
✔ Exposes per-item offset and sorting progress CSS variables for downstream effects  
✔ CSS selectors and conditional rule helpers for sort-aware styling  

## 📦 Installation
Install **@reusable-ui/sort-state** via npm or yarn:

```sh
npm install @reusable-ui/sort-state
# or
yarn add @reusable-ui/sort-state
```

## 🧩 Exported Hooks

### `useSortState(props, options?)`

Animates sorting transitions whenever a sorting activity occurs, making the changes feel visible and intuitive
by animating the items from their original unsorted positions into their new sorted order.

Without this hook, updating items directly (e.g. `setItems(items.toSorted(...))`)
reorders items immediately, without visual feedback of *how* items moved.  
With this hook, item positions are snapshotted before and after the sort,
and each item animates into place — clearly conveying the change.

#### 💡 Usage Example

```tsx
import React, { FC, useState } from 'react';
import { flushSync } from 'react-dom';
import {
    useSortState,
    SortStateProps,
} from '@reusable-ui/sort-state';
import styles from './SortableList.module.css';

// Example model with a stable id and metadata:
interface Product {
    id    : string
    name  : string
    price : number
    // Other fields...
}

export interface SortableListProps
    extends
        SortStateProps<Product[]>
{
}

// A list with sortable items and animated transitions:
export const SortableList: FC<SortableListProps> = (props) => {
    // Committed data currently rendered in the DOM:
    const [committedItems, setCommittedItems] = useState<Product[]>(() => {
        // Initialize with your data:
        return [];
    });
    
    // Temporary staged data (pending sorted order, not yet committed):
    const [internalStagedSortData, setInternalStagedSortData] = useState<Product[] | undefined>(undefined);
    
    // Props can override these defaults, allowing parent and derived components to control sorting:
    const {
        stagedSortData        = internalStagedSortData,
        onSortCommit          = (stagedSortData) => {
            // Use `flushSync` so React fully renders the committed state immediately within this callback:
            // - Ensures item positions can be diffed accurately between the **before and after** states.
            // - Produces correct movement offsets for the animation.
            flushSync(() => {
                // Commit the new sorted order:
                setCommittedItems(stagedSortData);
            });
        },
        onStagedSortDataClear = () => {
            // Clear staged state:
            setInternalStagedSortData(undefined);
        },
    } = props;
    
    // Hook manages animated sorting transitions:
    const {
        sorting,         // Activity flag
        sortClassname,   // CSS class for animation triggers
        sortItemRefs,    // Refs for sortable items
        sortItemOffsets, // Per-item movement
        sortItemStyles,  // Inline CSS variables
        
        handleAnimationStart,
        handleAnimationEnd,
        handleAnimationCancel,
    } = useSortState<HTMLDivElement, HTMLDivElement, Product[]>({
        stagedSortData,
        onSortCommit,
        onStagedSortDataClear,
    }, {
        animationPattern  : 'list-sorting', // Matches animation names ending with 'list-sorting'.
        bubblingAnimation : false,          // Ignores bubbling animation events from children.
    });
    
    // Example sort handler: stage a new sorted order without committing immediately:
    const handleSortByPrice = async () => {
        // Example synchronous sort:
        const sortedData = committedItems.toSorted((a, b) => a.price - b.price);
        
        // Example asynchronous sort:
        // const sortedData = await customAsyncSort(committedItems);
        
        // Do not commit directly (would skip animation):
        // setCommittedItems(sortedData);
        
        // Instead stage the new order:
        // - Snapshots current (unsorted) and next (sorted) positions.
        // - Runs animation by transitioning items from unsorted → sorted.
        setInternalStagedSortData(sortedData);
    };
    
    return (
        <div
            className={`${styles.list} ${sortClassname}`}
            
            onAnimationStart={handleAnimationStart}
            onAnimationEnd={handleAnimationEnd}
        >
            {committedItems.map(({ id, name, price }) => (
                <div
                    key={id}
                    ref={(element) => {
                        if (!element) return;
                        sortItemRefs.current.set(id, element);
                        return () => {
                            sortItemRefs.current.delete(id);
                        };
                    }}
                    className={styles.item}
                    style={sortItemStyles.get(id)}
                >
                    <p>{name}</p>
                    <p>{price}</p>
                </div>
            ))}
            
            <button onClick={handleSortByPrice}>Sort by price</button>
        </div>
    );
};
```

#### 🧠 How Sort State Works

When you trigger a sort action, `sort-state` quickly takes a **before and after snapshot** of where each item sits on the screen.  
From these snapshots, it calculates how far each item moved and exposes those pixel offsets (`--sortItemOffsetX`, `--sortItemOffsetY`) alongside a progress factor (`--sortFactor`).

Before the browser paints the new sorted order, styling authors or downstream effects use those offsets to temporarily place items back in their old spots — creating a brief unsorted illusion.
As `--sortFactor` gradually settles back to zero, those offsets fade away so the items glide smoothly into their new places.

- At `factor = 1` → full unsorted illusion (items are temporarily shifted back to their previous positions before paint).
- At `factor = 0` → settled sorted baseline (no offset; items sit in their actual sorted layout).
- Between `1` and `0` → smooth interpolation as the illusion fades and items land in place.

The result is a clear visual transition from *unsorted* → *sorted*, confirming that the items have been rearranged instead of snapping abruptly with no feedback.

---

## 🎨 CSS Selectors & Conditional Rule Helpers

```ts
import {
    // Sorting Selectors:
    isSortingSelector,    // Targets `.is-sorting`  classes
    isNotSortingSelector, // Targets `.not-sorting` classes
    
    // Conditional styling helpers:
    ifSorting,            // Applies styles to elements currently being sorted
    ifNotSorting,         // Applies styles to elements currently not being sorted (idle)
} from '@reusable-ui/sort-state';
import { style, rule } from '@cssfn/core';

export const componentStyle = () => style({
    fontSize: '1rem',
    ...ifSorting({
        opacity: 0.5,
        pointerEvents: 'none',
    }),
    ...ifNotSorting({
        opacity: 1,
        pointerEvents: 'auto',
    }),
    
    // Alternative approach using explicit selectors:
    ...rule(isSortingSelector, { // equivalent to `ifSorting`
        border: 'none',
    }),
    ...rule(isNotSortingSelector, { // equivalent to `ifNotSorting`
        border: 'solid 1px black',
    }),
});
```

---

## 🧩 Exported CSS Hooks

### `usingSortState(options?: CssSortStateOptions): CssSortState`

Generates CSS rules that conditionally apply the sorting transition whenever a sorting activity occurs,
and exposes sort-related CSS variables for conditional animation.

#### Supporting Variables (Advanced Use)

These variables are conditionally valid and may be **invalid** (`unset`) when the component is idle.  
Use `switchOf(...)` to ensure graceful fallback. Useful for conditional styling.

| Variable           | Active When...                | Purpose                                                                                     |
|--------------------|-------------------------------|---------------------------------------------------------------------------------------------|
| `sortingAnimation` | `.is-sorting` active          | Triggers sorting animation                                                                  |
| `sortFactor`       | Always available (animatable) | Normalized factor: 1 = unsorted illusion, 0 = fully sorted, interpolates during transitions |
| `sortFactorCond`   | Not fully sorted              | Conditional mirror of `sortFactor`, drops to `unset` when fully sorted                      |

#### 💡 Usage Example

```ts
// Features:
import { usingAnimationFeature } from '@reusable-ui/animation-feature';

// States:
import { usingSortState } from '@reusable-ui/sort-state';

// CSS-in-JS:
import { style, vars, keyframes, children } from '@cssfn/core';

export const sortableListStyle = () => {
    // Features:
    const {
        animationFeatureRule,
        animationFeatureVars: { animation },
    } = usingAnimationFeature();
    
    // States:
    
    // Sorting lifecycle:
    // - Exposes `sortFactor` (1 → 0) to represent sorting transition progress
    // - Associates sorting animation to drive `sortFactor` smoothly
    const {
        sortStateRule,
        sortStateVars: { sortItemOffsetX, sortItemOffsetY, sortFactor },
    } = usingSortState({
        sortingAnimation : 'var(--list-sorting)',
    });
    
    return style({
        display: 'grid',
        // Define component styling here.
        
        // Attach feature rules (animation):
        ...animationFeatureRule(),
        
        // Attach sorting state rules (tracks items movement during sorting):
        ...sortStateRule(),
        
        // Sorting animation: interpolate sortFactor from 1 → 0:
        ...vars({
            '--list-sorting': [
                ['0.3s', 'ease-out', 'both', 'sorting'],
            ],
        }),
        ...keyframes('sorting', {
            from : { [sortFactor]: 1 }, // Start fully unsorted.
            // '90%': { [sortFactor]: -0.2 }, // Optional overshoot for an "elastic" effect
            to   : { [sortFactor]: 0 }, // End fully sorted.
        }),
        
        // Example usage:
        
        // Apply animations (from animation feature):
        animation,
        
        ...children('.item', { // The individual items.
            display  : 'grid',
            // Base styling for each item goes here.
            
            // Translates each item from its unsorted position → sorted order:
            // - `sortItemOffsetX` and `sortItemOffsetY` are applied per item (via sortItemStyles).
            // - `sortFactor` applies at the container level, interpolating offsets over time.
            transform: `translate(calc(${sortItemOffsetX} * 1px * ${sortFactor}), calc(${sortItemOffsetY} * 1px * ${sortFactor}))`,
        }),
    });
}
```

#### 🧠 Resolution Logic

The `sortingAnimation` variable is conditionally defined when `.is-sorting` is active.  

The variable is already registered to `@reusable-ui/animation-feature`, so you typically don't need to consume it directly.  
Instead, use `animationFeatureVars.animation` from `usingAnimationFeature()` to apply the unified animation stack—combining sorting animation with other state-driven animations.

## Why Declarative Sorting Workflow

Originally, **sort-state** exposed an imperative sorting command pattern:

```ts
const sortItemRefs      = useRef<Map<Key, HTMLDivElement>>(new Map<Key, HTMLDivElement>());
const [items, setItems] = useState<ItemMetadata[]>(initialItems);

const {
    startSortTransition,
    sortClassname,   // CSS class for animation triggers
    sortItemOffsets, // Per-item movement
    sortItemStyles,  // Inline CSS variables
    ...animationHandlers,
} = useSortState(...);

const handleSort = () => {
    // Imperative: manually trigger the transition:
    startSortTransition(sortItemRefs, () => {
        // Commit new sorted order:
        setItems(items.toSorted(...));
    });
};

return items.map(...);
```

This pattern feels similar to React's `startTransition`.  
However, the imperative logic can only live inside the base component (e.g. `<Gallery>`).  
To reuse it in a derived component (e.g. `<SpecificGallery>`), you'd either need to re-implement the same hook logic, or expose `startSortTransition` via `useImperativeHandle` — which is awkward and uncommon in React design.

### Refactored: Declarative Workflow

To solve this, the API was redesigned around a **declarative workflow**:

```ts
const [items, setItems]    = useState<ItemMetadata[]>(initialItems);

// Local staged state for pending sort data:
const [internalStagedSortData, setInternalStagedSortData] = useState<ItemMetadata[] | undefined>(undefined);

// Props can override these defaults, allowing derived components to control sorting:
const {
    stagedSortData        = internalStagedSortData,
    onSortCommit          = (stagedSortData) => {
        // Commit new sorted order:
        setItems(stagedSortData);
    },
    onStagedSortDataClear = () => {
        // Clear staged state:
        setInternalStagedSortData(undefined);
    },
} = props;

const {
    sorting,         // Activity flag
    sortClassname,   // CSS class for animation triggers
    sortItemRefs,    // Refs for sortable items
    sortItemOffsets, // Per-item movement
    sortItemStyles,  // Inline CSS variables
    ...animationHandlers,
} = useSortState<HTMLDivElement, HTMLDivElement, ItemMetadata[]>({
    stagedSortData,
    onSortCommit,
    onStagedSortDataClear,
});

const handleSort = () => {
    // Just set staged data, hook handles commit + animation:
    setInternalStagedSortData(items.toSorted(...));
};

return items.map(...);
```

### Why This Matters

Because `stagedSortData`, `onSortCommit`, and `onStagedSortDataClear` are exposed as **optional props with internal defaults**, derived components can either:
- Use the built-in defaults for internal sorting, or  
- Override them to fit a specific use case.  

This makes sorting behavior **overridable and reusable** without duplicating `useSortState` hook — ensuring smoother onboarding, better ergonomics, and consistent animated feedback across components.

---

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/sort-state** is a state management within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/sort-state**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/sort-state animates sorting transitions in sortable UI components.**  
Give it a ⭐ on GitHub if you find it useful!  
