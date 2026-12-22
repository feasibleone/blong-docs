import { IAdapter, IHandlerProxy } from '@feasibleone/blong';
export declare function storybookMock(adapter: IAdapter<{
    mock?: boolean;
}, object>, handlers: object, layerApi: IHandlerProxy<unknown>): Promise<{
    [x: string]: import('./mock/blobMock.js').MockHandler | (() => Promise<object>);
}>;
//# sourceMappingURL=storybookMock.d.ts.map