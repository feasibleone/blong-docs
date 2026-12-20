import { Expect, Page } from '@playwright/test';
import { ITestFn } from './model.js';
/** One page: its method, or the method plus the parts that differ for it. */
export interface IOpenPage {
    /** The portal menu method — a semantic triple, e.g. `blong.flow.browse`. */
    method: string;
    /** Baseline name for this page, overriding the default. */
    screenshot?: string;
    /** Wait for this page's table. Defaults to the spec-wide `waitForTableData`. */
    waitForTableData?: boolean;
    /**
     * Text typed into the page's filter (`browse-search`) before capturing.
     *
     * A page whose content grows with every run — a change stream, a list of what
     * has been observed so far — is only stable once its rows are pinned to a
     * stable subset. The same idea as `browseModel`'s `searchText`.
     */
    searchText?: string;
    /**
     * Locators masked in the capture, for a cell whose value cannot repeat: an id
     * minted per execution, a wall clock. Masking is honest here and pinning is
     * not — the cell shows something, it just cannot be the same something twice.
     */
    mask?: readonly string[];
    /**
     * Capture this element instead of the whole page.
     *
     * Filtering pins *which* rows a table shows; it does not pin *how many*, and a
     * stream that grows during a run (a change digest) therefore cannot be captured
     * whole. Capturing the first row is exact — the row is the newest one of its
     * kind, and its content is what the page is for.
     */
    region?: string;
    /** Documentation image for this page, relative to the docs tree. Overrides {@link IOpenPagesOptions.docs}. */
    docs?: string;
}
export interface IOpenPagesOptions {
    /** The pages to open, in order. A bare string takes every default. */
    methods: readonly (string | IOpenPage)[];
    /** Baseline name for a method. Defaults to the triple with dots replaced by dashes. */
    screenshot?: (method: string) => string;
    /** Wait for each page's table to render. Defaults to `true`. */
    waitForTableData?: boolean;
    /** Filter text typed into every page. Defaults to none. */
    searchText?: string;
    /** Prefix every baseline, to keep two specs off the same screenshot files. */
    baselinePrefix?: string;
    /**
     * Also write a documentation image for a page, named relative to the docs tree —
     * `patterns/img/access-role-browse.png`, say. The page is captured with the same
     * `searchText`, `mask` and `region` the baseline uses, so the picture is pinned by the
     * settings a reader can see rather than by a second set that could drift from them.
     *
     * The image is written only when `BLONG_CAPTURE_DOCS=1` (see
     * {@link captureDocs}), so a CI run checks the page without overwriting a committed
     * picture.
     */
    docs?: (method: string) => string | undefined;
    /**
     * Write only the documentation images: skip the baseline comparison entirely.
     *
     * For a spec whose pages exist to be photographed rather than to be guarded — a realm
     * showing a feature the docs describe, where a new baseline would be a snapshot nobody
     * asked to maintain. Requires {@link IOpenPagesOptions.docs}.
     */
    docsOnly?: boolean;
    /**
     * How many pages one test opens (default 1).
     *
     * A test's largest cost is its boot: a fresh browser context fetches the app, draws the
     * login screen, signs in and waits for the composed portal before the first click — ten
     * seconds on a CI runner, and every page-open test pays it again. Opening six pages in
     * one test pays it once and visits six pages, which is what took blong-sport's 46 page
     * tests to 630 s (`@@D-748`).
     *
     * Each page is still captured under its own name, and the tab it opened is closed again
     * before the next one: a capture with three tabs behind it is a different picture from
     * one with a single tab, so grouping must not move a baseline. A failure names the page
     * it was on in the error, not just the group, and the group is a *slice of the list* —
     * so a failure costs at most `groupSize - 1` pages of evidence, never the whole spec.
     */
    groupSize?: number;
}
/**
 * Fill the browse filter and wait for the table to show the filtered rows.
 *
 * Typing into the box is not filtering: the box is debounced (350 ms), and only
 * then does the table apply the term — either by asking the server again or by
 * filtering the rows it already has. Which of the two happens decides what has to be
 * waited for, and a capture taken too early is the bug this exists to prevent: the
 * picture showed the *unfiltered* rows with the term typed into the box (`F-603`).
 *
 * The page's own first read must have settled before this is called, or that read is
 * the one this would mistake for the search's. After the fill the two are told apart
 * by counting reads: the search's own read arrives behind the debounce, and the answer
 * it gets is what the capture waits for. A page that filters the rows it holds issues
 * nothing, and the debounce is all there is to wait out.
 *
 * Predicting the form from the page's method name does not work, and guessing it
 * costs a full wait when wrong: a fixed 15 s response wait turned three of a realm's
 * client-filtered captures into timeouts on CI, where the whole test is budgeted at
 * 20 s.
 */
/**
 * Type into a browse page's search box and wait for the read it causes, if it causes one.
 *
 * Exported because the model helper fills the same box: a fixed sleep after the fill is a guess at
 * the widget's debounce and at the answer that follows it, and a capture taken on the guess is a
 * picture of the unfiltered page (`@@F-908`).
 */
export declare function fillBrowseSearch(page: Page, searchText: string, findPath: string): Promise<void>;
/**
 * Register one test per page. Each opens the page from the portal menu, waits for
 * its data and captures it, so a realm states its pages as a list.
 *
 * `waitForTableData: false` is for a page that legitimately has no table — a
 * search page before anything is typed, say — where the wait could only time out.
 */
export declare function openPages(test: ITestFn, expect: Expect, { methods, screenshot, waitForTableData, searchText: defaultSearchText, baselinePrefix, docs, docsOnly, groupSize, }: IOpenPagesOptions): void;
//# sourceMappingURL=pages.d.ts.map