import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { t as require_react } from "./react-dBA6YJJt.js";
import { dt as useBrowserConfig } from "./App-BLGBzwh0.js";
import { r as useAppStore } from "./appStore-Cu-Ni51D.js";
import { bt as handler, n as init_src, xt as init_types } from "./iframe-BE_2_xzQ.js";
// ../blong-analytics/src/analytics.ts
/** The GA4 measurement id a document enables, or `undefined` when absent or malformed. */
function measurementIdOf(config) {
	const raw = config?.analytics?.measurementId;
	if (typeof raw !== "string") return void 0;
	const id = raw.trim();
	return MEASUREMENT_ID.test(id) ? id : void 0;
}
/** The loader URL for one measurement account. */
function gtagLoaderUrl(measurementId) {
	return `${GA_LOADER_ORIGIN}/gtag/js?id=${encodeURIComponent(measurementId)}`;
}
/** The `gtag` argument list that installs the tag with automatic page views off (`@@D-1219`). */
function gtagBootstrapArgs(measurementId, now = /* @__PURE__ */ new Date()) {
	return [["js", now], [
		"config",
		measurementId,
		{ send_page_view: false }
	]];
}
/** The document URL with the tab's method appended as its path. */
function pageLocationOf(documentUrl, method) {
	const path = method.replace(/^\/+/, "");
	try {
		const url = new URL(documentUrl);
		url.pathname = `${url.pathname.replace(/\/+$/, "")}/${path}`;
		url.search = "";
		url.hash = "";
		return url.toString();
	} catch {
		return `${documentUrl.replace(/[?#].*$/, "").replace(/\/+$/, "")}/${path}`;
	}
}
/**
* The `page_view` for a tab activation, or `undefined` when the same tab is still active.
*
* Tracking the previous active id (including `null` when no tab is open) is what makes the first
* activation a view, a re-render of the same tab not one, and closing then reopening a page a new
* view (`@@D-1219`).
*/
function pageViewOf(tab, previousActiveId, documentUrl) {
	if (!tab || tab.id === previousActiveId) return void 0;
	return {
		page_title: tab.title,
		page_location: pageLocationOf(documentUrl, tab.actionName)
	};
}
/**
* Report a view on each tab activation until the returned stop function is called.
*
* Kept as a pure store controller so the tab-transition rule can be proved without a browser
* (`@@T-1085`). `documentUrl` is read at send time, as the app's location is.
*/
function startAnalyticsSession(store, sendPageView, documentUrl) {
	let previousActiveId = void 0;
	const report = () => {
		const state = store.getState();
		const activeId = state.portal.activeTabId;
		const active = activeId ? state.portal.tabs.find((tab) => tab.id === activeId) : void 0;
		if (!active) {
			previousActiveId = activeId ?? null;
			return;
		}
		const view = pageViewOf({
			id: active.id,
			title: active.title,
			actionName: active.actionName
		}, previousActiveId, documentUrl());
		previousActiveId = active.id;
		if (view) sendPageView(view);
	};
	const unsubscribe = store.subscribe(report);
	report();
	return unsubscribe;
}
var GA_LOADER_ORIGIN, MEASUREMENT_ID;
function init_analytics() {
	return (init_analytics = __esmMin((() => {
		GA_LOADER_ORIGIN = "https://www.googletagmanager.com";
		MEASUREMENT_ID = /^G-[A-Z0-9]+$/;
	})))();
}
// ../blong-analytics/browser/orchestrator/component/analyticsStart.ts
function ensureGtag(win) {
	win.dataLayer ||= [];
	if (typeof win.gtag !== "function") {
		const dataLayer = win.dataLayer;
		win.gtag = (...args) => {
			dataLayer.push(args);
		};
	}
}
function installTag(id) {
	if (typeof window === "undefined" || typeof document === "undefined") return;
	const win = window;
	ensureGtag(win);
	if (document.querySelector(`script[${SCRIPT_ATTR}="${id}"]`)) return;
	const script = document.createElement("script");
	script.async = true;
	script.src = gtagLoaderUrl(id);
	script.setAttribute(SCRIPT_ATTR, id);
	document.head.appendChild(script);
	for (const args of gtagBootstrapArgs(id)) win.gtag?.(...args);
}
/** The portal mount: installs the tag once an account is configured and reports one view per tab. */
function AnalyticsMount() {
	const measurementId = measurementIdOf(useBrowserConfig());
	(0, import_react.useEffect)(() => {
		if (!measurementId || typeof window === "undefined") return;
		installTag(measurementId);
		return startAnalyticsSession(useAppStore, (view) => window.gtag?.("event", "page_view", view), () => window.location.href);
	}, [measurementId]);
	return null;
}
var import_react, SCRIPT_ATTR, analyticsStart_default;
function init_analyticsStart() {
	return (init_analyticsStart = __esmMin((() => {
		init_types();
		import_react = require_react();
		init_src();
		init_analytics();
		SCRIPT_ATTR = "data-blong-analytics";
		analyticsStart_default = handler(() => ({ async "analytics.start"() {
			return AnalyticsMount;
		} }));
	})))();
}
init_analyticsStart();
export { AnalyticsMount, analyticsStart_default as default };
