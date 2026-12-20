const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./backend-CfrjREI6.js","./rolldown-runtime-DpEnGzO4.js","./preload-helper-Dd0jen5G.js","./iframe-BE_2_xzQ.js","./react-dBA6YJJt.js","./browser-BFI3d8P5.js","./App-BLGBzwh0.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-kQUezJ71.css","./storage-C8MFmGBV.js","./storagePermissionsGet-CdSSIBj2.js","./storagePermissionsSet-BlbFowLI.js","./storageTokenDelete-D8OjJ8X7.js","./storageTokenGet-DBMHKSb3.js","./storageTokenSet-BK5ldgzB.js","./storage-DA-Dgv2n.js","./signal-DI9is0gY.js","./authGoogleLogin-BtM6sIWj.js","./authGoogleRedirect-CFhvdIWy.js","./authLogin-DwFkT4Od.js","./authLogout-D5rz7cAF.js","./authRegister-Dk0AK-Fb.js","./authSessionGet-DurDg4t-.js","./auth-DKCMOeq1.js","./uiI18nMissing-BtPxMTzs.js","./portalConfigMerge-BOk6HOqy.js","./portalConfig-BKE9jbZ0.js","./portalDropdownList-V3xIjKay.js","./portalMenuItem-BnohITSk.js","./portalParamsGet-MKdXZB0H.js","./portalTabClose-JYGgqyPy.js","./portalTabShow-DG2vyrh7.js","./ready-N4FwK2i2.js","./portal-Bkdd91BM.js","./init-DIwQ8wFG.js","./subject-BTucZY9B.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { Et as realm, xt as init_types } from "./iframe-BE_2_xzQ.js";
// ../../core/blong-browser/browser.ts
var browser_default;
function init_browser$1() {
	return (init_browser$1 = __esmMin((() => {
		init_types();
		init_preload_helper();
		browser_default = realm((blong) => ({
			url: import.meta.url,
			validation: blong.type.Object({
				adapter: blong.type.Boolean(),
				orchestrator: blong.type.Boolean(),
				backend: blong.type.Boolean()
			}),
			children: globalThis.window ? /* #__PURE__ */ Object.assign({
				"./adapter/backend.ts": () => __vitePreload(() => import("./backend-CfrjREI6.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage/storage.ts": () => __vitePreload(() => import("./storage-C8MFmGBV.js"), __vite__mapDeps([14,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage/storagePermissionsGet.ts": () => __vitePreload(() => import("./storagePermissionsGet-CdSSIBj2.js"), __vite__mapDeps([15,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage/storagePermissionsSet.ts": () => __vitePreload(() => import("./storagePermissionsSet-BlbFowLI.js"), __vite__mapDeps([16,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage/storageTokenDelete.ts": () => __vitePreload(() => import("./storageTokenDelete-D8OjJ8X7.js"), __vite__mapDeps([17,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage/storageTokenGet.ts": () => __vitePreload(() => import("./storageTokenGet-DBMHKSb3.js"), __vite__mapDeps([18,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage/storageTokenSet.ts": () => __vitePreload(() => import("./storageTokenSet-BK5ldgzB.js"), __vite__mapDeps([19,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage.ts": () => __vitePreload(() => import("./storage-DA-Dgv2n.js"), __vite__mapDeps([20,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./lukaot/signal.ts": () => __vitePreload(() => import("./signal-DI9is0gY.js"), __vite__mapDeps([21,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth/authGoogleLogin.ts": () => __vitePreload(() => import("./authGoogleLogin-BtM6sIWj.js"), __vite__mapDeps([22,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth/authGoogleRedirect.ts": () => __vitePreload(() => import("./authGoogleRedirect-CFhvdIWy.js"), __vite__mapDeps([23,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth/authLogin.ts": () => __vitePreload(() => import("./authLogin-DwFkT4Od.js"), __vite__mapDeps([24,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth/authLogout.ts": () => __vitePreload(() => import("./authLogout-D5rz7cAF.js"), __vite__mapDeps([25,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth/authRegister.ts": () => __vitePreload(() => import("./authRegister-Dk0AK-Fb.js"), __vite__mapDeps([26,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth/authSessionGet.ts": () => __vitePreload(() => import("./authSessionGet-DurDg4t-.js"), __vite__mapDeps([27,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth.ts": () => __vitePreload(() => import("./auth-DKCMOeq1.js"), __vite__mapDeps([28,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/component/uiI18nMissing.ts": () => __vitePreload(() => import("./uiI18nMissing-BtPxMTzs.js"), __vite__mapDeps([29,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/portal/portalConfigMerge.ts": () => __vitePreload(() => import("./portalConfigMerge-BOk6HOqy.js"), __vite__mapDeps([30,1,3,2,4,5,6,7,8,9,10,11,12,13,31]), import.meta.url),
				"./orchestrator/portal/portalDropdownList.ts": () => __vitePreload(() => import("./portalDropdownList-V3xIjKay.js"), __vite__mapDeps([32,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/portal/portalMenuItem.ts": () => __vitePreload(() => import("./portalMenuItem-BnohITSk.js"), __vite__mapDeps([33,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/portal/portalParamsGet.ts": () => __vitePreload(() => import("./portalParamsGet-MKdXZB0H.js"), __vite__mapDeps([34,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/portal/portalTabClose.ts": () => __vitePreload(() => import("./portalTabClose-JYGgqyPy.js"), __vite__mapDeps([35,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/portal/portalTabShow.ts": () => __vitePreload(() => import("./portalTabShow-DG2vyrh7.js"), __vite__mapDeps([36,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/portal/ready.ts": () => __vitePreload(() => import("./ready-N4FwK2i2.js"), __vite__mapDeps([37,1,2,9,3,4,5,6,7,8,10,11,12,13]), import.meta.url),
				"./orchestrator/portal.ts": () => __vitePreload(() => import("./portal-Bkdd91BM.js"), __vite__mapDeps([38,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/subject/init.ts": () => __vitePreload(() => import("./init-DIwQ8wFG.js"), __vite__mapDeps([39,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/subject.ts": () => __vitePreload(() => import("./subject-BTucZY9B.js"), __vite__mapDeps([40,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url)
			}) : [
				"./adapter",
				"./lukaot",
				"./orchestrator"
			],
			config: { default: {
				orchestrator: true,
				backend: true,
				adapter: true
			} }
		}));
	})))();
}
init_browser$1();
export { browser_default as default };
