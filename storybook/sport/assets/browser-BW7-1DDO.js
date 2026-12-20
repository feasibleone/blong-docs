const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./errors-Clb6YUX9.js","./rolldown-runtime-DpEnGzO4.js","./iframe-BE_2_xzQ.js","./preload-helper-Dd0jen5G.js","./react-dBA6YJJt.js","./browser-BFI3d8P5.js","./App-BLGBzwh0.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-kQUezJ71.css","./receive-sHhytNWE.js","./send-bt4PThdr.js","./ready-KgIa8dEj.js","./errors-BtpAZT96.js","./load-Cfo_YiTL.js","./ready-DXHMs9mz.js","./request-DtMHTB_e.js","./testCodecMle-DnGXG8xm.js","./testLoginTokenCreate-EwXw9Mnx.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { Et as realm, xt as init_types } from "./iframe-BE_2_xzQ.js";
// ../../core/blong-gogo/src/codec/browser.ts
var browser_default;
function init_browser() {
	return (init_browser = __esmMin((() => {
		init_types();
		init_preload_helper();
		browser_default = realm((blong) => ({
			url: import.meta.url,
			validation: blong.type.Object({}),
			children: globalThis.window ? /* #__PURE__ */ Object.assign({
				"./adapter/jsonrpc/errors.ts": () => __vitePreload(() => import("./errors-Clb6YUX9.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/jsonrpc/receive.ts": () => __vitePreload(() => import("./receive-sHhytNWE.js"), __vite__mapDeps([14,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/jsonrpc/send.ts": () => __vitePreload(() => import("./send-bt4PThdr.js"), __vite__mapDeps([15,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/mle/ready.ts": () => __vitePreload(() => import("./ready-KgIa8dEj.js"), __vite__mapDeps([16,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/openapi/errors.ts": () => __vitePreload(() => import("./errors-BtpAZT96.js"), __vite__mapDeps([17,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/openapi/load.ts": () => __vitePreload(() => import("./load-Cfo_YiTL.js"), __vite__mapDeps([18,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/openapi/ready.ts": () => __vitePreload(() => import("./ready-DXHMs9mz.js"), __vite__mapDeps([19,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./adapter/openapi/request.ts": () => __vitePreload(() => import("./request-DtMHTB_e.js"), __vite__mapDeps([20,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./test/test/testCodecMle.ts": () => __vitePreload(() => import("./testCodecMle-DnGXG8xm.js"), __vite__mapDeps([21,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url),
				"./test/test/testLoginTokenCreate.ts": () => __vitePreload(() => import("./testLoginTokenCreate-EwXw9Mnx.js"), __vite__mapDeps([22,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url)
			}) : ["./adapter", "./test"],
			config: {
				default: { adapter: true },
				dev: {},
				microservice: {},
				integration: { test: true }
			}
		}));
	})))();
}
init_browser();
export { browser_default as default };
