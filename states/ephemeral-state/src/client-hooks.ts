'use client' // The exported hooks are client side only.

// React:
import {
    // Types:
    type Dispatch,
}                           from 'react'

// Utilities:
import {
    // Hooks:
    useStableCallback,
}                           from '@reusable-ui/callbacks'           // A utility package providing stable and merged callback functions for optimized event handling and performance.

// Reusable-ui states:
import {
    // Hooks:
    useAnimationState,
}                           from '@reusable-ui/animation-state'     // Declarative animation lifecycle management for React components. Tracks user intent, synchronizes animation transitions, and handles graceful animation sequencing.

// Types:
import {
    type SetActivityIntent,
    
    type EphemeralStateProps,
    type EphemeralStateOptions,
    
    type ResolveEphemeralClassnameArgs,
    type EphemeralStateDefinition,
    
    type EphemeralState,
}                           from './types.js'

// Utilities:
import {
    IDLE_INTENT,
}                           from './internal-utilities.js'



/**
 * Animates short-lived UI feedback whenever an activity or status change occurs,
 * making activity-driven state changes feel visible and intuitive
 * by animating the transition.
 * 
 * Without this hook, updating UI directly (e.g. toggling the like icon: `showLikeIcon(true)`, toggling the saved icon: `showSavedIcon(true)`)
 * changes the indicator immediately, without visual feedback of *how* the indicator changes.  
 * With this hook, the indicator updates gradually with a nice animation — clearly conveying the change.
 * 
 * Can be specialized into **sort-state**, **liked-state**, or **saved-state**
 * by defining the `definition` parameter.
 * 
 * **Definition parameters:**
 * - **Ephemeral classname resolver**  
 *   Resolves the semantic classname from the current activity status.
 * - **Default animation pattern**  
 *   Default animation names to match against.
 * - **Default animation bubbling**  
 *   Whether to enable bubbling from nested child elements.
 * 
 * @param props The behavior-specific props (currently empty unless derived hooks extend it).
 * @param options Optional per-component customization for animation lifecycle (pattern, bubbling, etc.).
 * @param definition The ephemeral-specific definition that declares how classnames are resolved.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 * @template TClassname The type representing semantic ephemeral classnames.
 * @template TBehaviorProps The type of the behavior-specific props.
 * @template TBehaviorOptions The type of the behavior-specific options.
 * @template TBehaviorDefinition The type of the behavior-specific definition.
 * @template TElement The type of the target DOM element.
 * 
 * @returns A `[state, triggerActivity]` tuple where:
 * - `ephemeralState` is the resolved {@link EphemeralState} object.
 * - `triggerActivity` dispatches a {@link SetActivityIntent}.
 *   Rapid calls while an animation is running are coalesced.
 *   Intermediate intents are not guaranteed to animate, and only the last intent runs next.
 */
export const useEphemeralState = <
    TState     extends {} | null,
    TClassname extends string,
    
    TBehaviorProps,
    TBehaviorOptions,
    TBehaviorDefinition,
    
    TElement   extends Element = HTMLElement
>(
    props      : EphemeralStateProps,
    options    : EphemeralStateOptions | undefined,
    definition : EphemeralStateDefinition<TState, TClassname, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition>
): readonly [EphemeralState<TState, TClassname, TElement>, Dispatch<SetActivityIntent<TState>>] => {
    // Extract definition and assign defaults:
    const {
        defaultAnimationPattern,
        defaultAnimationBubbling = false, // No bubbling by default.
        
        resolveEphemeralClassname,
    } = definition;
    
    
    
    // Extract options and assign defaults:
    const {
        animationPattern  = defaultAnimationPattern,
        bubblingAnimation = defaultAnimationBubbling,
    } = options ?? {};
    
    
    
    // States and flags:
    
    // Internal state with animation lifecycle:
    // - Uses `IDLE_INTENT` internally so idle never collides with `TState`.
    const [targetAnimationRaw, setTargetAnimation, runningAnimationRaw, animationHandlers] = useAnimationState<TState | typeof IDLE_INTENT, TElement>({
        initialIntent : IDLE_INTENT, // Start idle until an activity is triggered.
        commitIntent  : IDLE_INTENT, // Reset to idle once the animation finishes.
        animationPattern,
        bubblingAnimation,
    });
    
    // Unbox `IDLE_INTENT` to `undefined` for public consumers and class resolvers so
    // the private sentinel never leaks outside this module.
    const runningAnimation = (runningAnimationRaw === IDLE_INTENT) ? undefined : runningAnimationRaw;
    const targetAnimation  = (targetAnimationRaw  === IDLE_INTENT) ? undefined : targetAnimationRaw;
    
    // Derive semantic ephemeral classname from the current activity status:
    const ephemeralClassname = resolveEphemeralClassname({
        visualState : runningAnimation,
        props       : props      as TBehaviorProps,
        options     : options    as TBehaviorOptions,
        definition  : definition as TBehaviorDefinition,
    } satisfies ResolveEphemeralClassnameArgs<TState, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition>);
    
    
    
    // Stable callbacks:
    
    // Public dispatcher wrapper around `setTargetAnimation`:
    // - Keeps `IDLE_INTENT` private to this package instead of exposing it in public callbacks.
    // - Normalizes `IDLE_INTENT` to `undefined` for updater callbacks so callers only see `TState | undefined`.
    // - Preserves a stable reference across renders (unlike an inline wrapper).
    const triggerActivity : Dispatch<SetActivityIntent<TState>> = useStableCallback((activity) => {
        if (typeof activity !== 'function') {
            // Direct value: `TState` is already valid for `TState | typeof IDLE_INTENT`.
            setTargetAnimation(activity);
        }
        else {
            // Unbox internal sentinels before invoking the caller's callback:
            setTargetAnimation((intent, running) =>
                activity(
                    // Latest recorded intent (may be ahead of what is on screen); `undefined` when idle:
                    (intent === IDLE_INTENT) ? undefined : intent,
                    
                    // Currently running animation; `undefined` when idle:
                    (running === IDLE_INTENT) ? undefined : running,
                )
            );
        } // if
    });
    
    
    
    // Return both visual (`state`) and latest-intent (`actualState`) alongside handlers:
    const ephemeralState : EphemeralState<TState, TClassname, TElement> = {
        state       : runningAnimation,
        actualState : targetAnimation,
        ephemeralClassname,
        ...animationHandlers,
    };
    return [
        // Resolved ephemeral behavior state:
        ephemeralState,
        
        // Trigger for updating activity status:
        triggerActivity,
    ] satisfies readonly [EphemeralState<TState, TClassname, TElement>, Dispatch<SetActivityIntent<TState>>];
};
