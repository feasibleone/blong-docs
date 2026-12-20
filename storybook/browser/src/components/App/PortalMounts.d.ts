/**
 * Resolve and render the portal's `mount` entries (`ui.portal.portal.mount`).
 *
 * Each name is a `component/<name>` handler answering with a React component (or an object carrying
 * one). A missing or failing handler is ignored: a mount must never keep the portal from painting.
 */
export declare function PortalMounts({ names }: {
    names?: string[];
}): import("react/jsx-runtime").JSX.Element | null;
//# sourceMappingURL=PortalMounts.d.ts.map