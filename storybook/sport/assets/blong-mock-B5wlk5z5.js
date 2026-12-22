import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { rt as init_lukaot$1, ut as contribute } from "./iframe-D9drTrR9.js";
import { o as withDefaults, t as init_model } from "./model-B8r5TApx.js";
// ../../core/blong-mock/defaults.ts
function init_defaults() {
	return (init_defaults = __esmMin((() => {
		init_model();
	})))();
}
function init_lukaot() {
	return (init_lukaot = __esmMin((() => {
		init_lukaot$1();
		contribute({ log: {
			/** A mock answered one call, with the request it was handed. */
			mockCallAnswered: {
				level: "debug",
				message: "mock answered {predicate}"
			},
			/** A subject's mock surface was generated from the fixture data. */
			mockSurfaceGenerated: {
				level: "debug",
				message: "generated the mock surface of {subject}"
			}
		} });
	})))();
}
// ../../core/blong-mock/validation.ts
function init_validation() {
	return (init_validation = __esmMin((() => {
		init_model();
	})))();
}
// ../../core/blong-mock/index.ts
async function mock(models, blong) {
	this.config.context ||= {};
	this.config.context.fixtureData ||= {};
	this.config.context.subjectObject ||= {};
	const fixtureData = this.config.context.fixtureData;
	const subjectObject = this.config.context.subjectObject;
	const mocks = {};
	const fixture = async (name) => {
		const subject = name.split(".")[0];
		if (!fixtureData[subject]) {
			fixtureData[subject] ||= {};
			Object.assign(fixtureData[subject], await blong.handler[`${subject}Fixture`]({}, {}));
		}
		return fixtureData[subject][name] ?? [];
	};
	for (const rawModel of models) {
		const model = withDefaults(rawModel);
		const { subject, object, keyField } = model;
		subjectObject[subject] ||= {};
		subjectObject[subject][object] = model;
		async function get({ [keyField]: id, ...rest }) {
			this.signal?.mockCallAnswered?.({
				predicate: `${subject}.${object}.get`,
				[keyField]: id,
				...rest
			});
			return structuredClone({ [object]: (await fixture(`${subject}.${object}`)).find((item) => item[keyField] === id) || null });
		}
		Object.assign(mocks, {
			subjectObjectSchema() {
				this.signal?.mockCallAnswered?.({
					predicate: "subject.object.schema",
					subject,
					object
				});
				return {};
			},
			async [`${subject}.${object}.find`]({ paging: { pageNumber, pageSize } = {
				pageNumber: 1,
				pageSize: 10
			}, paging, orderBy, search, ...params }) {
				this.signal?.mockCallAnswered?.({
					predicate: `${subject}.${object}.find`,
					paging,
					orderBy,
					search,
					...params
				});
				return structuredClone(await fixture(`${subject}.${object}`)).filter((item) => {
					for (const [key, value] of Object.entries(params)) if (typeof value === "string" && typeof item[key] === "string") {
						if (!String(item[key]).toLowerCase().includes(value.toLowerCase())) return false;
					} else if (item[key] !== value) return false;
					if (search) {
						if (!Object.values(item).some((val) => String(val).toLowerCase().includes(search.toLowerCase()))) return false;
					}
					return true;
				}).sort((a, b) => {
					if (!orderBy) return 0;
					for (const order of orderBy) {
						const field = typeof order === "string" ? order : order.field;
						const dir = typeof order === "string" ? "ASC" : order.dir;
						if (typeof a[field] === "number" && typeof b[field] === "number") {
							if (a[field] < b[field]) return dir === "ASC" ? -1 : 1;
							if (a[field] > b[field]) return dir === "ASC" ? 1 : -1;
						} else {
							const aStr = String(a[field]).toLowerCase();
							const bStr = String(b[field]).toLowerCase();
							if (aStr < bStr) return dir === "ASC" ? -1 : 1;
							if (aStr > bStr) return dir === "ASC" ? 1 : -1;
						}
					}
					return 0;
				}).slice((pageNumber - 1) * pageSize, pageNumber * pageSize);
			},
			[`${subject}.${object}.get`]: get,
			async [`${subject}.${object}.remove`]({ [keyField]: id, ...rest }) {
				this.signal?.mockCallAnswered?.({
					predicate: `${subject}.${object}.remove`,
					[keyField]: id,
					...rest
				});
				const items = await fixture(`${subject}.${object}`);
				const index = items.findIndex((item) => item[keyField] === id);
				if (index !== -1) {
					items.splice(index, 1);
					return { success: true };
				} else return {
					success: false,
					message: "Item not found"
				};
			},
			async [`${subject}.${object}.report`]({ paging: { pageNumber, pageSize } = {
				pageNumber: 1,
				pageSize: 25
			}, paging, orderBy, search, ...filterParams }) {
				this.signal?.mockCallAnswered?.({
					predicate: `${subject}.${object}.report`,
					paging,
					orderBy,
					search,
					...filterParams
				});
				const allRows = await fixture(`${subject}.${object}`);
				let result = structuredClone(allRows);
				for (const [key, value] of Object.entries(filterParams)) if (value !== void 0 && value !== null && value !== "") result = result.filter((item) => String(item[key] ?? "").toLowerCase().includes(String(value).toLowerCase()));
				if (search) {
					const s = String(search).toLowerCase();
					result = result.filter((item) => Object.values(item).some((v) => String(v ?? "").toLowerCase().includes(s)));
				}
				if (orderBy?.length) result = result.sort((a, b) => {
					for (const order of orderBy) {
						const field = typeof order === "string" ? order : order.field;
						const dir = typeof order === "string" ? "ASC" : order.dir ?? "ASC";
						const av = a[field];
						const bv = b[field];
						if (av === bv) continue;
						if (typeof av === "number" && typeof bv === "number") return dir === "ASC" ? av - bv : bv - av;
						const cmp = String(av ?? "").localeCompare(String(bv ?? ""));
						return dir === "ASC" ? cmp : -cmp;
					}
					return 0;
				});
				const recordsTotal = result.length;
				return {
					items: result.slice((pageNumber - 1) * pageSize, pageNumber * pageSize),
					pagination: { recordsTotal }
				};
			},
			async [`${subject}.${object}.edit`]({ [object]: { [keyField]: id, ...data }, ...rest }) {
				this.signal?.mockCallAnswered?.({
					predicate: `${subject}.${object}.edit`,
					[object]: {
						[keyField]: id,
						...data
					},
					...rest
				});
				const items = await fixture(`${subject}.${object}`);
				const index = items.findIndex((item) => item[keyField] === id);
				if (index !== -1) {
					items[index] = {
						...items[index],
						...data
					};
					return get.apply(this, [{ [keyField]: id }]);
				} else return {
					success: false,
					message: "Item not found"
				};
			},
			async [`${subject}.${object}.add`]({ [object]: data, ...rest }) {
				this.signal?.mockCallAnswered?.({
					predicate: `${subject}.${object}.add`,
					[object]: data,
					...rest
				});
				const items = await fixture(`${subject}.${object}`);
				data[keyField] = Math.max(0, ...items.map((item) => Number(item[keyField]) || 0)) + 1;
				items.push(data);
				return get.apply(this, [{ [keyField]: data[keyField] }]);
			}
		});
		mocks[`${subject}.dropdown.list`] ||= async () => {
			const result = {};
			this.signal?.mockSurfaceGenerated?.({ subject });
			for (const object of Object.keys(subjectObject[subject] ?? {})) {
				const model = subjectObject[subject][object];
				const { nameField, keyField } = withDefaults(model);
				const fixtureData = await fixture(`${subject}.${object}`);
				const name = `${subject}.${object}`;
				result[name] = fixtureData.map(({ [keyField]: value, [nameField.split(".").pop()]: label }) => ({
					value,
					label
				}));
			}
			this.signal?.mockCallAnswered?.({
				predicate: `${subject}.dropdown.list`,
				...result
			});
			return result;
		};
	}
	this.signal?.mockSurfaceGenerated?.({
		subject: Object.keys(subjectObject).join(", ") || "none",
		mocks: Object.keys(mocks).length
	});
	return mocks;
}
function init_blong_mock() {
	return (init_blong_mock = __esmMin((() => {
		init_defaults();
		init_lukaot();
		init_validation();
	})))();
}
init_blong_mock();
export { mock };
