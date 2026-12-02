import {
    type TestTarget,
    
    semanticOf,
} from './elements-and-classes.js'



const BASE_REM_PX = 16;



/**
 * Expected top padding (in `px`) for typography elements and classes,
 * keyed by semantic target name or class selector.
 * 
 * Formula per entry: `<configured padding in em> * <base 1rem in px> * <font-size scale?>`
 */
export const expectedPaddingTop = {
    // Blockquotes:
    'blockquote'    : 1     * BASE_REM_PX * 1.25,
    
    // Inline Typography:
    'mark'          : 0.125 * BASE_REM_PX,
    'kbd'           : 0.125 * BASE_REM_PX,
    'code'          : 0.125 * BASE_REM_PX,
    'var'           : 0.125 * BASE_REM_PX,
    'samp'          : 0.125 * BASE_REM_PX,
} as const satisfies Record<string, number>;

/**
 * Expected bottom padding (in `px`) for typography elements and classes,
 * keyed by semantic target name or class selector.
 * 
 * Formula per entry: `<configured padding in em> * <base 1rem in px> * <font-size scale?>`
 */
export const expectedPaddingBottom = {
    // Blockquotes:
    'blockquote'    : 1     * BASE_REM_PX * 1.25,
    
    // Inline Typography:
    'mark'          : 0.125 * BASE_REM_PX,
    'kbd'           : 0.125 * BASE_REM_PX,
    'code'          : 0.125 * BASE_REM_PX,
    'var'           : 0.125 * BASE_REM_PX,
    'samp'          : 0.125 * BASE_REM_PX,
} as const satisfies Record<string, number>;

/**
 * Expected left padding (in `px`) for typography elements and classes,
 * keyed by semantic target name or class selector.
 * 
 * Formula per entry: `<configured padding in em> * <base 1rem in px> * <font-size scale?>`
 */
export const expectedPaddingLeft = {
    // Blockquotes:
    'blockquote'    : 3     * BASE_REM_PX * 1.25,
    
    // Plain Lists:
    'plain-list'    : 1.5   * BASE_REM_PX,
    
    // Inline Typography:
    'mark'          : 0.125 * BASE_REM_PX,
    'kbd'           : 0.125 * BASE_REM_PX,
    'code'          : 0.125 * BASE_REM_PX,
    'var'           : 0.125 * BASE_REM_PX,
    'samp'          : 0.125 * BASE_REM_PX,
} as const satisfies Record<string, number>;

/**
 * Expected right padding (in `px`) for typography elements and classes,
 * keyed by semantic target name or class selector.
 * 
 * Formula per entry: `<configured padding in em> * <base 1rem in px> * <font-size scale?>`
 */
export const expectedPaddingRight = {
    // Blockquotes:
    'blockquote'    : 1     * BASE_REM_PX * 1.25,
    
    // Inline Typography:
    'mark'          : 0.125 * BASE_REM_PX,
    'kbd'           : 0.125 * BASE_REM_PX,
    'code'          : 0.125 * BASE_REM_PX,
    'var'           : 0.125 * BASE_REM_PX,
    'samp'          : 0.125 * BASE_REM_PX,
} as const satisfies Record<string, number>;



/**
 * Resolves the expected top padding for `current` following `prev` in block flow,
 * falling back to `0` when no specific padding override applies.
 */
export const resolveExpectedTopPadding    = (current: TestTarget): number => {
    const paddings: Record<string, number | undefined> = expectedPaddingTop;
    return paddings[semanticOf(current)] ?? 0;
};

/**
 * Resolves the expected bottom padding for `current` preceding `next` in block flow,
 * falling back to `0` when no specific padding override applies.
 */
export const resolveExpectedBottomPadding = (current: TestTarget): number => {
    const paddings: Record<string, number | undefined> = expectedPaddingBottom;
    return paddings[semanticOf(current)] ?? 0;
};

/**
 * Resolves the expected left padding for `current` following `prev` in inline flow,
 * falling back to `0` when no specific padding override applies.
 */
export const resolveExpectedLeftPadding   = (current: TestTarget): number => {
    const paddings: Record<string, number | undefined> = expectedPaddingLeft;
    return paddings[semanticOf(current)] ?? 0;
};

/**
 * Resolves the expected right padding for `current` preceding `next` in inline flow,
 * falling back to `0` when no specific padding override applies.
 */
export const resolveExpectedRightPadding  = (current: TestTarget): number => {
    const paddings: Record<string, number | undefined> = expectedPaddingRight;
    return paddings[semanticOf(current)] ?? 0;
};
