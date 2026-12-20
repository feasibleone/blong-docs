const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./portalConfigGet-Be0JS4v3.js","./rolldown-runtime-DpEnGzO4.js","./iframe-BE_2_xzQ.js","./preload-helper-Dd0jen5G.js","./react-dBA6YJJt.js","./browser-BFI3d8P5.js","./App-BLGBzwh0.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-kQUezJ71.css","./init-CinsTlgY.js","./blong.digest.component-DDfJlsPO.js","./blong.flow.component-CeyM5dSu.js","./blong.search.component-BsF5IylA.js","./blong.template.component-DDsqW7fv.js","./blongDocModel.test-CMV_Q94c.js","./blongDocModel-B2mX4Vnp.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { Et as realm, xt as init_types } from "./iframe-BE_2_xzQ.js";
// ../../core/blong-realm/browser.ts
var browser_default;
function init_browser() {
	return (init_browser = __esmMin((() => {
		init_types();
		init_preload_helper();
		browser_default = realm(() => ({
			url: import.meta.url,
			children: globalThis.window ? /* #__PURE__ */ Object.assign({
				"./browser/orchestrator/portal/portalConfigGet.ts": () => __vitePreload(() => import("./portalConfigGet-Be0JS4v3.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./browser/orchestrator/subject/init.ts": () => __vitePreload(() => import("./init-CinsTlgY.js"), __vite__mapDeps([14,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./component/blong.digest.component.ts": () => __vitePreload(() => import("./blong.digest.component-DDfJlsPO.js"), __vite__mapDeps([15,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./component/blong.flow.component.ts": () => __vitePreload(() => import("./blong.flow.component-CeyM5dSu.js"), __vite__mapDeps([16,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./component/blong.search.component.ts": () => __vitePreload(() => import("./blong.search.component-BsF5IylA.js"), __vite__mapDeps([17,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./component/blong.template.component.ts": () => __vitePreload(() => import("./blong.template.component-DDsqW7fv.js"), __vite__mapDeps([18,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/blongDocModel.test.ts": () => __vitePreload(() => import("./blongDocModel.test-CMV_Q94c.js"), __vite__mapDeps([19,1,2,3,4,5,6,7,8,9,10,11,12,13,20]), import.meta.url),
				"./meta/model/blongDocModel.ts": () => __vitePreload(() => import("./blongDocModel-B2mX4Vnp.js").then((n) => (n.r(), n.n)), __vite__mapDeps([20,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url)
			}) : ["./meta/model", "./browser/orchestrator"],
			config: { default: {
				meta: true,
				orchestrator: true,
				component: true,
				blong: { diagram: { renderer: "mermaid" } }
			} }
		}));
	})))();
}
init_browser();
export { browser_default as default };
