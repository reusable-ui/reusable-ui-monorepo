# @reusable-ui/theme-variant 📦

**theme-variant** varies component appearance by theme color options (`primary`, `secondary`, `success`, `warning`, `danger`, etc.).

It maps component surface colors (background, foreground, decoration, border, and ring) across `regular`, `mild`, and `outlined` variants to the color shades of the active theme, exposing them as CSS variables.
It does not implement visual styling itself — built-in features, styling authors, and downstream features consume these resolved surface colors to style backgrounds, text, icons and graphics, borders, focus indicators, shadows, and more, while keeping everything in harmony with the active theme.

With **theme-variant**, you can:

- **Build themeable components** such as buttons, cards, badges, and input fields.
- **Keep component visuals harmonious** by driving backgrounds, text, icons/graphics, borders, focus indicators, and shadows from a cohesive theme.
- **Drive conditional styles** by targeting theme-specific CSS selectors.

## ✨ Features
✔ Semantic theme tokens including `primary`, `secondary`, `success`, `warning`, `danger`, and custom themes  
✔ Surface color variables (background, foreground, decoration, border, and ring) across `regular`, `mild`, and `outlined` variants  
✔ CSS selectors and conditional rule helpers for theme-specific styling  
✔ Temporarily override the active theme for conditional states such as **error**, **success**, or **warning**  

## 📦 Installation
Install **@reusable-ui/theme-variant** via npm or yarn:

```sh
npm install @reusable-ui/theme-variant
# or
yarn add @reusable-ui/theme-variant
```

## 🧩 Exported Hooks

### `useThemeVariant(props, options)`

Resolves the theme value along with its associated CSS classname, based on component props, optional default configuration, and parent context.

#### 💡 Usage Example

```tsx
import React, { FC } from 'react';
import {
    useThemeVariant,
    ThemeVariantProps,
} from '@reusable-ui/theme-variant';
import styles from './ThemeableCard.module.css';

export interface ThemeableCardProps extends ThemeVariantProps {}

/**
 * A themeable card component that adapts based on the given theme.
 * Supports `primary`, `secondary`, `danger`, etc.
 */
export const ThemeableCard : FC<ThemeableCardProps> = (props) => {
    const {
        theme,
        themeClassname,
    } = useThemeVariant(props, {
        defaultTheme: 'primary', // fallback if not provided
    });
    
    return (
        <div
            className={`${styles.box} ${themeClassname}`}
        >
            <strong>Resolved theme:</strong> {theme}
        </div>
    );
};
```

#### 🧠 Theme Resolution Strategy

The hook determines the final theme using the following priority:
1. **Explicit Prop Override**  
   - If `props.theme` is a value other than `'inherit'`, it takes precedence.
2. **Relative Resolution**  
   - If set to `'inherit'`, uses the value from context, if available (`ThemeVariantProvider`).
3. **Fallback Logic**  
   - Uses `options.defaultTheme` if provided.
   - Defaults to system default if none is provided.

#### 🧬 Context Propagation

Use `<ThemeVariantProvider>` to share theme with descendant components:

```tsx
import React, { ReactNode, FC } from 'react';
import {
    ThemeVariantProps,
    ThemeVariantProvider,
    useThemeVariant,
} from '@reusable-ui/theme-variant';

export interface ParentComponentProps extends ThemeVariantProps {
    children ?: ReactNode
}

/**
 * A component that shares its theme with descendant components.
 */
export const ParentComponent: FC<ParentComponentProps> = (props) => {
    // Resolve theme value from props:
    const { theme } = useThemeVariant(props, {
        defaultTheme: 'primary', // fallback if not provided
    });
    
    // Propagate theme value to descendants:
    return (
        <ThemeVariantProvider theme={theme}>
            {props.children}
        </ThemeVariantProvider>
    );
};
```

---

### `useResolvedTheme(props, options)`

Resolves the current theme variant.

Useful for derived components that need to determine the current theme of the base component.

Resolution priority:
- `'inherit'` : uses the theme value from context.
- Otherwise   : uses the explicitly provided theme value as-is.

## 🎨 CSS Selectors & Conditional Rule Helpers

```ts
import {
    // Theme Selectors:
    isThemeSelector, // Targets `.t-${theme}` class
    
    // Conditional styling helpers:
    ifTheme,         // Applies styles to a specific theme
} from '@reusable-ui/theme-variant';
import { style, rule } from '@cssfn/core';

export const componentStyle = () => style({
    display: 'grid',
    padding: '1rem',
    color: 'currentColor',
    ...ifTheme('success', {
        backgroundColor: 'lightgreen',
        color: 'darkgreen',
    }),
    ...ifTheme('danger', {
        backgroundColor: 'pink',
        color: 'darkred',
    }),
    ...rule(isThemeSelector('warning'), {
        backgroundColor: 'yellow',
        color: 'black',
    }),
});
```

---

## 🧩 Exported CSS Hooks

### `usingThemeVariant()`

Generates CSS rules that switch color shades based on the currently active theme, and exposes theme-related CSS variables for coloring components.

Automatically maps color shades (e.g. background, foreground, decoration, border) to the appropriate color variables from `@reusable-ui/color-config`, depending on the currently active theme.
Supports multiple styling modes like **regular**, **mild**, and **outlined**.

#### 💡 Usage Example

```ts
import {
    usingThemeVariant,
} from '@reusable-ui/theme-variant';
import {
    ifOutlined,
} from '@reusable-ui/outlined-variant';
import { style } from '@cssfn/core';

export const componentStyle = () => {
    const { themeVariantRule, themeVariantVars } = usingThemeVariant();
    
    return style({
        display: 'flex',
        // Define component styling here.
        
        // Apply theme-specific variable overrides:
        ...themeVariantRule(),
        
        // Use semantic theme variables in styling:
        backgroundColor     : themeVariantVars.regularBackg,
        color               : themeVariantVars.regularForeg,
        
        // Apply outlined variant styling:
        ...ifOutlined({
            backgroundColor : 'transparent',
            color           : themeVariantVars.outlinedForeg,
        }),
    });
};
```

#### 🧠 How It Works

- For each registered theme (e.g. `primary`, `danger`, `success`, etc.), the hook generates scoped rules like:
    ```css
    &.t-primary {
        --t-regularBackg  : var(--col-primaryBase);
        --t-regularForeg  : var(--col-primaryFlip);
        --t-regularBorder : var(--col-primaryBold);
        ...
    }
    ```
- These rules ensure that semantic theme variables (`--t-regularBackg`, `--t-regularForeg`, etc.) resolve to the correct theme-specific values depending on the active theme variant.
- You can then use those theme variables in your component styles:
    ```ts
    style({
        backgroundColor : themeVariantVars.regularBackg, // gets: `var(--t-regularBackg)`
        color           : themeVariantVars.regularForeg, // gets: `var(--t-regularForeg)`
    });
    ```

### `usingThemeOverride(theme)`

Overrides the current theme by injecting theme-specific CSS variables.

Useful for conditional states such as **error**, **success**, **warning**, etc.  
The returned `CssRule` should be scoped within a conditional selector (e.g. `:invalid`, `.error`, `.success`) to avoid applying the override unconditionally.

#### 💡 Usage Example

```ts
import {
    usingThemeVariant,
    usingThemeOverride,
} from '@reusable-ui/theme-variant';
import {
    ifOutlined,
} from '@reusable-ui/outlined-variant';
import { style, rule, switchOf } from '@cssfn/core';

export const componentStyle = () => {
    const { themeVariantRule, themeVariantVars } = usingThemeVariant();
    
    return style({
        display: 'flex',
        // Define component styling here.
        
        // Apply theme-specific variable overrides:
        ...themeVariantRule(),
        
        // Use semantic theme variables with fallback chaining:
        backgroundColor     : switchOf(
            themeVariantVars.regularBackgOverride,
            themeVariantVars.regularBackg,
        ),
        color               : switchOf(
            themeVariantVars.regularForegOverride,
            themeVariantVars.regularForeg,
        ),
        
        // Apply outlined variant styling:
        ...ifOutlined({
            backgroundColor : 'transparent',
            color           : switchOf(
                themeVariantVars.outlinedForegOverride,
                themeVariantVars.outlinedForeg,
            ),
        }),
        
        // Override theme when component is invalid:
        ...rule(':invalid', {
            ...usingThemeOverride('danger'),
        }),
        
        // Override theme when component is valid:
        ...rule(':valid', {
            ...usingThemeOverride('success'),
        }),
    });
};
```

#### 🧠 How It Works

- `usingThemeOverride('danger')` injects high-priority theme variables like:
    ```css
    --t-regularBackgOverride  : var(--col-dangerBase);
    --t-regularForegOverride  : var(--col-dangerFlip);
    --t-regularBorderOverride : var(--col-dangerBold);
    ...
    ```
- These override the default theme resolution using `switchOf(...)`, which selects the first defined value in the chain:
    ```ts
    style({
        backgroundColor : switchOf(
            themeVariantVars.regularBackgOverride,
            themeVariantVars.regularBackg,
        ), // Will be rendered to: `var(--t-regularBackgOverride, var(--t-regularBackg))`
    });
    ```

---

## 📖 Part of the Reusable-UI Framework  
**@reusable-ui/theme-variant** is a variant utility within the [Reusable-UI](https://github.com/reusable-ui/reusable-ui-monorepo) project.  
For full UI components, visit **@reusable-ui/core** and **@reusable-ui/components**.

## 🤝 Contributing  
Want to improve **@reusable-ui/theme-variant**? Check out our [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines!  

## 🛡️ License  
Licensed under the **MIT License** – see the [LICENSE](./LICENSE) file for details.  

---

🚀 **@reusable-ui/theme-variant enables theme-aware styling with ergonomic React hooks.**  
Give it a ⭐ on GitHub if you find it useful!  
