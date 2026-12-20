const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./accessTestRun-BAyEriST.js","./rolldown-runtime-DpEnGzO4.js","./preload-helper-Dd0jen5G.js","./iframe-BhojQQah.js","./react-dBA6YJJt.js","./browser-BFI3d8P5.js","./App-Bb5aONzz.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-DlU9fI1p.css","./accessUserProfile-CzWqbs6N.js","./init-CbytnmKa.js","./testAuthorizationFlow-BEihLkRf.js","./testSessionFlow-B16EsiQa.js","./accessAccessModel-DPf-Ig0l.js","./accessAclModel-CXGDEbzo.js","./accessActionModel-BS4ckxtg.js","./accessAuditModel-BWOQlEs1.js","./accessCapabilityModel-DR3oGY_w.js","./accessFlowModel-C8MXAp7K.js","./accessPolicyModel-DzNa-EIj.js","./accessRoleModel-B13QlPiu.js","./accessSessionModel-BxkSWnjb.js","./accessUserModel-C9fUkhBo.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { wt as realm, yt as init_types } from "./iframe-BhojQQah.js";
// ../../realm/blong-access/browser.ts
var browser_default;
function init_browser() {
	return (init_browser = __esmMin((() => {
		init_types();
		init_preload_helper();
		browser_default = realm(() => ({
			url: import.meta.url,
			children: globalThis.window ? /* #__PURE__ */ Object.assign({
				"./browser/orchestrator/component/accessTestRun.ts": () => __vitePreload(() => import("./accessTestRun-BAyEriST.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./browser/orchestrator/component/accessUserProfile.ts": () => __vitePreload(() => import("./accessUserProfile-CzWqbs6N.js"), __vite__mapDeps([14,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./browser/orchestrator/subject/init.ts": () => __vitePreload(() => import("./init-CbytnmKa.js"), __vite__mapDeps([15,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./browser/test/test/testAuthorizationFlow.ts": () => __vitePreload(() => import("./testAuthorizationFlow-BEihLkRf.js"), __vite__mapDeps([16,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./browser/test/test/testSessionFlow.ts": () => __vitePreload(() => import("./testSessionFlow-B16EsiQa.js"), __vite__mapDeps([17,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessAccessModel.ts": () => __vitePreload(() => import("./accessAccessModel-DPf-Ig0l.js"), __vite__mapDeps([18,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessAclModel.ts": () => __vitePreload(() => import("./accessAclModel-CXGDEbzo.js"), __vite__mapDeps([19,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessActionModel.ts": () => __vitePreload(() => import("./accessActionModel-BS4ckxtg.js"), __vite__mapDeps([20,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessAuditModel.ts": () => __vitePreload(() => import("./accessAuditModel-BWOQlEs1.js"), __vite__mapDeps([21,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessCapabilityModel.ts": () => __vitePreload(() => import("./accessCapabilityModel-DR3oGY_w.js"), __vite__mapDeps([22,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessFlowModel.ts": () => __vitePreload(() => import("./accessFlowModel-C8MXAp7K.js"), __vite__mapDeps([23,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessPolicyModel.ts": () => __vitePreload(() => import("./accessPolicyModel-DzNa-EIj.js"), __vite__mapDeps([24,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessRoleModel.ts": () => __vitePreload(() => import("./accessRoleModel-B13QlPiu.js"), __vite__mapDeps([25,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessSessionModel.ts": () => __vitePreload(() => import("./accessSessionModel-BxkSWnjb.js"), __vite__mapDeps([26,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./meta/model/accessUserModel.ts": () => __vitePreload(() => import("./accessUserModel-C9fUkhBo.js"), __vite__mapDeps([27,1,3,2,4,5,6,7,8,9,10,11,12,13]), import.meta.url)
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
