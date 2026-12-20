import { default as React } from '../../../../../common/temp/node_modules/.pnpm/react@19.2.4/node_modules/react';
/** What a caller may set on the renderer. */
export interface IMarkdownProps {
    /** The markdown itself, as it arrived: a stream may hand over half a fence. */
    text: string;
    /** Class prefix for the elements this draws; `blong-md` unless a host themes its own. */
    classPrefix?: string;
    /** A class for the wrapper, so a host can place the block in its own layout. */
    className?: string;
}
/**
 * Markdown, with its fences read as what they are.
 *
 * A fence that has not closed yet is shown as its own text: a stream hands over a delta at a time,
 * and a diagram re-parsed on every partial line flickers between "invalid" and drawn (`@@T-799`).
 */
export declare function Markdown({ text, classPrefix, className, }: IMarkdownProps): React.ReactElement;
//# sourceMappingURL=Markdown.d.ts.map