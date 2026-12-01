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
    resolveExpectedTopPadding,
    resolveExpectedBottomPadding,
    resolveExpectedLeftPadding,
    resolveExpectedRightPadding,
} from './expected-paddings.js'



/**
 * Defines a padding scaling validation scenario for `current` relative to optional
 * adjacent `prev` and `next` sibling elements.
 */
interface PaddingScalingTestCase {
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
    expectedPadding : {
        top    : number
        bottom : number
        left   : number
        right  : number
    }
}



const paddingScalingTestCases: PaddingScalingTestCase[] = [
    ...allTestElementsOrClasses.map((current): PaddingScalingTestCase => ({
        title           : `${current} computes expected paddings`,
        elements        : {
            current     : toElementDescriptor(current),
        },
        expectedPadding : {
            top    : resolveExpectedTopPadding(current),
            bottom : resolveExpectedBottomPadding(current),
            left   : resolveExpectedLeftPadding(current),
            right  : resolveExpectedRightPadding(current),
        },
    })),
];



test.describe('padding validation', () => {
    for (const { title, elements: props, expectedPadding } of paddingScalingTestCases) {
        test(title, async ({ mount }) => {
            const component = await mount(<TypographyFlowTest {...props} />);
            const box = component.getByTestId('typography-flow-test');
            
            
            
            const actual = await box.evaluate((el: HTMLElement) => {
                const style = getComputedStyle(el);
                return {
                    top    : parseFloat(style.paddingTop),
                    bottom : parseFloat(style.paddingBottom),
                    left   : parseFloat(style.paddingLeft),
                    right  : parseFloat(style.paddingRight),
                };
            });
            
            
            
            expect(actual.top).toBeCloseTo(expectedPadding.top, 1);
            expect(actual.bottom).toBeCloseTo(expectedPadding.bottom, 1);
            expect(actual.left).toBeCloseTo(expectedPadding.left, 1);
            expect(actual.right).toBeCloseTo(expectedPadding.right, 1);
        });
    } // for
});
