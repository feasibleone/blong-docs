/**
 * The blob calls a Storybook has no server for.
 *
 * A story renders the real pages against the mock adapter, which answers each model's CRUD from the
 * fixture and nothing else. A picture field is not a model read: it asks the store to reserve a key
 * (`blob.upload.prepare`), PUTs the bytes at the route that answers, and keeps the `blob://` reference
 * the commit returns (`@@D-840`). Without an answer the dialog reports a failure and the story shows an
 * error rather than a picture.
 *
 * So the storybook keeps the whole exchange in the browser: the reserved key names a mock route, the
 * PUT's bytes are held in memory, and the commit hands back the picture itself as a `data:` URI — the
 * shape the resolver leaves alone (`@@D-842`). A storybook has no route to serve a `blob://` reference
 * from, so this is what makes an uploaded photograph visible where a stored one cannot be.
 */
/** A mock handler, as both dispatch tables expect one. */
export type MockHandler = (params?: Record<string, unknown>) => Promise<unknown>;
/**
 * The four methods a picture field calls, answered locally.
 *
 * `prepare` and `commit` are one exchange here, so the key a commit names is the key the upload route
 * holds; `discard` has nothing to release (the bytes go when the page does), and `get` answers a record
 * so a stored reference still shows its name and type.
 */
export declare function blobMockHandlers(): Record<string, MockHandler>;
//# sourceMappingURL=blobMock.d.ts.map