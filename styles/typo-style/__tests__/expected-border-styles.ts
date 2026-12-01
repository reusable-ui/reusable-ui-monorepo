import {
    type TestTarget,
    
    semanticOf,
} from './elements-and-classes.js'



/**
 * Expected top border style for block-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderStyleTop = {
    // Inline Typography:
    'mark'          : 'solid',
    'kbd'           : 'solid',
    'code'          : 'solid',
    'var'           : 'solid',
    'samp'          : 'solid',
    
    // Separators:
    'hr'            : 'solid',
    'vr'            : 'solid',
} as const satisfies Record<string, string>;

/**
 * Expected bottom border style for block-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderStyleBottom = expectedBorderStyleTop;

/**
 * Expected left border style for inline-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderStyleLeft = {
    // Copy everything from border top:
    ...expectedBorderStyleTop,
    
    // Blockquotes:
    'blockquote'    : 'solid',
} as const satisfies Record<string, string>;

/**
 * Expected right border style for inline-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderStyleRight = {
    // Copy everything from border left:
    ...expectedBorderStyleLeft,
    
    // Blockquotes:
    'blockquote'    : 'none',
} as const satisfies Record<string, string>;



/**
 * Resolves the expected top border style for `current` following `prev` in block flow,
 * falling back to `none` when no specific padding override applies.
 */
export const resolveExpectedTopBorderStyle    = (current: TestTarget): string => {
    const borderStyles: Record<string, string | undefined> = expectedBorderStyleTop;
    return borderStyles[semanticOf(current)] ?? 'none';
};

/**
 * Resolves the expected bottom border style for `current` preceding `next` in block flow,
 * falling back to `none` when no specific padding override applies.
 */
export const resolveExpectedBottomBorderStyle = (current: TestTarget): string => {
    const borderStyles: Record<string, string | undefined> = expectedBorderStyleBottom;
    return borderStyles[semanticOf(current)] ?? 'none';
};

/**
 * Resolves the expected left border style for `current` following `prev` in inline flow,
 * falling back to `none` when no specific padding override applies.
 */
export const resolveExpectedLeftBorderStyle   = (current: TestTarget): string => {
    const borderStyles: Record<string, string | undefined> = expectedBorderStyleLeft;
    return borderStyles[semanticOf(current)] ?? borderStyles[current] ?? 'none';
};

/**
 * Resolves the expected right border style for `current` preceding `next` in inline flow,
 * falling back to `none` when no specific padding override applies.
 */
export const resolveExpectedRightBorderStyle  = (current: TestTarget): string => {
    const borderStyles: Record<string, string | undefined> = expectedBorderStyleRight;
    return borderStyles[semanticOf(current)] ?? borderStyles[current] ?? 'none';
};
