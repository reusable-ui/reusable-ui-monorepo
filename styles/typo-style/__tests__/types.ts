/**
 * Typography variable collection (`*Vars`) targeted
 * when registering dynamic custom tokens.
 */
export type TypographyVarsConfigKey =
    | 'paragraphVars'
    | 'leadVars'
    | 'headingVars'
    | 'displayVars'
    | 'blockquoteVars'
    | 'plainListVars'
    | 'markVars'
    | 'kbdVars'
    | 'codeVars'
    | 'horzSeparatorVars'
    | 'vertSeparatorVars'

/**
 * Target slot or sibling element inspected when asserting computed styles.
 * 
 * `'current'` targets the primary subject element itself.
 */
export type TypographyTargetSlot =
    | 'current'
    | 'prev'
    | 'next'
    | 'sub'
    | 'quote'
    | 'unordered'
    | 'ordered'
    | 'item'
    | 'itemPrev'
    | 'itemNext'
