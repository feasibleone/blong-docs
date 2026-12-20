import { n as __esmMin, r as __exportAll } from "./rolldown-runtime-DpEnGzO4.js";
import { St as model, yt as init_types } from "./iframe-BhojQQah.js";
// ../../core/blong-realm/meta/model/blongDocModel.ts
var blongDocModel_exports = /* @__PURE__ */ __exportAll({ default: () => blongDocModel_default });
var blongDocModel_default;
function init_blongDocModel() {
	return (init_blongDocModel = __esmMin((() => {
		init_types();
		blongDocModel_default = model(() => async function blongDocModel() {
			return {
				subject: "blong",
				object: "doc",
				objectTitle: "API docs",
				subjectTitle: "Observe",
				menu: {
					title: "API docs",
					icon: "pi pi-book"
				},
				keyField: "docId",
				nameField: "docName",
				browser: {
					title: "API docs",
					icon: "pi pi-book",
					detail: false,
					permission: {
						browse: "blong.doc.find",
						add: "blong.doc.find",
						edit: "blong.doc.find",
						delete: "blong.doc.find"
					},
					toolbar: []
				},
				schema: { properties: { doc: {
					properties: {
						docName: {
							title: "Namespace",
							filter: true,
							sort: true,
							widget: { type: "text" }
						},
						docRealm: { title: "Realm" },
						docDeployment: { title: "Deployment" },
						docVersion: { title: "Realm version" },
						docUrl: {
							title: "API docs",
							widget: {
								type: "link",
								label: "Open API docs"
							}
						}
					},
					widget: {
						type: "table",
						view: "grid",
						columns: [
							"docName",
							"docRealm",
							"docDeployment",
							"docVersion",
							"docUrl"
						]
					}
				} } }
			};
		});
	})))();
}
export { blongDocModel_exports as n, init_blongDocModel as r, blongDocModel_default as t };
