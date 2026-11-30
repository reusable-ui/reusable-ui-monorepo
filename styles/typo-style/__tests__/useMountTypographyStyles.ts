import { useLayoutEffect } from 'react'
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



/**
 * Mounts all `typo-style` stylesheets for Playwright component tests and
 * cleans them up on unmount.
 */
export const useMountTypographyStyles = (): void => {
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
};
