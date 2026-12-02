import {
    type TestTarget,
    
    semanticOf,
    
    isHeadingOrDisplay,
    isInlineFormatting,
    isVerticalSeparator,
} from './elements-and-classes.js'



const BASE_REM_PX = 16;



/**
 * Expected top margin (in `px`) for block-level typography elements and classes,
 * when follow to matching previous block siblings,
 * keyed by semantic target name or class selector.
 * 
 * Formula per entry: `<configured margin in em> * <base 1rem in px> * <font-size scale?>`
 */
export const expectedMarginTop = {
    // Paragraphs:
    'p'             : 1    * BASE_REM_PX,
    'lead'          : 1    * BASE_REM_PX * 1.25,
    
    // Headings:
    'h1'            : 1.5  * BASE_REM_PX * 2.25,
    'h2'            : 1.5  * BASE_REM_PX * 2.00,
    'h3'            : 1.5  * BASE_REM_PX * 1.75,
    'h4'            : 1.5  * BASE_REM_PX * 1.50,
    'h5'            : 1.5  * BASE_REM_PX * 1.25,
    'h6'            : 1.5  * BASE_REM_PX * 1.00,
    'display-1'     : 1.5  * BASE_REM_PX * 5.00,
    'display-2'     : 1.5  * BASE_REM_PX * 4.50,
    'display-3'     : 1.5  * BASE_REM_PX * 4.00,
    'display-4'     : 1.5  * BASE_REM_PX * 3.50,
    'display-5'     : 1.5  * BASE_REM_PX * 3.00,
    'display-6'     : 1.5  * BASE_REM_PX * 2.50,
    
    // Blockquotes:
    'blockquote'    : 1    * BASE_REM_PX * 1.25,
    
    // Plain Lists:
    'plain-list'    : 1    * BASE_REM_PX,
    'li'            : 0.25 * BASE_REM_PX,
    
    // Separators:
    'hr'            : 1    * BASE_REM_PX,
} as const satisfies Record<string, number>;

/**
 * Expected bottom margin (in `px`) for block-level typography elements and classes,
 * when precede to matching next block siblings,
 * keyed by semantic target name or class selector.
 * 
 * Formula per entry: `<configured margin in em> * <base 1rem in px> * <font-size scale?>`
 */
export const expectedMarginBottom = {
    // Copy everything from margin top:
    ...expectedMarginTop,
    
    // Headings (override bottom spacing):
    'h1'            : 0.75 * BASE_REM_PX * 2.25,
    'h2'            : 0.75 * BASE_REM_PX * 2.00,
    'h3'            : 0.75 * BASE_REM_PX * 1.75,
    'h4'            : 0.75 * BASE_REM_PX * 1.50,
    'h5'            : 0.75 * BASE_REM_PX * 1.25,
    'h6'            : 0.75 * BASE_REM_PX * 1.00,
    'display-1'     : 0.75 * BASE_REM_PX * 5.00,
    'display-2'     : 0.75 * BASE_REM_PX * 4.50,
    'display-3'     : 0.75 * BASE_REM_PX * 4.00,
    'display-4'     : 0.75 * BASE_REM_PX * 3.50,
    'display-5'     : 0.75 * BASE_REM_PX * 3.00,
    'display-6'     : 0.75 * BASE_REM_PX * 2.50,
} as const satisfies Record<string, number>;

/**
 * Expected left margin (in `px`) for inline-level typography elements and classes,
 * when follow to matching previous inline siblings,
 * keyed by semantic target name or class selector.
 * 
 * Formula per entry: `<configured margin in em> * <base 1rem in px> * <font-size scale?>`
 */
export const expectedMarginLeft = {
    // Inline Typography:
    'mark'          : 0.25 * BASE_REM_PX,
    'kbd'           : 0.25 * BASE_REM_PX,
    'code'          : 0.25 * BASE_REM_PX,
    'var'           : 0.25 * BASE_REM_PX,
    'samp'          : 0.25 * BASE_REM_PX,
    
    // Inline Formatting:
    'del'           : 0    * BASE_REM_PX, // No inline auto-spacing.
    's'             : 0    * BASE_REM_PX, // No inline auto-spacing.
    'ins'           : 0    * BASE_REM_PX, // No inline auto-spacing.
    'u'             : 0    * BASE_REM_PX, // No inline auto-spacing.
    'small'         : 0    * BASE_REM_PX, // No inline auto-spacing.
    'strong'        : 0    * BASE_REM_PX, // No inline auto-spacing.
    'b'             : 0    * BASE_REM_PX, // No inline auto-spacing.
    'em'            : 0    * BASE_REM_PX, // No inline auto-spacing.
    'i'             : 0    * BASE_REM_PX, // No inline auto-spacing.
    'sub'           : 0    * BASE_REM_PX, // No inline auto-spacing.
    'sup'           : 0    * BASE_REM_PX, // No inline auto-spacing.
    
    // Separators:
    'vr'            : 0    * BASE_REM_PX, // No inline auto-spacing.
} as const satisfies Record<string, number>;

/**
 * Expected right margin (in `px`) for inline-level typography elements and classes,
 * when precede to matching next inline siblings,
 * keyed by semantic target name or class selector.
 * 
 * Formula per entry: `<configured margin in em> * <base 1rem in px> * <font-size scale?>`
 */
export const expectedMarginRight = expectedMarginLeft;



/**
 * Resolves the expected top margin for `current` following `prev` in block flow,
 * accounting for heading/subheading adjacency suppression (`0px`).
 */
export const resolveExpectedTopMargin    = (current: TestTarget, prev: TestTarget): number => {
    if (isHeadingOrDisplay(current) && isHeadingOrDisplay(prev)) return 0;
    
    
    
    const margins: Record<string, number | undefined> = expectedMarginTop;
    return margins[semanticOf(current)] ?? 0;
};

/**
 * Resolves the expected bottom margin for `current` preceding `next` in block flow,
 * accounting for heading/subheading adjacency suppression (`0px`).
 */
export const resolveExpectedBottomMargin = (current: TestTarget, next: TestTarget): number => {
    if (isHeadingOrDisplay(current) && isHeadingOrDisplay(next)) return 0;
    
    
    
    const margins: Record<string, number | undefined> = expectedMarginBottom;
    return margins[semanticOf(current)] ?? 0;
};

/**
 * Resolves the expected left margin for `current` following `prev` in inline flow,
 * returning `0` when either target is an inline formatting element or `.vr`.
 */
export const resolveExpectedLeftMargin   = (current: TestTarget, prev: TestTarget): number => {
    if (isInlineFormatting(current) || isInlineFormatting(prev) || isVerticalSeparator(current) || isVerticalSeparator(prev)) return 0;
    
    
    
    const margins: Record<string, number | undefined> = expectedMarginLeft;
    return margins[semanticOf(current)] ?? 0;
};

/**
 * Resolves the expected right margin for `current` preceding `next` in inline flow,
 * returning `0` when either target is an inline formatting element or `.vr`.
 */
export const resolveExpectedRightMargin  = (current: TestTarget, next: TestTarget): number => {
    if (isInlineFormatting(current) || isInlineFormatting(next) || isVerticalSeparator(current) || isVerticalSeparator(next)) return 0;
    
    
    
    const margins: Record<string, number | undefined> = expectedMarginRight;
    return margins[semanticOf(current)] ?? 0;
};
