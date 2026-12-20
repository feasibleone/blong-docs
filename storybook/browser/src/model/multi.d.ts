import { IModelAggregateRow, IModelChangeEnvelope, IModelChangeSet, IModelDetail, IModelDetailResolved } from '@feasibleone/blong';
export declare const SYNTHETIC_ROW_KEY = "__key";
type DetailLike = Partial<IModelDetail & IModelDetailResolved> & {
    object: string;
};
type ModelLike = {
    object: string;
    details?: readonly DetailLike[];
};
/** The aggregate key of a detail (the related model's object name, or the declared object). */
export declare function detailKeyOf(detail: DetailLike): string;
/** The primary key field of a detail's rows. */
export declare function detailKeyField(detail: DetailLike): string;
/** Remove the table widget's synthetic row identity. */
export declare function stripSyntheticRow(row: IModelAggregateRow): IModelAggregateRow;
export declare function emptyChangeSet(): IModelChangeSet;
export declare function isChangeSetEmpty(change: IModelChangeSet): boolean;
/** Diff one related table against its loaded/saved baseline. */
export declare function diffDetailChanges(detail: DetailLike, baselineRows: readonly IModelAggregateRow[], currentRows: readonly IModelAggregateRow[], mode?: 'new' | 'edit'): IModelChangeSet;
/** Build the per-table envelopes for only the related tables whose rows changed. */
export declare function diffRelatedChanges(details: readonly DetailLike[], baseline: Record<string, unknown> | undefined, current: Record<string, unknown>, mode?: 'new' | 'edit'): IModelChangeEnvelope;
/**
 * Build the save request: the main object plus one change envelope per changed related table.
 * In `new` mode every related row is added, because there is no baseline yet.
 */
export declare function buildSaveRequest(model: ModelLike, baseline: Record<string, unknown> | undefined, current: Record<string, unknown>, mode?: 'new' | 'edit'): Record<string, unknown>;
/** Apply a get/add/edit aggregate response as the form value and the new baseline. */
export declare function applyAggregateResponse(model: ModelLike, response: Record<string, unknown> | undefined): Record<string, unknown>;
export {};
//# sourceMappingURL=multi.d.ts.map