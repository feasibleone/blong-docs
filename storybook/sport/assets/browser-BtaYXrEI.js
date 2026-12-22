const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./init-3gEAZqEx.js","./rolldown-runtime-DpEnGzO4.js","./iframe-D9drTrR9.js","./preload-helper-Dd0jen5G.js","./react-dBA6YJJt.js","./App-Bk7EPQoo.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-kQUezJ71.css","./coreConfigModel-C0CGL6UI.js","./coreLabelModel-BCZfZ3NQ.js","./coreTranslationModel-DM_PQixT.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { St as realm, _t as init_types } from "./iframe-D9drTrR9.js";
// ../blong-core/browser.ts
var browser_default;
function init_browser() {
	return (init_browser = __esmMin((() => {
		init_types();
		init_preload_helper();
		browser_default = realm(() => ({
			url: import.meta.url,
			children: globalThis.window ? /* #__PURE__ */ Object.assign({
				"./browser/orchestrator/subject/init.ts": () => __vitePreload(() => import("./init-3gEAZqEx.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url),
				"./meta/model/coreConfigModel.ts": () => __vitePreload(() => import("./coreConfigModel-C0CGL6UI.js"), __vite__mapDeps([13,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url),
				"./meta/model/coreLabelModel.ts": () => __vitePreload(() => import("./coreLabelModel-BCZfZ3NQ.js"), __vite__mapDeps([14,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url),
				"./meta/model/coreTranslationModel.ts": () => __vitePreload(() => import("./coreTranslationModel-DM_PQixT.js"), __vite__mapDeps([15,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url)
			}) : ["./meta/model", "./browser"],
			config: { default: {
				meta: true,
				orchestrator: true,
				component: true
			} }
		}));
	})))();
}
init_browser();
export { browser_default as default };
