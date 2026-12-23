/**
 * Internal sentinel representing an idle (non-active) animation intent.
 * 
 * Uses a unique `Symbol` so it cannot collide with user-supplied state values
 * (including strings, numbers, `null`, or objects) and remains clear in logs.
 * 
 * Keep this unexported from package barrels so public APIs stay sanitized.
 */
export const IDLE_INTENT = Symbol('ephemeral-state:idle');
