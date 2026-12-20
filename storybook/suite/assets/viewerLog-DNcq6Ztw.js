const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./logViewerPage-DPoB4Q9a.js","./rolldown-runtime-DpEnGzO4.js","./react-dBA6YJJt.js","./App-Bb5aONzz.js","./preload-helper-Dd0jen5G.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-BhojQQah.js","./browser-BFI3d8P5.js","./iframe-DlU9fI1p.css","./logViewerPage-D4801Jsg.css"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { vt as handler, yt as init_types } from "./iframe-BhojQQah.js";
// ../../realm/blong-viewer/browser/orchestrator/component/viewerLog.ts
var viewerLog_default;
function init_viewerLog() {
	return (init_viewerLog = __esmMin((() => {
		init_types();
		init_preload_helper();
		viewerLog_default = handler(() => ({ async "viewer.log"() {
			return {
				title: "Logs",
				permission: "viewer.entry.find",
				icon: "pi pi-list",
				component: async () => {
					const { LogViewerPage } = await __vitePreload(async () => {
						const { LogViewerPage } = await import("./logViewerPage-DPoB4Q9a.js");
						return { LogViewerPage };
					}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]), import.meta.url);
					return LogViewerPage;
				}
			};
		} }));
	})))();
}
init_viewerLog();
export { viewerLog_default as default };
