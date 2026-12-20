const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./kustomizeMetricsPage-BxsuWavg.js","./rolldown-runtime-DpEnGzO4.js","./react-dBA6YJJt.js","./App-Bb5aONzz.js","./preload-helper-Dd0jen5G.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-BhojQQah.js","./browser-BFI3d8P5.js","./iframe-DlU9fI1p.css","./kustomizeMetricsPage-CFeE-OKu.css"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { vt as handler, yt as init_types } from "./iframe-BhojQQah.js";
// ../../realm/blong-kustomize/browser/orchestrator/component/kustomizeMetrics.ts
var kustomizeMetrics_default;
function init_kustomizeMetrics() {
	return (init_kustomizeMetrics = __esmMin((() => {
		init_types();
		init_preload_helper();
		kustomizeMetrics_default = handler(() => ({ async "kustomize.metrics"() {
			return {
				title: "Metrics",
				permission: "kustomize.deployment.find",
				icon: "pi pi-chart-line",
				component: async () => {
					const { KustomizeMetricsPage } = await __vitePreload(async () => {
						const { KustomizeMetricsPage } = await import("./kustomizeMetricsPage-BxsuWavg.js");
						return { KustomizeMetricsPage };
					}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]), import.meta.url);
					return KustomizeMetricsPage;
				}
			};
		} }));
	})))();
}
init_kustomizeMetrics();
export { kustomizeMetrics_default as default };
