import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { ht as init_types, vt as model } from "./iframe-DKTLrMeX.js";
// ../../realm/blong-kustomize/meta/model/kustomizeNamespaceModel.ts
var kustomizeNamespaceModel_default;
function init_kustomizeNamespaceModel() {
	return (init_kustomizeNamespaceModel = __esmMin((() => {
		init_types();
		kustomizeNamespaceModel_default = model(() => async function kustomizeNamespaceModel() {
			return {
				subject: "kustomize",
				object: "namespace",
				objectTitle: "Namespace",
				pages: "none",
				keyField: "namespaceName",
				nameField: "namespace.namespaceName",
				schema: { properties: { namespace: { properties: { namespaceName: { title: "Name" } } } } }
			};
		});
	})))();
}
init_kustomizeNamespaceModel();
export { kustomizeNamespaceModel_default as default };
