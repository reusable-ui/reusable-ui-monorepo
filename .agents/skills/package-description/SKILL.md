---
name: package-description
description: Drafts, polishes, and validates the concise one-line package summary used for package.json "description" and the opening sentence of @reusable-ui README introductions across all package families.
---

# Package Description Skill

## Purpose
Produce a single, crisp summary sentence per `@reusable-ui` package that serves both as `package.json`'s `"description"` field and as the opening line of `README.md` (`**<package-name>** <description>`).

## Core Rules
- **One sentence, concise and scannable**: State *what* the package configures, resolves, observes, applies, varies, signals, switches, tracks, composes, enables, allows, provides, styles, or animates—and *why* (purpose, design intent, or user/UI benefit) without implementation clutter, CSS variable names, or multi-sentence prose.
- **Account for family and role**: Within each package family (`*-config`, `*-variant`, `*-feature`, `*-state`, `*-effect`), shared bases/resolvers/composers often use different verbs than concrete implementations. Check `references/family-patterns.md` and `references/examples.md`.
- **Handle out-of-family packages cleanly**: If a package falls outside the five listed families (such as a utility, layout, interaction/gesture, or core/meta package), apply the general fallback in `references/family-patterns.md` rather than forcing an awkward family match.
- **Keep `package.json` and `README.md` aligned**:
  - `package.json` `"description"` uses the sentence as-is (capitalized start, ending with a period).
  - `README.md` places `**<package-name>**` immediately before the lowercased continuation (`**<package-name>** configures ...`, `**<package-name>** applies ...`, `**<package-name>** varies ...`, `**<package-name>** signals ...`, `**<package-name>** switches ...`, `**<package-name>** tracks ...`, `**<package-name>** allows ...`, `**<package-name>** styles and animates ...`, `**<package-name>** provides ...`).
- **Stay faithful to actual capabilities**: Do not invent behaviors, prop modes, dependencies, or visual effects not supported by the package. Validate any draft examples (such as entries in `references/examples.md`) against the actual implementation and `README.md` rather than copying them blindly.
- **Stay strictly scoped to responsible parts**: Only edit `package.json`'s `"description"` field and (when aligning it) the `README.md` opening sentence. Leave all other `package.json` fields (such as `keywords`), the rest of `README.md`, source/JSDoc files, and reference files untouched unless explicitly requested; if you spot issues elsewhere, report them without editing.

## Workflow
1. Identify the package name, family (`*-config`, `*-variant`, `*-feature`, `*-state`, `*-effect`, or another/utility/core/layout package), and role (base/resolver/composer vs. implementation).
2. Consult `references/family-patterns.md` for the expected verb/framing pattern (or general fallback for out-of-family packages) and `references/examples.md` for matching phrasing.
3. Draft a single clear sentence capturing capability + purpose/benefit.
4. Verify conciseness, grammar/parallelism, and exact alignment between `package.json` `"description"` and the `README.md` opening sentence.
