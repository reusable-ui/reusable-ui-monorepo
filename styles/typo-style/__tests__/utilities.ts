import {
    blockTypographyElements,
    inlineTypographyElements,
    blockTypographyEquivalentClasses,
    inlineTypographyEquivalentClasses,
    blockTypographyOnlyClasses,
    inlineTypographyOnlyClasses,
    
    type TestTarget,
    
    isElement,
    isClass,
    semanticOf,
    
    isHeadingOrDisplay,
    isInlineFormatting,
    isVerticalSeparator,
} from './elements-and-classes.js'
import {
    expectedMarginTop,
    expectedMarginBottom,
    expectedMarginLeft,
    expectedMarginRight,
} from './expected-margins.js'
import { type ElementDescriptor } from './TypographyFlowTest.js';



export const standaloneTargets = [
    ...blockTypographyElements,
    ...inlineTypographyElements,
    ...blockTypographyEquivalentClasses,
    ...inlineTypographyEquivalentClasses,
    ...blockTypographyOnlyClasses,
] as const;

export const blockTargets = [
    ...blockTypographyElements,
    ...blockTypographyEquivalentClasses,
    ...blockTypographyOnlyClasses,
] as const;

export const inlineTargets = [
    ...inlineTypographyElements,
    ...inlineTypographyEquivalentClasses,
    ...inlineTypographyOnlyClasses,
] as const;

export const zeroMargin = { top: 0, bottom: 0, left: 0, right: 0 } as const;



/**
 * Converts a tag or class selector into an element descriptor for test fixtures.
 */
export const toElementDescriptor = (target: TestTarget): ElementDescriptor => {
    return {
        tag       : isElement(target) ? target             : undefined,
        className : isClass(target)   ? semanticOf(target) : undefined,
    };;
};

/**
 * Resolves the expected top margin for `current` following `prev` in block flow,
 * accounting for heading/subheading adjacency suppression (`0px`).
 */
export const getExpectedTopMargin = (current: TestTarget, prev: TestTarget): number => {
    if (isHeadingOrDisplay(current) && isHeadingOrDisplay(prev)) return 0;
    
    
    
    const margins: Record<string, number | undefined> = expectedMarginTop;
    return margins[semanticOf(current)] ?? 0;
};

/**
 * Resolves the expected bottom margin for `current` preceding `next` in block flow,
 * accounting for heading/subheading adjacency suppression (`0px`).
 */
export const getExpectedBottomMargin = (current: TestTarget, next: TestTarget): number => {
    if (isHeadingOrDisplay(current) && isHeadingOrDisplay(next)) return 0;
    
    
    
    const margins: Record<string, number | undefined> = expectedMarginBottom;
    return margins[semanticOf(current)] ?? 0;
};

/**
 * Resolves the expected left margin for `current` following `prev` in inline flow,
 * returning `0` when either target is an inline formatting element or `.vr`.
 */
export const getExpectedLeftMargin = (current: TestTarget, prev: TestTarget): number => {
    if (isInlineFormatting(current) || isInlineFormatting(prev) || isVerticalSeparator(current) || isVerticalSeparator(prev)) return 0;
    
    
    
    const margins: Record<string, number | undefined> = expectedMarginLeft;
    return margins[semanticOf(current)] ?? margins[current] ?? 0;
};

/**
 * Resolves the expected right margin for `current` preceding `next` in inline flow,
 * returning `0` when either target is an inline formatting element or `.vr`.
 */
export const getExpectedRightMargin = (current: TestTarget, next: TestTarget): number => {
    if (isInlineFormatting(current) || isInlineFormatting(next) || isVerticalSeparator(current) || isVerticalSeparator(next)) return 0;
    
    
    
    const margins: Record<string, number | undefined> = expectedMarginRight;
    return margins[semanticOf(current)] ?? margins[current] ?? 0;
};
