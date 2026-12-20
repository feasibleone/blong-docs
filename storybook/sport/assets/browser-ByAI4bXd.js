const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./accessTestRun-y8NqmtSb.js","./rolldown-runtime-DpEnGzO4.js","./preload-helper-Dd0jen5G.js","./iframe-BE_2_xzQ.js","./react-dBA6YJJt.js","./browser-BFI3d8P5.js","./App-BLGBzwh0.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-kQUezJ71.css","./accessUserProfile-BR2LgcmZ.js","./init-DIa3ir4H.js","./testAuthorizationFlow-BDtsT5CD.js","./testSessionFlow-BPMSFZKK.js","./accessAccessModel-F4vOSAuV.js","./accessAclModel-HCkv9wTa.js","./accessActionModel-DLTBUo83.js","./accessAuditModel-DEdJf0E5.js","./accessCapabilityModel-D3Vb9KQ_.js","./accessFlowModel-Gh35CH4G.js","./accessPolicyModel-CVpHLMIt.js","./accessRoleModel-DeUfED_k.js","./accessSessionModel-CONhAdS2.js","./accessUserModel-CbQQIZWH.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { Et as realm, xt as init_types } from "./iframe-BE_2_xzQ.js";
// ../blong-access/browser.ts
var browser_default;
function init_browser() {
	return (init_browser = __esmMin((() => {
		init_types();
		init_preload_helper();
		browser_default = realm(() => ({
			url: import.meta.url,
			children: globalThis.window ? /* #__PURE__ */ Object.assign({
				"./browser/orchestrator/component/accessTestRun.ts": () => __vitePreload(() => import("./accessTestRun-y8NqmtSb.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./browser/orchestrator/component/accessUserProfile.ts": () => __vitePreload(() => import("./accessUserProfile-BR2LgcmZ.js"), __vite__mapDeps([14,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./browser/orchestrator/subject/init.ts": () => __vitePreload(() => import("./init-DIa3ir4H.js"), __vite__mapDeps([15,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./browser/test/test/testAuthorizationFlow.ts": () => __vitePreload(() => import("./testAuthorizationFlow-BDtsT5CD.js"), __vite__mapDeps([16,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./browser/test/test/testSessionFlow.ts": () => __vitePreload(() => import("./testSessionFlow-BPMSFZKK.js"), __vite__mapDeps([17,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessAccessModel.ts": () => __vitePreload(() => import("./accessAccessModel-F4vOSAuV.js"), __vite__mapDeps([18,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessAclModel.ts": () => __vitePreload(() => import("./accessAclModel-HCkv9wTa.js"), __vite__mapDeps([19,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessActionModel.ts": () => __vitePreload(() => import("./accessActionModel-DLTBUo83.js"), __vite__mapDeps([20,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessAuditModel.ts": () => __vitePreload(() => import("./accessAuditModel-DEdJf0E5.js"), __vite__mapDeps([21,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessCapabilityModel.ts": () => __vitePreload(() => import("./accessCapabilityModel-D3Vb9KQ_.js"), __vite__mapDeps([22,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessFlowModel.ts": () => __vitePreload(() => import("./accessFlowModel-Gh35CH4G.js"), __vite__mapDeps([23,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessPolicyModel.ts": () => __vitePreload(() => import("./accessPolicyModel-CVpHLMIt.js"), __vite__mapDeps([24,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessRoleModel.ts": () => __vitePreload(() => import("./accessRoleModel-DeUfED_k.js"), __vite__mapDeps([25,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessSessionModel.ts": () => __vitePreload(() => import("./accessSessionModel-CONhAdS2.js"), __vite__mapDeps([26,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessUserModel.ts": () => __vitePreload(() => import("./accessUserModel-CbQQIZWH.js"), __vite__mapDeps([27,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url)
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
