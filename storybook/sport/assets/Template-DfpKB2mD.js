import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { t as require_react } from "./react-dBA6YJJt.js";
import { at as init_column_esm, it as Column, nt as DataTable, rt as init_datatable_esm } from "./App-BLGBzwh0.js";
import { t as require_jsx_runtime } from "./jsx-runtime-WLy6qMFy.js";
import { Fn as useText, ot as InputText, st as init_inputtext_esm } from "./shell-S5iJ_oKv.js";
import { n as init_src } from "./iframe-BE_2_xzQ.js";
import { r as useRealmRead, t as init_useRealmData } from "./useRealmData-DJHrLB9n.js";
// ../../core/blong-realm/pages/Template.tsx
function Template() {
	const templates = useRealmRead("blong.template.find");
	const [filter, setFilter] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-column gap-3",
		children: [
			templates.error !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
				className: "text-red-500",
				children: templates.error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputText, {
				"data-testid": "browse-search",
				value: filter,
				onChange: (event) => setFilter(event.target.value),
				placeholder: useText("Filter")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DataTable, {
				value: Array.isArray(templates.data) ? templates.data : [],
				loading: templates.loading,
				globalFilter: filter,
				globalFilterFields: [
					"signature",
					"service",
					"levelName"
				],
				emptyMessage: useText("Nothing learned yet"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Column, {
						field: "levelName",
						header: useText("Level")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Column, {
						field: "signature",
						header: useText("Message")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Column, {
						field: "count",
						header: useText("Seen")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Column, {
						field: "fingerprint",
						header: useText("Fingerprint")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Column, {
						field: "service",
						header: useText("Service")
					})
				]
			})
		]
	});
}
var import_react, import_jsx_runtime;
function init_Template() {
	return (init_Template = __esmMin((() => {
		init_column_esm();
		init_datatable_esm();
		init_inputtext_esm();
		import_react = require_react();
		init_src();
		init_useRealmData();
		import_jsx_runtime = require_jsx_runtime();
	})))();
}
init_Template();
export { Template };
