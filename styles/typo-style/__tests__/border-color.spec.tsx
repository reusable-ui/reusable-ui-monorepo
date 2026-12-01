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
    resolveExpectedTopBorderColor,
    resolveExpectedBottomBorderColor,
    resolveExpectedLeftBorderColor,
    resolveExpectedRightBorderColor,
} from './expected-border-colors.js'



/**
 * Defines a border color validation scenario for `current` relative to optional
 * adjacent `prev` and `next` sibling elements.
 */
interface BorderColorTestCase {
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
    expectedBorderColor : {
        top    : string
        bottom : string
        left   : string
        right  : string
    }
}



const borderColorTestCases: BorderColorTestCase[] = [
    ...allTestElementsOrClasses.map((current): BorderColorTestCase => ({
        title               : `${current} computes expected border colors`,
        elements            : {
            current         : toElementDescriptor(current),
        },
        expectedBorderColor : {
            top    : resolveExpectedTopBorderColor(current),
            bottom : resolveExpectedBottomBorderColor(current),
            left   : resolveExpectedLeftBorderColor(current),
            right  : resolveExpectedRightBorderColor(current),
        },
    })),
];



test.describe('border color validation', () => {
    for (const { title, elements: props, expectedBorderColor } of borderColorTestCases) {
        test(title, async ({ mount }) => {
            const component = await mount(<TypographyFlowTest {...props} />);
            const box = component.getByTestId('typography-flow-test');
            
            
            
            const actual = await box.evaluate((el: HTMLElement) => {
                const color = getComputedStyle(el);
                return {
                    top    : color.borderBlockStartColor,
                    bottom : color.borderBlockEndColor,
                    left   : color.borderInlineStartColor,
                    right  : color.borderInlineEndColor,
                };
            });
            const expected = await box.evaluate((el: HTMLElement, expectedBorderColor) => {
                el.style.borderBlockStartColor  = expectedBorderColor.top;
                el.style.borderBlockEndColor    = expectedBorderColor.bottom;
                el.style.borderInlineStartColor = expectedBorderColor.left;
                el.style.borderInlineEndColor   = expectedBorderColor.right;
                const color = getComputedStyle(el);
                return {
                    top    : color.borderBlockStartColor,
                    bottom : color.borderBlockEndColor,
                    left   : color.borderInlineStartColor,
                    right  : color.borderInlineEndColor,
                };
            }, expectedBorderColor);
            
            
            
            expect(actual.top).toEqual(expected.top);
            expect(actual.bottom).toEqual(expected.bottom);
            expect(actual.left).toEqual(expected.left);
            expect(actual.right).toEqual(expected.right);
        });
    } // for
});
