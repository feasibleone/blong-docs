const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./subjectObjectComponent-Dh5bTMU1.js","./rolldown-runtime-DpEnGzO4.js","./preload-helper-Dd0jen5G.js","./react-dBA6YJJt.js","./jsx-runtime-WLy6qMFy.js","./portalConfig-BKE9jbZ0.js","./blong-mock-DlQH8qC3.js","./iframe-BhojQQah.js","./browser-BFI3d8P5.js","./App-Bb5aONzz.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-DlU9fI1p.css"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { Ct as orchestrator, yt as init_types } from "./iframe-BhojQQah.js";
// ../../core/blong-browser/orchestrator/portal.ts
var portal_default;
function init_portal() {
	return (init_portal = __esmMin((() => {
		init_types();
		init_preload_helper();
		portal_default = orchestrator(() => ({
			extends: "orchestrator.dispatch",
			activation: { default: {
				namespace: [
					"portal",
					"component",
					"action"
				],
				imports: [
					/\.model$/,
					/\.component$/,
					/\.portal$/,
					/\.action?$/
				]
			} },
			async createHandlers({ handlers, layerApi, kind }) {
				if (kind === "model" && globalThis.window) {
					const { default: component } = await __vitePreload(async () => {
						const { default: component } = await import("./subjectObjectComponent-Dh5bTMU1.js");
						return { default: component };
					}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]), import.meta.url);
					const context = (this.config ??= {}).context ??= {};
					context.models ??= {};
					const models = await Promise.all(Object.values(handlers).map((model) => model()));
					for (const model of models) {
						if (!model?.subject || !model?.object) continue;
						context.models[`${model.subject}.${model.object}`] = model;
					}
					return await component.apply(this, [Object.values(context.models), layerApi]);
				}
			}
		}));
	})))();
}
init_portal();
export { portal_default as default };
