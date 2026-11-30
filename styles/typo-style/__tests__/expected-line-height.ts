import {
    type TestTarget,
    semanticOf,
} from './elements-and-classes.js';



const BASE_LINE_HEIGHT = 1.5;



/**
 * Expected computed `lineHeight` (in unit, scaled to current fontSize) for typography elements and classes,
 * keyed by semantic target name or selector.
 */
export const expectedLineHeight: Record<string, number | undefined> = {
    // Headings:
    'h1'         : 1.25,
    'h2'         : 1.25,
    'h3'         : 1.25,
    'h4'         : 1.25,
    'h5'         : 1.25,
    'h6'         : 1.25,
    'display-1'  : 1.25,
    'display-2'  : 1.25,
    'display-3'  : 1.25,
    'display-4'  : 1.25,
    'display-5'  : 1.25,
    'display-6'  : 1.25,
} as const satisfies Record<string, number>;



/**
 * Resolves the expected computed `lineHeight` (in unit, scaled to current fontSize) for `current`,
 * falling back to `1.5` when no specific scale override applies.
 */
export const resolveExpectedLineHeight = (current: TestTarget): number => {
    return expectedLineHeight[semanticOf(current)] ?? BASE_LINE_HEIGHT;
};
