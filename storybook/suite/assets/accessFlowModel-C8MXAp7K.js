import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { St as model, yt as init_types } from "./iframe-BhojQQah.js";
// ../../realm/blong-access/meta/model/accessFlowModel.ts
var accessFlowModel_default;
function init_accessFlowModel() {
	return (init_accessFlowModel = __esmMin((() => {
		init_types();
		accessFlowModel_default = model(() => async function accessFlowModel() {
			return {
				subject: "access",
				object: "flow",
				objectTitle: "Flow",
				public: true,
				nameField: "flow.flowName",
				schema: { properties: { flow: {
					properties: {
						flowName: {
							title: "Name",
							filter: true,
							sort: true
						},
						flowSteps: {
							title: "Steps",
							widget: { type: "textArea" }
						},
						isActive: {
							title: "Active",
							type: "boolean"
						}
					},
					widget: { columns: [
						"flowName",
						"flowSteps",
						"isActive"
					] }
				} } },
				cards: { browse: {
					label: "Flows",
					widgets: ["flow"]
				} },
				browser: {
					title: "Authentication Flows",
					icon: "pi pi-sitemap",
					toolbar: []
				}
			};
		});
	})))();
}
init_accessFlowModel();
export { accessFlowModel_default as default };
