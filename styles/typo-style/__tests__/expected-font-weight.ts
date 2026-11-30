import {
    type TestTarget,
    semanticOf,
} from './elements-and-classes.js';



const BASE_FONT_WEIGHT = 400;



/**
 * Expected computed `fontWeight` (in unit) for typography elements and classes,
 * keyed by semantic target name or selector.
 */
export const expectedFontWeight: Record<string, number | undefined> = {
    // Paragraphs:
    'lead'       : 300,
    
    // Headings:
    'h1'         : 600,
    'h2'         : 600,
    'h3'         : 600,
    'h4'         : 600,
    'h5'         : 600,
    'h6'         : 600,
    'display-1'  : 300,
    'display-2'  : 300,
    'display-3'  : 300,
    'display-4'  : 300,
    'display-5'  : 300,
    'display-6'  : 300,
    
    // Inline Formatting:
    'strong'     : 700,
    'b'          : 700,
} as const satisfies Record<string, number>;



/**
 * Resolves the expected computed `fontWeight` (in unit) for `current`,
 * falling back to `1.5` when no specific scale override applies.
 */
export const resolveExpectedFontWeight = (current: TestTarget): number => {
    return expectedFontWeight[semanticOf(current)] ?? BASE_FONT_WEIGHT;
};
