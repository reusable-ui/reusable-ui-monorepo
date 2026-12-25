---
name: readme-intro
description: Writes or polishes the opening intro section (title, opening description sentence, tracking/variable/styling-boundary paragraph, and "With <package>, you can:" list) for @reusable-ui package READMEs.
---

# README Intro Skill

## Purpose
Produce a clear, scannable top-of-page introduction for a `@reusable-ui` package `README.md` that establishes what the package does, how its signals/variables and styling boundary work, and what developers can do with it—without bloating the opening with full API docs or deep architectural comparisons.

## Dependencies
- **Delegate the opening line to `package-description`**: Use or follow the `package-description` skill to craft/validate the one-sentence summary, then format the opening line as:
  `# @reusable-ui/<package-name> 📦` followed by `**<package-name>** <lowercased description>`.

## Core Structure
1. **Heading & Opening Line**: `# @reusable-ui/<package-name> 📦` and `**<package-name>** <description from package-description>`.
2. **Mechanics & Styling Boundary**:
   - Follow the role-matched wiring/boundary shape from `references/family-patterns.md` (`[state-base]`, `[variant-or-css-base]`, `[implementation-state-or-variant]`, or `[resolver]`).
   - Include optional contrast (`rather than`) and `Without / With` pain-solution beats only when they clarify the package's mechanics.
   - State the styling/animation boundary when applicable (some foundational/CSS bases omit it, and pure resolvers do not use it).
   - Add concise extra explanation paragraphs only when genuinely needed (such as before/after mechanics in `sort-state`, loop behavior in `excited-state`, or external dependencies like `press-state` in `drag-state`).
3. **`With <package-name>, you can:`**:
   - Provide a concise bulleted list (typically 2–3 bullets) with **bold lead-ins** covering:
     1. Primary UI use cases / component scenarios.
     2. Control, prop, inheritance/inversion, restricted/auto modes, or workflow capabilities.
     3. Styling/animation consumption via CSS variables, flags, numeric factors, selectors, or helpers.

## Rules & Irregularities
- Check `references/family-patterns.md` for the modular intro template and differences between variant bases (`effective-variant`, `switch-variant`, `config-variant`), variant implementations (`*-variant`), and state packages (`*-state`), as well as package-specific irregulars.
- Treat the template in `references/family-patterns.md` as a strong preference rather than a rigid fill-in-the-blank: loosen, reorder, or omit optional beats when a package's actual mechanics or role would otherwise read awkwardly.
- Check `references/intro-examples.md` for concrete reference examples across standard and irregular packages so tone, bullet phrasing, and extra paragraphs stay consistent.
- Keep deep API explanations (hooks, selectors, rule helpers, view-transition comparisons) in later README sections rather than inside the intro.
- Leave unpolished families (such as remaining bases/resolvers and `*-effect` packages) open for refinement as their patterns are finalized.
- **Stay strictly scoped to responsible parts**: Only edit the `README.md` intro section (heading, opening sentence, mechanics/styling-boundary paragraph(s), and `With <package-name>, you can:` list—up to the next body section such as `## ✨ Features`) and `package.json`'s `"description"` field (via `package-description` to keep them aligned). Leave `## ✨ Features`, installation, API/hook examples, and all subsequent `README.md` sections, other `package.json` fields (such as `keywords`), source/JSDoc files untouched unless explicitly requested; if you spot inaccuracies or typos elsewhere while validating, report them without editing.

## Workflow
1. Obtain or validate the package's one-line summary using `package-description`.
2. Check `references/family-patterns.md` and `references/intro-examples.md` for the package's family, irregular patterns, dependencies, and target phrasing.
3. Draft the heading, opening sentence, mechanics + styling-boundary paragraph(s), and `With <package-name>, you can:` list.
4. Verify conciseness, accurate CSS variable/mode names, and consistent formatting across the intro.
