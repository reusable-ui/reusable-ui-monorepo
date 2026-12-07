# @reusable-ui/outlined-variant 📦

**outlined-variant** varies component appearance by outlined mode (backgroundless, sharp border presentation).

It resolves outlined state and exposes CSS variables (`--isOutlined`, `--notOutlined`, `--outlinedFactor`) for conditional styling.
It does not implement visual styling itself — styling authors and downstream features consume these variables to drive conditional outlined mode and visual rules.

With **outlined-variant**, you can:

- **Build outline-aware components** such as buttons, cards, badges, alerts, and components that preserve underlying backgrounds or imagery.
- **Support flexible `outlined` prop modes** including boolean states (`true` / `false`), or `inherit` / `invert` relative to the parent.
- **Drive conditional styles** using boolean-like flag gates or a numeric factor formula.

## ✨ Features
✔ Declarative outlined modes including `true` (outlined), `false` (not-outlined), or `inherit` / `invert`  
✔ Boolean-like flag variables for conditional, gated styling  
✔ Numeric factor variable for conditional, formula-driven styling  
✔ CSS selectors and conditional rule helpers for outlined-aware styling  

## 📦 Installation
Install **@reusable-ui/outlined-variant** via npm or yarn:

```sh
npm install @reusable-ui/outlined-variant
# or
yarn add @reusable-ui/outlined-variant
```

## 🧩 Exported Hooks

### `useOutlinedVariant(props, options)`

Resolves the outlined state along with its associated CSS classname, based on component props, optional default configuration, and parent context.

#### 💡 Usage Example

```tsx
import React, { FC } from 'react';
import {
    useOutlinedVariant,
    OutlinedVariantProps,
} from '@reusable-ui/outlined-variant';
import styles from './OutlinedBox.module.css';

export interface OutlinedBoxProps extends OutlinedVariantProps {}

// A box that conditionally outlines its appearance.
export const OutlinedBox: FC<OutlinedBoxProps> = (props) => {
    const {
        outlined,
        outlinedClassname,
    } = useOutlinedVariant(props, {
        defaultOutlined: false, // fallback if not provided
    });
    
    return (
        <div
            className={`${styles.box} ${outlinedClassname}`}
        >
            {outlined && <span className={styles.badge}>🔔</span>}
            <p>Additional details go here.</p>
        </div>
    );
};
```

#### 🧠 Outline Resolution Strategy

The hook determines the final outlined state using the following priority:
1. **Explicit Prop Override**  
   - If `props.outlined` is `true` or `false`, it takes precedence.
2. **Relative Resolution**  
   - If set to `'inherit'`, uses the value from context, if available (`OutlinedVariantProvider`).
   - If set to `'invert'`, flips the inherited value (`true` ⇄ `false`).
3. **Fallback Logic**  
   - Uses `options.defaultOutlined` if provided.
   - Defaults to system default if none is provided.

#### 🧬 Context Propagation

Use `<OutlinedVariantProvider>` to share outlined state with descendant components:

```tsx
import React, { ReactNode, FC } from 'react';
import {
    OutlinedVariantProps,
    OutlinedVariantProvider,
    useOutlinedVariant,
} from '@reusable-ui/outlined-variant';

export interface ParentComponentProps extends OutlinedVariantProps {
    children ?: ReactNode
}

// A component that shares its outlined state with descendant components.
export const ParentComponent: FC<ParentComponentProps> = (props) => {
    // Resolve outlined state from props:
    const { outlined } = useOutlinedVariant(props, {
        defaultOutlined: false, // fallback if not provided
    });
    
    // Propagate outlined state to descendants:
    return (
        <OutlinedVariantProvider outlined={outlined}>
            {props.children}
        </OutlinedVariantProvider>
    );
};
```

---

### `useResolvedOutlined(props, options)`

Resolves the current outlined variant.

Useful for derived components that need to determine the current outlined variant of the base component.

Resolution priority:
- `'inherit'` : uses the outlined value from context.
- `'invert'`  : flips the outlined value from context (`true` ⇄ `false`).
- Otherwise   : uses the explicitly provided outlined value as-is.

## 🎨 CSS Selectors & Conditional Rule Helpers

```ts
import {
    // Outlined Selectors:
    isOutlinedSelector,    // Targets `.is-outlined` classes
    isNotOutlinedSelector, // Targets `.not-outlined` classes
    
    // Conditional styling helpers:
    ifOutlined,            // Applies styles to outlined elements
    ifNotOutlined,         // Applies styles to non-outlined elements
} from '@reusable-ui/outlined-variant';
import { style, rule } from '@cssfn/core';

export const componentStyle = () => style({
    fontSize: '1rem',
    ...ifOutlined({
        backgroundColor: 'transparent',
        color: 'blue',
    }),
    ...ifNotOutlined({
        backgroundColor: 'lightblue',
        color: 'darkblue',
    }),
    
    // Alternative approach using explicit selectors:
    ...rule(isOutlinedSelector, { // equivalent to `ifOutlined`
        borderColor: 'blue',
    }),
    ...rule(isNotOutlinedSelector, { // equivalent to `ifNotOutlined`
        borderColor: 'darkblue',
    }),
});
```

---

## 🧩 Exported CSS Hooks

### `usingOutlinedVariant()`

Generates CSS rules that toggle outlined-related CSS variables based on current outlined state, and exposes those variables for conditional styling.

#### 💡 Usage Example

```ts
import {
    usingOutlinedVariant,
} from '@reusable-ui/outlined-variant';
import { style, fallback } from '@cssfn/core';

export const componentStyle = () => {
    const {
        outlinedVariantRule,
        outlinedVariantVars: { isOutlined, notOutlined, outlinedFactor },
    } = usingOutlinedVariant();
    
    return style({
        display: 'flex',
        // Define component styling here.
        
        // Apply outlined-related variable rules:
        ...outlinedVariantRule(),
        
        // Tips: Use `fallback()` to apply duplicate CSS properties without overriding — ensures all declarations are preserved:
        
        // Apply conditional styling based on current outlined state:
        ...fallback({
            // Outlined styling:
            fontWeight     : `${isOutlined} bold`,
            textDecoration : `${isOutlined} underline`,
        }),
        ...fallback({
            // Non-outlined styling:
            fontWeight     : `${notOutlined} normal`,
            textDecoration : `${notOutlined} none`,
        }),
        opacity: `calc(1 - ${outlinedFactor})`,
    });
};
```

#### 🧠 How It Works

- `usingOutlinedVariant()` generates scoped rules like:
    ```css
    &.is-outlined {
        --isOutlined: ;       /* Valid    when outlined. */
        --notOutlined: unset; /* Poisoned when outlined. */
        
        --outlinedFactor: 1;  /* 1 → outlined. */
    }
    
    &.not-outlined {
        --isOutlined: unset;  /* Poisoned when not outlined. */
        --notOutlined: ;      /* Valid    when not outlined. */
        
        --outlinedFactor: 0;  /* 0 → not outlined. */
    }
    ```
- These first two variables act as conditional switches:
    - If `unset`, they **poison** dependent properties, causing the browser to ignore them.
    - If declared with an empty value, they **reactivate** dependent properties without altering their values.
- You can use them directly in your styles:
    ```ts
    style({
        fontWeight     : `${outlinedVariantVars.isOutlined} bold`,      // Will be rendered to: `font-weight: var(--isOutlined) bold;`          (becomes valid only when outlined)
        textDecoration : `${outlinedVariantVars.isOutlined} underline`, // Will be rendered to: `text-decoration: var(--isOutlined) underline;` (becomes valid only when outlined)
    });
    ```

---

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/outlined-variant** is a variant utility within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/outlined-variant**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/outlined-variant applies outlined styling with clarity and consistency across React components.**  
Give it a ⭐ on GitHub if you find it useful!  
