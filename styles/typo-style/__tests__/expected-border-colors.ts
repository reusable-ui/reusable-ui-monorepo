import {
    type TestTarget,
    
    semanticOf,
} from './elements-and-classes.js'
import {
    colorConfigVars,
}                           from '@reusable-ui/color-config'



/**
 * Expected top border color for block-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderColorTop = {
    // Inline Typography:
    'mark'          : colorConfigVars.warningThin,
    'kbd'           : colorConfigVars.primaryBold,
    'code'          : colorConfigVars.secondaryThin,
    'var'           : colorConfigVars.secondaryThin,
    'samp'          : colorConfigVars.secondaryThin,
    
    // Separators:
    'hr'            : 'currentcolor',
    'vr'            : 'currentcolor',
} as const satisfies Record<string, string>;

/**
 * Expected bottom border color for block-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderColorBottom = expectedBorderColorTop;

/**
 * Expected left border color for inline-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderColorLeft = {
    // Copy everything from border top:
    ...expectedBorderColorTop,
    
    // Blockquotes:
    'blockquote'    : 'solid',
} as const satisfies Record<string, string>;

/**
 * Expected right border color for inline-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderColorRight = {
    // Copy everything from border left:
    ...expectedBorderColorLeft,
    
    // Blockquotes:
    'blockquote'    : 'currentcolor',
} as const satisfies Record<string, string>;



/**
 * Resolves the expected top border color for `current` following `prev` in block flow,
 * falling back to `currentcolor` when no specific padding override applies.
 */
export const resolveExpectedTopBorderColor    = (current: TestTarget): string => {
    const borderColors: Record<string, string | undefined> = expectedBorderColorTop;
    return borderColors[semanticOf(current)] ?? 'currentcolor';
};

/**
 * Resolves the expected bottom border color for `current` preceding `next` in block flow,
 * falling back to `currentcolor` when no specific padding override applies.
 */
export const resolveExpectedBottomBorderColor = (current: TestTarget): string => {
    const borderColors: Record<string, string | undefined> = expectedBorderColorBottom;
    return borderColors[semanticOf(current)] ?? 'currentcolor';
};

/**
 * Resolves the expected left border color for `current` following `prev` in inline flow,
 * falling back to `currentcolor` when no specific padding override applies.
 */
export const resolveExpectedLeftBorderColor   = (current: TestTarget): string => {
    const borderColors: Record<string, string | undefined> = expectedBorderColorLeft;
    return borderColors[semanticOf(current)] ?? borderColors[current] ?? 'currentcolor';
};

/**
 * Resolves the expected right border color for `current` preceding `next` in inline flow,
 * falling back to `currentcolor` when no specific padding override applies.
 */
export const resolveExpectedRightBorderColor  = (current: TestTarget): string => {
    const borderColors: Record<string, string | undefined> = expectedBorderColorRight;
    return borderColors[semanticOf(current)] ?? borderColors[current] ?? 'currentcolor';
};
