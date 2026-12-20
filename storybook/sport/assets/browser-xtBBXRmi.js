const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./selfRegistration-BIcauV4N.js","./rolldown-runtime-DpEnGzO4.js","./preload-helper-Dd0jen5G.js","./iframe-BE_2_xzQ.js","./react-dBA6YJJt.js","./browser-BFI3d8P5.js","./App-BLGBzwh0.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-kQUezJ71.css","./init-FSVEAhi2.js","./db-vozceu5r.js","./partyConsentModel-Cc3Zb3cc.js","./partyOrganizationModel-gt1f7aKl.js","./partyPersonModel-Ct9Fc0es.js","./partyUnitModel-BAmcmlMO.js","./schema-DvHFW8_g.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { Et as realm, xt as init_types } from "./iframe-BE_2_xzQ.js";
// ../blong-party/browser.ts
var browser_default;
function init_browser() {
	return (init_browser = __esmMin((() => {
		init_types();
		init_preload_helper();
		browser_default = realm(() => ({
			url: import.meta.url,
			children: globalThis.window ? /* #__PURE__ */ Object.assign({
				"./browser/orchestrator/component/selfRegistration.ts": () => __vitePreload(() => import("./selfRegistration-BIcauV4N.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./browser/orchestrator/subject/init.ts": () => __vitePreload(() => import("./init-FSVEAhi2.js"), __vite__mapDeps([14,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/db/db.ts": () => __vitePreload(() => import("./db-vozceu5r.js"), __vite__mapDeps([15,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/partyConsentModel.ts": () => __vitePreload(() => import("./partyConsentModel-Cc3Zb3cc.js"), __vite__mapDeps([16,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/partyOrganizationModel.ts": () => __vitePreload(() => import("./partyOrganizationModel-gt1f7aKl.js"), __vite__mapDeps([17,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/partyPersonModel.ts": () => __vitePreload(() => import("./partyPersonModel-Ct9Fc0es.js"), __vite__mapDeps([18,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/partyUnitModel.ts": () => __vitePreload(() => import("./partyUnitModel-BAmcmlMO.js"), __vite__mapDeps([19,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/type/schema.ts": () => __vitePreload(() => import("./schema-DvHFW8_g.js"), __vite__mapDeps([20,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url)
			}) : ["./meta", "./browser/orchestrator"],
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
