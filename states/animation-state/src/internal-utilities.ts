// Types:
import {
    type AnimationState,
    type AnimationAction,
}                           from './internal-types.js'



/**
 * Reducer for managing animation-aware intent and active animation state.
 * 
 * Coordinates user-driven updates (`intent`) alongside the currently running animation (`running`)
 * to preserve lifecycle integrity and smooth transitions:
 * 
 * - 🚫 Never interrupts animations mid-flight.
 * - 🕒 Defers new intent until the active animation finishes.
 * - 🧹 Discards intermediate overlapping changes, retaining only the latest intent.
 * - 🔁 Advances to the latest intent once the active animation completes.
 * 
 * @template TState The type representing the animated state value.
 * @param state The animation state snapshot being reduced (latest intent and active animation).
 * @param action The dispatched action modifying the animation state.
 * @returns The next animation state snapshot.
 */
export const animationStateReducer = <TState extends {} | null>(state: AnimationState<TState>, action: AnimationAction<TState>): AnimationState<TState> => {
    // Extract properties from state for convenience:
    const {
        intent,
        running,
    } = state;
    
    
    
    switch (action.type) {
        case 'change': {
            // Resolve the next intent from a static value or updater function:
            const nextIntent = (
                (typeof action.intent === 'function')
                ? action.intent(intent, running)
                : action.intent
            );
            
            
            
            // No-op if the intent has not changed:
            if (Object.is(intent, nextIntent)) return state;
            
            
            
            // Start immediately when idle; otherwise queue intent behind the active animation:
            if (running === undefined) {
                return {
                    intent  : nextIntent, // Record the latest intent.
                    running : nextIntent, // Begin animation immediately.
                } satisfies AnimationState<TState>;
            } // if
            
            
            
            // Record the latest intent while letting the current animation finish:
            // - Intermediate queued changes are intentionally overwritten with no side effects.
            return {
                intent  : nextIntent, // Record the latest intent.
                running,              // Continue running animation until it finishes.
            } satisfies AnimationState<TState>;
        } // case
        
        
        
        case 'done': {
            // Idempotency guard: ignore `done` when already idle so late or duplicate events
            // cannot accidentally trigger `intent` to animate again.
            if (running === undefined) return state;
            
            
            
            // Clear the active animation once it matches the latest intent:
            if (Object.is(running, intent)) {
                // Resolve the committed intent:
                const { commit } = action;
                const committedIntent = (
                    (commit === undefined)
                    ? intent
                    : (
                        (typeof commit === 'function')
                        ? commit(intent)
                        : commit
                    )
                );
                
                return {
                    intent  : committedIntent, // Preserve user intent (or override to custom settled value).
                    running : undefined,       // Clear the animation.
                } satisfies AnimationState<TState>;
            } // if
            
            
            
            // Advance to the queued intent now that the previous animation finished:
            return {
                intent,           // Preserve user intent.
                running : intent, // Begin animation for the queued intent.
            } satisfies AnimationState<TState>;
        } // case
    } // switch
    
    
    
    // Fallback for unrecognized actions:
    return state;
};
