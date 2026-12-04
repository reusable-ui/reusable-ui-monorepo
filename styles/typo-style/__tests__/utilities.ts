import {
    blockHeadingElements,
    blockTypographyElements,
    inlineTypographyElements,
    blockHeadingEquivalentClasses,
    blockTypographyEquivalentClasses,
    inlineTypographyEquivalentClasses,
    blockTypographyOnlyClasses,
    inlineTypographyOnlyClasses,
    
    type TestTarget,
    
    isElement,
    isClass,
    semanticOf,
} from './elements-and-classes.js'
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

export const headingTargets = [
    ...blockHeadingElements,
    ...blockHeadingEquivalentClasses,
] as const;

export const nonHeadingTargets = Array.from(new Set(standaloneTargets).difference(new Set(headingTargets)));

export const configurableTargets = Array.from(new Set(standaloneTargets).difference(new Set(inlineTypographyElements)).difference(new Set(inlineTypographyEquivalentClasses)));

/**
 * Configurable element type.
 */
export type ConfigurableTarget = typeof configurableTargets[number];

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
