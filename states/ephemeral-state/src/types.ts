// Reusable-ui states:
import {
    // Types:
    type AnimationStateOptions,
    type AnimationStateHandlers,
}                           from '@reusable-ui/animation-state'     // Declarative animation lifecycle management for React components. Tracks user intent, synchronizes animation transitions, and handles graceful animation sequencing.



/**
 * Represents a direct activity value or updater function used to trigger
 * an ephemeral animation intent.
 * 
 * When passed as an updater function, it receives the latest recorded `intent`
 * (may be ahead of what is on screen, or `undefined` when idle)
 * and the currently `running` animation (`undefined` when idle),
 * and returns the next intent.
 * 
 * Rapid calls while an animation is running may be coalesced
 * so only the latest intent animates next.
 * 
 * @template TState The type representing the animated state value.
 */
export type SetActivityIntent<TState extends {} | null> =
    | TState
    | ((intent: TState | undefined, running: TState | undefined) => TState)

/**
 * Props for controlling the ephemeral state of the component.
 * 
 * Currently defined as an empty object, reserved for derived hooks.
 * Derived props may later include values that influence how the ephemeral classname is resolved.
 * 
 * This prop is intended to be dynamic and may change over the lifetime of the component.
 */
export interface EphemeralStateProps {
    /* no additional props yet - reserved for future extensions */
}

/**
 * Options for customizing ephemeral behavior and its animation lifecycle.
 * 
 * These options are intended to be static for the lifetime of each component.
 * They define how ephemeral activity status synchronize with the animation system.
 */
export interface EphemeralStateOptions
    extends
        // Bases:
        Partial<Pick<AnimationStateOptions<{} | null>,
            | 'animationPattern'
            | 'bubblingAnimation'
        >>
{
    /**
     * Defines the pattern used to identify ephemeral-activity-related animation names.
     * 
     * This pattern determines which animation names are recognized as part of the corresponding ephemeral activity lifecycle.
     * 
     * Supports:
     * - A string suffix (with word-boundary awareness)
     * - An array of suffixes
     * - A RegExp for advanced matching
     * 
     * Word-boundary behavior mimics regex `\b` semantics:
     * - If the matched pattern starts with a non-word character, it’s always considered boundary-safe.
     * - Otherwise, the character preceding the suffix must be a non-word character or undefined.
     * 
     * Defaults to `definition.defaultAnimationPattern`.
     */
    animationPattern  ?: AnimationStateOptions<{} | null>['animationPattern']
    
    /**
     * Enables listening to animation events bubbling up from nested child elements.
     * Useful when the animated node is deeply nested within the component.
     * 
     * Defaults to `definition.defaultAnimationBubbling`.
     */
    bubblingAnimation ?: AnimationStateOptions<{} | null>['bubblingAnimation']
}

/**
 * Provides the inputs required to resolve the semantic ephemeral classname.
 * 
 * The semantic ephemeral classname reflects the current activity status.
 * 
 * May optionally contain customization flags from props or options.
 * 
 * The common implementation maps `visualState` directly to corresponding classnames,
 * but more complex logic can be implemented as needed.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 * @template TBehaviorProps The type of the behavior-specific props.
 * @template TBehaviorOptions The type of the behavior-specific options.
 * @template TBehaviorDefinition The type of the behavior-specific definition.
 */
export interface ResolveEphemeralClassnameArgs<TState extends {} | null, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition> {
    /**
     * The current **visual animation state** — what is actually being displayed in the browser.
     * 
     * - If `undefined`, the animation is considered stopped.
     * - Otherwise, the animation is actively running.
     * 
     * Primary input for resolving the semantic ephemeral classname.
     */
    visualState : TState | undefined
    
    /**
     * The behavior-specific props.
     * Forwarded directly from the `use**State(props, ...)` call.
     * 
     * May contain props that influence how the ephemeral classname is resolved.
     */
    props       : TBehaviorProps
    
    /**
     * The behavior-specific options.
     * Forwarded directly from the `use**State(..., options, ...)` call.
     * 
     * May contain options that influence how the ephemeral classname is resolved.
     */
    options     : TBehaviorOptions | undefined
    
    /**
     * The behavior-specific definition.
     * Forwarded directly from the `use**State(..., definition)` call.
     * 
     * May contain definition properties that influence how the ephemeral classname is resolved.
     */
    definition  : TBehaviorDefinition
}

/**
 * Definition for ephemeral state behavior.
 * 
 * Describes how ephemeral classnames are generated and how the animation system integrates.
 * 
 * Unlike `options`, which are instance-level and optional, definitions are package-level and mandatory.
 * 
 * Must be statically defined and remain consistent for each `**-state` hook type.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 * @template TClassname The type representing semantic ephemeral classnames.
 * @template TBehaviorProps The type of the behavior-specific props.
 * @template TBehaviorOptions The type of the behavior-specific options.
 * @template TBehaviorDefinition The type of the behavior-specific definition.
 */
export interface EphemeralStateDefinition<TState extends {} | null, TClassname extends string, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition> {
    /**
     * A system default animation pattern when `animationPattern` option is not provided.
     * 
     * This pattern determines which animation names are recognized as part of the corresponding activity lifecycle.
     */
    defaultAnimationPattern    : AnimationStateOptions<{} | null>['animationPattern']
    
    /**
     * A system default bubbling behavior when `bubblingAnimation` option is not provided.
     * 
     * Useful when the animated node is deeply nested within the component.
     * 
     * Defaults to `false` (no bubbling).
     */
    defaultAnimationBubbling  ?: AnimationStateOptions<{} | null>['bubblingAnimation']
    
    /**
     * Resolves the semantic ephemeral classname from the given ephemeral activity status.
     * 
     * Primary responsibility: map the current ephemeral activity status to corresponding classnames
     * for driving conditional styling tied to the ephemeral activity status.
     */
    resolveEphemeralClassname  : (args: ResolveEphemeralClassnameArgs<TState, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition>) => TClassname
}

/**
 * An API for accessing the current activity status, associated CSS classname, and animation event handlers.
 * 
 * This interface represents the common contract returned by all ephemeral state hooks.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 * @template TClassname The type representing semantic ephemeral classnames.
 * @template TElement The type of the target DOM element.
 */
export interface EphemeralState<TState extends {} | null, TClassname extends string, TElement extends Element = HTMLElement>
    extends
        AnimationStateHandlers<TElement>
{
    /**
     * The currently running ephemeral activity, or `undefined` when idle.
     * 
     * May briefly hold onto the previous activity until the active animation completes, then
     * updates to the newest queued activity and starts a new animation for it
     * (or resets to `undefined` when no further activity is pending).
     * 
     * Each triggered activity runs once and stops unless re-triggered via `triggerActivity()`.
     * 
     * For example:
     * | Timeline                                      | `state`     | `actualState` | Description                                      |
     * | --------------------------------------------- | ----------- | ------------- | ------------------------------------------------ |
     * | Initially idle                                | `undefined` | `undefined`   | No running activity                              |
     * | `triggerActivity('A')`                        | `A`         | `A`           | Activity `A` starts immediately                  |
     * | Rapid triggers `B → C → D → E` while `A` runs | `A`         | `E`           | Still animating `A`; `B`–`D` dropped; `E` queued |
     * | `A` finishes; handoff to `E`                  | `E`         | `E`           | Switches to `E` and runs it once                 |
     * | `E` finishes                                  | `undefined` | `undefined`   | Returned to idle                                 |
     * 
     * Ideal for everyday animation-aware rendering and styling so UI elements stay in sync
     * with the active ephemeral operation.
     * 
     * **💡 When to use which state property:**
     * - `state`: Conditional UI rendering and styling tied to the running activity (e.g., `{state !== undefined && <Toast activity={state} />}`).
     * - `actualState`: State logic synchronization with other components or reading the latest resolved intent immediately (e.g., `useEffect(() => syncExternal(actualState), [actualState])`).
     */
    state              : TState | undefined
    
    /**
     * The latest resolved target activity intent, or `undefined` when idle, regardless of animation progress.
     * 
     * Unlike `state`, `actualState` updates immediately whenever a new intent is dispatched via `triggerActivity()`,
     * without waiting for in-flight animations to finish.
     * Keep in mind it may be ahead of what is currently visible on screen.
     * 
     * For example:
     * | Timeline                                      | `state`     | `actualState` | Description                                      |
     * | --------------------------------------------- | ----------- | ------------- | ------------------------------------------------ |
     * | Initially idle                                | `undefined` | `undefined`   | No running activity                              |
     * | `triggerActivity('A')`                        | `A`         | `A`           | Activity `A` starts immediately                  |
     * | Rapid triggers `B → C → D → E` while `A` runs | `A`         | `E`           | Still animating `A`; `B`–`D` dropped; `E` queued |
     * | `A` finishes; handoff to `E`                  | `E`         | `E`           | Switches to `E` and runs it once                 |
     * | `E` finishes                                  | `undefined` | `undefined`   | Returned to idle                                 |
     * 
     * Useful for advanced logic that needs the most up-to-date intent independently of visual animations.
     * 
     * **💡 When to use which state property:**
     * - `state`: Conditional UI rendering and styling tied to the running activity (e.g., `{state !== undefined && <Toast activity={state} />}`).
     * - `actualState`: State logic synchronization with other components or reading the latest resolved intent immediately (e.g., `useEffect(() => syncExternal(actualState), [actualState])`).
     */
    actualState        : TState | undefined
    
    /**
     * A CSS classname for triggering the activity animation.
     * 
     * May optionally contain customization flags from props or options.
     * 
     * Useful for applying semantic styling tied to the activity lifecycle.
     */
    ephemeralClassname : TClassname
}
