import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
// ../../core/blong-browser/src/mock/blobMock.ts
/**
* Answer the upload PUT in the page.
*
* The widget PUTs to the route `prepare` answered, so the mock is a `fetch` that recognises its own
* prefix and keeps the body. Installed once, and only where there is a `fetch` to wrap — a storybook
* runs one; a build that somehow loaded this module does not call it at all.
*/
function installUploadRoute() {
	if (routeInstalled || typeof window === "undefined" || typeof window.fetch !== "function") return;
	routeInstalled = true;
	const original = window.fetch.bind(window);
	window.fetch = async (input, init) => {
		const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
		if (!url.startsWith(UPLOAD_PREFIX)) return original(input, init);
		const body = init?.body;
		if (body && typeof body.arrayBuffer === "function") uploads.set(url, body);
		return new Response(null, { status: 200 });
	};
}
/** The bytes as the value a picture field can show without a store. */
async function dataUriOf(blob) {
	const bytes = new Uint8Array(await blob.arrayBuffer());
	let binary = "";
	for (const byte of bytes) binary += String.fromCharCode(byte);
	return `data:${blob.type || "application/octet-stream"};base64,${btoa(binary)}`;
}
/** A stored record, for the metadata a picture dialog shows beside the preview. */
function recordOf(namespace, key) {
	return {
		key,
		namespace,
		uri: `blob://${namespace}/${key}`,
		contentType: "image/png",
		size: 0,
		digest: "",
		createdAt: (/* @__PURE__ */ new Date(0)).toISOString(),
		scopes: [],
		scopeMode: "any",
		state: "stored",
		temporary: false
	};
}
/**
* The four methods a picture field calls, answered locally.
*
* `prepare` and `commit` are one exchange here, so the key a commit names is the key the upload route
* holds; `discard` has nothing to release (the bytes go when the page does), and `get` answers a record
* so a stored reference still shows its name and type.
*/
function blobMockHandlers() {
	return {
		"blob.upload.prepare": (params) => {
			installUploadRoute();
			const namespace = String(params?.namespace ?? "party");
			keySeed += 1;
			const key = `story-${keySeed}`;
			return Promise.resolve({
				namespace,
				key,
				uri: `blob://${namespace}/${key}`,
				uploadUrl: `${UPLOAD_PREFIX}${namespace}/${key}`
			});
		},
		"blob.upload.commit": (params) => {
			const namespace = String(params?.namespace ?? "party");
			const key = String(params?.key ?? "");
			const url = `${UPLOAD_PREFIX}${namespace}/${key}`;
			const blob = uploads.get(url);
			uploads.delete(url);
			return blob ? dataUriOf(blob).then((uri) => ({
				uri,
				namespace,
				key
			})) : Promise.resolve({
				uri: `blob://${namespace}/${key}`,
				namespace,
				key
			});
		},
		"blob.upload.discard": () => Promise.resolve({ discarded: true }),
		"blob.blob.get": (params) => Promise.resolve(recordOf(String(params?.namespace ?? "party"), String(params?.key ?? "")))
	};
}
var UPLOAD_PREFIX, uploads, keySeed, routeInstalled;
function init_blobMock() {
	return (init_blobMock = __esmMin((() => {
		UPLOAD_PREFIX = "/__blong/mock-upload/";
		uploads = /* @__PURE__ */ new Map();
		keySeed = 0;
		routeInstalled = false;
	})))();
}
init_blobMock();
export { blobMockHandlers };
