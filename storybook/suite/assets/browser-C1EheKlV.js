const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./kustomizeMetrics-Dpp_rcU9.js","./rolldown-runtime-DpEnGzO4.js","./preload-helper-Dd0jen5G.js","./iframe-BhojQQah.js","./react-dBA6YJJt.js","./browser-BFI3d8P5.js","./App-Bb5aONzz.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-DlU9fI1p.css","./init-Bzw4CGck.js","./kustomizeFixture-Rpenep7L.js","./kustomizeDeploymentModel-BCAV3wax.js","./kustomizeInstanceModel-BzF9DDY8.js","./kustomizeNamespaceModel-BlMfI7Ya.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { wt as realm, yt as init_types } from "./iframe-BhojQQah.js";
// ../../realm/blong-kustomize/browser.ts
var browser_default;
function init_browser() {
	return (init_browser = __esmMin((() => {
		init_types();
		init_preload_helper();
		browser_default = realm(() => ({
			url: import.meta.url,
			children: globalThis.window ? /* #__PURE__ */ Object.assign({
				"./browser/orchestrator/component/kustomizeMetrics.ts": () => __vitePreload(() => import("./kustomizeMetrics-Dpp_rcU9.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./browser/orchestrator/subject/init.ts": () => __vitePreload(() => import("./init-Bzw4CGck.js"), __vite__mapDeps([14,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/fixture/kustomizeFixture.ts": () => __vitePreload(() => import("./kustomizeFixture-Rpenep7L.js"), __vite__mapDeps([15,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/kustomizeDeploymentModel.ts": () => __vitePreload(() => import("./kustomizeDeploymentModel-BCAV3wax.js"), __vite__mapDeps([16,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/kustomizeInstanceModel.ts": () => __vitePreload(() => import("./kustomizeInstanceModel-BzF9DDY8.js"), __vite__mapDeps([17,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/kustomizeNamespaceModel.ts": () => __vitePreload(() => import("./kustomizeNamespaceModel-BlMfI7Ya.js"), __vite__mapDeps([18,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url)
			}) : [
				"./meta/model",
				"./meta/fixture",
				"./browser/orchestrator"
			],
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
