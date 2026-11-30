import React from 'react'
import { test, expect } from '@playwright/experimental-ct-react';
import { type TypographyFlowTestProps, TypographyFlowTest } from './TypographyFlowTest.js';
import {
    blockHeadingElements,
    blockHeadingEquivalentClasses,
    blockDisplayOnlyClasses,
    unrecognizedElements,
    
    type TestTarget,
} from './elements-and-classes.js'
import {
    nonHeadingTargets,
    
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



interface LineHeightScalingTestConfig {
    label   : string
    targets : readonly TestTarget[];
}

const buildLineHeightScalingTestCases = (config: LineHeightScalingTestConfig): LineHeightScalingTestCase[] => {
    const {
        label,
        targets,
    } = config;
    
    return targets.map((current): LineHeightScalingTestCase => ({
        title              : `${label}: ${current} computes expected line height`,
        elements           : {
            current        : toElementDescriptor(current),
        },
        expectedLineHeight : resolveExpectedLineHeight(current),
    }));
};



const lineHeightScalingTestCases: LineHeightScalingTestCase[] = [
    ...buildLineHeightScalingTestCases({
        label   : 'heading element',
        targets : blockHeadingElements,
    }),
    ...buildLineHeightScalingTestCases({
        label   : 'heading equivalent class',
        targets : blockHeadingEquivalentClasses,
    }),
    ...buildLineHeightScalingTestCases({
        label   : 'display class',
        targets : blockDisplayOnlyClasses,
    }),
    ...buildLineHeightScalingTestCases({
        label   : 'non-heading target',
        targets : nonHeadingTargets,
    }),
    ...buildLineHeightScalingTestCases({
        label   : 'foreign target',
        targets : unrecognizedElements,
    }),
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
