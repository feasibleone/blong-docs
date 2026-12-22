const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./blong-mock-B5wlk5z5.js","./rolldown-runtime-DpEnGzO4.js","./iframe-D9drTrR9.js","./preload-helper-Dd0jen5G.js","./react-dBA6YJJt.js","./App-Bk7EPQoo.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-kQUezJ71.css","./model-B8r5TApx.js","./blobMock-DtLR_MJg.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
// ../../core/blong-browser/src/storybookMock.ts
async function storybookMock(adapter, handlers, layerApi) {
	const { mock } = await __vitePreload(async () => {
		const { mock } = await import("./blong-mock-B5wlk5z5.js");
		return { mock };
	}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]), import.meta.url);
	const models = await Promise.all(Object.values(handlers).map((model) => model()));
	const generated = await mock.apply(adapter, [models, layerApi]);
	const { blobMockHandlers } = await __vitePreload(async () => {
		const { blobMockHandlers } = await import("./blobMock-DtLR_MJg.js");
		return { blobMockHandlers };
	}, __vite__mapDeps([14,1]), import.meta.url);
	return {
		...generated,
		...blobMockHandlers()
	};
}
function init_storybookMock() {
	return (init_storybookMock = __esmMin((() => {
		init_preload_helper();
	})))();
}
init_storybookMock();
export { storybookMock };
