import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { _t as init_types, vt as library } from "./iframe-D9drTrR9.js";
// ../../core/blong-gogo/src/codec/adapter/jsonrpc/errors.ts
var errors_default;
function init_errors() {
	return (init_errors = __esmMin((() => {
		init_types();
		errors_default = library(({ lib: { error } }) => ({ errors: error({
			jsonrpcEmpty: "JSON RPC response without response and error",
			jsonrpcHttp: "JSON RPC returned HTTP error {code}"
		}) }));
	})))();
}
init_errors();
export { errors_default as default };
