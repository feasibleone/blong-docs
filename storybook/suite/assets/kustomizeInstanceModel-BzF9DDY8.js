import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { St as model, yt as init_types } from "./iframe-BhojQQah.js";
// ../../realm/blong-kustomize/meta/model/kustomizeInstanceModel.ts
var kustomizeInstanceModel_default;
function init_kustomizeInstanceModel() {
	return (init_kustomizeInstanceModel = __esmMin((() => {
		init_types();
		kustomizeInstanceModel_default = model(() => async function kustomizeInstanceModel() {
			return {
				subject: "kustomize",
				object: "instance",
				objectTitle: "Instance",
				public: true,
				nameField: "instance.instanceName",
				schema: { properties: { instance: {
					properties: {
						instanceName: {
							title: "Name",
							filter: true,
							sort: true,
							readOnly: true
						},
						instanceNamespace: {
							title: "Namespace",
							filter: true,
							sort: true,
							readOnly: true
						},
						instancePhase: {
							title: "Phase",
							filter: true,
							sort: true,
							readOnly: true,
							widget: { options: [
								{
									value: "Pending",
									label: "Pending"
								},
								{
									value: "Progressing",
									label: "Progressing"
								},
								{
									value: "Ready",
									label: "Ready"
								},
								{
									value: "Failed",
									label: "Failed"
								},
								{
									value: "Draft",
									label: "Draft"
								}
							] }
						},
						instanceVersion: {
							title: "Version",
							filter: true,
							sort: true,
							readOnly: true
						},
						instanceObservedVersion: {
							title: "Observed",
							readOnly: true
						},
						instanceProfile: {
							title: "Profile",
							readOnly: true
						},
						instanceVolumeBackend: {
							title: "Volume",
							readOnly: true
						},
						instanceServicesNamespace: {
							title: "Services namespace",
							readOnly: true
						},
						instanceMessage: {
							title: "Message",
							readOnly: true
						},
						instanceLastResultAt: {
							title: "Last result",
							readOnly: true
						},
						createdAt: {
							title: "Created",
							readOnly: true
						}
					},
					widget: { columns: [
						"instanceName",
						"instanceNamespace",
						"instancePhase",
						"instanceVersion",
						"instanceProfile"
					] }
				} } },
				cards: {
					browse: {
						label: "Instances",
						widgets: ["instance"]
					},
					edit: {
						label: "Instance Details",
						widgets: [
							"instance.instanceName",
							"instance.instanceNamespace",
							"instance.instancePhase",
							"instance.instanceVersion",
							"instance.instanceObservedVersion",
							"instance.instanceProfile",
							"instance.instanceVolumeBackend",
							"instance.instanceServicesNamespace",
							"instance.instanceMessage",
							"instance.instanceLastResultAt",
							"instance.createdAt"
						]
					}
				},
				browser: {
					title: "Instances",
					icon: "pi pi-clone",
					permission: {
						browse: "kustomize.instance.find",
						add: "kustomize.instance.add",
						edit: "kustomize.instance.find",
						delete: "kustomize.instance.remove"
					},
					toolbar: [{
						label: "Reconcile",
						icon: "pi pi-refresh",
						permission: "kustomize.reconcile",
						confirm: "Run a reconcile pass now? Objects the plan wants and the cluster lacks are created, and changed ones are updated. Nothing is deleted.",
						method: "kustomize.reconcile.run",
						params: {
							apply: true,
							from: "cr"
						},
						refresh: true
					}]
				}
			};
		});
	})))();
}
init_kustomizeInstanceModel();
export { kustomizeInstanceModel_default as default };
