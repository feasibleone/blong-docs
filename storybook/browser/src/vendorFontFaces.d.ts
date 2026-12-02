import { Plugin } from 'vite';
/** Name of the Vite plugin, exported so a host can reason about what ran. */
export declare const STRIP_VENDOR_FONT_FACES = "blong-strip-vendor-font-faces";
/**
 * Drop every `@font-face` rule whose sources name `cdn.svar.dev`.
 *
 * Comments are left alone: a rule is only removed when its body carries the host, and CSS
 * comments are outside the matched braces.
 */
export declare function stripVendorFontFaces(css: string): string;
/**
 * The plugin form, for `defineBlongViteConfig`.
 *
 * `enforce: 'pre'` so it sees the stylesheet before Vite's own CSS plugin turns it into a module;
 * a sheet without the host costs one substring test and is handed back untouched.
 */
export declare function vendorFontFaces(): Plugin;
//# sourceMappingURL=vendorFontFaces.d.ts.map