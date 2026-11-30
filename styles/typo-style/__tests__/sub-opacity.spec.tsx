import React from 'react'
import { test, expect } from '@playwright/experimental-ct-react';
import { type TypographyFlowTestProps, TypographyFlowTest } from './TypographyFlowTest.js';
import {
    unrecognizedElements,
    
    type TestTarget,
} from './elements-and-classes.js'
import {
    standaloneTargets,
    headingTargets,
    nonHeadingTargets,
    
    toElementDescriptor,
} from './utilities.js'
import {
    resolveExpectedOpacity,
} from './expected-opacity.js'


/**
 * Defines a unified sub-opacity scenario for `current` relative to optional
 * adjacent `prev` and `next` sibling elements.
 */
interface SubOpacityTestCase {
    // Test Inputs:
    
    /**
     * Descriptive name for the test scenario.
     */
    title           : string
    
    /**
     * Elements to test in flow order (`prev` -> `current` -> `next`).
     */
    elements        : TypographyFlowTestProps,
    
    
    
    // Expected Outcomes:
    expectedOpacity : number
}



interface AxisTestConfig {
    headings    : readonly TestTarget[];
    nonHeadings : readonly TestTarget[];
    foreigns    : readonly TestTarget[];
}

const buildOpacityTestCases = (config: AxisTestConfig): SubOpacityTestCase[] => {
    const {
        headings,
        nonHeadings,
        foreigns,
    } = config;
    
    const followingHeadingCases = headings.flatMap((current): SubOpacityTestCase[] =>
        headings.map((prev): SubOpacityTestCase => ({
            title           : `${current} following ${prev} has sub opacity`,
            elements        : {
                prev        : toElementDescriptor(prev),
                current     : toElementDescriptor(current),
            },
            expectedOpacity : resolveExpectedOpacity(current, prev),
        }))
    );
    
    const followingNonHeadingCases = headings.flatMap((current): SubOpacityTestCase[] =>
        nonHeadings.map((prev): SubOpacityTestCase => ({
            title           : `${current} following ${prev} has regular opacity`,
            elements        : {
                prev        : toElementDescriptor(prev),
                current     : toElementDescriptor(current),
            },
            expectedOpacity : resolveExpectedOpacity(current, prev),
        }))
    );
    
    const precedingHeadingCases = headings.flatMap((current): SubOpacityTestCase[] =>
        headings.map((next): SubOpacityTestCase => ({
            title           : `${current} preceding ${next} has regular opacity`,
            elements        : {
                current     : toElementDescriptor(current),
                next        : toElementDescriptor(next),
            },
            expectedOpacity : resolveExpectedOpacity(current),
        }))
    );
    
    const sandwichedHeadingCases = headings.flatMap((current): SubOpacityTestCase[] =>
        headings.map((prevNext): SubOpacityTestCase => ({
            title           : `${current} sandwiched between ${prevNext} and ${prevNext} has sub opacity`,
            elements        : {
                prev        : toElementDescriptor(prevNext),
                current     : toElementDescriptor(current),
                next        : toElementDescriptor(prevNext),
            },
            expectedOpacity : resolveExpectedOpacity(current, prevNext),
        }))
    );
    
    const sandwichedNonHeadingCases = headings.flatMap((current): SubOpacityTestCase[] =>
        nonHeadings.map((prevNext): SubOpacityTestCase => ({
            title           : `${current} sandwiched between ${prevNext} and ${prevNext} has regular opacity`,
            elements        : {
                prev        : toElementDescriptor(prevNext),
                current     : toElementDescriptor(current),
                next        : toElementDescriptor(prevNext),
            },
            expectedOpacity : resolveExpectedOpacity(current, prevNext),
        }))
    );
    
    const unrecognizedCases = headings.flatMap((current): SubOpacityTestCase[] =>
        foreigns.map((other): SubOpacityTestCase => ({
            title           : `${current} next to non-typography ${other} has regular opacity`,
            elements        : {
                prev        : toElementDescriptor(other),
                current     : toElementDescriptor(current),
                next        : toElementDescriptor(other),
            },
            expectedOpacity : resolveExpectedOpacity(current),
        }))
    );
    
    return [
        ...followingHeadingCases,
        ...followingNonHeadingCases,
        ...precedingHeadingCases,
        ...sandwichedHeadingCases,
        ...sandwichedNonHeadingCases,
        ...unrecognizedCases,
    ];
};



const subOpacityTestCases: SubOpacityTestCase[] = [
    ...standaloneTargets.map((current): SubOpacityTestCase => ({
        title           : `standalone ${current} has regular opacity`,
        elements        : {
            current     : toElementDescriptor(current),
        },
        expectedOpacity : resolveExpectedOpacity(current),
    })),
    
    
    
    ...buildOpacityTestCases({
        headings    : headingTargets,
        nonHeadings : nonHeadingTargets,
        foreigns    : unrecognizedElements,
    }),
];



test.describe('sub opacity validation', () => {
    for (const { title, elements: props, expectedOpacity } of subOpacityTestCases) {
        test(title, async ({ mount }) => {
            const component = await mount(<TypographyFlowTest {...props} />);
            const box = component.getByTestId('typography-flow-test');
            
            
            
            const actual = await box.evaluate((el: HTMLElement) => {
                const style = getComputedStyle(el);
                return {
                    opacity : parseFloat(style.opacity),
                };
            });
            
            
            
            expect(actual.opacity).toBeCloseTo(expectedOpacity, 2);
        });
    } // for
});
