const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./gatewayTestRun-D8h4UYYc.js","./rolldown-runtime-DpEnGzO4.js","./preload-helper-Dd0jen5G.js","./iframe-BE_2_xzQ.js","./react-dBA6YJJt.js","./browser-BFI3d8P5.js","./App-BLGBzwh0.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-kQUezJ71.css","./init-CO6wVMbN.js","./testMeterHttpFlow-Bvdx3Eih.js","./gatewayApplicationModel-eOjpfzzJ.js","./gatewayBundleModel-ikGLEsG7.js","./gatewaySubscriptionModel-CzhyaMz3.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { Et as realm, xt as init_types } from "./iframe-BE_2_xzQ.js";
// ../blong-gateway/browser.ts
var browser_default;
function init_browser() {
	return (init_browser = __esmMin((() => {
		init_types();
		init_preload_helper();
		browser_default = realm(() => ({
			url: import.meta.url,
			children: globalThis.window ? /* #__PURE__ */ Object.assign({
				"./browser/orchestrator/component/gatewayTestRun.ts": () => __vitePreload(() => import("./gatewayTestRun-D8h4UYYc.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./browser/orchestrator/subject/init.ts": () => __vitePreload(() => import("./init-CO6wVMbN.js"), __vite__mapDeps([14,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./browser/test/test/testMeterHttpFlow.ts": () => __vitePreload(() => import("./testMeterHttpFlow-Bvdx3Eih.js"), __vite__mapDeps([15,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/gatewayApplicationModel.ts": () => __vitePreload(() => import("./gatewayApplicationModel-eOjpfzzJ.js"), __vite__mapDeps([16,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/gatewayBundleModel.ts": () => __vitePreload(() => import("./gatewayBundleModel-ikGLEsG7.js"), __vite__mapDeps([17,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/gatewaySubscriptionModel.ts": () => __vitePreload(() => import("./gatewaySubscriptionModel-CzhyaMz3.js"), __vite__mapDeps([18,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url)
			}) : ["./meta/model", "./browser"]
		}));
	})))();
}
init_browser();
export { browser_default as default };
