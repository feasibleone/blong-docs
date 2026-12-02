const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./gatewayTestRunPage-CYsLDcp2.js","./rolldown-runtime-DpEnGzO4.js","./preload-helper-Dd0jen5G.js","./react-dBA6YJJt.js","./App-CiWOg8M7.js","./jsx-runtime-WLy6qMFy.js","./appStore-dUXbUZgf.js","./shell-h_oHnhE9.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-BW8vQCul.js","./browser-BFI3d8P5.js","./iframe-coyoMMN1.css"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { bt as init_types, yt as handler } from "./iframe-BW8vQCul.js";
// ../blong-gateway/browser/orchestrator/component/gatewayTestRun.ts
var gatewayTestRun_default;
function init_gatewayTestRun() {
	return (init_gatewayTestRun = __esmMin((() => {
		init_types();
		init_preload_helper();
		gatewayTestRun_default = handler(function gatewayTestRun() {
			return { "gateway.test.run": async () => ({
				title: "Test runs",
				icon: "pi pi-play",
				component: async () => {
					const { TestRunGatewayPage } = await __vitePreload(async () => {
						const { TestRunGatewayPage } = await import("./gatewayTestRunPage-CYsLDcp2.js");
						return { TestRunGatewayPage };
					}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url);
					return TestRunGatewayPage;
				}
			}) };
		});
	})))();
}
init_gatewayTestRun();
export { gatewayTestRun_default as default };
