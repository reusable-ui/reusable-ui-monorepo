// Types:
import {
    type SetAnimationIntentAction,
}                           from './types.js'



/**
 * Represents the animation-aware state snapshot,
 * pairing the latest requested intent with the active animation.
 * 
 * @template TState The type representing the animated state value.
 */
export interface AnimationState<TState extends {} | null> {
    /**
     * The most recent user-intended value,
     * which may already be queued ahead of a running animation.
     */
    intent  : TState
    
    /**
     * The value currently undergoing animation,
     * or `undefined` when idle.
     */
    running : TState | undefined
}



/**
 * Defines the actions accepted by `animationStateReducer`.
 * 
 * @template TState The type representing the animated state value.
 */
export type AnimationAction<TState extends {} | null> =
    | AnimationChangeAction<TState>
    | AnimationDoneAction

/**
 * Requests an update to the desired animation intent.
 * 
 * - Starts a new animation immediately when idle.
 * - Queues `intent` behind an active animation, keeping only the latest update.
 * - Acts as a no-op if `intent` matches the latest recorded intent.
 * 
 * @template TState The type representing the animated state value.
 */
export interface AnimationChangeAction<TState extends {} | null> {
    type   : 'change'
    intent : SetAnimationIntentAction<TState>
}

/**
 * Signals that the currently running animation cycle has finished.
 * 
 * - Ignores the event if no animation is running (when idle).
 * - Clears `running` if it matches the latest intent.
 * - Otherwise, advances `running` to start the queued intent.
 */
export interface AnimationDoneAction {
    type   : 'done'
}
