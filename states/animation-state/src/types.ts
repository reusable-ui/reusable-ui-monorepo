// React:
import {
    // Types:
    type Dispatch,
    type AnimationEventHandler,
}                           from 'react'



/**
 * Represents a direct value or updater function used to change the animation intent.
 * 
 * When passed as a function, it receives the latest recorded `intent` and the currently `running` animation (or `undefined` when idle)
 * and returns the next intent.
 * 
 * @template TState The type representing the animated state value.
 */
export type SetAnimationIntent<TState extends {} | null> =
    | TState
    | ((intent: TState, running: TState | undefined) => TState)

/**
 * Represents a direct value or updater function used to commit the animation intent
 * when an active animation cycle finishes.
 * 
 * When passed as a function, it receives the current `intent` value
 * and returns the committed intent to record.
 * 
 * @template TState The type representing the animated state value.
 */
export type CommitAnimationIntent<TState extends {} | null> =
    | TState
    | ((intent: TState) => TState)

/**
 * Configuration options for the `useAnimationState` hook.
 * 
 * Defines the initial intent state, animation pattern recognition, event listening strategy,
 * and default intent-commit behavior.
 * 
 * @template TState The type representing the animated state value.
 */
export interface AnimationStateOptions<TState extends {} | null> {
    /**
     * The initial intent value before any animation begins.
     */
    initialIntent      : TState
    
    /**
     * Specifies a default value or updater used to commit intent value when an active
     * animation cycle finishes.
     * 
     * When omitted, the latest animated intent is preserved as-is.
     */
    commitIntent      ?: CommitAnimationIntent<TState>
    
    /**
     * Defines the pattern used to identify the related animation names.
     * 
     * This pattern determines which animation names are recognized as part of the intent lifecycle (e.g. `'expand'`, `'collapse'`).
     * 
     * Supports:
     * - A string suffix (with word-boundary awareness)
     * - An array of suffixes
     * - A RegExp for advanced matching
     * 
     * Word-boundary behavior mimics regex `\b` semantics:
     * - If the matched pattern starts with a non-word character, it’s always considered boundary-safe.
     * - Otherwise, the character preceding the suffix must be a non-word character or undefined.
     */
    animationPattern   : string | string[] | RegExp
    
    /**
     * Enables listening to animation events bubbling up from nested child elements.
     * Useful when the animated node is deeply nested within the component.
     * 
     * Defaults to `false` (no bubbling).
     */
    bubblingAnimation ?: boolean
}

/**
 * Event handlers required for tracking animation lifecycle on a target element.
 * 
 * These handlers should be attached to the element to ensure the animation state
 * is updated correctly in response to animation events.
 * 
 * @template TElement The type of the target DOM element.
 */
export interface AnimationStateHandlers<TElement extends Element = HTMLElement> {
    /**
     * Called when an animation begins on the target element.
     */
    handleAnimationStart  : AnimationEventHandler<TElement>
    
    /**
     * Called when an animation completes naturally.
     */
    handleAnimationEnd    : AnimationEventHandler<TElement>
    
    /**
     * Called when an animation is interrupted or canceled.
     */
    handleAnimationCancel : AnimationEventHandler<TElement>
}

/**
 * An API for managing animation state within the component.
 * 
 * Supports both tuple-style destructuring and named properties
 * for ergonomic use in hooks and JSX event bindings.
 * 
 * @template TState The type representing the animated state value.
 * @template TElement The type of the target DOM element.
 */
export interface AnimationStateApi<TState extends {} | null, TElement extends Element = HTMLElement>
    extends
        // Tuple-style accessors:
        ReadonlyArray<
            | TState                               // intent
            | Dispatch<SetAnimationIntent<TState>> // setIntent
            | TState | undefined                   // running
            | AnimationStateHandlers<TElement>     // handlers
        >,
        
        // Named property accessors:
        AnimationStateHandlers<TElement>
{
    //#region Tuple-style accessors
    /**
     * The current user intent value — reflects the desired end state.
     */
    0         : TState
    
    /**
     * Updates the intent value — triggers a new animation if necessary.
     */
    1         : Dispatch<SetAnimationIntent<TState>>
    
    /**
     * The value currently being animated. `undefined` means no animation in progress.
     */
    2         : TState | undefined
    
    /**
     * Event handlers required for tracking animation lifecycle on a target element.
     * 
     * These handlers should be attached to the element to ensure the animation state
     * is updated correctly in response to animation events.
     */
    3         : AnimationStateHandlers<TElement>
    //#endregion Tuple-style accessors
    
    
    
    //#region Named-property accessors
    /**
     * The current user intent value — reflects the desired end state.
     */
    intent    : TState
    
    /**
     * Updates the intent value — triggers a new animation if necessary.
     */
    setIntent : Dispatch<SetAnimationIntent<TState>>
    
    /**
     * The value currently being animated. `undefined` means no animation in progress.
     */
    running   : TState | undefined
    //#endregion Named-property accessors
}
