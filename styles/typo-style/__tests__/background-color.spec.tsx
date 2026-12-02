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
    resolveExpectedBackgroundColor,
} from './expected-background-color.js'



/**
 * Defines a background color validation scenario for `current` relative to optional
 * adjacent `prev` and `next` sibling elements.
 */
interface BackgroundColorTestCase {
    // Test Inputs:
    
    /**
     * Descriptive name for the test scenario.
     */
    title               : string
    
    /**
     * Elements to test in flow order (`prev` -> `current` -> `next`).
     */
    elements            : TypographyFlowTestProps,
    
    
    
    // Expected Outcomes:
    expectedBackgroundColor : string
}



const backgroundColorTestCases: BackgroundColorTestCase[] = [
    ...allTestElementsOrClasses.map((current): BackgroundColorTestCase => ({
        title               : `${current} computes expected background color`,
        elements            : {
            current         : toElementDescriptor(current),
        },
        expectedBackgroundColor : resolveExpectedBackgroundColor(current),
    })),
];



test.describe('background color validation', () => {
    for (const { title, elements: props, expectedBackgroundColor } of backgroundColorTestCases) {
        test(title, async ({ mount }) => {
            const component = await mount(<TypographyFlowTest {...props} />);
            const box = component.getByTestId('typography-flow-test');
            
            
            
            const actual = await box.evaluate((el: HTMLElement) => {
                const style = getComputedStyle(el);
                return {
                    backgroundColor : style.backgroundColor,
                };
            });
            const expected = await box.evaluate((el: HTMLElement, expectedBackgroundColor) => {
                el.style.backgroundColor  = expectedBackgroundColor;
                const style = getComputedStyle(el);
                return {
                    backgroundColor : style.backgroundColor,
                };
            }, expectedBackgroundColor);
            
            
            
            expect(actual.backgroundColor).toEqual(expected.backgroundColor);
        });
    } // for
});
