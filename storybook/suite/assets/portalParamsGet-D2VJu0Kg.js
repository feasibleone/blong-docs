const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./appStore-Cu-Ni51D.js","./rolldown-runtime-DpEnGzO4.js","./react-dBA6YJJt.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { vt as handler, yt as init_types } from "./iframe-BhojQQah.js";
// ../../core/blong-browser/orchestrator/portal/portalParamsGet.ts
var portalParamsGet_default;
function init_portalParamsGet() {
	return (init_portalParamsGet = __esmMin((() => {
		init_types();
		init_preload_helper();
		portalParamsGet_default = handler(() => async function portalParamsGet() {
			const { useAppStore } = await __vitePreload(async () => {
				const { useAppStore } = await import("./appStore-Cu-Ni51D.js").then((n) => (n.n(), n.t));
				return { useAppStore };
			}, __vite__mapDeps([0,1,2]), import.meta.url);
			const state = useAppStore.getState();
			return {
				activeTabId: state.activeTabId,
				tabs: state.tabs
			};
		});
	})))();
}
init_portalParamsGet();
export { portalParamsGet_default as default };
