const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./subjectObjectComponent-Bt5jm-yQ.js","./rolldown-runtime-DpEnGzO4.js","./preload-helper-Dd0jen5G.js","./react-dBA6YJJt.js","./jsx-runtime-WLy6qMFy.js","./portalConfig-BKE9jbZ0.js"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { ht as init_types, yt as orchestrator } from "./iframe-DKTLrMeX.js";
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
						const { default: component } = await import("./subjectObjectComponent-Bt5jm-yQ.js");
						return { default: component };
					}, __vite__mapDeps([0,1,2,3,4,5]), import.meta.url);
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
