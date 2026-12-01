import {
    type TestTarget,
    
    semanticOf,
} from './elements-and-classes.js'



const BASE_REM_PX = 16;



/**
 * Expected top border width (in `px`) for block-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderWidthTop = {
    // Inline Typography:
    'mark'          : 1,
    'kbd'           : 1,
    'code'          : 1,
    'var'           : 1,
    'samp'          : 1,
    
    // Separators:
    'hr'            : 1,
    'vr'            : 1,
} as const satisfies Record<string, number>;

/**
 * Expected bottom border width (in `px`) for block-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderWidthBottom = expectedBorderWidthTop;

/**
 * Expected left border width (in `px`) for inline-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderWidthLeft = {
    // Copy everything from border top:
    ...expectedBorderWidthTop,
    
    // Blockquotes:
    'blockquote'    : 0.25  * BASE_REM_PX * 1.25,
} as const satisfies Record<string, number>;

/**
 * Expected right border width (in `px`) for inline-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderWidthRight = {
    // Copy everything from border left:
    ...expectedBorderWidthLeft,
    
    // Blockquotes:
    'blockquote'    : 0,
} as const satisfies Record<string, number>;



/**
 * Resolves the expected top border width for `current` following `prev` in block flow,
 * falling back to `0` when no specific padding override applies.
 */
export const resolveExpectedTopBorderWidth    = (current: TestTarget): number => {
    const borderWidths: Record<string, number | undefined> = expectedBorderWidthTop;
    return borderWidths[semanticOf(current)] ?? 0;
};

/**
 * Resolves the expected bottom border width for `current` preceding `next` in block flow,
 * falling back to `0` when no specific padding override applies.
 */
export const resolveExpectedBottomBorderWidth = (current: TestTarget): number => {
    const borderWidths: Record<string, number | undefined> = expectedBorderWidthBottom;
    return borderWidths[semanticOf(current)] ?? 0;
};

/**
 * Resolves the expected left border width for `current` following `prev` in inline flow,
 * falling back to `0` when no specific padding override applies.
 */
export const resolveExpectedLeftBorderWidth   = (current: TestTarget): number => {
    const borderWidths: Record<string, number | undefined> = expectedBorderWidthLeft;
    return borderWidths[semanticOf(current)] ?? borderWidths[current] ?? 0;
};

/**
 * Resolves the expected right border width for `current` preceding `next` in inline flow,
 * falling back to `0` when no specific padding override applies.
 */
export const resolveExpectedRightBorderWidth  = (current: TestTarget): number => {
    const borderWidths: Record<string, number | undefined> = expectedBorderWidthRight;
    return borderWidths[semanticOf(current)] ?? borderWidths[current] ?? 0;
};
