import React from 'react'
import { test, expect } from '@playwright/experimental-ct-react';
import { type TypographyFlowTestProps, TypographyFlowTest } from './TypographyFlowTest.js';
import {
    allTestElementsOrClasses,
} from './elements-and-classes.js'
import {
    toElementDescriptor,
} from './utilities.js'
import {
    resolveExpectedLineHeight,
} from './expected-line-height.js'



/**
 * Defines a line-height scaling validation scenario for a standalone `current` target.
 */
interface LineHeightScalingTestCase {
    // Test Inputs:
    
    /**
     * Descriptive name for the test scenario.
     */
    title              : string
    
    /**
     * Target element passed to `TypographyFlowTest` (`prev` and `next` omitted).
     */
    elements           : Pick<TypographyFlowTestProps, 'current'>,
    
    
    
    // Expected Outcomes:
    
    /**
     * Expected computed `lineHeight` in unit, scaled to current fontSize.
     */
    expectedLineHeight : number
}



const lineHeightScalingTestCases: LineHeightScalingTestCase[] = [
    ...allTestElementsOrClasses.map((current): LineHeightScalingTestCase => ({
        title              : `${current} computes expected line height`,
        elements           : {
            current        : toElementDescriptor(current),
        },
        expectedLineHeight : resolveExpectedLineHeight(current),
    })),
];



test.describe('line height validation', () => {
    for (const { title, elements: props, expectedLineHeight } of lineHeightScalingTestCases) {
        test(title, async ({ mount }) => {
            const component = await mount(<TypographyFlowTest {...props} />);
            const box = component.getByTestId('typography-flow-test');
            
            
            
            const actual = await box.evaluate((el: HTMLElement) => {
                const style = getComputedStyle(el);
                return {
                    lineHeight : parseFloat(style.lineHeight) / parseFloat(style.fontSize),
                };
            });
            
            
            
            expect(actual.lineHeight).toBeCloseTo(expectedLineHeight, 2);
        });
    } // for
});
