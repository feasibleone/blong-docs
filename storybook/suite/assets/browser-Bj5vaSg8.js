const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./backend-BIyo2V0l.js","./rolldown-runtime-DpEnGzO4.js","./preload-helper-Dd0jen5G.js","./iframe-BhojQQah.js","./react-dBA6YJJt.js","./browser-BFI3d8P5.js","./App-Bb5aONzz.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-DlU9fI1p.css","./storage-BMnmv59L.js","./storagePermissionsGet-CVTKC7IS.js","./storagePermissionsSet-65fCzLGE.js","./storageTokenDelete-D7ybXiTM.js","./storageTokenGet-B8gVUcxs.js","./storageTokenSet-Dmwl-9_C.js","./storage-BXj4IoQv.js","./signal-KC6T90nL.js","./authGoogleLogin-CW-G-cAK.js","./authGoogleRedirect-3-lemzzT.js","./authLogin-BQ08drov.js","./authLogout-ANDs4zW6.js","./authRegister-BCR444Zo.js","./authSessionGet-CeChSGl5.js","./auth-DSlXPGu6.js","./uiI18nMissing-CuMTizL7.js","./portalConfigMerge-DO8USr9y.js","./portalConfig-BKE9jbZ0.js","./portalDropdownList-Cu6tD0eh.js","./portalMenuItem-h9pppVjQ.js","./portalParamsGet-D2VJu0Kg.js","./portalTabClose-DgXoQ2Aw.js","./portalTabShow-BRqMu6jK.js","./ready-B57pdzOG.js","./portal-CxIUDCHY.js","./init-dfmbEjGt.js","./subject-CuvbtXs7.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { wt as realm, yt as init_types } from "./iframe-BhojQQah.js";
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
				"./adapter/backend.ts": () => __vitePreload(() => import("./backend-BIyo2V0l.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage/storage.ts": () => __vitePreload(() => import("./storage-BMnmv59L.js"), __vite__mapDeps([14,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage/storagePermissionsGet.ts": () => __vitePreload(() => import("./storagePermissionsGet-CVTKC7IS.js"), __vite__mapDeps([15,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage/storagePermissionsSet.ts": () => __vitePreload(() => import("./storagePermissionsSet-65fCzLGE.js"), __vite__mapDeps([16,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage/storageTokenDelete.ts": () => __vitePreload(() => import("./storageTokenDelete-D7ybXiTM.js"), __vite__mapDeps([17,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage/storageTokenGet.ts": () => __vitePreload(() => import("./storageTokenGet-B8gVUcxs.js"), __vite__mapDeps([18,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage/storageTokenSet.ts": () => __vitePreload(() => import("./storageTokenSet-Dmwl-9_C.js"), __vite__mapDeps([19,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/storage.ts": () => __vitePreload(() => import("./storage-BXj4IoQv.js"), __vite__mapDeps([20,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./lukaot/signal.ts": () => __vitePreload(() => import("./signal-KC6T90nL.js"), __vite__mapDeps([21,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth/authGoogleLogin.ts": () => __vitePreload(() => import("./authGoogleLogin-CW-G-cAK.js"), __vite__mapDeps([22,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth/authGoogleRedirect.ts": () => __vitePreload(() => import("./authGoogleRedirect-3-lemzzT.js"), __vite__mapDeps([23,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth/authLogin.ts": () => __vitePreload(() => import("./authLogin-BQ08drov.js"), __vite__mapDeps([24,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth/authLogout.ts": () => __vitePreload(() => import("./authLogout-ANDs4zW6.js"), __vite__mapDeps([25,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth/authRegister.ts": () => __vitePreload(() => import("./authRegister-BCR444Zo.js"), __vite__mapDeps([26,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth/authSessionGet.ts": () => __vitePreload(() => import("./authSessionGet-CeChSGl5.js"), __vite__mapDeps([27,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/auth.ts": () => __vitePreload(() => import("./auth-DSlXPGu6.js"), __vite__mapDeps([28,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/component/uiI18nMissing.ts": () => __vitePreload(() => import("./uiI18nMissing-CuMTizL7.js"), __vite__mapDeps([29,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/portal/portalConfigMerge.ts": () => __vitePreload(() => import("./portalConfigMerge-DO8USr9y.js"), __vite__mapDeps([30,1,3,2,4,5,6,7,8,9,10,11,12,13,31]), import.meta.url),
				"./orchestrator/portal/portalDropdownList.ts": () => __vitePreload(() => import("./portalDropdownList-Cu6tD0eh.js"), __vite__mapDeps([32,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/portal/portalMenuItem.ts": () => __vitePreload(() => import("./portalMenuItem-h9pppVjQ.js"), __vite__mapDeps([33,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/portal/portalParamsGet.ts": () => __vitePreload(() => import("./portalParamsGet-D2VJu0Kg.js"), __vite__mapDeps([34,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/portal/portalTabClose.ts": () => __vitePreload(() => import("./portalTabClose-DgXoQ2Aw.js"), __vite__mapDeps([35,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/portal/portalTabShow.ts": () => __vitePreload(() => import("./portalTabShow-BRqMu6jK.js"), __vite__mapDeps([36,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/portal/ready.ts": () => __vitePreload(() => import("./ready-B57pdzOG.js"), __vite__mapDeps([37,1,2,9,3,4,5,6,7,8,10,11,12,13]), import.meta.url),
				"./orchestrator/portal.ts": () => __vitePreload(() => import("./portal-CxIUDCHY.js"), __vite__mapDeps([38,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/subject/init.ts": () => __vitePreload(() => import("./init-dfmbEjGt.js"), __vite__mapDeps([39,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./orchestrator/subject.ts": () => __vitePreload(() => import("./subject-CuvbtXs7.js"), __vite__mapDeps([40,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url)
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
