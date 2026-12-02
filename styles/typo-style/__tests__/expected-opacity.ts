import {
    type TestTarget,
    
    semanticOf,
    
    isHeadingOrDisplay,
} from './elements-and-classes.js'



/**
 * Expected baseline opacity for typography elements and classes,
 * when not acting as a subheading,
 * keyed by semantic target name or class selector.
 */
export const expectedRegularOpacity = {
    // Separators:
    'hr'            : 0.25,
    'vr'            : 0.25,
} as const satisfies Record<string, number>;

/**
 * Expected opacity for headings/display elements and classes,
 * when preceded by another heading or display element,
 * keyed by semantic target name or class selector.
 */
export const expectedSubOpacity = {
    // Headings:
    'h1'            : 0.65,
    'h2'            : 0.65,
    'h3'            : 0.65,
    'h4'            : 0.65,
    'h5'            : 0.65,
    'h6'            : 0.65,
    'display-1'     : 0.65,
    'display-2'     : 0.65,
    'display-3'     : 0.65,
    'display-4'     : 0.65,
    'display-5'     : 0.65,
    'display-6'     : 0.65,
} as const satisfies Record<string, number>;



/**
 * Resolves the expected opacity for `current` following `prev` in block flow,
 * accounting for non-subheading opacity normalization (`100%`).
 */
export const resolveExpectedOpacity = (current: TestTarget, prev?: TestTarget): number => {
    if (isHeadingOrDisplay(current) && prev && isHeadingOrDisplay(prev)) {
        const subOpacity: Record<string, number | undefined> = expectedSubOpacity;
        return subOpacity[semanticOf(current)] ?? 1;
    } // if
    
    
    
    const regularOpacity: Record<string, number | undefined> = expectedRegularOpacity;
    return regularOpacity[semanticOf(current)] ?? 1;
};
