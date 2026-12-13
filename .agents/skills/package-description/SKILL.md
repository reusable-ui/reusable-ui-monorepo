---
name: package-description
description: Drafts, polishes, and validates the concise one-line package summary used for package.json "description" and the opening sentence of @reusable-ui README introductions across all package families.
---

# Package Description Skill

## Purpose
Produce a single, crisp summary sentence per `@reusable-ui` package that serves both as `package.json`'s `"description"` field and as the opening line of `README.md` (`**<package-name>** <description>`).

## Core Rules
- **One sentence, concise and scannable**: State *what* the package configures, resolves, varies, enables, or styles/animates—and *why* (purpose, design intent, or user/UI benefit) without implementation clutter, CSS variable names, or multi-sentence prose.
- **Account for family and role**: Within each package family (`*-config`, `*-variant`, `*-feature`, `*-state`, `*-effect`), shared bases/resolvers/composers often use different verbs than concrete implementations. Check `references/family-patterns.md` and `references/examples.md`.
- **Keep `package.json` and `README.md` aligned**:
  - `package.json` `"description"` uses the sentence as-is (capitalized start, ending with a period).
  - `README.md` places `**<package-name>**` immediately before the lowercased continuation (`**<package-name>** configures ...`, `**<package-name>** varies ...`, `**<package-name>** allows ...`, `**<package-name>** styles and animates ...`).
- **Stay faithful to actual capabilities**: Do not invent behaviors, prop modes, dependencies, or visual effects not supported by the package.

## Workflow
1. Identify the package name, family (`*-config`, `*-variant`, `*-feature`, `*-state`, `*-effect`), and role (base/resolver/composer vs. implementation).
2. Consult `references/family-patterns.md` for the expected verb/framing pattern and `references/examples.md` for matching phrasing.
3. Draft a single clear sentence capturing capability + purpose/benefit.
4. Verify conciseness, grammar/parallelism, and exact alignment between `package.json` `"description"` and the `README.md` opening sentence.
