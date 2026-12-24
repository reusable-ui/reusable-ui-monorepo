// React:
import {
    // Types:
    type AnimationEvent,
}                           from 'react'

// Reusable-ui utilities:
import {
    // Types:
    type ValueChangeHandler,
}                           from '@reusable-ui/controllable'        // Provides three state-control strategies for sharing values and updates between components and their parents — controlled, uncontrolled, and controllable (hybrid).
import {
    // Types:
    type AnimationStateOptions,
    type AnimationStateHandlers,
}                           from '@reusable-ui/animation-state'     // Declarative animation lifecycle management for React components. Tracks user intent, synchronizes animation transitions, and handles graceful animation sequencing.



/**
 * Props for controlling an activity-based state of the component.
 * 
 * Provides a declarative way to control whether the component is running, idle, or switching to another activity,
 * along with an optional callback to signal a request to update the external state driver.
 * 
 * This prop is intended to be dynamic and may change over the lifetime of the component.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 */
export interface ActivityStateProps<TState extends {} | null> {
    /**
     * Specifies the resolved **effective state** used to drive the activity system.
     * 
     * - Must be a concrete value (already normalized, not a declarative keyword).
     * - Influence rules (disabled/read-only, cascade, clamp, etc.) must already be applied.
     * - Evaluated on **every render** so that activity-state can respond
     *   to live updates from external sources.
     * 
     * Common sources:
     * - `props.state` for simple busy/processing/playing-state scenarios
     * - live observer result for environment-aware activity scenarios
     */
    effectiveState   : TState
    
    /**
     * Signals a request to update the external state driver
     * after completing an activity animation cycle.
     * 
     * Commonly used to reset the external state back to idle or switch to another activity.
     * The parent may choose to honor or ignore this request.
     * If ignored, the current animation will repeat.
     */
    onStateComplete ?: ValueChangeHandler<TState, AnimationEvent>
}

/**
 * Options for customizing activity-based behavior and its animation lifecycle.
 * 
 * These options are intended to be static for the lifetime of each component.
 * They define how activity states synchronize with the animation system.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 */
export interface ActivityStateOptions<TState extends {} | null>
    extends
        // Bases:
        Partial<Pick<AnimationStateOptions<TState>,
            | 'animationPattern'
            | 'bubblingAnimation'
        >>
{
    /**
     * Defines the pattern used to identify activity-related animation names.
     * 
     * This pattern determines which animation names are recognized as part of the corresponding activity lifecycle.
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
    animationPattern  ?: AnimationStateOptions<TState>['animationPattern']
    
    /**
     * Enables listening to animation events bubbling up from nested child elements.
     * Useful when the animated node is deeply nested within the component.
     * 
     * Defaults to `definition.defaultAnimationBubbling`.
     */
    bubblingAnimation ?: AnimationStateOptions<TState>['bubblingAnimation']
}

/**
 * Provides the inputs required to resolve the semantic activity classname.
 * 
 * The semantic activity classname reflects the actively running or stopped animation state.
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
export interface ResolveActivityClassnameArgs<TState extends {} | null, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition> {
    /**
     * The current **visual animation state** — what is actually being displayed in the browser.
     * 
     * - If equal to `definition.inactiveState`, the animation is considered stopped.
     * - Otherwise, the animation is actively running.
     * 
     * This may briefly differ from the driver intent (`driverState`) during a restart procedure:
     *   - The hook clears to `inactiveState`.
     *   - Waits one frame to allow CSS animation re-trigger.
     *   - Then applies the new driver intent.
     * 
     * Outside of that restart window, `visualState` and `driverState` are normally in sync.
     * 
     * Primary input for resolving the semantic activity classname.
     */
    visualState : TState
    
    /**
     * The behavior-specific props.
     * Forwarded directly from the `use**State(props, ...)` call.
     * 
     * May contain props that influence how the activity classname is resolved.
     */
    props       : TBehaviorProps
    
    /**
     * The behavior-specific options.
     * Forwarded directly from the `use**State(..., options, ...)` call.
     * 
     * May contain options that influence how the activity classname is resolved.
     */
    options     : TBehaviorOptions | undefined
    
    /**
     * The behavior-specific definition.
     * Forwarded directly from the `use**State(..., definition)` call.
     * 
     * May contain definition properties that influence how the activity classname is resolved.
     */
    definition  : TBehaviorDefinition
}

/**
 * Definition for activity-based state behavior.
 * 
 * Describes the inactive baseline state, how activity classnames are generated and how the animation system integrates.
 * 
 * Unlike `options`, which are instance-level and optional, definitions are package-level and mandatory.
 * 
 * Must be statically defined and remain consistent for each `**-state` hook type.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 * @template TClassname The type representing semantic activity classnames.
 * @template TBehaviorProps The type of the behavior-specific props.
 * @template TBehaviorOptions The type of the behavior-specific options.
 * @template TBehaviorDefinition The type of the behavior-specific definition.
 */
export interface ActivityStateDefinition<TState extends {} | null, TClassname extends string, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition> {
    /**
     * A system default animation pattern when `animationPattern` option is not provided.
     * 
     * This pattern determines which animation names are recognized as part of the corresponding activity lifecycle.
     */
    defaultAnimationPattern   : AnimationStateOptions<TState>['animationPattern']
    
    /**
     * A system default bubbling behavior when `bubblingAnimation` option is not provided.
     * 
     * Useful when the animated node is deeply nested within the component.
     * 
     * Defaults to `false` (no bubbling).
     */
    defaultAnimationBubbling ?: AnimationStateOptions<TState>['bubblingAnimation']
    
    /**
     * Declares the baseline inactive state (e.g. `false`).
     * - If the resolved state equals this baseline, the animation is stopped
     *   (after any currently active animation completes).
     * - Common values: `false` for `TState = boolean`, or `0` for `TState = number`,
     *   `'idle'` for string unions, etc.
     */
    inactiveState             : TState
    
    /**
     * Resolves the semantic activity classname from the given activity status.
     * 
     * Primary responsibility: map the current activity status to corresponding classnames
     * for driving conditional styling tied to the activity status.
     */
    resolveActivityClassname  : (args: ResolveActivityClassnameArgs<TState, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition>) => TClassname
}

/**
 * An API for accessing the resolved state, associated CSS classname, and animation event handlers.
 * 
 * This interface represents the common contract returned by all activity-based state hooks.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 * @template TClassname The type representing semantic activity classnames.
 * @template TElement The type of the target DOM element.
 */
export interface ActivityState<TState extends {} | null, TClassname extends string, TElement extends Element = HTMLElement>
    extends
        // Bases:
        AnimationStateHandlers<TElement>
{
    /**
     * The active ongoing activity, or `definition.inactiveState` when idle.
     * 
     * May briefly holds onto the previous activity until the active animation completes, then
     * updates to the newest queued activity and starts a new animation for it
     * (or resets to `definition.inactiveState` when no further activity is pending).
     * 
     * During long-running activities, the animation may need to replay multiple times
     * before switching to inactive or another activity.
     * To force a CSS replay, `state` briefly clears to `definition.inactiveState` and then restores the activity.
     * This intentional reset/glitch cycle re-triggers the animation.
     * 
     * For example:
     * | Timeline                                      | `state`         | `actualState`   | Description                                           |
     * | --------------------------------------------- | --------------- | --------------- | ----------------------------------------------------- |
     * | Initially `inactiveState`                     | `inactiveState` | `inactiveState` | No active activity                                    |
     * | Switch to `A`                                 | `A`             | `A`             | Activity `A` starts immediately                       |
     * | `A` finishes; replay glitch (still `A`)       | `inactiveState` | `A`             | Brief reset frame to re-trigger CSS animation for `A` |
     * | Replay resumes                                | `A`             | `A`             | Activity `A` replays                                  |
     * | Rapid switches `B → C → D → E` while `A` runs | `A`             | `E`             | Still animating `A`; `B...D` dropped; `E` queued      |
     * | `A` finishes; handoff to `E`                  | `E`             | `E`             | Switches to `E` and starts its animation              |
     * | Switch to `inactiveState` while `E` runs      | `E`             | `inactiveState` | Still animating `E`; planned to stop once finished    |
     * | `E` finishes                                  | `inactiveState` | `inactiveState` | Returned to idle                                      |
     * 
     * Ideal for everyday animation-aware rendering and styling so UI elements stay in sync
     * with the active operation.
     * 
     * **💡 When to use which state property:**
     * - `state`: Conditional UI rendering and styling tied to the active operation (e.g., `{state !== inactiveState && <Spinner />}`).
     * - `actualState`: State logic synchronization with other components or reading the latest resolved target immediately (e.g., `useEffect(() => syncExternal(actualState), [actualState])`).
     */
    state             : TState
    
    /**
     * The latest resolved target activity, regardless of animation progress.
     * 
     * Unlike `state`, `actualState` updates immediately whenever a new intent is resolved,
     * without waiting for in-flight animations to finish.
     * 
     * For example:
     * | Timeline                                      | `state`         | `actualState`   | Description                                           |
     * | --------------------------------------------- | --------------- | --------------- | ----------------------------------------------------- |
     * | Initially `inactiveState`                     | `inactiveState` | `inactiveState` | No active activity                                    |
     * | Switch to `A`                                 | `A`             | `A`             | Activity `A` starts immediately                       |
     * | `A` finishes; replay glitch (still `A`)       | `inactiveState` | `A`             | Brief reset frame to re-trigger CSS animation for `A` |
     * | Replay resumes                                | `A`             | `A`             | Activity `A` replays                                  |
     * | Rapid switches `B → C → D → E` while `A` runs | `A`             | `E`             | Still animating `A`; `B...D` dropped; `E` queued      |
     * | `A` finishes; handoff to `E`                  | `E`             | `E`             | Switches to `E` and starts its animation              |
     * | Switch to `inactiveState` while `E` runs      | `E`             | `inactiveState` | Still animating `E`; planned to stop once finished    |
     * | `E` finishes                                  | `inactiveState` | `inactiveState` | Returned to idle                                      |
     * 
     * Useful for advanced logic that needs the most up-to-date intent independently of visual animations.
     * Keep in mind it may be ahead of what is currently visible on screen.
     * 
     * **💡 When to use which state property:**
     * - `state`: Conditional UI rendering and styling tied to the active operation (e.g., `{state !== inactiveState && <Spinner />}`).
     * - `actualState`: State logic synchronization with other components or reading the latest resolved target immediately (e.g., `useEffect(() => syncExternal(actualState), [actualState])`).
     */
    actualState       : TState
    
    /**
     * A CSS classname for triggering the activity animation.
     * 
     * Useful for applying semantic styling tied to the activity lifecycle.
     */
    activityClassname : TClassname
}
