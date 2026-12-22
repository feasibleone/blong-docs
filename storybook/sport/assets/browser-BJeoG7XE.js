const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./generic-LL9pHr5M.js","./rolldown-runtime-DpEnGzO4.js","./iframe-D9drTrR9.js","./preload-helper-Dd0jen5G.js","./react-dBA6YJJt.js","./App-Bk7EPQoo.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-kQUezJ71.css","./http-DEf3HJ7D.js","./distribution-hMJS4taS.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { St as realm, _t as init_types } from "./iframe-D9drTrR9.js";
// ../../core/blong-gogo/src/adapter/browser.ts
var browser_default;
function init_browser() {
	return (init_browser = __esmMin((() => {
		init_types();
		init_preload_helper();
		browser_default = realm((blong) => ({
			url: import.meta.url,
			validation: blong.type.Object({
				http: blong.type.Boolean(),
				browser: blong.type.Boolean()
			}),
			children: globalThis.window ? /* #__PURE__ */ Object.assign({
				"./browser/generic.ts": () => __vitePreload(() => import("./generic-LL9pHr5M.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url),
				"./browser/http.ts": () => __vitePreload(() => import("./http-DEf3HJ7D.js"), __vite__mapDeps([13,1,14,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url)
			}) : ["./browser"],
			config: { default: {
				http: false,
				generic: false,
				browser: true
			} }
		}));
	})))();
}
init_browser();
export { browser_default as default };
