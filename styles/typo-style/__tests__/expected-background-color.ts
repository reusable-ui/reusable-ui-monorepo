import {
    type TestTarget,
    
    semanticOf,
} from './elements-and-classes.js'
import {
    colorConfigVars,
}                           from '@reusable-ui/color-config'



/**
 * Expected background color for typography elements and classes,
 * keyed by semantic target name or class selector.
 */
export const expectedBackgroundColor = {
    // Inline Typography:
    'mark'          : colorConfigVars.warningMild,
    'kbd'           : colorConfigVars.primaryBase,
    'code'          : colorConfigVars.secondaryMild,
    'var'           : colorConfigVars.secondaryMild,
    'samp'          : colorConfigVars.secondaryMild,
} as const satisfies Record<string, string>;



/**
 * Resolves the expected background color for `current` following `prev` in block flow,
 * falling back to `transparent` when no specific padding override applies.
 */
export const resolveExpectedBackgroundColor    = (current: TestTarget): string => {
    const backgroundColors: Record<string, string | undefined> = expectedBackgroundColor;
    return backgroundColors[semanticOf(current)] ?? 'transparent';
};
