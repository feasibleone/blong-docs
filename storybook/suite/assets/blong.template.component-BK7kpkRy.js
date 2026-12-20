const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Template-CETM_-iB.js","./rolldown-runtime-DpEnGzO4.js","./react-dBA6YJJt.js","./App-Bb5aONzz.js","./preload-helper-Dd0jen5G.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-BhojQQah.js","./browser-BFI3d8P5.js","./iframe-DlU9fI1p.css","./useRealmData-GhSfCheu.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { vt as handler, yt as init_types } from "./iframe-BhojQQah.js";
// ../../core/blong-realm/component/blong.template.component.ts
var blong_template_component_default;
function init_blong_template_component() {
	return (init_blong_template_component = __esmMin((() => {
		init_types();
		init_preload_helper();
		blong_template_component_default = handler(() => ({ "blong.template.browse": async () => ({
			title: "Template",
			permission: "blong.template.find",
			component: async () => (await __vitePreload(async () => {
				const { Template } = await import("./Template-CETM_-iB.js");
				return { Template };
			}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]), import.meta.url)).Template
		}) }));
	})))();
}
init_blong_template_component();
export { blong_template_component_default as default };
