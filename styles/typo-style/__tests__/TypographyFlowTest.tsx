import React from 'react'
import { HydrateStyles } from '@cssfn/cssfn-react'
import { useMountTypographyStyles } from './useMountTypographyStyles.js'
import {
    type ElementTarget,
    type TypographyClass,
} from './elements-and-classes.js'
import { type CssCustomProps, type CssKnownProps } from '@cssfn/core'
import { type TypographyVarsConfigKey, type TypographyTargetSlot } from './types.js'
import { useCustomizeTokens } from './useCustomizeTokens.js';



/**
 * Describes a rendered HTML element or typography slot inside `TypographyFlowTest`.
 */
export interface ElementDescriptor {
    /**
     * Tag name to render for the element (defaults to `'div'` when omitted).
     */
    tag       ?: ElementTarget
    
    /**
     * Optional class name or typography helper class applied to the element.
     */
    className ?: TypographyClass | (string & {})
    
    /**
     * Optional inner text content; omitted automatically on void elements like `<hr>`.
     */
    text      ?: string
}



/**
 * Resolves inner content for a flow descriptor, skipping children on `<hr>` void elements
 * and falling back to `fallbackText` when `descriptor.text` is unset.
 */
const resolveElementChildren = ( tagName: ElementTarget, descriptor: ElementDescriptor, fallbackText : string): string | undefined => {
    if (tagName === 'hr') return undefined;
    
    return descriptor.text ?? fallbackText;
};



/**
 * Props for `TypographyFlowTest`, used to mount flow siblings, parent wrappers,
 * and dynamic typography token overrides for Playwright component tests.
 */
export interface TypographyFlowTestProps {
    /**
     * Optional parent wrapper element around `prev`, `current`, and `next`.
     * 
     * When omitted, the flow elements are rendered without a wrapping parent.
     */
    parent  ?: ElementDescriptor
    
    /**
     * Preceding sibling element in flow before `current`.
     */
    prev    ?: ElementDescriptor
    
    /**
     * Primary subject element whose computed styles are asserted by the test.
     */
    current  : ElementDescriptor
    
    /**
     * Following sibling element in flow after `current`.
     */
    next    ?: ElementDescriptor
    
    
    
    /**
     * Target typography variable collection (`*Vars`) customized for the test.
     */
    config          ?: TypographyVarsConfigKey
    
    /**
     * Target slot or sibling context under validation.
     */
    slot            ?: TypographyTargetSlot
    
    /**
     * Dynamic custom tokens and/or known CSS properties applied to `config`.
     */
    addCustomTokens ?: CssCustomProps & Partial<CssKnownProps>
}

/**
 * Renders a flow scenario (`parent`, `prev`, `current`, `next`)
 * with dynamic token customization and typography stylesheets mounted for style inspection.
 */
export const TypographyFlowTest = (props: TypographyFlowTestProps) => {
    const {
        parent,
        prev,
        current,
        next,
        
        config,
        slot,
        addCustomTokens,
    } = props;
    
    
    
    useCustomizeTokens({ config, slot, addCustomTokens });
    useMountTypographyStyles();
    
    
    
    const ParentTag  = parent?.tag ?? 'div';
    const PrevTag    = prev?.tag   ?? 'div';
    const CurrentTag = current.tag ?? 'div';
    const NextTag    = next?.tag   ?? 'div';
    
    const flowNodes = (
        <>
            {!!prev && (
                <PrevTag
                    className={prev.className}
                >
                    {resolveElementChildren(PrevTag, prev, 'Prev element')}
                </PrevTag>
            )}
            
            <CurrentTag
                data-testid="typography-flow-test"
                className={current.className}
            >
                {resolveElementChildren(CurrentTag, current, 'Current element')}
            </CurrentTag>
            
            {!!next && (
                <NextTag
                    className={next.className}
                >
                    {resolveElementChildren(NextTag, next, 'Next element')}
                </NextTag>
            )}
        </>
    );
    
    return (
        <div>
            <HydrateStyles />
            
            {parent
                ? <ParentTag className={parent.className}>{flowNodes}</ParentTag>
                : flowNodes
            }
        </div>
    );
};
