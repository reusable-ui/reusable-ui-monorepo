import {
    type TestTarget,
    
    semanticOf,
} from './elements-and-classes.js'
import {
    colorConfigVars,
}                           from '@reusable-ui/color-config'



/**
 * Expected foreground color for block-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedForegroundColor = {
    // Inline Typography:
    'mark'          : colorConfigVars.warningText,
    'kbd'           : colorConfigVars.primaryFlip,
    'code'          : colorConfigVars.secondaryText,
    'var'           : colorConfigVars.secondaryText,
    'samp'          : colorConfigVars.secondaryText,
} as const satisfies Record<string, string>;



/**
 * Resolves the expected foreground color for `current` following `prev` in block flow,
 * falling back to `currentColor` when no specific padding override applies.
 */
export const resolveExpectedForegroundColor    = (current: TestTarget): string => {
    const foregroundColors: Record<string, string | undefined> = expectedForegroundColor;
    return foregroundColors[semanticOf(current)] ?? 'currentColor';
};
