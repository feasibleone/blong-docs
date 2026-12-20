/**
 * browserConfig.ts — the browser's realm-keyed configuration document and the rule that merges
 * its layers (`@@D-1214` `@@D-1215`).
 *
 * The build-time bundle is the base, the deployment's rc block is served over it by
 * `browser.config.get`, and a database half the deployment names by method is merged last. The
 * same paths mean the same thing in every layer, so the merge is a pure recursive overlay rather
 * than a field mapping.
 */
/** A realm-keyed browser configuration document. */
export interface IBrowserConfig extends Record<string, unknown> {
    ui?: Record<string, unknown>;
    analytics?: {
        measurementId?: string;
    } & Record<string, unknown>;
}
/**
 * Merge the build-time, served and database documents into one.
 *
 * A later layer wins; an absent (`undefined`) member leaves the earlier value alone; a `null`
 * member is an explicit value and wins; arrays replace rather than concatenate. Inputs are never
 * mutated, and a top-level `null` layer is ignored.
 */
export declare function mergeBrowserConfig(built?: IBrowserConfig | null, served?: IBrowserConfig | null, database?: IBrowserConfig | null): IBrowserConfig;
/**
 * The document a deployment wrote: the port's config slice without the loader's own keys
 * (`@@D-1224`).
 */
export declare function browserConfigDocument(config?: Record<string, unknown> | null): IBrowserConfig;
//# sourceMappingURL=browserConfig.d.ts.map