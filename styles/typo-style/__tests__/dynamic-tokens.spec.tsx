import React from 'react'
import { test, expect } from '@playwright/experimental-ct-react';
import { type ElementDescriptor, type TypographyFlowTestProps, TypographyFlowTest } from './TypographyFlowTest.js';
import {
    semanticOf,
    isHeadingOrDisplay,
} from './elements-and-classes.js'
import {
    configurableTargets,
    type ConfigurableTarget,
    
    toElementDescriptor,
} from './utilities.js'
import { type CssKnownProps } from '@cssfn/core'
import { type TypographyVarsConfigKey, type TypographyTargetSlot } from './types.js'
import { mapElementToTypoConfig } from './map-element-to-config.js'



/**
 * Defines a test case for registering dynamic custom tokens on a `*Vars` object
 * and asserting computed CSS styles on a target element or slot.
 */
interface DynamicTokenTestCase {
    // Test Inputs:
    
    /**
     * Descriptive name for the test scenario.
     */
    title           : string
    
    /**
     * Flow elements passed to `TypographyFlowTest` to set up the target slot.
     * 
     * - Always provide `current` for the primary element under test.
     * - For `'current'` slot validation, `prev` and `next` are not needed since the element itself is validated.
     * - For `'prev'` slot validation, provide a non-heading sibling (such as `<p>`) as `prev` so auto-spacing
     *   triggers without turning a heading into a sub-heading (which only happens when the preceding sibling is `h1`–`h6`).
     * - For `'next'` slot validation, provide a non-heading sibling (such as `<p>`) as `next` in the same way
     *   to trigger flow spacing.
     * - For `'sub'` slot validation, provide a heading element (such as `<h1>`) as `prev` so `current` is
     *   treated as a sub-heading.
     * - For `'unordered'` or `'ordered'` slot validation, mark `current` with `'ul'` or `'ol'` so list
     *   container styling applies.
     * - For `'quote'` slot validation, `current` is rendered normally while style evaluation targets the
     *   `::before` pseudo-element.
     * - For `'item'`, `'itemPrev'`, or `'itemNext'` slot validation, wrap `current` as an `<li>` inside a
     *   plain-list parent (`DEFAULT_LIST_PARENT`) and supply `prev` or `next` `<li>` siblings as needed.
     */
    elements        : TypographyFlowTestProps
    
    /**
     * Target `*Vars` configuration object to extend with custom tokens.
     */
    config          : TypographyVarsConfigKey
    
    /**
     * Custom tokens and/or known CSS properties to inject prior to style evaluation.
     */
    addCustomTokens : CssKnownProps & Record<string, string | number>
    
    /**
     * Slot or sibling element to validate after applying custom tokens.
     */
    slot            : TypographyTargetSlot
    
    
    
    // Expected Outcomes:
    
    /**
     * Expected computed CSS style values resulting from `addCustomTokens`.
     * 
     * Restricted to known CSS properties (`CssKnownProps`).
     */
    expectedStyles  : CssKnownProps
}



/**
 * Returns the valid target slots supported for a given configurable target.
 * `current`, `prev`, and `next` apply to all flow targets,
 * while specialized slots (`sub`, `quote`, and list slots) are enabled for matching targets.
 */
const getAvailableSlots = (target: ConfigurableTarget): TypographyTargetSlot[] => {
    const slots: TypographyTargetSlot[] = ['current', 'prev', 'next'];
    if (isHeadingOrDisplay(target)) slots.push('sub');
    if ((target === 'blockquote') || (target === '.blockquote')) slots.push('quote');
    if (target === '.plain-list') slots.push('unordered', 'ordered', 'item', 'itemPrev', 'itemNext');
    return slots;
};



/**
 * Known CSS properties injected into a `*Vars` config object to verify
 * that recognized CSS styles propagate to computed element styles.
 */
const KNOWN_PROP_INJECTION_TOKENS: CssKnownProps & Record<string, string | number> = {
    backgroundColor : 'rgb(255, 128, 128)',
    boxShadow       : '6px 8px 0px rgb(255, 0, 128)',
    cursor          : 'cell',
    letterSpacing   : '3px',
};

/**
 * Expected computed style values corresponding to `KNOWN_PROP_INJECTION_TOKENS`.
 */
const EXPECTED_KNOWN_PROP_STYLES: CssKnownProps = {
    backgroundColor : 'rgb(255, 128, 128)',
    boxShadow       : 'rgb(255, 0, 128) 6px 8px 0px 0px',
    cursor          : 'cell',
    letterSpacing   : '3px',
};

/**
 * Custom non-CSS token names used to verify
 * that unrecognized properties do not leak into known CSS computed styles.
 */
const NON_CSS_CUSTOM_TOKENS: Record<string, string | number> = {
    customBoxShadow : '12px 12px 0px rgb(200, 50, 0)',
    customCursor    : 'enabled',
};

/**
 * Expected baseline computed styles when only known CSS tokens are
 * registered (unmodified default/initial values).
 */
const EXPECTED_NON_CSS_STYLES: CssKnownProps = {
    boxShadow : 'none',
    cursor    : 'auto',
};

/**
 * Standard `<p>` sibling used to trigger `prev` or `next` adjacency flow
 * without turning a heading into a sub-heading (which requires a heading predecessor).
 */
const DEFAULT_FLOW_SIBLING: ElementDescriptor = { tag: 'p' };

/**
 * Heading sibling (`<h1>`) used to place `current` into a sub-heading context.
 */
const DEFAULT_SUB_HEADING_ANCHOR: ElementDescriptor = { tag: 'h1' };

/**
 * Mock plain-list container parent used when testing list-item slots (`item`, `itemPrev`, `itemNext`).
 */
const DEFAULT_LIST_PARENT: ElementDescriptor = { tag: 'div', className: 'plain-list ul' };

/**
 * Mock sibling `<li>` element used to supply a preceding or following list item for `itemPrev` and `itemNext`.
 */
const DEFAULT_ITEM_SIBLING: ElementDescriptor = { tag: 'li' };

/**
 * Appends a class token cleanly without introducing leading or trailing spaces.
 */
const appendClassName = (existing: string | undefined, token: string): string => {
    if (existing?.trim()) return `${existing.trim()} ${token}`;
    return token;
};

/**
 * Converts `current` into an `<li>` item descriptor and clears `className`
 * so `.plain-list` containers do not misclassify it as a list wrapper.
 */
const buildListItemCurrent = (current: ElementDescriptor): ElementDescriptor => ({
    ...current,
    tag       : 'li',
    className : '',
});

/**
 * Builds the `parent`, `prev`, `current`, and `next` element descriptors
 * needed to activate the requested `TypographyTargetSlot`.
 */
const buildFlowElements = (currentTarget: ConfigurableTarget, slot: TypographyTargetSlot): TypographyFlowTestProps => {
    const current = toElementDescriptor(currentTarget);
    
    switch (slot) {
        // Validate the subject element directly without extra siblings:
        case 'current': return {
            current,
        };
        
        
        
        // Preceding `<p>` triggers `prev` flow spacing without sub-heading rules:
        case 'prev': return {
            prev : DEFAULT_FLOW_SIBLING,
            current,
        };
        
        
        
        // Following `<p>` triggers `next` flow spacing:
        case 'next': return {
            current,
            next : DEFAULT_FLOW_SIBLING,
        };
        
        
        
        // Preceding heading activates sub-heading behavior on `current`:
        case 'sub': return {
            prev : DEFAULT_SUB_HEADING_ANCHOR,
            current,
        };
        
        
        
        // Mark `current` with `ul` or `ol` so list container rules apply:
        case 'unordered':
        case 'ordered': {
            const listVariantClass = (slot === 'unordered') ? 'ul' : 'ol';
            return {
                current: {
                    ...current,
                    className : appendClassName(current.className, listVariantClass),
                },
            };
        }
        
        
        
        // `quote` is rendered via `::before`:
        // - Style evaluation targets `::before` directly, so no extra sibling/parent descriptors are needed here.
        case 'quote': return {
            current,
        };
        
        
        
        // Convert `current` into a `<li>` and wrap it into a mock `.plain-list` container so list-item rules apply:
        case 'item': return {
            parent  : DEFAULT_LIST_PARENT,
            current : buildListItemCurrent(current),
        };
        
        
        
        // Convert `current` into a `<li>` and wrap it into a mock `.plain-list` container so list-item rules apply:
        // - Also provide a preceding `<li>` sibling for `itemPrev` assertion.
        case 'itemPrev': return {
            parent  : DEFAULT_LIST_PARENT,
            prev    : DEFAULT_ITEM_SIBLING,
            current : buildListItemCurrent(current),
        };
        
        
        
        // Convert `current` into a `<li>` and wrap it into a mock `.plain-list` container so list-item rules apply:
        // - Also provide a following `<li>` sibling for `itemNext` assertion.
        case 'itemNext': return {
            parent  : DEFAULT_LIST_PARENT,
            current : buildListItemCurrent(current),
            next    : DEFAULT_ITEM_SIBLING,
        };
        
        
        
        // For other element types, only `current` slot is supported:
        default: return {
            current,
        };
    } // switch
};

export const dynamicTokenTestCase: DynamicTokenTestCase[] = [
    ...configurableTargets.flatMap((current): DynamicTokenTestCase[] => {
        const config = mapElementToTypoConfig[semanticOf(current) as keyof typeof mapElementToTypoConfig];
        const slots  = getAvailableSlots(current);
        
        return slots.map((slot): DynamicTokenTestCase => ({
            title           : `${config} injects known CSS props onto ${current}`,
            elements        : buildFlowElements(current, slot),
            config,
            addCustomTokens : KNOWN_PROP_INJECTION_TOKENS,
            slot,
            expectedStyles  : EXPECTED_KNOWN_PROP_STYLES,
        }));
    }),
    
    ...configurableTargets.flatMap((current): DynamicTokenTestCase[] => {
        const config = mapElementToTypoConfig[semanticOf(current) as keyof typeof mapElementToTypoConfig];
        const slots  = getAvailableSlots(current);
        
        return slots.map((slot): DynamicTokenTestCase => ({
            title           : `${config} injects unknown props onto ${current}`,
            elements        : buildFlowElements(current, slot),
            config,
            addCustomTokens : NON_CSS_CUSTOM_TOKENS,
            slot,
            expectedStyles  : EXPECTED_NON_CSS_STYLES,
        }));
    }),
];



/**
 * Maximum number of mount-and-retry cycles allowed when `getComputedStyle`
 * initially reports stale or unapplied values despite custom tokens being set.
 */
const MAX_RETRY_ATTEMPTS = 10;

/**
 * Base backoff delay (in ms) multiplied by `attempt ** 2` between retries.
 */
const RETRY_BACKOFF_BASE_MS = 100;



test.describe('dynamic custom token addition', () => {
    for (const { title, elements: props, config, addCustomTokens, slot, expectedStyles } of dynamicTokenTestCase) {
        test(`${title} of ${slot}`, async ({ mount }) => {
            for (let attempt = 1; attempt <= MAX_RETRY_ATTEMPTS; attempt++) {
                console.log(`attempt #${attempt}`);
                
                
                
                // Mount fresh each attempt so a clean component lifecycle runs if a previous attempt observed stale computed styles:
                const component = await mount(<TypographyFlowTest {...props} config={config} slot={slot} addCustomTokens={addCustomTokens} />);
                const box = component.getByTestId('typography-flow-test');
                
                
                
                // Ensure the component is rendered correctly:
                const expectedText = props.current.text;
                if (expectedText !== undefined) await expect(box).toContainText(expectedText);
                
                
                
                // Prepare the list of expected CSS property keys to read from the browser:
                const expectedKeys = Object.keys(expectedStyles) as (keyof CssKnownProps)[];
                
                // Read computed styles from the browser and compare against expected values:
                const actual = await box.evaluate((el: HTMLElement, { expectedKeys, pseudoEl}) => {
                    const computed = getComputedStyle(el, pseudoEl);
                    
                    const snapshot: CssKnownProps = {};
                    for (const key of expectedKeys) {
                        (snapshot as any)[key] = computed[key as any];
                    } // for
                    
                    return snapshot;
                }, { expectedKeys, pseudoEl: (slot === 'quote') ? '::before' : undefined });
                
                // Check for any mismatched computed styles:
                const hasMismatch = expectedKeys.some((key) =>
                    actual[key] !== String(expectedStyles[key])
                );
                
                
                
                // All expected computed styles match—stop retrying and pass the test:
                if (!hasMismatch) break;
                
                
                
                if (attempt === MAX_RETRY_ATTEMPTS) {
                    // Emit individual `expect` failures on the final attempt so Playwright
                    // reports exact expected vs. actual diffs per mismatched property.
                    for (const key of expectedKeys) {
                        expect(actual[key]).toEqual(String(expectedStyles[key]));
                    } // for
                }
                else {
                    // Tear down the component and back off quadratically before retrying:
                    await component.unmount();
                    await new Promise<void>((resolve) => {
                        setTimeout(() => {
                            resolve();
                        }, (attempt ** 2) * RETRY_BACKOFF_BASE_MS);
                    });
                } // if
            } // for
        });
    } // for
});
