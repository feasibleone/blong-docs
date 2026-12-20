/**
 * A prose block, read into what a component can render (`@@T-799`).
 *
 * The page needs markdown, not a markdown engine: a message carries headings, lists, a table, inline
 * code and the two emphasis spans, and everything else is a paragraph. So this reads exactly that and
 * returns a tree, which keeps the React side a switch rather than a parser and lets the parsing be
 * asserted without a browser.
 *
 * Nothing is passed through as HTML. A model's output is text a person reads, and a renderer that
 * accepted markup would let a session's transcript run script in the page that shows it.
 */
export type InlineSpan = {
    kind: 'text';
    text: string;
} | {
    kind: 'code';
    text: string;
} | {
    kind: 'strong';
    text: string;
} | {
    kind: 'em';
    text: string;
} | {
    kind: 'link';
    text: string;
    href: string;
};
export type ProseBlock = {
    kind: 'heading';
    level: number;
    spans: InlineSpan[];
} | {
    kind: 'paragraph';
    spans: InlineSpan[];
} | {
    kind: 'list';
    ordered: boolean;
    items: InlineSpan[][];
} | {
    kind: 'table';
    header: InlineSpan[][];
    rows: InlineSpan[][][];
} | {
    kind: 'quote';
    spans: InlineSpan[];
} | {
    kind: 'rule';
};
/**
 * Read the inline spans of one line.
 *
 * Code first, because a code span is where the emphasis markers are literal — a paragraph that
 * explains `_italics_` must not italicise the example.
 */
export declare const inlineSpansOf: (text: string) => InlineSpan[];
/** Read a prose block. */
export declare const proseBlocksOf: (source: string) => ProseBlock[];
//# sourceMappingURL=markdownProse.d.ts.map