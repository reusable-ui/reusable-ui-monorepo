import {
    type TestTarget,
    semanticOf,
} from './elements-and-classes.js';



const BASE_REM_PX = 16;



/**
 * Expected computed `fontSize` (in `px`) for typography elements and classes,
 * keyed by semantic target name or selector.
 * 
 * Formula per entry: `<base 1rem in px> * <font-size scale?>`
 */
export const expectedFontSize: Record<string, number | undefined> = {
    // Paragraphs:
    'lead'       : BASE_REM_PX * 1.25,
    
    // Headings:
    'h1'         : BASE_REM_PX * 2.25,
    'h2'         : BASE_REM_PX * 2.00,
    'h3'         : BASE_REM_PX * 1.75,
    'h4'         : BASE_REM_PX * 1.50,
    'h5'         : BASE_REM_PX * 1.25,
    'h6'         : BASE_REM_PX * 1.00,
    'display-1'  : BASE_REM_PX * 5.00,
    'display-2'  : BASE_REM_PX * 4.50,
    'display-3'  : BASE_REM_PX * 4.00,
    'display-4'  : BASE_REM_PX * 3.50,
    'display-5'  : BASE_REM_PX * 3.00,
    'display-6'  : BASE_REM_PX * 2.50,
    
    // Blockquotes:
    'blockquote' : BASE_REM_PX * 1.25,
    
    // Inline Formatting:
    'small'      : BASE_REM_PX * 0.75,
    'sub'        : BASE_REM_PX * 0.75,
    'sup'        : BASE_REM_PX * 0.75,
} as const satisfies Record<string, number>;



/**
 * Resolves the expected computed `fontSize` (in `px`) for `current`,
 * falling back to `16px` (`1rem`) when no specific scale override applies.
 */
export const resolveExpectedFontSize = (current: TestTarget): number => {
    const key = semanticOf(current);
    return expectedFontSize[key] ?? expectedFontSize[current] ?? BASE_REM_PX;
};
