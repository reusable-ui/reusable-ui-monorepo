import React from 'react'
import { HydrateStyles } from '@cssfn/cssfn-react'
import { useMountTypographyStyles } from './useMountTypographyStyles.js'
import {
    type ElementTarget,
    type TypographyClass,
} from './elements-and-classes.js'



export interface ElementDescriptor {
    tag       ?: ElementTarget
    className ?: TypographyClass | (string & {})
    text      ?: string
}

export interface TypographyFlowTestProps {
    /**
     * Preceding sibling element in flow.
     */
    prev    ?: ElementDescriptor,
    
    /**
     * The element whose the styling behavior is validated.
     */
    current  : ElementDescriptor,
    
    /**
     * Following sibling element in flow.
     */
    next    ?: ElementDescriptor,
}

/**
 * Test component for validating styling behavior
 * across adjacent sibling flow (`prev` -> `current` -> `next`).
 */
export const TypographyFlowTest = (props: TypographyFlowTestProps) => {
    const {
        prev,
        current,
        next,
    } = props;
    
    
    
    useMountTypographyStyles();
    
    
    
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
                data-testid="typography-flow-test"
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
