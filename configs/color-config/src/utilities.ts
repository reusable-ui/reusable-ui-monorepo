/**
 * A mapping of variant token → surface token → shade token.
 * Determines the appropriate shade token for a given component variant and surface.
 * 
 * This mapping defines which shade tokens apply to each variant and surface.
 * 
 * The color variables within `colorConfigVars` follow the naming convention:
 * ```ts
 * const shadeToken    = colorTokenMap[variantToken][surfaceToken];
 * const expectedColor = colorConfigVars[`${themeToken}${shadeToken}`];
 * ```
 * 
 * ### Tokens
 * 
 * **themeToken** — the thematic token:
 * - **primary**   → The site's core branding or company identity color.
 * - **secondary** → A visual alternative to primary, used for supportive accents (e.g., table rows, secondary actions).
 * - **success**   → Indicates positive actions, confirmations, or successful states.
 * - **info**      → Represents informational messages or neutral states.
 * - **warning**   → Signifies cautionary actions or potential issues.
 * - **danger**    → Denotes destructive actions, errors, or critical states.
 * - **light**     → A light color against a dark background or a softer accent.
 * - **dark**      → A dark color against a light background or a strong accent.
 * 
 * **variantToken** — the component style variant:
 * - **regular**  → The default solid styling.
 * - **mild**     → A comfortable, text-heavy style for readability and reduced visual intensity.
 * - **outlined** → A transparent style, exposing background surfaces (e.g., images).
 *   - **Note:** The outlined background always maps to `null` instead of a string,
 *     indicating that there is no relevant shade token for this case.
 * 
 * **surfaceToken** — the UI surface where color is applied:
 * - **backg**  → The background surface of the component.
 * - **foreg**  → The foreground surface (text).
 * - **decor**  → The decoration surface (icons, graphics).
 * - **border** → The border/outline surface.
 * - **ring**   → The ring/focus surface (ring focus indicators).
 * 
 * **shadeToken** — the functional color token:
 * - **Base** → A strong background color adapted to the theme.
 * - **Mild** → A softer background color for text-heavy components.
 * - **Flip** → A high-contrast foreground and decoration color against base.
 * - **Text** → A comfortable foreground-only color for readability.
 * - **Face** → A high-saturation foreground and decoration color for graphic-like elements.
 * - **Bold** → A strong border color for regular components.
 * - **Thin** → A softer border color for mild components.
 * - **Edge** → A high-saturation border color for outlined components.
 * - **Soft** → An effect color for rings, overlays, and emphasis.
 */
export const colorTokenMap = (() => {
    const regular = {
        backg  : 'Base',       // A strong background color.
        foreg  : 'Flip',       // A high-contrast foreground color.
        decor  : 'Flip',       // A high-contrast decoration color.
        border : 'Bold',       // A strong border color.
        ring   : 'Soft',       // An effect color.
    } as const;
    
    const mild = {
        backg  : 'Mild',       // A softer background color.
        foreg  : 'Text',       // A comfortable foreground-only color.
        decor  : 'Face',       // A high-saturation decoration color.
        border : 'Thin',       // A softer border color.
        ring   : regular.ring, // No mild-specific ring color (use regular).
    } as const;
    
    const outlined = {
        backg  : null,         // No background color (transparent).
        foreg  : 'Face',       // A high-saturation foreground color.
        decor  : 'Face',       // A high-saturation decoration color.
        border : 'Edge',       // A high-saturation border color.
        ring   : regular.ring, // No outlined-specific ring color (use regular).
    } as const;
    
    return {
        regular,
        mild,
        outlined,
    } as const;
})();
