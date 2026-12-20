import { IToolbarButton } from '../../index.js';
export interface IActionButtonProps extends IToolbarButton {
    /** Ref to the form element to submit before calling */
    formId?: string;
    className?: string;
    /** Called with true when the action starts, false when it finishes */
    onBusyChange?: (busy: boolean) => void;
    /** External disabled override — disables the button regardless of its configured `enabled` */
    disabled?: boolean;
    /**
     * A portal page this button opens, instead of calling a method.
     *
     * The params travel to the page as they would to an action, so a row's id opens the record it
     * names — which is what makes a table cell or a card a way into another page (`@@T-928`).
     */
    openPage?: string;
}
export declare function ActionButton({ label, icon, action: actionRef, method, permission, submit: shouldSubmit, confirm: confirmMessage, enabled, visible, menu, openPage, params: extraParams, successHint, refresh, deletion, download, formId, className, onBusyChange, disabled: externalDisabled, }: IActionButtonProps): import("react/jsx-runtime").JSX.Element | null;
//# sourceMappingURL=ActionButton.d.ts.map