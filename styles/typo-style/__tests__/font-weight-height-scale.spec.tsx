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
    resolveExpectedFontWeight,
} from './expected-font-weight.js'



/**
 * Defines a font-weight scaling validation scenario for a standalone `current` target.
 */
interface FontWeightScalingTestCase {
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
     * Expected computed `fontWeight` in unit.
     */
    expectedFontWeight : number
}



const fontWeightScalingTestCases: FontWeightScalingTestCase[] = [
    ...allTestElementsOrClasses.map((current): FontWeightScalingTestCase => ({
        title              : `${current} computes expected font weight`,
        elements           : {
            current        : toElementDescriptor(current),
        },
        expectedFontWeight : resolveExpectedFontWeight(current),
    }))
];



test.describe('font weight validation', () => {
    for (const { title, elements: props, expectedFontWeight } of fontWeightScalingTestCases) {
        test(title, async ({ mount }) => {
            const component = await mount(<TypographyFlowTest {...props} />);
            const box = component.getByTestId('typography-flow-test');
            
            
            
            const actual = await box.evaluate((el: HTMLElement) => {
                const style = getComputedStyle(el);
                return {
                    fontWeight : parseFloat(style.fontWeight),
                };
            });
            
            
            
            expect(actual.fontWeight).toBeCloseTo(expectedFontWeight, 2);
        });
    } // for
});
