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
    resolveExpectedForegroundColor,
} from './expected-foreground-color.js'



/**
 * Defines a foreground color validation scenario for `current` relative to optional
 * adjacent `prev` and `next` sibling elements.
 */
interface ForegroundColorTestCase {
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
    expectedForegroundColor : string
}



const foregroundColorTestCases: ForegroundColorTestCase[] = [
    ...allTestElementsOrClasses.map((current): ForegroundColorTestCase => ({
        title               : `${current} computes expected foreground color`,
        elements            : {
            current         : toElementDescriptor(current),
        },
        expectedForegroundColor : resolveExpectedForegroundColor(current),
    })),
];



test.describe('foreground color validation', () => {
    for (const { title, elements: props, expectedForegroundColor } of foregroundColorTestCases) {
        test(title, async ({ mount }) => {
            const component = await mount(<TypographyFlowTest {...props} />);
            const box = component.getByTestId('typography-flow-test');
            
            
            
            const actual = await box.evaluate((el: HTMLElement) => {
                const style = getComputedStyle(el);
                return {
                    foregroundColor : style.color,
                };
            });
            const expected = await box.evaluate((el: HTMLElement, expectedForegroundColor) => {
                el.style.color  = expectedForegroundColor;
                const style = getComputedStyle(el);
                return {
                    foregroundColor : style.color,
                };
            }, expectedForegroundColor);
            
            
            
            expect(actual.foregroundColor).toEqual(expected.foregroundColor);
        });
    } // for
});
