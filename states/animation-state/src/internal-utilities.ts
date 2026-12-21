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
    switch (action.type) {
        case 'change': {
            // Resolve the next intent from a static value or updater function:
            const nextIntent = (
                (typeof action.intent === 'function')
                ? action.intent(state.intent, state.running)
                : action.intent
            );
            
            
            
            // No-op if the intent has not changed:
            if (Object.is(state.intent, nextIntent)) return state;
            
            
            
            // Start immediately when idle; otherwise queue intent behind the active animation:
            if (state.running === undefined) {
                return {
                    intent  : nextIntent, // Record the latest intent.
                    running : nextIntent, // Begin animation immediately.
                } satisfies AnimationState<TState>;
            } // if
            
            
            
            // Record the latest intent while letting the current animation finish:
            // - Intermediate queued changes are intentionally overwritten with no side effects.
            return {
                intent  : nextIntent,    // Record the latest intent.
                running : state.running, // Continue running animation until it finishes.
            } satisfies AnimationState<TState>;
        } // case
        
        
        
        case 'done': {
            // Idempotency guard: ignore `done` when already idle so late or duplicate events
            // cannot accidentally trigger `state.intent` to animate again.
            if (state.running === undefined) return state;
            
            
            
            // Clear the active animation once it matches the latest intent:
            if (Object.is(state.running, state.intent)) {
                return {
                    intent  : state.intent, // Preserve user intent.
                    running : undefined,    // Clear the animation.
                } satisfies AnimationState<TState>;
            } // if
            
            
            
            // Advance to the queued intent now that the previous animation finished:
            return {
                intent  : state.intent, // Preserve user intent.
                running : state.intent, // Begin animation for the queued intent.
            } satisfies AnimationState<TState>;
        } // case
    } // switch
    
    
    
    // Fallback for unrecognized actions:
    return state;
};
