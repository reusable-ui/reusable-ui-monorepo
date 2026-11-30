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
    resolveExpectedFontSize,
} from './expected-font-size.js'



/**
 * Defines a font-size scaling validation scenario for a standalone `current` target.
 */
interface FontSizeScalingTestCase {
    // Test Inputs:
    
    /**
     * Descriptive name for the test scenario.
     */
    title            : string
    
    /**
     * Target element passed to `TypographyFlowTest` (`prev` and `next` omitted).
     */
    elements         : Pick<TypographyFlowTestProps, 'current'>,
    
    
    
    // Expected Outcomes:
    
    /**
     * Expected computed `fontSize` in pixels (`px`).
     */
    expectedFontSize : number
}



const fontSizeScalingTestCases: FontSizeScalingTestCase[] = [
    ...allTestElementsOrClasses.map((current): FontSizeScalingTestCase => ({
        title            : `${current} computes expected font size`,
        elements         : {
            current      : toElementDescriptor(current),
        },
        expectedFontSize : resolveExpectedFontSize(current),
    })),
];



test.describe('font size validation', () => {
    for (const { title, elements: props, expectedFontSize } of fontSizeScalingTestCases) {
        test(title, async ({ mount }) => {
            const component = await mount(<TypographyFlowTest {...props} />);
            const box = component.getByTestId('typography-flow-test');
            
            
            
            const actual = await box.evaluate((el: HTMLElement) => {
                const style = getComputedStyle(el);
                return {
                    fontSize : parseFloat(style.fontSize),
                };
            });
            
            
            
            expect(actual.fontSize).toBeCloseTo(expectedFontSize, 2);
        });
    } // for
});
