import { type TypographyVarsConfigKey } from './types.js'



/**
 * Maps a semantic element tag or typography class name to its corresponding
 * `*Vars` configuration key.
 */
export const mapElementToTypoConfig = {
    // Paragraphs:
    'p'             : 'paragraphVars',
    'lead'          : 'leadVars',
    
    // Headings:
    'h1'            : 'headingVars',
    'h2'            : 'headingVars',
    'h3'            : 'headingVars',
    'h4'            : 'headingVars',
    'h5'            : 'headingVars',
    'h6'            : 'headingVars',
    'display-1'     : 'displayVars',
    'display-2'     : 'displayVars',
    'display-3'     : 'displayVars',
    'display-4'     : 'displayVars',
    'display-5'     : 'displayVars',
    'display-6'     : 'displayVars',
    
    // Blockquotes:
    'blockquote'    : 'blockquoteVars',
    
    // Plain Lists:
    'plain-list'    :'plainListVars',
    'li'            :'plainListVars',
    
    // Inline Typography:
    'mark'          : 'markVars',
    'kbd'           : 'kbdVars',
    'code'          : 'codeVars',
    'var'           : 'codeVars',
    'samp'          : 'codeVars',
    
    // Separators:
    'hr'            : 'horzSeparatorVars',
    'vr'            : 'vertSeparatorVars',
} as const satisfies Record<string, TypographyVarsConfigKey>;
