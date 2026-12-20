import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
// ../../core/blong-browser/src/browserConfig.ts
function cloneValue(value) {
	if (Array.isArray(value)) return value.map(cloneValue);
	if (isPlainObject(value)) {
		const copy = {};
		for (const [key, entry] of Object.entries(value)) copy[key] = cloneValue(entry);
		return copy;
	}
	return value;
}
function overlay(target, source) {
	if (source === void 0) return cloneValue(target);
	if (!isPlainObject(target) || !isPlainObject(source)) return cloneValue(source);
	const result = {};
	for (const [key, value] of Object.entries(target)) result[key] = cloneValue(value);
	for (const [key, value] of Object.entries(source)) {
		if (value === void 0) continue;
		result[key] = key in result ? overlay(result[key], value) : cloneValue(value);
	}
	return result;
}
/**
* Merge the build-time, served and database documents into one.
*
* A later layer wins; an absent (`undefined`) member leaves the earlier value alone; a `null`
* member is an explicit value and wins; arrays replace rather than concatenate. Inputs are never
* mutated, and a top-level `null` layer is ignored.
*/
function mergeBrowserConfig(built, served, database) {
	let result = {};
	for (const layer of [
		built,
		served,
		database
	]) {
		if (layer === void 0 || layer === null) continue;
		result = overlay(result, layer);
	}
	return result;
}
/**
* The document a deployment wrote: the port's config slice without the loader's own keys
* (`@@D-1224`).
*/
function browserConfigDocument(config) {
	if (!isPlainObject(config)) return {};
	const document = cloneValue(config);
	for (const key of LOADER_KEYS) delete document[key];
	return document;
}
var LOADER_KEYS, isPlainObject;
function init_browserConfig() {
	return (init_browserConfig = __esmMin((() => {
		LOADER_KEYS = [
			"namespace",
			"imports",
			"databaseSource",
			"id",
			"pkg"
		];
		isPlainObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
	})))();
}
export { init_browserConfig as n, mergeBrowserConfig as r, browserConfigDocument as t };
