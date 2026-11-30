/**
 * Standard HTML heading tag names (`<h1>`–`<h6>`).
 */
export const blockHeadingElements = [
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
] as const;

/**
 * Block-level typography HTML tag names (excluding list items).
 */
export const blockTypographyElements = [
    'p',
    ...blockHeadingElements,
    'blockquote',
    'hr',
] as const;

/**
 * Inline-level typography HTML tag names (phrase, emphasis, and formatting tags).
 */
export const inlineTypographyElements = [
    // Inline Typography:
    'mark',
    'kbd',
    'code',
    'var',
    'samp',
    
    // Inline Formatting:
    'del',
    's',
    'ins',
    'u',
    'small',
    'strong',
    'b',
    'em',
    'i',
    'sub',
    'sup',
] as const;

/**
 * Class-equivalent selectors (`.h1`–`.h6`) matching standard heading tags.
 */
export const blockHeadingEquivalentClasses = [
    '.h1', '.h2', '.h3', '.h4', '.h5', '.h6',
] as const;

/**
 * Class-equivalent selectors matching {@link blockTypographyElements}.
 */
export const blockTypographyEquivalentClasses = [
    '.p',
    ...blockHeadingEquivalentClasses,
    '.blockquote',
    '.hr',
] as const;

/**
 * Class-equivalent selectors matching {@link inlineTypographyElements}.
 */
export const inlineTypographyEquivalentClasses = [
    // Inline Typography:
    '.mark',
    '.kbd',
    '.code',
    '.var',
    '.samp',
    
    // Inline Formatting:
    '.del',
    '.s',
    '.ins',
    '.u',
    '.small',
    '.strong',
    '.b',
    '.em',
    '.i',
    '.sub',
    '.sup',
] as const;

/**
 * Display heading class selectors (`.display-1`–`.display-6`) with no single-tag equivalent.
 */
export const blockDisplayOnlyClasses = [
    '.display-1', '.display-2', '.display-3', '.display-4', '.display-5', '.display-6',
] as const;

/**
 * Block-level typography class selectors that do not map 1:1 to a single base tag.
 */
export const blockTypographyOnlyClasses = [
    '.lead',
    ...blockDisplayOnlyClasses,
    '.plain-list',
] as const;

/**
 * Inline-level typography class selectors that do not map 1:1 to a single base tag.
 */
export const inlineTypographyOnlyClasses = [
    '.vr',
] as const;

/**
 * List item HTML tag name (`<li>`).
 */
export const blockListItemElements = [
    'li',
] as const;

/**
 * List item class selector (`.li`).
 */
export const blockListItemClasses = [
    '.li',
] as const;

/**
 * All typography HTML tag names across block, inline, and list-item groups.
 */
export const allTypographyElements = [
    ...blockTypographyElements,
    ...inlineTypographyElements,
    ...blockListItemElements,
] as const;

/**
 * All typography class selectors (both tag equivalents and class-only variants).
 */
export const allTypographyClasses = [
    ...blockTypographyEquivalentClasses,
    ...inlineTypographyEquivalentClasses,
    ...blockTypographyOnlyClasses,
    ...inlineTypographyOnlyClasses,
    ...blockListItemClasses,
] as const;

/**
 * Combined tag names and class selectors for all typography targets.
 */
export const allTypographyElementsOrClasses = [
    ...allTypographyElements,
    ...allTypographyClasses,
] as const;

/**
 * Non-typography or generic container tag names used to verify spacing isolation/exclusions.
 */
export const unrecognizedElements = [
    'div',
    'article',
    'aside',
    'span',
] as const;

/**
 * Full set of typography and non-typography tag/class selectors for matrix test generation.
 */
export const allTestElementsOrClasses = [
    ...allTypographyElementsOrClasses,
    ...unrecognizedElements,
] as const;



/**
 * Any HTML tag name or CSS class selector participating in auto-spacing test cases.
 */
export type TestTarget = typeof allTestElementsOrClasses[number];

/**
 * Any HTML tag name (typography or non-typography) used in test cases.
 */
export type ElementTarget =
    | typeof allTypographyElements[number]
    | typeof unrecognizedElements[number];

/**
 * Any typography CSS class selector (tag-equivalent or class-only).
 */
export type TypographyClass = typeof allTypographyClasses[number];

/**
 * Standard heading tag (`h1`–`h6`) or equivalent class (`.h1`–`.h6`) selector.
 */
export type HeadingSelector =
    | typeof blockHeadingElements[number]
    | typeof blockHeadingEquivalentClasses[number];

/**
 * Display heading class selector (`.display-1`–`.display-6`).
 */
export type DisplayClass = typeof blockDisplayOnlyClasses[number];



/**
 * Checks whether a test target represents an HTML tag name rather than a class selector.
 */
export const isElement = (target: TestTarget): target is ElementTarget => {
    return !target.startsWith('.');
};

/**
 * Checks whether a test target represents a CSS class selector (prefixed with `.`) rather than an HTML tag name.
 */
export const isClass = (target: TestTarget): target is TypographyClass => {
    return target.startsWith('.');
};



/**
 * Extracts the underlying semantic name from a target by removing a leading `.`
 * when given a class selector, or returning the tag name unchanged.
 * 
 * Note: For class-only selectors (e.g., `.lead`, `.display-1`), this returns
 * the token name without the dot rather than a standard HTML tag name.
 */
export const semanticOf = (target: TestTarget): string => {
    if (isClass(target)) return target.slice(1);
    return target;
};



/**
 * Checks whether a test target is a heading tag (`h1`–`h6`) or heading equivalent class (`.h1`–`.h6`).
 */
export const isHeading = (target: TestTarget): target is HeadingSelector => {
    return /^\.?h[1-6]$/.test(target);
};

/**
 * Checks whether a test target is a display heading class selector (`.display-1`–`.display-6`).
 */
export const isDisplay = (target: TestTarget): target is DisplayClass => {
    return /^\.display-[1-6]$/.test(target);
};

/**
 * Checks whether a test target is either a standard heading or a display heading selector.
 */
export const isHeadingOrDisplay = (target: TestTarget): target is HeadingSelector | DisplayClass => {
    return isHeading(target) || isDisplay(target);
};

const inlineFormattingSet = new Set<string>([
    'del', 's', 'ins', 'u', 'small',
    'strong', 'b', 'em', 'i', 'sub', 'sup',
]);

/**
 * Checks whether a target is an inline formatting/emphasis/script element or class
 * (which does not receive inline auto-spacing).
 */
export const isInlineFormatting = (target: TestTarget): boolean => {
    return inlineFormattingSet.has(semanticOf(target));
};

/**
 * Checks whether a target is the vertical rule separator (`.vr`).
 */
export const isVerticalSeparator = (target: TestTarget): boolean => {
    return target === '.vr' || semanticOf(target) === 'vr';
};
