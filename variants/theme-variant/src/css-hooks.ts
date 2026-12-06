// Cssfn:
import {
    // Cssfn css specific types:
    type CssRule,
    
    
    
    // Writes css in javascript:
    rules,
    variants,
    neverRule,
    style,
    vars,
    
    
    
    // Utilities:
    startsCapitalized,
}                           from '@cssfn/core'                  // Writes css in javascript.

// Reusable-ui configs:
import {
    // Utilities:
    colorTokenMap,
    
    
    
    // Configs:
    getThemes,
    colorConfigVars,
}                           from '@reusable-ui/color-config'    // A flexible and themeable color management system for web components, utilizing CSS custom properties to enable dynamic styling and easy customization.

// Types:
import {
    type BasicTheme,
}                           from './types.js'
import {
    type CssThemeVariant,
}                           from './css-types.js'

// CSS Variables:
import {
    themeVariantVars,
}                           from './css-internal-variables.js'

// CSS Selectors:
import {
    ifTheme,
}                           from './css-selectors.js'



/**
 * Generates CSS rules that switch color shades based on the currently active theme,
 * and exposes theme-related CSS variables for coloring components.
 * 
 * Automatically maps color shades (e.g. background, foreground, decoration, border) to the appropriate color variables from `@reusable-ui/color-config`,
 * depending on the currently active theme.
 * Supports multiple styling modes like **regular**, **mild**, and **outlined**.
 * 
 * @returns A CSS API for enabling theme-aware color shades.
 */
export const usingThemeVariant = (): CssThemeVariant => {
    return {
        themeVariantRule : () => style(
            variants(
                // Get registered theme names:
                getThemes()
                
                // Iterate over all registered theme names:
                .map((theme) =>
                    // Create a scoped rule for the current theme (e.g. `.t-primary`):
                    ifTheme(theme,
                        // Within this theme scope, define component surface colors across all variants:
                        rules(
                            (['regular', 'mild', 'outlined'] as const).flatMap((variantToken) =>
                                (['backg', 'foreg', 'decor', 'border', 'ring'] as const).map((surfaceToken) => {
                                    // Skip cases where no specific surface is needed:
                                    if (
                                        // Outlined background is always transparent → no specific surface needed:
                                        ((surfaceToken === 'backg') && (variantToken === 'outlined'))
                                        
                                        ||
                                        
                                        // Rings always use the regular surface → no mild/outlined surface needed:
                                        ((surfaceToken === 'ring') && (variantToken !== 'regular'))
                                    ) return neverRule(); // Nothing to render.
                                    
                                    
                                    
                                    // Resolve the shade token for the current variant and surface:
                                    const shadeToken = colorTokenMap[variantToken][surfaceToken];
                                    
                                    // Define component surface color with the appropriate shade color:
                                    return vars({
                                        [themeVariantVars[`${variantToken}${startsCapitalized(surfaceToken)}` as keyof typeof themeVariantVars]]:
                                            colorConfigVars[`${theme}${shadeToken}`],
                                    });
                                })
                            )
                        ),
                    )
                )
            ),
        ),
        
        themeVariantVars,
    } satisfies CssThemeVariant;
};

/**
 * Overrides the current theme by injecting theme-specific CSS variables.
 * 
 * Useful for conditional states such as **error**, **success**, **warning**, etc.  
 * The returned `CssRule` should be scoped within a conditional selector (e.g. `:invalid`, `.error`, `.success`) to avoid applying the override unconditionally.
 * 
 * @template TTheme Commonly `'primary'`, `'secondary'`, `'success'`, `'info'`, `'warning'`, `'danger'`, `'light'`, `'dark'`
 * 
 * @param theme The theme name to override with, or `null` to reset the override.
 * @returns A CSS rule containing theme-specific CSS variables.
 */
export const usingThemeOverride = <TTheme extends string = BasicTheme>(theme: TTheme | null): CssRule => { /* eslint css-hooks/enforce-hook-conventions: 'off' */
    return style(
        // Override component surface colors across all variants:
        rules(
            (['regular', 'mild', 'outlined'] as const).flatMap((variantToken) =>
                (['backg', 'foreg', 'decor', 'border', 'ring'] as const).map((surfaceToken) => {
                    // Skip cases where no color override is needed:
                    if (
                        // Outlined background is always transparent → no override needed:
                        ((surfaceToken === 'backg') && (variantToken === 'outlined'))
                        
                        ||
                        
                        // Rings always use the regular override → no mild/outlined overrides:
                        ((surfaceToken === 'ring') && (variantToken !== 'regular'))
                    ) return neverRule(); // Nothing to render.
                    
                    
                    
                    // Resolve the shade token for the current variant and surface:
                    const shadeToken = colorTokenMap[variantToken][surfaceToken];
                    
                    // Define component surface color with the appropriate shade color:
                    return vars({
                        [themeVariantVars[`${variantToken}${startsCapitalized(surfaceToken)}Override` as keyof typeof themeVariantVars]]:
                            theme
                                ? colorConfigVars[`${theme}${shadeToken}`] // Use the specified theme's shade color.
                                : 'unset', // Clear the existing override.
                    });
                })
            )
        ),
    );
};
