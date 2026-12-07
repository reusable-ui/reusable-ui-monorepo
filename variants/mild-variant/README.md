# @reusable-ui/mild-variant 📦

**mild-variant** varies component appearance by mild mode (reading-friendly presentation).

It resolves mild state and exposes CSS variables (`--isMild`, `--notMild`, `--mildFactor`) for conditional styling.
It does not implement visual styling itself — styling authors and downstream features consume these variables to drive conditional reading mode and visual rules.

With **mild-variant**, you can:

- **Build reading-friendly components** such as text fields, cards, descriptions, and content-focused UI elements.
- **Support flexible `mild` prop modes** including boolean states (`true` / `false`), or `inherit` / `invert` relative to the parent.
- **Drive conditional styles** using boolean-like flag gates or a numeric factor formula.

## ✨ Features
✔ Declarative mild modes including `true` (mild), `false` (not-mild), or `inherit` / `invert`  
✔ Boolean-like flag variables for conditional, gated styling  
✔ Numeric factor variable for conditional, formula-driven styling  
✔ CSS selectors and conditional rule helpers for mild-aware styling  

## 📦 Installation
Install **@reusable-ui/mild-variant** via npm or yarn:

```sh
npm install @reusable-ui/mild-variant
# or
yarn add @reusable-ui/mild-variant
```

## 🧩 Exported Hooks

### `useMildVariant(props, options)`

Resolves the mild state along with its associated CSS classname, based on component props, optional default configuration, and parent context.

#### 💡 Usage Example

```tsx
import React, { FC } from 'react';
import {
    useMildVariant,
    MildVariantProps,
} from '@reusable-ui/mild-variant';
import styles from './MildBox.module.css';

export interface MildBoxProps extends MildVariantProps {}

/**
 * A box that conditionally softens (reading friendly) its appearance.
 */
export const MildBox: FC<MildBoxProps> = (props) => {
    const {
        mild,
        mildClassname,
    } = useMildVariant(props, {
        defaultMild: false, // fallback if not provided
    });
    
    return (
        <div
            className={`${styles.box} ${mildClassname}`}
        >
            {mild && <span className={styles.badge}>🔔</span>}
            <p>Additional details go here.</p>
        </div>
    );
};
```

#### 🧠 Mild-Enables Resolution Strategy

The hook determines the final mild state using the following priority:
1. **Explicit Prop Override**  
   - If `props.mild` is `true` or `false`, it takes precedence.
2. **Relative Resolution**  
   - If set to `'inherit'`, uses the value from context, if available (`MildVariantProvider`).
   - If set to `'invert'`, flips the inherited value (`true` ⇄ `false`).
3. **Fallback Logic**  
   - Uses `options.defaultMild` if provided.
   - Defaults to system default if none is provided.

#### 🧬 Context Propagation

Use `<MildVariantProvider>` to share mild state with descendant components:

```tsx
import React, { ReactNode, FC } from 'react';
import {
    MildVariantProps,
    MildVariantProvider,
    useMildVariant,
} from '@reusable-ui/mild-variant';

export interface ParentComponentProps extends MildVariantProps {
    children ?: ReactNode
}

/**
 * A component that shares its mild state with descendant components.
 */
export const ParentComponent: FC<ParentComponentProps> = (props) => {
    // Resolve mild state from props:
    const { mild } = useMildVariant(props, {
        defaultMild: false, // fallback if not provided
    });
    
    // Propagate mild state to descendants:
    return (
        <MildVariantProvider mild={mild}>
            {props.children}
        </MildVariantProvider>
    );
};
```

---

### `useResolvedMild(props, options)`

Resolves the current mild variant.

Useful for derived components that need to determine the current mild variant of the base component.

Resolution priority:
- `'inherit'` : uses the mild value from context.
- `'invert'`  : flips the mild value from context (`true` ⇄ `false`).
- Otherwise   : uses the explicitly provided mild value as-is.

## 🎨 CSS Selectors & Conditional Rule Helpers

```ts
import {
    // Softens Selectors:
    isMildSelector,    // Targets `.is-mild` classes
    isNotMildSelector, // Targets `.not-mild` classes
    
    // Conditional styling helpers:
    ifMild,            // Applies styles to mild elements
    ifNotMild,         // Applies styles to non-mild elements
} from '@reusable-ui/mild-variant';
import { style, rule } from '@cssfn/core';

export const componentStyle = () => style({
    fontSize: '1rem',
    ...ifMild({
        backgroundColor: 'lightblue',
        color: 'darkblue',
    }),
    ...ifNotMild({
        backgroundColor: 'blue',
        color: 'white',
    }),
    
    // Alternative approach using explicit selectors:
    ...rule(isMildSelector, { // equivalent to `ifMild`
        borderColor: 'blue',
    }),
    ...rule(isNotMildSelector, { // equivalent to `ifNotMild`
        borderColor: 'darkblue',
    }),
});
```

---

## 🧩 Exported CSS Hooks

### `usingMildVariant()`

Generates CSS rules that toggle mild-related CSS variables based on current mild mode, and exposes those variables for conditional styling.

#### 💡 Usage Example

```ts
import {
    usingMildVariant,
} from '@reusable-ui/mild-variant';
import { style, fallback } from '@cssfn/core';

export const componentStyle = () => {
    const {
        mildVariantRule,
        mildVariantVars: { isMild, notMild, mildFactor },
    } = usingMildVariant();
    
    return style({
        display: 'flex',
        // Define component styling here.
        
        // Apply mild-related variable rules:
        ...mildVariantRule(),
        
        // Tips: Use `fallback()` to apply duplicate CSS properties without overriding — ensures all declarations are preserved:
        
        // Apply conditional styling based on current mild mode:
        ...fallback({
            // Mild styling:
            fontWeight     : `${isMild} lighter`,
            textDecoration : `${isMild} underline`,
        }),
        ...fallback({
            // Non-mild styling:
            fontWeight     : `${notMild} normal`,
            textDecoration : `${notMild} none`,
        }),
        opacity: `calc(1 - ${mildFactor})`,
    });
};
```

#### 🧠 How It Works

- `usingMildVariant()` generates scoped rules like:
    ```css
    &.is-mild {
        --isMild: ;       /* Valid    when mild mode is enabled. */
        --notMild: unset; /* Poisoned when mild mode is enabled. */
        
        --mildFactor: 1;  /* 1 → mild mode is enabled. */
    }
    
    &.not-mild {
        --isMild: unset;  /* Poisoned when mild mode is disabled. */
        --notMild: ;      /* Valid    when mild mode is disabled. */
        
        --mildFactor: 0;  /* 0 → mild mode is disabled. */
    }
    ```
- These first two variables act as conditional switches:
    - If `unset`, they **poison** dependent properties, causing the browser to ignore them.
    - If declared with an empty value, they **reactivate** dependent properties without altering their values.
- You can use them directly in your styles:
    ```ts
    style({
        fontWeight     : `${mildVariantVars.isMild} lighter`,   // Will be rendered to: `font-weight: var(--isMild) lighter;`       (becomes valid only when in mild mode)
        textDecoration : `${mildVariantVars.isMild} underline`, // Will be rendered to: `text-decoration: var(--isMild) underline;` (becomes valid only when in mild mode)
    });
    ```

---

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/mild-variant** is a variant utility within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/mild-variant**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/mild-variant enhances your UI with gentle styling tailored for comfortable content presentation.**  
Give it a ⭐ on GitHub if you find it useful!  
