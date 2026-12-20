import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { St as model, yt as init_types } from "./iframe-BhojQQah.js";
// ../../realm/blong-kustomize/meta/model/kustomizeDeploymentModel.ts
var kustomizeDeploymentModel_default;
function init_kustomizeDeploymentModel() {
	return (init_kustomizeDeploymentModel = __esmMin((() => {
		init_types();
		kustomizeDeploymentModel_default = model(() => async function kustomizeDeploymentModel() {
			return {
				subject: "kustomize",
				object: "deployment",
				objectTitle: "Deployment",
				public: true,
				nameField: "deployment.deploymentName",
				schema: { properties: {
					deployment: {
						properties: {
							deploymentName: {
								title: "Name",
								filter: true,
								sort: true,
								readOnly: true
							},
							deploymentNamespace: {
								title: "Namespace",
								filter: true,
								sort: true,
								readOnly: true
							},
							deploymentStatus: {
								title: "Status",
								readOnly: true,
								widget: { options: [{
									value: "ready",
									label: "Ready"
								}, {
									value: "pending",
									label: "Pending"
								}] }
							},
							createdAt: {
								title: "Created",
								readOnly: true
							}
						},
						widget: {
							columns: [
								"deploymentName",
								"deploymentNamespace",
								"deploymentStatus",
								"createdAt"
							],
							master: { namespace: "namespaceName" }
						}
					},
					navigator: { widget: {
						listAction: "kustomize.namespace.find",
						keyField: "namespaceName",
						labelField: "namespaceName"
					} }
				} },
				cards: {
					browse: {
						label: "Deployments",
						widgets: ["deployment"]
					},
					edit: {
						label: "Deployment Details",
						widgets: [
							"deployment.deploymentName",
							"deployment.deploymentNamespace",
							"deployment.deploymentStatus",
							"deployment.createdAt"
						]
					}
				},
				browser: {
					title: "Deployments",
					icon: "pi pi-cloud",
					permission: {
						browse: "kustomize.deployment.find",
						add: "kustomize.deployment.add",
						edit: "kustomize.deployment.find",
						delete: "kustomize.deployment.remove"
					},
					toolbar: [{
						label: "Metrics",
						icon: "pi pi-chart-line",
						title: "Show the metrics of the selected deployment",
						permission: "kustomize.deployment.find",
						enabled: "current",
						method: "component/kustomize.metrics",
						params: "${current}"
					}]
				}
			};
		});
	})))();
}
init_kustomizeDeploymentModel();
export { kustomizeDeploymentModel_default as default };
