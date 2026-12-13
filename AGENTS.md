# AGENTS.md

## Project Overview
`@reusable-ui` is a composable styling architecture and UI primitive ecosystem built on `@cssfn/core` CSS-in-JS and native CSS custom properties. Rather than hardcoding visual rules in components, packages resolve intent, variants, states, and design tokens into CSS variables, boolean-like flags, and numeric factors (often normalized `0 ↔ 1` or transition factors) that styling authors and downstream features consume for reactive, runtime-friendly styling and animations.

## Package Families
- **Configs (`@reusable-ui/*-config`)**: Global design tokens (color, border, radius, spacer, breakpoint, typo) exposed via CSS variables and JS helpers/object models; act as single sources of truth (often peer dependencies).
- **Variant bases & variants (`switch-variant`, `config-variant`, `@reusable-ui/*-variant`)**: Visual appearance/mode variations (`theme`, `size`, `orientation`, `flow-direction`, `emphasized`, `mild`, `outlined`, `stripped`, etc.).
- **States (`@reusable-ui/*-state`)**: Component interaction, lifecycle, or view conditions (system-observed like `hover`/`drag`, user-dispatched like `active`/`collapse`, or multi-value like `view`), including controlled/uncontrolled modes, change dispatchers/callbacks, and restricted (`disabled` / `readOnly`) handling.
- **Features & styles (`@reusable-ui/*-feature`, `@reusable-ui/*-style`, etc.)**: Composable visual property resolvers and animation/filter/transform/box-shadow stacks.

## Working Conventions & Guardrails
- **Stay strictly scoped**: Only edit files and packages relevant to the task; do not refactor unrelated code, change build/test configs, or add dependencies unless requested.
- **Respect the styling boundary**: Variant and state packages expose CSS variables, flags, factors, hooks, and selectors/helpers rather than embedding hard-coded visual themes or full component implementations.
- **Preserve package-specific mechanics**: Honor state dependencies (such as `press-state` for `drag-state`), control/restricted behaviors, and variable naming (`--is*`, `--not*`, `*Factor`, `--viewIndex`, `--prevViewIndex`, etc.) accurately.
- **Keep READMEs scannable**: Maintain clear, consistent structure across intros, `## ✨ Features` lists, API sections, and `package.json` keywords.
- **Verify before finishing**: Run targeted tests, typechecks, and linters for touched packages when applicable.

## Task-Specific Skills
Detailed formatting templates and package-family rules live in dedicated `SKILL.md` files under the project's skills directory (for example, README intros and `## ✨ Features` sections). Load the relevant skill when working on those tasks rather than expanding `AGENTS.md` with long templates.
