import { IAssetOptions } from '../../blob/assetReference.js';
export interface IBlobImageDialogProps {
    visible: boolean;
    onHide: () => void;
    /** The value the field holds now. */
    value?: string | null;
    name?: string;
    /** The blob namespace an uploaded file is written to. */
    namespace?: string;
    scopes?: string[];
    accept?: string;
    infoMethod?: string;
    basePath?: IAssetOptions['basePath'];
    title?: string;
    /** The value to keep — a reference, a link, or `null` when the picture is cleared. */
    onCommit: (value: string | null) => void;
}
/**
 * `BlobImageDialog` — the four ways a photograph arrives, and what the store knows about it.
 *
 * One dialog rather than a widget per source: a file is uploaded (the same prepare / PUT / commit the
 * asset field makes, @@D-840), a link is kept as it is, a camera frame is captured into the same upload,
 * and a paste is either an image (uploaded) or a link (kept). The metadata is the record's: a stored
 * file's own name, size and date are what the store recorded, and the dimensions come from the picture
 * the browser decoded — a key carries neither.
 */
export declare function BlobImageDialog({ visible, onHide, value, name, namespace, scopes, accept, infoMethod, basePath, title, onCommit, }: IBlobImageDialogProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=BlobImageDialog.d.ts.map