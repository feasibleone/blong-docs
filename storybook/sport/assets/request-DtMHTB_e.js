import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { Ct as library, R as init_browser, ot as init_lib, ut as snakeToCamel, xt as init_types, z as render } from "./iframe-BE_2_xzQ.js";
// ../../core/blong-gogo/src/codec/adapter/openapi/request.ts
var request_default;
function init_request() {
	return (init_request = __esmMin((() => {
		init_browser();
		init_types();
		init_lib();
		request_default = library(() => function request({ url, method, schemas, path, responseType }) {
			return (msg = {}) => {
				const { params = msg, body, baseUrl, headers, payload } = msg;
				const result = {
					url: baseUrl ? baseUrl + path : url,
					method,
					body,
					responseType: msg.responseType || responseType,
					headers,
					form: void 0,
					query: void 0,
					json: void 0
				};
				schemas.forEach((schema) => {
					const identifier = snakeToCamel(schema.name);
					const param = typeof params[identifier] === "undefined" ? schema.default : params[identifier];
					switch (schema.in) {
						case "header":
							if (schema.name.toLocaleLowerCase() === "content-length") return;
							result.headers ||= {};
							result.headers[schema.name] = param;
							break;
						case "query":
							result.query ||= {};
							result.query[schema.name] = param;
							break;
						case "formData":
							result.form ||= {};
							result.form[schema.name] = param;
							break;
						case "path":
							if (typeof param !== "undefined") {
								const value = render("${value}", { value: param !== null && typeof param === "object" ? JSON.stringify(param) : param });
								result.url = result.url.replaceAll(`{${schema.name}}`, () => value);
							}
							break;
						case "body": if (schema.schema?.properties || schema.schema?.additionalProperties) result.json = schema.schema.additionalProperties ? payload : Object.fromEntries(Object.entries(schema.schema.properties).map(([name, value]) => name in params && [name, typeof params[name] === "undefined" ? value.default : params[name]]).filter(Boolean));
					}
				});
				return result;
			};
		});
	})))();
}
init_request();
export { request_default as default };
