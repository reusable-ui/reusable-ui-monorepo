import React from 'react'
import { test, expect } from '@playwright/experimental-ct-react';
import { type TypographyFlowTestProps, TypographyFlowTest } from './TypographyFlowTest.js';
import {
    unrecognizedElements,
    
    type TestTarget,
} from './elements-and-classes.js'
import {
    standaloneTargets,
    blockTargets,
    inlineTargets,
    zeroMargin,
    
    toElementDescriptor,
} from './utilities.js'
import {
    resolveExpectedTopMargin,
    resolveExpectedBottomMargin,
    resolveExpectedLeftMargin,
    resolveExpectedRightMargin,
} from './expected-margins.js'


/**
 * Defines a unified auto-spacing scenario for `current` relative to optional
 * adjacent `prev` and `next` sibling elements.
 */
interface AutoSpacingTestCase {
    // Test Inputs:
    
    /**
     * Descriptive name for the test scenario.
     */
    title          : string
    
    /**
     * Elements to test in flow order (`prev` -> `current` -> `next`).
     */
    elements       : TypographyFlowTestProps,
    
    
    
    // Expected Outcomes:
    expectedMargin : {
        top    : number
        bottom : number
        left   : number
        right  : number
    }
}



type SpacingAxis = 'block' | 'inline';

interface AxisTestConfig {
    axis           : SpacingAxis;
    targets        : readonly TestTarget[];
    neighbors      : readonly TestTarget[];
    getStartMargin : (current: TestTarget, prev: TestTarget) => number;
    getEndMargin   : (current: TestTarget, next: TestTarget) => number;
    startMarginKey : 'top' | 'left';
    endMarginKey   : 'bottom' | 'right';
    startLabel     : string;
    endLabel       : string;
}

const buildAdjacencyTestCases = (config: AxisTestConfig): AutoSpacingTestCase[] => {
    const {
        targets,
        neighbors,
        getStartMargin,
        getEndMargin,
        startMarginKey,
        endMarginKey,
        startLabel,
        endLabel,
    } = config;
    
    const followingCases = targets.flatMap((current): AutoSpacingTestCase[] =>
        targets.map((prev): AutoSpacingTestCase => ({
            title          : `${current} following ${prev} receives ${startLabel} spacing`,
            elements       : {
                prev       : toElementDescriptor(prev),
                current    : toElementDescriptor(current),
            },
            expectedMargin : {
                ...zeroMargin,
                [startMarginKey] : getStartMargin(current, prev),
            },
        }))
    );
    
    const precedingCases = targets.flatMap((current): AutoSpacingTestCase[] =>
        targets.map((next): AutoSpacingTestCase => ({
            title          : `${current} preceding ${next} receives ${endLabel} spacing`,
            elements       : {
                current    : toElementDescriptor(current),
                next       : toElementDescriptor(next),
            },
            expectedMargin : {
                ...zeroMargin,
                [endMarginKey] : getEndMargin(current, next),
            },
        }))
    );
    
    const sandwichedCases = targets.flatMap((current): AutoSpacingTestCase[] =>
        targets.map((prevNext): AutoSpacingTestCase => ({
            title          : `${current} sandwiched between ${prevNext} and ${prevNext} receives both ${config.axis} margins`,
            elements       : {
                prev       : toElementDescriptor(prevNext),
                current    : toElementDescriptor(current),
                next       : toElementDescriptor(prevNext),
            },
            expectedMargin : {
                ...zeroMargin,
                [startMarginKey] : getStartMargin(current, prevNext),
                [endMarginKey]   : getEndMargin(current, prevNext),
            },
        }))
    );
    
    const unrecognizedCases = targets.flatMap((current): AutoSpacingTestCase[] =>
        neighbors.map((other): AutoSpacingTestCase => ({
            title          : `${current} next to non-typography ${other} receives no spacing`,
            elements       : {
                prev       : toElementDescriptor(other),
                current    : toElementDescriptor(current),
                next       : toElementDescriptor(other),
            },
            expectedMargin : zeroMargin,
        }))
    );
    
    return [
        ...followingCases,
        ...precedingCases,
        ...sandwichedCases,
        ...unrecognizedCases,
    ];
};



const autoSpacingTestCases: AutoSpacingTestCase[] = [
    ...standaloneTargets.map((current): AutoSpacingTestCase => ({
        title          : `standalone ${current} has zero margins`,
        elements       : {
            current    : toElementDescriptor(current),
        },
        expectedMargin : zeroMargin,
    })),
    
    
    
    ...buildAdjacencyTestCases({
        axis           : 'block',
        targets        : blockTargets,
        neighbors      : unrecognizedElements,
        getStartMargin : resolveExpectedTopMargin,
        getEndMargin   : resolveExpectedBottomMargin,
        startMarginKey : 'top',
        endMarginKey   : 'bottom',
        startLabel     : 'block-start',
        endLabel       : 'block-end',
    }),
    ...buildAdjacencyTestCases({
        axis           : 'inline',
        targets        : inlineTargets,
        neighbors      : unrecognizedElements,
        getStartMargin : resolveExpectedLeftMargin,
        getEndMargin   : resolveExpectedRightMargin,
        startMarginKey : 'left',
        endMarginKey   : 'right',
        startLabel     : 'inline-start',
        endLabel       : 'inline-end',
    }),
];



test.describe('auto spacing validation', () => {
    for (const { title, elements: props, expectedMargin } of autoSpacingTestCases) {
        test(title, async ({ mount }) => {
            const component = await mount(<TypographyFlowTest {...props} />);
            const box = component.getByTestId('typography-flow-test');
            
            
            
            const actual = await box.evaluate((el: HTMLElement) => {
                const style = getComputedStyle(el);
                return {
                    top    : parseFloat(style.marginTop),
                    bottom : parseFloat(style.marginBottom),
                    left   : parseFloat(style.marginLeft),
                    right  : parseFloat(style.marginRight),
                };
            });
            
            
            
            expect(actual.top).toBeCloseTo(expectedMargin.top, 1);
            expect(actual.bottom).toBeCloseTo(expectedMargin.bottom, 1);
            expect(actual.left).toBeCloseTo(expectedMargin.left, 1);
            expect(actual.right).toBeCloseTo(expectedMargin.right, 1);
        });
    } // for
});
