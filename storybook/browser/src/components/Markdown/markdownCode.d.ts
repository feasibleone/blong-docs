export type CodeTokenKind = 'plain' | 'comment' | 'string' | 'number' | 'keyword' | 'builtin' | 'variable' | 'type' | 'tag' | 'attribute' | 'punctuation' | 'insert' | 'deleted' | 'error';
export interface ICodeToken {
    kind: CodeTokenKind;
    text: string;
}
export declare const normaliseLanguage: (language: string) => string;
/**
 * The source coloured, one array of tokens per line.
 *
 * The whole fence is tokenized in one call — a comment or a template literal that spans lines is
 * only a comment if the run knows the line before it — and the stream is then cut at the newlines it
 * carries, so the renderer's per-line shape does not cost correctness.
 */
export declare const highlightLines: (language: string, source: string) => ICodeToken[][];
/** A short label for a fence: the normalised name, or `text` when it named nothing. */
export declare const languageLabel: (language: string) => string;
//# sourceMappingURL=markdownCode.d.ts.map