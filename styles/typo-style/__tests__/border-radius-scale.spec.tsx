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
    resolveExpectedTopLeftBorderRadius,
    resolveExpectedTopRightBorderRadius,
    resolveExpectedBottomLeftBorderRadius,
    resolveExpectedBottomRightBorderRadius,
} from './expected-border-radii.js'



/**
 * Defines a border radius scaling validation scenario for `current` relative to optional
 * adjacent `prev` and `next` sibling elements.
 */
interface BorderRadiusScalingTestCase {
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
    expectedBorderRadius : {
        topLeft     : number
        topRight    : number
        bottomLeft  : number
        bottomRight : number
    }
}



const borderRadiusScalingTestCases: BorderRadiusScalingTestCase[] = [
    ...allTestElementsOrClasses.map((current): BorderRadiusScalingTestCase => ({
        title               : `${current} computes expected border radii`,
        elements            : {
            current         : toElementDescriptor(current),
        },
        expectedBorderRadius : {
            topLeft     : resolveExpectedTopLeftBorderRadius(current),
            topRight    : resolveExpectedTopRightBorderRadius(current),
            bottomLeft  : resolveExpectedBottomLeftBorderRadius(current),
            bottomRight : resolveExpectedBottomRightBorderRadius(current),
        },
    })),
];



test.describe('border radius validation', () => {
    for (const { title, elements: props, expectedBorderRadius } of borderRadiusScalingTestCases) {
        test(title, async ({ mount }) => {
            const component = await mount(<TypographyFlowTest {...props} />);
            const box = component.getByTestId('typography-flow-test');
            
            
            
            const actual = await box.evaluate((el: HTMLElement) => {
                const style = getComputedStyle(el);
                return {
                    topLeft      : parseFloat(style.borderStartStartRadius),
                    topRight     : parseFloat(style.borderStartEndRadius),
                    bottomLeft   : parseFloat(style.borderEndStartRadius),
                    bottomRight  : parseFloat(style.borderEndEndRadius),
                };
            });
            
            
            
            expect(actual.topLeft).toBeCloseTo(expectedBorderRadius.topLeft, 2);
            expect(actual.topRight).toBeCloseTo(expectedBorderRadius.topRight, 2);
            expect(actual.bottomLeft).toBeCloseTo(expectedBorderRadius.bottomLeft, 2);
            expect(actual.bottomRight).toBeCloseTo(expectedBorderRadius.bottomRight, 2);
        });
    } // for
});
