import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { wt as model, xt as init_types } from "./iframe-BE_2_xzQ.js";
// ../blong-core/meta/model/coreConfigModel.ts
var coreConfigModel_default;
function init_coreConfigModel() {
	return (init_coreConfigModel = __esmMin((() => {
		init_types();
		coreConfigModel_default = model(() => async function coreConfigModel() {
			return {
				subject: "core",
				object: "config",
				objectTitle: "Configuration",
				pages: "single",
				menu: {
					group: "Setup",
					title: "Configuration",
					icon: "pi pi-cog"
				},
				browser: {
					title: "Configuration",
					icon: "pi pi-cog",
					permission: {
						browse: "core.config.get",
						add: "core.config.edit",
						edit: "core.config.edit",
						delete: "core.config.edit"
					}
				},
				schema: { properties: { core: {
					title: "Core",
					properties: {}
				} } },
				cards: {},
				layouts: { edit: {
					orientation: "left",
					items: [{
						id: "core",
						label: "Core",
						widgets: []
					}]
				} }
			};
		});
	})))();
}
init_coreConfigModel();
export { coreConfigModel_default as default };
