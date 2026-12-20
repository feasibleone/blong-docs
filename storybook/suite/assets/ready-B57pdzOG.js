const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./react-dBA6YJJt.js","./rolldown-runtime-DpEnGzO4.js","./client-CwdsHTXv.js","./client-DajfQY-X.js","./react-dom-APvmjNld.js","./App-Bb5aONzz.js","./preload-helper-Dd0jen5G.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./App-BNmtWGBR.css"])))=>i.map(i=>d[i]);
import { n as __esmMin, o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { n as init_browserConfig, r as mergeBrowserConfig, t as browserConfigDocument } from "./browserConfig-D099iGns.js";
import { vt as handler, yt as init_types } from "./iframe-BhojQQah.js";
// ../../core/blong-browser/orchestrator/portal/ready.ts
/**
* Read the served configuration over plain JSON-RPC.
*
* `browser.config.get` is public (`auth: false`) and therefore never MLE: the browser's MLE codec
* encrypts every call it can, and an encrypted body on a public route is refused with
* `gateway.mleUndecoded` (400). The same plain `fetch` the login screen uses for
* `access.google.get` keeps this first read working before a session and without a console error.
*/
async function fetchBrowserConfig() {
	try {
		const language = globalThis.document?.documentElement?.dataset["language"];
		const response = await fetch("/rpc/browser/config/get", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				...language ? { "x-blong-language": language } : {}
			},
			body: JSON.stringify({
				jsonrpc: "2.0",
				id: 1,
				method: "browser.config.get",
				params: {}
			})
		});
		if (!response.ok) return void 0;
		const served = (await response.json())?.result;
		return served && typeof served === "object" && !Array.isArray(served) ? served : void 0;
	} catch {
		return;
	}
}
var ready_default;
function init_ready() {
	return (init_ready = __esmMin((() => {
		init_types();
		init_browserConfig();
		init_preload_helper();
		ready_default = handler((blong) => {
			const { config: { shouldRender } } = blong;
			const portalConfig = { ...blong.config ?? {} };
			delete portalConfig.shouldRender;
			const built = { ui: { portal: browserConfigDocument(portalConfig) } };
			return async function ready(params, _$meta) {
				if (!globalThis.window) return;
				const [{ default: React }, { default: ReactDOM }, { App }, { useAppStore }] = await Promise.all([
					__vitePreload(() => import("./react-dBA6YJJt.js").then((n) => /* @__PURE__ */ __toESM(n.t(), 1)), __vite__mapDeps([0,1]), import.meta.url),
					__vitePreload(() => import("./client-CwdsHTXv.js").then((m) => /* @__PURE__ */ __toESM(m.default, 1)), __vite__mapDeps([2,3,1,0,4]), import.meta.url),
					__vitePreload(() => import("./App-Bb5aONzz.js").then((n) => (n.n(), n.t)), __vite__mapDeps([5,1,6,0,7,8,9,10,4,11]), import.meta.url),
					__vitePreload(() => import("./appStore-Cu-Ni51D.js").then((n) => (n.n(), n.t)), __vite__mapDeps([8,1,0]), import.meta.url)
				]);
				this.config.context ||= {};
				this.config.context.container = (params) => React.createElement(App, {
					handlerProxy: blong,
					log: this.log,
					...params
				});
				useAppStore.getState().setBrowserConfig(built);
				fetchBrowserConfig().then((served) => {
					if (!served) return;
					useAppStore.getState().setBrowserConfig(mergeBrowserConfig(built, served));
				});
				if (shouldRender !== void 0 && !shouldRender) return;
				const rootEl = document.getElementById("root") ?? (() => {
					const el = document.createElement("div");
					el.id = "root";
					document.body.appendChild(el);
					return el;
				})();
				ReactDOM.createRoot(rootEl).render(this.config.context.container(params));
			};
		});
	})))();
}
init_ready();
export { ready_default as default };
