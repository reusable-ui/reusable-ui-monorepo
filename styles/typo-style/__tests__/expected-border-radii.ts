import {
    type TestTarget,
    
    semanticOf,
} from './elements-and-classes.js'



const BASE_REM_PX = 16;



/**
 * Expected top-left border radius (in `px`) for block-level typography elements,
 * keyed by semantic target name or class selector.
 * 
 * Formula per entry: `<configured radius in rem> * <base 1rem in px>`
 */
export const expectedBorderRadiusTopLeft = {
    // Inline Typography:
    'mark'          : 0.25 * BASE_REM_PX,
    'kbd'           : 0.25 * BASE_REM_PX,
    'code'          : 0.25 * BASE_REM_PX,
    'var'           : 0.25 * BASE_REM_PX,
    'samp'          : 0.25 * BASE_REM_PX,
} as const satisfies Record<string, number>;

/**
 * Expected top-right border radius (in `px`) for block-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderRadiusTopRight = expectedBorderRadiusTopLeft;

/**
 * Expected bottom-left border radius (in `px`) for inline-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderRadiusBottomLeft = expectedBorderRadiusTopLeft;

/**
 * Expected bottom-right border radius (in `px`) for inline-level typography elements,
 * keyed by semantic target name or class selector.
 */
export const expectedBorderRadiusBottomRight = expectedBorderRadiusTopLeft;



/**
 * Resolves the expected top-left border radius for `current` following `prev` in block flow,
 * falling back to `0` when no specific padding override applies.
 */
export const resolveExpectedTopLeftBorderRadius    = (current: TestTarget): number => {
    const borderRadii: Record<string, number | undefined> = expectedBorderRadiusTopLeft;
    return borderRadii[semanticOf(current)] ?? 0;
};

/**
 * Resolves the expected top-right border radius for `current` preceding `next` in block flow,
 * falling back to `0` when no specific padding override applies.
 */
export const resolveExpectedTopRightBorderRadius = (current: TestTarget): number => {
    const borderRadii: Record<string, number | undefined> = expectedBorderRadiusTopRight;
    return borderRadii[semanticOf(current)] ?? 0;
};

/**
 * Resolves the expected bottom-left border radius for `current` following `prev` in inline flow,
 * falling back to `0` when no specific padding override applies.
 */
export const resolveExpectedBottomLeftBorderRadius   = (current: TestTarget): number => {
    const borderRadii: Record<string, number | undefined> = expectedBorderRadiusBottomLeft;
    return borderRadii[semanticOf(current)] ?? 0;
};

/**
 * Resolves the expected bottom-right border radius for `current` preceding `next` in inline flow,
 * falling back to `0` when no specific padding override applies.
 */
export const resolveExpectedBottomRightBorderRadius  = (current: TestTarget): number => {
    const borderRadii: Record<string, number | undefined> = expectedBorderRadiusBottomRight;
    return borderRadii[semanticOf(current)] ?? 0;
};
