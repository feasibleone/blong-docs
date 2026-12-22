import { IModelSpec, IResolvedModelSpec } from '@feasibleone/blong';
type ModelsByKey = Record<string, IModelSpec | undefined>;
/**
 * Resolve references from a model's layouts: a card named `<subject>.<object>.<card>` is imported
 * from the loaded model with that key, including its schema properties. A config model with a page
 * (`object: 'config'`) also auto-discovers every loaded `object: 'config'`, `pages: 'none'` model
 * and adds a tab per realm, so no realm names another in the editor.
 */
export declare function resolveModelReferences(raw: IModelSpec, resolved: IResolvedModelSpec, models: ModelsByKey, withDefaults: (spec: IModelSpec) => IResolvedModelSpec): IResolvedModelSpec;
export {};
//# sourceMappingURL=compose.d.ts.map