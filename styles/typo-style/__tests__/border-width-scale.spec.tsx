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
    resolveExpectedTopBorderWidth,
    resolveExpectedBottomBorderWidth,
    resolveExpectedLeftBorderWidth,
    resolveExpectedRightBorderWidth,
} from './expected-border-widths.js'



/**
 * Defines a border width scaling validation scenario for `current` relative to optional
 * adjacent `prev` and `next` sibling elements.
 */
interface BorderWidthScalingTestCase {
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
    expectedBorderWidth : {
        top    : number
        bottom : number
        left   : number
        right  : number
    }
}



const borderWidthScalingTestCases: BorderWidthScalingTestCase[] = [
    ...allTestElementsOrClasses.map((current): BorderWidthScalingTestCase => ({
        title               : `${current} computes expected border widths`,
        elements            : {
            current         : toElementDescriptor(current),
        },
        expectedBorderWidth : {
            top    : resolveExpectedTopBorderWidth(current),
            bottom : resolveExpectedBottomBorderWidth(current),
            left   : resolveExpectedLeftBorderWidth(current),
            right  : resolveExpectedRightBorderWidth(current),
        },
    })),
];



test.describe('border width validation', () => {
    for (const { title, elements: props, expectedBorderWidth } of borderWidthScalingTestCases) {
        test(title, async ({ mount }) => {
            const component = await mount(<TypographyFlowTest {...props} />);
            const box = component.getByTestId('typography-flow-test');
            
            
            
            const actual = await box.evaluate((el: HTMLElement) => {
                const style = getComputedStyle(el);
                return {
                    top    : parseFloat(style.borderBlockStartWidth),
                    bottom : parseFloat(style.borderBlockEndWidth),
                    left   : parseFloat(style.borderInlineStartWidth),
                    right  : parseFloat(style.borderInlineEndWidth),
                };
            });
            
            
            
            expect(actual.top).toBeCloseTo(expectedBorderWidth.top, 1);
            expect(actual.bottom).toBeCloseTo(expectedBorderWidth.bottom, 1);
            expect(actual.left).toBeCloseTo(expectedBorderWidth.left, 1);
            expect(actual.right).toBeCloseTo(expectedBorderWidth.right, 1);
        });
    } // for
});
