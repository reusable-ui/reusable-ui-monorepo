import { useLayoutEffect } from 'react';
import { type CssCustomProps, type CssKnownProps } from '@cssfn/core';
import { type TypographyVarsConfigKey, type TypographyTargetSlot } from './types.js';
import * as typoConfigs from '../dist/configs/index.js';



/**
 * Formats a raw token key for `slot`.
 * 
 * Keeps `key` unchanged for `'current'`, or prefixes it with `slot` in camelCase for non-current slots.
 */
const formatSlotTokenKey = (slot: TypographyTargetSlot, key: string): string => {
    if (!key || (slot === 'current')) return key;
    
    return `${slot}${key[0].toUpperCase()}${key.slice(1)}`;
};



/**
 * Options for `useCustomizeTokens` to dynamically inject new custom tokens and/or overrides existing ones
 * on a typography `*Vars` config object.
 */
export interface UseCustomizeTokensOptions {
    /**
     * Target `*Vars` configuration object in `typoConfigs` to mutate.
     */
    config          ?: TypographyVarsConfigKey
    
    /**
     * Target flow or sub-element slot:
     * 
     * - `'current'` leaves token keys unprefixed.
     * - Other slots camelCase-prefix each key (e.g. `prev` + `backgroundColor` -> `prevBackgroundColor`).
     */
    slot            ?: TypographyTargetSlot
    
    /**
     * Custom tokens and/or known CSS properties applied while the effect is active.
     * Existing keys on `*Vars` are overwritten and restored on cleanup;
     * new keys are added and deleted on cleanup.
     */
    addCustomTokens ?: CssCustomProps & Partial<CssKnownProps>
}

/**
 * Dynamically injects new custom tokens and/or overrides existing ones
 * on a typography `*Vars` config object before paint (`useLayoutEffect`),
 * and restoring overwritten values and deleting newly added keys during cleanup.
 */
export const useCustomizeTokens = (options: UseCustomizeTokensOptions): void => {
    const {
        config,
        slot = 'current',
        addCustomTokens,
    } = options;
    
    
    
    useLayoutEffect(() => {
        if (!config || !addCustomTokens) return;
        
        
        
        const targetVars = typoConfigs[config] as Record<string, unknown>;
        
        // Separate newly added keys from pre-existing keys so cleanup can
        // delete added tokens while restoring overwritten ones.
        const injectedKeys: string[] = [];
        const mutatedTokens: ([tokenKey: string, prevValue: unknown])[] = [];
        
        for (const rawKey of Object.keys(addCustomTokens)) {
            // Prefix token key with slot name (except for `current`):
            const tokenKey = formatSlotTokenKey(slot, rawKey);
            
            
            
            // Snapshot existing value before overwriting; otherwise record key for deletion:
            if (tokenKey in targetVars) {
                mutatedTokens.push([tokenKey, targetVars[tokenKey]]);
            }
            else {
                injectedKeys.push(tokenKey);
            } // if
            
            
            
            // Upsert or overwrite:
            targetVars[tokenKey] = addCustomTokens[rawKey as keyof typeof addCustomTokens];
        } // for
        
        
        
        return () => {
            // Restore original values for keys that already existed on `targetVars`:
            for (const [tokenKey, prevValue] of mutatedTokens) {
                targetVars[tokenKey] = prevValue as any;
            } // for
            
            // Delete newly injected keys:
            for (const tokenKey of injectedKeys) {
                delete targetVars[tokenKey];
            } // for
        };
    }, [config, slot, addCustomTokens]);
};
