/**
 * A message split into what renders as prose, a diagram and code (`@@T-799`).
 *
 * The page streams deltas, so it is handed markdown that is often half written: a fence opens, three
 * of its lines are there, the rest has not arrived. Rendering that half as a diagram makes the page
 * flash — a mermaid block that is parsed as invalid, then valid, once per delta — which is why a fence
 * with no closing marker comes back as `pending` and is drawn as text.
 *
 * The split is done here rather than by the renderer because every renderer disagrees about the
 * incomplete case, and the answer is the same for all of them: nothing is rendered until the block it
 * is part of has been closed.
 */
export type MarkdownBlock = {
    kind: 'markdown';
    text: string;
} | {
    kind: 'mermaid';
    text: string;
} | {
    kind: 'code';
    language: string;
    text: string;
}
/** An unterminated fence: drawn as its own text, never as the block it is about to become. */
 | {
    kind: 'pending';
    language: string;
    text: string;
};
/**
 * Split a message at its top-level fences.
 *
 * Only fences that begin a line count, and a fence inside one is text — which is what markdown says
 * and what a tool result quoting another fence needs.
 */
export declare const markdownBlocksOf: (source: string) => MarkdownBlock[];
/** Whether a message has a fence still open — what a page uses to postpone a render. */
export declare const markdownPending: (source: string) => boolean;
//# sourceMappingURL=markdownBlocks.d.ts.map