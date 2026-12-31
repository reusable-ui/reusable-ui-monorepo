# @reusable-ui/sort-effect 📦

**sort-effect** styles and animates sortable items to confirm that the items have been rearranged.

In the DOM, sorting happens instantly and can easily go unnoticed by the human eye — items simply snap into place.
`sort-effect` slows that movement down visually, letting each item glide smoothly from its previous position into its new spot so the rearrangement process is noticeable.

Without sort-effect, manually animating each item into place takes complex position computations, flip offset tracking, and repetitive wiring.  
With sort-effect, that visual illusion is wired out of the box using `sortFactor`, `sortItemOffsetX`, and `sortItemOffsetY` supplied by `sort-state` under the hood.

Following that `sortFactor` progression alongside the computed offsets for each item, it gradually moves each item from its unsorted position into its new sorted place (see *How CSS Sort Effect Works* for details),
manipulating CSS `transform` for each item under the hood.

With **sort-effect**, you can:

- **Confirm reordering visually** — turning instant DOM reorder mutations into smooth, noticeable motion as items glide into their new order.
- **Integrate seamlessly** with `transform-feature` on each sortable item to form a unified CSS `transform` stack.

## ✨ Features
✔ Ready-to-use sort effect that clearly moves each item into its new sorted place  
✔ Smoothly moves items from their temporary unsorted offsets into their new placements as sort state progresses  
✔ Composes cleanly with the unified `transform` stack across state-driven effects  
✔ CSS-first reactivity — browser's CSS engine handles interpolation with zero JS runtime overhead  
✔ Powered by `@cssfn/core` — supports AOT for fast page loads and JIT for dynamic styling  

## 📦 Installation
Install **@reusable-ui/sort-effect** via npm or yarn:

```sh
npm install @reusable-ui/sort-effect
# or
yarn add @reusable-ui/sort-effect
```

## 🧩 Exported CSS Hooks

### `usingSortEffect(options?: CssSortEffectOptions): CssSortEffect`

Applies sorting effects that animate items from their previous positions into their new sorted order,
making components **visually rearranged** during sorting.

Exposes strongly typed CSS variables for transitional effects.

Smoothly transitions between unsorted and sorted states
by gradually moving each item from its original unsorted position toward its new sorted order.

⚠️ Important Usage Note:
- Apply `usingSortEffect()` to each **sortable item element** (the individual items),
  **not** to the parent sortable container.
- Applying the effect at the item level ensures that the correct per-item sorting movements are applied.
- Make sure to also apply `...transformFeatureRule()` and the `transform` variable
  from `@reusable-ui/transform-feature` to the sortable items,
  so that the rearrangement transform works correctly.

#### 💡 Usage Example

```ts
// Features:
import { usingAnimationFeature } from '@reusable-ui/animation-feature';
import { usingTransformFeature } from '@reusable-ui/transform-feature';

// States:
import { usingSortState } from '@reusable-ui/sort-state';

// Effects:
import { usingSortEffect } from '@reusable-ui/sort-effect';

// CSS-in-JS:
import { style, vars, keyframes, children } from '@cssfn/core';

export const sortableListStyle = () => {
    // Features:
    const {
        animationFeatureRule,
        animationFeatureVars: { animation },
    } = usingAnimationFeature();
    const {
        transformFeatureRule,
        transformFeatureVars: { transform },
    } = usingTransformFeature();
    
    // States:
    
    // Sorting lifecycle:
    // - Exposes `sortFactor` (1 → 0) to represent sorting transition progress
    // - Associates sorting animation to drive `sortFactor` smoothly
    const {
        sortStateRule,
        sortStateVars: { sortFactor },
    } = usingSortState({
        sortingAnimation : 'var(--list-sorting)',
    });
    
    // Sorting visual effect:
    // - Consumes `sortFactor` from sort state
    // - Gradually translates the component items from their previous positions into their new sorted order
    // - Allows additional customization for sorting effects
    const {
        sortEffectRule,
    } = usingSortEffect({
        // Currently no options are available, reserved for future extension.
    });
    
    return style({
        display  : 'grid',
        // Base styling for the component goes here.
        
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
            
            // Attach feature rules (transform):
            ...transformFeatureRule(),
            
            // Attach sorting effect rules (visual items rearrangement during sorting):
            ...sortEffectRule(),
            
            // Apply transformation (from transform feature):
            transform,
        }),
    });
};
```

#### 🧠 How CSS Sort Effect Works

In the DOM, sorting actually happens **instantly** — items are already placed in their new sorted positions before the browser paints.
Without motion feedback, that reorder would look like an abrupt snap.

The [`@reusable-ui/sort-state`](https://www.npmjs.com/package/@reusable-ui/sort-state) package drives the `sortFactor` CSS variable, which reflects the progression of the unsorted illusion state (from fully mocked → fully neutralized), alongside per-item pixel offsets (`sortItemOffsetX` and `sortItemOffsetY`) that record each item's previous unsorted position.  

`sort-effect` consumes those variables and temporarily offsetting each item back to where it came from, then smoothly relaxing that offset to zero so it appears to glide into its new spot,
creating a **slow-mo FLIP illusion**.

##### **Temporarily Transform Effect**

After a sorting action occurs, actually the items are already placed in their new sorted positions.
Before the browser paints, the effect temporarily translates them back to their unsorted positions, creating an unsorted illusion.
Then, those offsets are gradually reduced to zero, so the items glide smoothly into their new places.

- Gradually translates each item from its original placement toward the unsorted position.
- At `factor = 1` → full unsorted illusion (items are temporarily shifted back to their unsorted positions before paint).
- At `factor = 0` → settled sorted baseline (no offset; items sit in their actual sorted layout).
- Between `1` and `0` → smooth interpolation as the illusion fades and items land in place.

##### ✨ Key Idea

- **`sort-state`** provides the *progress factor* (`sortFactor`) and *unsorted offsets* (`sortItemOffsetX`, `sortItemOffsetY`).
- **`sort-effect`** temporarily moves each items back to its unsorted position and then gradually fades the effect until sit to their actual placement.

## 📚 Related Packages

- [`@reusable-ui/sort-state`](https://www.npmjs.com/package/@reusable-ui/sort-state) – Provides sorting transition tracking for sortable components.

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/sort-effect** is a core utility within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/sort-effect**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/sort-effect delivers predictable, reusable visual rearranging feedback for sorting transitions in your UI.**  
Give it a ⭐ on GitHub if you find it useful!  
