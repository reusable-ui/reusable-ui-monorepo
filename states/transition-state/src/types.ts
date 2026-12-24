// Reusable-ui states:
import {
    // Types:
    type AnimationStateOptions,
    type AnimationStateHandlers,
}                           from '@reusable-ui/animation-state'     // Declarative animation lifecycle management for React components. Tracks user intent, synchronizes animation transitions, and handles graceful animation sequencing.



/**
 * Props for controlling a transition-based state of the component.
 * 
 * Provides a declarative way to seed the internal transition system.
 * Subsequent changes can be handled imperatively via the setter callback returned by `useTransitionState()`, or
 * declaratively via `definition.useResolvedDriverState` passed into `useTransitionState(props, options, definition)`.
 * 
 * This prop is intended to be dynamic and may change over the lifetime of the component.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 */
export interface TransitionStateProps<TState extends {} | null> {
    /**
     * Specifies the resolved **effective state** used to initialize the transition system.
     * 
     * - Must be a concrete value (already normalized, not a declarative keyword).
     * - Influence rules (disabled/read-only, cascade, clamp, etc.) must already be applied.
     * - Evaluated only **once at mount** to seed the internal transition system.
     *   Subsequent changes to this prop are ignored by the transition system.
     * - Later changes must be applied either:
     *   - Imperatively via the setter callback returned by `useTransitionState()`, or
     *   - Declaratively via `definition.useResolvedDriverState` passed into
     *     `useTransitionState(props, options, definition)`.
     * 
     * Common sources:
     * - `props.defaultState` for constraint-state
     * - initial observer result for feedback-state
     */
    effectiveState : TState
}

/**
 * Options for customizing transition-based behavior and its animation lifecycle.
 * 
 * These options are intended to be static for the lifetime of each component.
 * They define how the animation system interprets and propagates transitions.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 */
export interface TransitionStateOptions<TState extends {} | null>
    extends
        // Bases:
        Partial<Pick<AnimationStateOptions<TState>,
            | 'animationPattern'
            | 'bubblingAnimation'
        >>
{
    /**
     * Defines the pattern used to identify state-related animation names.
     * 
     * This pattern determines which animation names are recognized as part of the corresponding transition lifecycle.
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
 * Provides the input choices to drive the animation lifecycle.
 * 
 * The implementor should decides which state drives the lifecycle:
 * - from props → controlled only
 * - from internal state → uncontrolled only
 * - prefer props, fallback to internal state → hybrid
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 * @template TBehaviorProps The type of the behavior-specific props.
 * @template TBehaviorOptions The type of the behavior-specific options.
 * @template TBehaviorDefinition The type of the behavior-specific definition.
 */
export interface ResolveDriverStateArgs<TState extends {} | null, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition> {
    /**
     * The current internal state (uncontrolled mode).
     * 
     * Primary input when the component operates in uncontrolled mode.
     */
    internalState : TState
    
    /**
     * The behavior-specific props (may contain controlled state).
     * Forwarded directly from the `use**State(props, ...)` call.
     * 
     * Primary input when the component operates in controlled mode.
     */
    props         : TBehaviorProps
    
    /**
     * The behavior-specific options.
     * Forwarded directly from the `use**State(..., options, ...)` call.
     * 
     * May contain options that influence how the driver state is resolved.
     */
    options       : TBehaviorOptions | undefined
    
    /**
     * The behavior-specific definition.
     * Forwarded directly from the `use**State(..., definition)` call.
     * 
     * May contain definition properties that influence how the driver state is resolved.
     */
    definition    : TBehaviorDefinition
}

/**
 * Provides the inputs required to resolve the semantic transition phase.
 * 
 * The semantic transition phase reflects whether the state is currently settled or in transition.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 * @template TBehaviorProps The type of the behavior-specific props.
 * @template TBehaviorOptions The type of the behavior-specific options.
 * @template TBehaviorDefinition The type of the behavior-specific definition.
 */
export interface ResolveTransitionPhaseArgs<TState extends {} | null, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition> {
    /**
     * The previously settled state before the current `settledState`.
     * Only available if `useResolvedPreviousState` is provided in the behavior definition.
     * 
     * This value trails one step behind `settledState`.
     * It updates only after a transition completes, and persists even after settling.
     * When no prior `settledState` exists, it resolves to `undefined`.
     * 
     * Secondary input for resolving direction-aware transition phase.
     * 
     * Possible values:
     * - `undefined` : there is no prior `settledState` (e.g., on initial render)
     * - `TState`    : the component was previously settled in this state
     */
    prevSettledState : TState | undefined
    
    /**
     * The most recent settled state after the transition animation completes.
     * 
     * This value may slightly lag behind the actual resolved state due to in-flight animations.
     * It updates only after an animation completes, ensuring the styling remains in sync with animation lifecycle.
     * 
     * Primary input for resolving the semantic transition phase.
     */
    settledState     : TState
    
    /**
     * Indicates whether a transition toward the effective state is currently in progress.
     * 
     * Primary input for determining whether the phase should be transitional (`**ing`) or settled (`**ed`).
     */
    isTransitioning  : boolean
    
    /**
     * The behavior-specific props.
     * Forwarded directly from the `use**State(props, ...)` call.
     * 
     * May contain props that influence how the transition phase is resolved.
     */
    props            : TBehaviorProps
    
    /**
     * The behavior-specific options.
     * Forwarded directly from the `use**State(..., options, ...)` call.
     * 
     * May contain options that influence how the transition phase is resolved.
     */
    options          : TBehaviorOptions | undefined
    
    /**
     * The behavior-specific definition.
     * Forwarded directly from the `use**State(..., definition)` call.
     * 
     * May contain definition properties that influence how the transition phase is resolved.
     */
    definition       : TBehaviorDefinition
}

/**
 * Provides the inputs required to resolve the semantic transition classname.
 * 
 * The semantic transition classname reflects the current transition phase.
 * 
 * May optionally include previous transition phase information for direction-aware styling,
 * and can also contain customization flags from props or options.
 * 
 * The common implementation maps `transitionPhase` directly to corresponding classnames,
 * but more complex logic can be implemented as needed.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 * @template TPhase The type representing semantic transition phases.
 * @template TBehaviorProps The type of the behavior-specific props.
 * @template TBehaviorOptions The type of the behavior-specific options.
 * @template TBehaviorDefinition The type of the behavior-specific definition.
 */
export interface ResolveTransitionClassnameArgs<TState extends {} | null, TPhase extends string, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition> {
    /**
     * The previously settled state before the current `settledState`.
     * Only available if `useResolvedPreviousState` is provided in the behavior definition.
     * 
     * This value trails one step behind `settledState`.
     * It updates only after a transition completes, and persists even after settling.
     * When no prior `settledState` exists, it resolves to `undefined`.
     * 
     * Secondary input for resolving direction-aware transition classname.
     * 
     * Possible values:
     * - `undefined` : there is no prior `settledState` (e.g., on initial render)
     * - `TState`    : the component was previously settled in this state
     */
    prevSettledState : TState | undefined
    
    /**
     * The current transition phase of the state lifecycle.
     * 
     * Reflects both transitional states (`**ing`) and resolved states (`**ed`).
     * 
     * Primary input for resolving the semantic transition classname.
     */
    transitionPhase  : TPhase
    
    /**
     * The behavior-specific props.
     * Forwarded directly from the `use**State(props, ...)` call.
     * 
     * May contain props that influence how the transition classname is resolved.
     */
    props            : TBehaviorProps
    
    /**
     * The behavior-specific options.
     * Forwarded directly from the `use**State(..., options, ...)` call.
     * 
     * May contain options that influence how the transition classname is resolved.
     */
    options          : TBehaviorOptions | undefined
    
    /**
     * The behavior-specific definition.
     * Forwarded directly from the `use**State(..., definition)` call.
     * 
     * May contain definition properties that influence how the transition classname is resolved.
     */
    definition       : TBehaviorDefinition
}

/**
 * Provides the inputs used when triggering semantic transition events for a phase change.
 * 
 * These events signal the start (`on*Start`) and end (`on*End`) of a semantic transition phase.
 * Implementations should inspect `changedTransitionPhase` to determine which specific `on*Start`/`on*End` callback to invoke,
 * and may also inspect `prevSettledState`/`settledState` for additional context (e.g., direction-aware transitions).
 * 
 * Note:
 * - The initial phase present on mount is not considered a phase change and is not passed here.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 * @template TPhase The type representing semantic transition phases.
 * @template TBehaviorProps The type of the behavior-specific props.
 * @template TBehaviorOptions The type of the behavior-specific options.
 * @template TBehaviorDefinition The type of the behavior-specific definition.
 */
export interface TriggerTransitionEventArgs<TState extends {} | null, TPhase extends string, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition> {
    /**
     * The previously settled state before the current `settledState`.
     * Only available if `useResolvedPreviousState` is provided in the behavior definition.
     * 
     * This value trails one step behind `settledState`.
     * It updates only after a transition completes, and persists even after settling.
     * When no prior `settledState` exists, it resolves to `undefined`.
     * 
     * May influence which transition event to trigger, especially for direction-aware transitions.
     * 
     * Possible values:
     * - `undefined` : there is no prior `settledState` (e.g., on initial render)
     * - `TState`    : the component was previously settled in this state
     */
    prevSettledState       : TState | undefined
    
    /**
     * The most recent settled state after the transition animation completes.
     * 
     * This value may slightly lag behind the actual resolved state due to in-flight animations.
     * It updates only after an animation completes, ensuring event timing remains in sync with animation lifecycle.
     * 
     * May influence which transition event to trigger, especially for direction-aware transitions.
     */
    settledState           : TState
    
    /**
     * The transition phase that changed and justifies triggering an event.
     * 
     * The initial phase is not considered a phase change and is not passed here.
     * 
     * Primary input for triggering the appropriate `on*Start` or `on*End` callback.
     */
    changedTransitionPhase : TPhase
    
    /**
     * The behavior-specific props.
     * Forwarded directly from the `use**State(props, ...)` call.
     * 
     * Contains the `on*Start` and `on*End` callbacks to be triggered for the corresponding transition phase.
     */
    props                  : TBehaviorProps
    
    /**
     * The behavior-specific options.
     * Forwarded directly from the `use**State(..., options, ...)` call.
     * 
     * May contain options that influence which transition event to trigger.
     */
    options                : TBehaviorOptions | undefined
    
    /**
     * The behavior-specific definition.
     * Forwarded directly from the `use**State(..., definition)` call.
     * 
     * May contain definition properties that influence which transition event to trigger.
     */
    definition             : TBehaviorDefinition
}

/**
 * Definition for transition-based state behavior.
 * 
 * Describes how the driver state is resolved, how transition phases are derived, and
 * how transition classnames are generated and how the animation system integrates.
 * 
 * Unlike `options`, which are instance-level and optional, definitions are package-level and mandatory.
 * 
 * Must be statically defined and remain consistent for each `**-state` hook type.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 * @template TPhase The type representing semantic transition phases.
 * @template TClassname The type representing semantic transition classnames.
 * @template TBehaviorProps The type of the behavior-specific props.
 * @template TBehaviorOptions The type of the behavior-specific options.
 * @template TBehaviorDefinition The type of the behavior-specific definition.
 */
export interface TransitionStateDefinition<TState extends {} | null, TPhase extends string, TClassname extends string, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition> {
    /**
     * A system default animation pattern when `animationPattern` option is not provided.
     * 
     * This pattern determines which animation names are recognized as part of the corresponding transition lifecycle.
     */
    defaultAnimationPattern     : AnimationStateOptions<TState>['animationPattern']
    
    /**
     * A system default bubbling behavior when `bubblingAnimation` option is not provided.
     * 
     * Useful when the animated node is deeply nested within the component.
     * 
     * Defaults to `false` (no bubbling).
     */
    defaultAnimationBubbling   ?: AnimationStateOptions<TState>['bubblingAnimation']
    
    /**
     * Decides which state drives the lifecycle:
     * - from props → controlled only
     * - from internal state → uncontrolled only
     * - prefer props, fallback to internal state → hybrid
     * 
     * Must return a concrete value (no declarative keywords). Declarative values must be normalized before returning.
     * 
     * This parameter is a hook because implementors may call other hooks (`useContext`, `useResolvedDisabled`, etc.)
     * to resolve the result.  
     * Observation logic hook (e.g. live online status) can be applied here.
     * 
     * Implementation notes:
     * - In feedback-state: always returns `props.effectiveState` (controlled mode).
     * - In interaction-state: prefers `props.state` if provided (controlled mode),
     *   otherwise falls back to `internalState` (uncontrolled mode).
     */
    useResolvedDriverState      : (args: ResolveDriverStateArgs<TState, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition>) => TState
    
    /**
     * (Optional) Tracks the previously settled state for direction-aware styling.
     * 
     * Defaults to a no-op returning `undefined`.
     */
    useResolvedPreviousState   ?: (settledState: TState) => TState | undefined
    
    /**
     * Resolves the semantic transition phase from the given settled state and transition flag.
     * 
     * Primary responsibility: determine whether the state is currently transitional (`**ing`) or settled (`**ed`),
     * based on lifecycle inputs.
     */
    resolveTransitionPhase      : (args: ResolveTransitionPhaseArgs<TState, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition>) => TPhase
    
    /**
     * Resolves the semantic transition classname from the given transition phase.
     * 
     * Primary responsibility: map the resolved phase to corresponding classnames
     * for driving conditional styling tied to the transition lifecycle.
     */
    resolveTransitionClassname  : (args: ResolveTransitionClassnameArgs<TState, TPhase, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition>) => TClassname
    
    /**
     * Triggers the appropriate semantic transition events in response to transition phase changes.
     * 
     * Primary responsibility: invoke the `on*Start` or `on*End` callbacks defined in props
     * whenever `changedTransitionPhase` indicates a lifecycle boundary.
     */
    triggerTransitionEvent     ?: (args: TriggerTransitionEventArgs<TState, TPhase, TBehaviorProps, TBehaviorOptions, TBehaviorDefinition>) => void
}

/**
 * An API for accessing the resolved state, current transition phase, associated CSS classname, and animation event handlers.
 * 
 * This interface represents the common contract returned by all transition-based state hooks.
 * 
 * @template TState The concrete type of the state value (must not be declarative).
 * @template TPhase The type representing semantic transition phases.
 * @template TClassname The type representing semantic transition classnames.
 * @template TElement The type of the target DOM element.
 */
export interface TransitionState<TState extends {} | null, TPhase extends string, TClassname extends string, TElement extends Element = HTMLElement>
    extends
        AnimationStateHandlers<TElement>
{
    /**
     * The previous state that finished settling before the current `state`.
     * Only available if `useResolvedPreviousState` is provided in the behavior definition.
     * 
     * Because intermediate changes skipped during an in-flight animation never settle,
     * `prevSettledState` reflects the last settled state actually *painted* on screen,
     * rather than any *dropped* intermediate state.
     * It trails one step behind `state` once a transition completes,
     * and persists even after settling.
     * 
     * For example:
     * | Timeline                                 | `prevSettledState` | `state` | `actualState` | Description                                             |
     * | ---------------------------------------- | ------------------ | ------- | ------------- | ------------------------------------------------------- |
     * | Initially settled at `A`                 | `undefined`        | `A`     | `A`           | Idle                                                    |
     * | Starts transitioning `A → B`             | `A`                | `B`     | `B`           | Start transitioning to `B` immediately; `A` archived    |
     * | Rapid changes `C → D → E → F`            | `A`                | `B`     | `F`           | Still transitioning to `B`; `C`–`E` dropped; `F` queued |
     * | B finishes; starts transitioning `B → F` | `B`                | `F`     | `F`           | Continue transitioning to `F`; `B` archived             |
     * | F finishes                               | `B`                | `F`     | `F`           | Idle                                                    |
     * 
     * Helps styling authors know which state's visual appearance to transition *from*
     * (`from` keyframes / outgoing styles) toward the new state (`to` keyframes / incoming styles),
     * as well as infer direction or compare layouts.
     * 
     * Possible values:
     * - `undefined` : no prior settled state exists yet (such as on initial render)
     * - `TState`    : the last settled state before the current `state`
     * 
     * **💡 When to use which state property:**
     * - `state`: Conditional UI rendering and styling tied to the active transition or settled state (e.g., `{!!state && <Icon />}`).
     * - `actualState`: State logic synchronization with other components or reading the latest resolved target immediately (e.g., `useEffect(() => syncExternal(actualState), [actualState])`).
     * - `prevSettledState`: Last settled state that finished transitioning, such as `from` / `to` styling or transition direction (e.g., `className={isForward(prevSettledState, state) ? 'slide-left' : 'slide-right'}`).
     */
    prevSettledState    : TState | undefined
    
    /**
     * The state that has settled, or is currently being transitioned into.
     * 
     * May briefly hold onto the previous state until the active transition completes, then
     * updates to the newest queued state and starts a new transition for it.
     * 
     * For example:
     * | Timeline                                 | `prevSettledState` | `state` | `actualState` | Description                                             |
     * | ---------------------------------------- | ------------------ | ------- | ------------- | ------------------------------------------------------- |
     * | Initially settled at `A`                 | `undefined`        | `A`     | `A`           | Idle                                                    |
     * | Starts transitioning `A → B`             | `A`                | `B`     | `B`           | Start transitioning to `B` immediately; `A` archived    |
     * | Rapid changes `C → D → E → F`            | `A`                | `B`     | `F`           | Still transitioning to `B`; `C`–`E` dropped; `F` queued |
     * | B finishes; starts transitioning `B → F` | `B`                | `F`     | `F`           | Continue transitioning to `F`; `B` archived             |
     * | F finishes                               | `B`                | `F`     | `F`           | Idle                                                    |
     * 
     * Ideal for everyday animation-aware rendering and styling so UI elements stay in sync
     * with the active transition and settled state.
     * 
     * **💡 When to use which state property:**
     * - `state`: Conditional UI rendering and styling tied to the active transition or settled state (e.g., `{!!state && <Icon />}`).
     * - `actualState`: State logic synchronization with other components or reading the latest resolved target immediately (e.g., `useEffect(() => syncExternal(actualState), [actualState])`).
     * - `prevSettledState`: Last settled state that finished transitioning, such as `from` / `to` styling or transition direction (e.g., `className={isForward(prevSettledState, state) ? 'slide-left' : 'slide-right'}`).
     */
    state               : TState
    
    /**
     * The latest resolved target state, regardless of animation progress.
     * 
     * Unlike `state`, `actualState` updates immediately whenever a new state value is resolved,
     * without waiting for in-flight animations to finish.
     * 
     * For example:
     * | Timeline                                 | `prevSettledState` | `state` | `actualState` | Description                                             |
     * | ---------------------------------------- | ------------------ | ------- | ------------- | ------------------------------------------------------- |
     * | Initially settled at `A`                 | `undefined`        | `A`     | `A`           | Idle                                                    |
     * | Starts transitioning `A → B`             | `A`                | `B`     | `B`           | Start transitioning to `B` immediately; `A` archived    |
     * | Rapid changes `C → D → E → F`            | `A`                | `B`     | `F`           | Still transitioning to `B`; `C`–`E` dropped; `F` queued |
     * | B finishes; starts transitioning `B → F` | `B`                | `F`     | `F`           | Continue transitioning to `F`; `B` archived             |
     * | F finishes                               | `B`                | `F`     | `F`           | Idle                                                    |
     * 
     * Useful for advanced logic that needs the most up-to-date target state independently of visual transitions.
     * Keep in mind it may be ahead of what is currently visible on screen.
     * 
     * **💡 When to use which state property:**
     * - `state`: Conditional UI rendering and styling tied to the active transition or settled state (e.g., `{!!state && <Icon />}`).
     * - `actualState`: State logic synchronization with other components or reading the latest resolved target immediately (e.g., `useEffect(() => syncExternal(actualState), [actualState])`).
     * - `prevSettledState`: Last settled state that finished transitioning, such as `from` / `to` styling or transition direction (e.g., `className={isForward(prevSettledState, state) ? 'slide-left' : 'slide-right'}`).
     */
    actualState         : TState
    
    /**
     * The current transition phase of the state lifecycle.
     * 
     * Reflects both transitional states (`**ing`) and resolved states (`**ed`).
     */
    transitionPhase     : TPhase
    
    /**
     * A CSS classname reflects the current transition phase.
     * 
     * May optionally include previous transition phase information for direction-aware styling,
     * and can also contain customization flags from props or options.
     * 
     * Useful for applying semantic styling tied to the transition lifecycle.
     */
    transitionClassname : TClassname
}
