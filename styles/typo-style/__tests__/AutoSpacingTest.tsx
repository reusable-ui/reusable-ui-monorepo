import React, { useLayoutEffect } from 'react'
import { HydrateStyles } from '@cssfn/cssfn-react'
import {
    mountMany,
    
    mountTypographyStyle,
    mountInlineFormattingStyle,
    
    mountParagraphStyle,
    mountLeadStyle,
    mountHeadingStyle,
    mountDisplayStyle,
    
    mountBlockquoteStyle,
    mountPlainListStyle,
    
    mountMarkStyle,
    mountKbdStyle,
    mountCodeStyle,
    
    mountHorzSeparatorStyle,
    mountVertSeparatorStyle,
} from '../dist/index.js'
import {
    type ElementTarget,
    type TypographyClass,
} from './elements-and-classes.js'



export interface ElementDescriptor {
    tag       ?: ElementTarget
    className ?: TypographyClass | (string & {})
    text      ?: string
}

export interface AutoSpacingTestProps {
    /**
     * The prev element.
     */
    prev    ?: ElementDescriptor,
    
    /**
     * The element to validate.
     */
    current  : ElementDescriptor,
    
    /**
     * The next element.
     */
    next    ?: ElementDescriptor,
}

/**
 * Test component for auto spacing feature.
 */
export const AutoSpacingTest = (props: AutoSpacingTestProps) => {
    const {
        prev,
        current,
        next,
    } = props;
    
    
    
    useLayoutEffect(() => {
        // Mounting multiple styles:
        const mountedTypos = mountMany(
            mountTypographyStyle,
            mountInlineFormattingStyle,
            
            mountParagraphStyle,
            mountLeadStyle,
            mountHeadingStyle,
            mountDisplayStyle,
            
            mountBlockquoteStyle,
            mountPlainListStyle,
            
            mountMarkStyle,
            mountKbdStyle,
            mountCodeStyle,
            
            mountHorzSeparatorStyle,
            mountVertSeparatorStyle,
        );
        
        
        
        return () => {
            // Unmounting:
            mountedTypos.unmount();
        };
    }, []);
    
    
    
    const Prev    = prev?.tag   ?? 'div';
    const Current = current.tag ?? 'div';
    const Next    = next?.tag   ?? 'div';
    return (
        <div>
            <HydrateStyles />
            
            {!!prev && <Prev
                className={prev.className}
            >
                {(Prev === 'hr') ? undefined : (prev.text ?? 'Prev element')}
            </Prev>}
            
            <Current
                data-testid="auto-spacing-test"
                className={current.className}
            >
                {(Current === 'hr') ? undefined : (current.text ?? 'Current element')}
            </Current>
            
            {!!next && <Next
                className={next.className}
            >
                {(Next === 'hr') ? undefined : (next.text ?? 'Next element')}
            </Next>}
        </div>
    );
};
