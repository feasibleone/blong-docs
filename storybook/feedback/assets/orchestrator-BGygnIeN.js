const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./dispatch-LTikaF7m.js","./rolldown-runtime-DpEnGzO4.js","./iframe-CITFr7YJ.js","./preload-helper-Dd0jen5G.js","./react-dBA6YJJt.js","./App-BVz4QsKG.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-C10s7B64.css","./openapi-eopswt7y.js","./schedule-Djz-tCT7.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { lt as init_types, mt as realm } from "./iframe-CITFr7YJ.js";
// ../../core/blong-gogo/src/orchestrator/index.ts
var orchestrator_default;
function init_orchestrator() {
	return (init_orchestrator = __esmMin((() => {
		init_types();
		init_preload_helper();
		orchestrator_default = realm((blong) => ({
			url: import.meta.url,
			validation: blong.type.Object({
				openapi: blong.type.Boolean(),
				dispatch: blong.type.Boolean(),
				schedule: blong.type.Boolean(),
				common: blong.type.Boolean()
			}),
			children: globalThis.window ? /* #__PURE__ */ Object.assign({
				"./common/dispatch.ts": () => __vitePreload(() => import("./dispatch-LTikaF7m.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url),
				"./common/openapi.ts": () => __vitePreload(() => import("./openapi-eopswt7y.js"), __vite__mapDeps([13,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url),
				"./common/schedule.ts": () => __vitePreload(() => import("./schedule-Djz-tCT7.js"), __vite__mapDeps([14,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url)
			}) : ["./common"],
			config: { default: {
				openapi: false,
				dispatch: false,
				schedule: false,
				common: true
			} }
		}));
	})))();
}
init_orchestrator();
export { orchestrator_default as default };
