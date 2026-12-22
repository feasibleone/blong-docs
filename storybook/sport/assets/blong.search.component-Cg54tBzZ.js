const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Search-CW9bQYZE.js","./rolldown-runtime-DpEnGzO4.js","./react-dBA6YJJt.js","./jsx-runtime-WLy6qMFy.js","./shell-S5iJ_oKv.js","./appStore-Cu-Ni51D.js","./react-dom-APvmjNld.js","./iframe-D9drTrR9.js","./preload-helper-Dd0jen5G.js","./App-Bk7EPQoo.js","./browserConfig-D099iGns.js","./App-BNmtWGBR.css","./iframe-kQUezJ71.css","./useRealmData-B692rczh.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { _t as init_types, gt as handler } from "./iframe-D9drTrR9.js";
// ../../core/blong-realm/component/blong.search.component.ts
var blong_search_component_default;
function init_blong_search_component() {
	return (init_blong_search_component = __esmMin((() => {
		init_types();
		init_preload_helper();
		blong_search_component_default = handler(() => ({ "blong.search.browse": async () => ({
			title: "Search",
			permission: "blong.search.find",
			component: async () => (await __vitePreload(async () => {
				const { Search } = await import("./Search-CW9bQYZE.js");
				return { Search };
			}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url)).Search
		}) }));
	})))();
}
init_blong_search_component();
export { blong_search_component_default as default };
