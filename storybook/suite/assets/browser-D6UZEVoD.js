const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./init-BZrUzGEl.js","./rolldown-runtime-DpEnGzO4.js","./iframe-DKTLrMeX.js","./preload-helper-Dd0jen5G.js","./react-dBA6YJJt.js","./App-Dke54ztK.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-DlU9fI1p.css","./marineFixture-CscmQLB_.js","./marine-data-BPqwT9Fr.js","./marineCoralModel-S3z0MgmO.js","./marineFamilyModel-CXfr3Nh6.js","./marineHabitatModel-lakE5XCN.js","./marineSpeciesModel-Ctzv7IcA.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { bt as realm, ht as init_types } from "./iframe-DKTLrMeX.js";
// ../../demo/blong-marine/browser.ts
var browser_default;
function init_browser() {
	return (init_browser = __esmMin((() => {
		init_types();
		init_preload_helper();
		browser_default = realm(() => ({
			url: import.meta.url,
			children: globalThis.window ? /* #__PURE__ */ Object.assign({
				"./browser/orchestrator/subject/init.ts": () => __vitePreload(() => import("./init-BZrUzGEl.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url),
				"./meta/fixture/marineFixture.ts": () => __vitePreload(() => import("./marineFixture-CscmQLB_.js"), __vite__mapDeps([13,1,2,3,4,5,6,7,8,9,10,11,12,14]), import.meta.url),
				"./meta/model/marineCoralModel.ts": () => __vitePreload(() => import("./marineCoralModel-S3z0MgmO.js"), __vite__mapDeps([15,1,2,3,4,5,6,7,8,9,10,11,12,14]), import.meta.url),
				"./meta/model/marineFamilyModel.ts": () => __vitePreload(() => import("./marineFamilyModel-CXfr3Nh6.js"), __vite__mapDeps([16,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url),
				"./meta/model/marineHabitatModel.ts": () => __vitePreload(() => import("./marineHabitatModel-lakE5XCN.js"), __vite__mapDeps([17,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url),
				"./meta/model/marineSpeciesModel.ts": () => __vitePreload(() => import("./marineSpeciesModel-Ctzv7IcA.js"), __vite__mapDeps([18,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url)
			}) : [
				"./meta/model",
				"./meta/fixture",
				"./browser/orchestrator"
			],
			config: { default: {
				meta: true,
				orchestrator: true
			} }
		}));
	})))();
}
init_browser();
export { browser_default as default };
