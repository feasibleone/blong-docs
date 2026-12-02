import { IWidgetProps } from '@feasibleone/blong';
/** The `x-widget` config a field carries to become an asset. */
export interface IAssetWidgetConfig {
    /** The namespace the consuming realm claimed; the store refuses one it does not serve. */
    namespace?: string;
    /** The scopes the blob is written with — who may read it back. */
    scopes?: string[];
    /** What the file picker offers, e.g. `image/*`. */
    accept?: string;
    /** Sibling fields this field fills from the record it stored, and which piece each receives. */
    fill?: Record<string, 'contentType' | 'size' | 'digest' | 'extension' | 'filename'>;
    /** Which stored variant the preview shows — `thumb` when omitted (`@@D-844`). */
    variant?: string;
}
export declare function AssetWidget({ id, name, schema, value, onChange, onBlur, error, readOnly, disabled, onFill, }: IWidgetProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=AssetWidget.d.ts.map