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
    resolveExpectedTopBorderStyle,
    resolveExpectedBottomBorderStyle,
    resolveExpectedLeftBorderStyle,
    resolveExpectedRightBorderStyle,
} from './expected-border-styles.js'



/**
 * Defines a border style validation scenario for `current` relative to optional
 * adjacent `prev` and `next` sibling elements.
 */
interface BorderStyleTestCase {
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
    expectedBorderStyle : {
        top    : string
        bottom : string
        left   : string
        right  : string
    }
}



const borderStyleTestCases: BorderStyleTestCase[] = [
    ...allTestElementsOrClasses.map((current): BorderStyleTestCase => ({
        title               : `${current} computes expected border styles`,
        elements            : {
            current         : toElementDescriptor(current),
        },
        expectedBorderStyle : {
            top    : resolveExpectedTopBorderStyle(current),
            bottom : resolveExpectedBottomBorderStyle(current),
            left   : resolveExpectedLeftBorderStyle(current),
            right  : resolveExpectedRightBorderStyle(current),
        },
    })),
];



test.describe('border style validation', () => {
    for (const { title, elements: props, expectedBorderStyle } of borderStyleTestCases) {
        test(title, async ({ mount }) => {
            const component = await mount(<TypographyFlowTest {...props} />);
            const box = component.getByTestId('typography-flow-test');
            
            
            
            const actual = await box.evaluate((el: HTMLElement) => {
                const style = getComputedStyle(el);
                return {
                    top    : style.borderBlockStartStyle,
                    bottom : style.borderBlockEndStyle,
                    left   : style.borderInlineStartStyle,
                    right  : style.borderInlineEndStyle,
                };
            });
            
            
            
            expect(actual.top).toEqual(expectedBorderStyle.top);
            expect(actual.bottom).toEqual(expectedBorderStyle.bottom);
            expect(actual.left).toEqual(expectedBorderStyle.left);
            expect(actual.right).toEqual(expectedBorderStyle.right);
        });
    } // for
});
