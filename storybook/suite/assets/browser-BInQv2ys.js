const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./init-d9EBQ6k6.js","./rolldown-runtime-DpEnGzO4.js","./iframe-BhojQQah.js","./preload-helper-Dd0jen5G.js","./react-dBA6YJJt.js","./browser-BFI3d8P5.js","./App-Bb5aONzz.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-DlU9fI1p.css","./marineFixture-Be14ugh4.js","./marine-data-BPqwT9Fr.js","./marineCoralModel-CG8p1sYt.js","./marineFamilyModel-BDUWmcq2.js","./marineHabitatModel-BcQjoppB.js","./marineSpeciesModel-CeRccVxt.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { wt as realm, yt as init_types } from "./iframe-BhojQQah.js";
// ../../demo/blong-marine/browser.ts
var browser_default;
function init_browser() {
	return (init_browser = __esmMin((() => {
		init_types();
		init_preload_helper();
		browser_default = realm(() => ({
			url: import.meta.url,
			children: globalThis.window ? /* #__PURE__ */ Object.assign({
				"./browser/orchestrator/subject/init.ts": () => __vitePreload(() => import("./init-d9EBQ6k6.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/fixture/marineFixture.ts": () => __vitePreload(() => import("./marineFixture-Be14ugh4.js"), __vite__mapDeps([14,1,2,3,4,5,6,7,8,9,10,11,12,13,15]), import.meta.url),
				"./meta/model/marineCoralModel.ts": () => __vitePreload(() => import("./marineCoralModel-CG8p1sYt.js"), __vite__mapDeps([16,1,2,3,4,5,6,7,8,9,10,11,12,13,15]), import.meta.url),
				"./meta/model/marineFamilyModel.ts": () => __vitePreload(() => import("./marineFamilyModel-BDUWmcq2.js"), __vite__mapDeps([17,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/marineHabitatModel.ts": () => __vitePreload(() => import("./marineHabitatModel-BcQjoppB.js"), __vite__mapDeps([18,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/marineSpeciesModel.ts": () => __vitePreload(() => import("./marineSpeciesModel-CeRccVxt.js"), __vite__mapDeps([19,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url)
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
