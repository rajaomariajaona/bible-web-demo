/* tslint:disable */
/* eslint-disable */

export class QuickGoTo {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * Returns `[{ book_id, book_name, chapter, verse, score, match_indices }]`, best first.
     */
    find(query: string, primary_language: string, limit: number): any;
    hasLanguage(language: string): boolean;
    constructor();
    removeLanguage(language: string): void;
    /**
     * `data` is `{ books: [{ book_id, full_name, short_name }], chapters: [{ book_id, number, verse_count }] }`.
     * Throws on malformed data instead of aborting the module.
     */
    setLanguage(language: string, data: any): void;
}

/**
 * English names (KJV chapters), ready for `setLanguage("en", en())`.
 */
export function en(): any;

/**
 * French names (LSG chapters), ready for `setLanguage("fr", fr())`.
 */
export function fr(): any;

/**
 * Malagasy names (MG1865 chapters), ready for `setLanguage("mg", mg())`.
 */
export function mg(): any;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_quickgoto_free: (a: number, b: number) => void;
    readonly en: (a: number) => void;
    readonly fr: (a: number) => void;
    readonly mg: (a: number) => void;
    readonly quickgoto_find: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => void;
    readonly quickgoto_hasLanguage: (a: number, b: number, c: number) => number;
    readonly quickgoto_new: () => number;
    readonly quickgoto_removeLanguage: (a: number, b: number, c: number) => void;
    readonly quickgoto_setLanguage: (a: number, b: number, c: number, d: number, e: any) => void;
    readonly __wbindgen_export: (a: number, b: number) => number;
    readonly __wbindgen_export2: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_export3: (a: number, b: number, c: number) => void;
    readonly __wbindgen_export4: (a: number) => void;
    readonly __wbindgen_export5: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_add_to_stack_pointer: (a: number) => number;
    readonly __wbindgen_export6: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
