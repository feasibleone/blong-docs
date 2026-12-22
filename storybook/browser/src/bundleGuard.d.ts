import { Plugin } from 'vite';
/** Modules that must never be reachable from a browser entry. */
export declare const SERVER_ONLY: Array<[RegExp, string]>;
/**
 * The node builtins a browser build is allowed to need, and the only modules allowed to need
 * them. A pair that is not listed fails on purpose: that is how an unseen node-only dependency
 * announces itself, even when the builtin it drags in happens to be one of these.
 */
export declare const ALLOWED_BUILTINS: Record<string, {
    importers: RegExp[];
    reason: string;
}>;
export declare const BUNDLE_GUARD_PLUGIN = "blong-bundle-guard";
export interface IModuleEdges {
    imported: readonly string[];
    dynamic: readonly string[];
}
export type ModuleGraph = ReadonlyMap<string, IModuleEdges>;
export interface IGuardFinding {
    kind: 'forbidden-module' | 'unexpected-builtin';
    module: string;
    reason: string;
    chain: string[];
}
/** Third-party package of a module id, or the first-party package name. */
export declare const packageOf: (id: string) => string;
/**
 * `__vite-browser-external:node:assert` -> `assert`: a node builtin vite had to
 * replace, because something in the graph imports it.
 */
export declare const builtinOf: (id: string) => string | undefined;
/** The reason a module id is forbidden, matching either its package or its full id. */
export declare const forbiddenModuleReason: (id: string) => string | undefined;
/** Everyone who imports a module, straight from the graph. */
export declare const importersOf: (modules: ModuleGraph, target: string) => string[];
/** How the graph reached a module, from an entry through importers. */
export declare const chainTo: (modules: ModuleGraph, target: string, entries: readonly string[]) => string[];
/** Run the forbidden-module and allowed-builtin checks over one module graph. */
export declare const checkModuleGraph: (modules: ModuleGraph, entries: readonly string[]) => IGuardFinding[];
/** The text a failed build or test prints for the guard's findings. */
export declare const formatGuardFindings: (findings: readonly IGuardFinding[], short?: (id: string) => string) => string;
/**
 * A Vite build-only plugin enforcing the browser bundle inventory.
 *
 * Skipped in dev (`apply: 'build'`) so hot reload stays fast; a build that reaches a forbidden
 * module or an unexpected node builtin fails with the import chain that pulled it in.
 */
export declare const bundleGuardPlugin: () => Plugin;
//# sourceMappingURL=bundleGuard.d.ts.map