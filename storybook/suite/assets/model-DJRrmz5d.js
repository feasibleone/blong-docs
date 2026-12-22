import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { At as Optional, Et as Unknown, Mt as _Array_, Ot as _Object_, St as Union, wt as String, xt as init_build } from "./iframe-DKTLrMeX.js";
// ../../core/blong-fn/model/defaults.ts
/** Deeply merges `source` into `target` in place, including symbol keys. */
function mergeWithSymbols(target, source) {
	if (source == null) return target;
	const dest = target || {};
	for (const key of Reflect.ownKeys(source)) {
		if (key === "__proto__" || key === "constructor" || key === "prototype") continue;
		const sourceValue = source[key];
		const targetValue = dest[key];
		const plain = (item) => item !== null && typeof item === "object" && !Array.isArray(item);
		if (plain(targetValue) && plain(sourceValue)) mergeWithSymbols(targetValue, sourceValue);
		else if (sourceValue !== void 0) dest[key] = sourceValue;
	}
	return dest;
}
/** Capitalize the first letter, skipping a leading `$` placeholder (`$object` → `$Object`). */
function capital(s) {
	return s.replace(/^(\$*)([a-z])/, (_m, pre, c) => pre + c.toUpperCase());
}
/** The column a dotted field path addresses (`sport.sportName` → `sportName`). */
function columnOf(field) {
	return field.split(".").pop();
}
/**
* Fill in a parent declaration.
*
* A self-tree (`parent: 'unit'` on the unit model) is the case where the
* navigator lists the model's own rows: the key is the record's own, the label is
* its own name, and the field that names the parent is the declared one — the
* default `parent<Object>Id`, since `<object>Id` is the record itself.
*/
function resolveParent(spec, nameField) {
	const declared = spec.parent;
	if (!declared) return void 0;
	const parent = typeof declared === "string" ? { object: declared } : declared;
	const subject = parent.subject ?? spec.subject;
	const object = parent.object ?? spec.object;
	const selfTree = subject === spec.subject && object === spec.object;
	const keyField = parent.keyField ?? `${object}Id`;
	const field = parent.field ?? (selfTree ? `parent${capital(object)}Id` : `${object}Id`);
	const labelField = parent.labelField ?? (selfTree ? columnOf(nameField) : `${object}Name`);
	const parentField = parent.parentField ?? (selfTree ? field : void 0);
	return {
		subject,
		object,
		field,
		keyField,
		labelField,
		...parentField ? { parentField } : {},
		listAction: parent.listAction ?? `${subject}.${object}.find`,
		...parent.listParams ? { listParams: parent.listParams } : {},
		master: parent.master ?? { [field]: keyField }
	};
}
/**
* The order a page is read in: its own declaration, else the name column its
* model declared, else no order at all.
*
* The fallback is the *declared* name field, never the `${object}Name` default: a
* column named after the object is a guess, and an order the table cannot resolve
* fails the whole read (`Unknown column 'applicationName' in 'order clause'`) —
* a page that cannot be read is worse than one read in an arbitrary order. A model
* that names neither is reported by `modelWarnings()` instead.
*/
function resolveSort(sort, nameColumn) {
	if (sort === false) return false;
	if (sort === void 0) return nameColumn ? {
		field: nameColumn,
		dir: "ASC"
	} : false;
	if (typeof sort === "string") return {
		field: sort,
		dir: "ASC"
	};
	const field = sort.field ?? nameColumn;
	return field ? {
		field,
		dir: sort.dir ?? "ASC"
	} : false;
}
/**
* Apply standard defaults to a partial ModelSpec.
*
* @param spec - Partial model spec provided by the realm
* @returns Fully resolved model spec with all defaults filled in
*/
function withDefaults(spec) {
	const { subject, object } = spec;
	const objectTitle = spec.objectTitle ?? capital(object);
	const keyField = spec.keyField ?? `${object}Id`;
	const nameField = spec.nameField ?? `${object}.${object}Name`;
	const nameColumn = columnOf(nameField);
	const openLayout = spec.openLayout ?? "edit";
	const parent = resolveParent(spec, nameField);
	const sort = resolveSort(spec.browser?.sort, spec.nameField === void 0 ? void 0 : nameColumn);
	const navigatorListAction = (spec.schema?.properties?.navigator?.widget)?.listAction;
	const browserNavigator = spec.browser?.navigator ?? (!!parent || !!navigatorListAction);
	/**
	* Whether the browse page carries the master-detail panel.
	*
	* Visible unless the model says otherwise: a list beside one record of it is what most pages are
	* for, and the Editor's toolbar folds the panel away for a reader who wants the table alone
	* (`@@D-1058`).
	*/
	const detail = spec.browser?.detail ?? true;
	const sortableProperties = sort && sort.field !== nameColumn ? { [sort.field]: { sort: true } } : {};
	const details = (spec.details ?? []).map((detail) => {
		const parts = detail.object.split(".");
		const relatedObject = parts[parts.length - 1];
		const subject = parts.length === 2 ? parts[0] : spec.subject;
		const modelKey = parts.length === 2 ? detail.object : `${spec.subject}.${relatedObject}`;
		const hostSchema = spec.schema?.properties?.[relatedObject];
		const hostInlineFields = Boolean(hostSchema?.items?.properties && Object.keys(hostSchema.items.properties).length > 0);
		const hasHints = Boolean(detail.foreignKey || detail.keyField || detail.presentation || detail.tab || detail.schema || detail.cards || detail.layouts || detail.object.includes("."));
		return {
			...detail,
			subject,
			relatedObject,
			modelKey,
			keyField: detail.keyField ?? `${relatedObject}Id`,
			foreignKey: detail.foreignKey ?? `${object}Id`,
			presentation: detail.presentation ?? "page",
			modelFound: false,
			modelReference: !hostInlineFields || hasHints
		};
	});
	const detailSchemaProps = {};
	const detailCards = {};
	for (const detail of details) {
		const detailKey = detail.relatedObject;
		const detailObjectTitle = capital(detailKey);
		detailSchemaProps[detailKey] = {
			type: "array",
			title: detailObjectTitle,
			widget: {
				type: "table",
				keyField: detail.keyField,
				actions: {
					allowAdd: true,
					allowEdit: true,
					allowDelete: true
				}
			},
			items: {
				type: "object",
				properties: {}
			}
		};
		const cardId = `details-${detailKey}`;
		detailCards[cardId] = {
			label: detailObjectTitle,
			widgets: [detailKey]
		};
	}
	const pageDetails = details.filter((detail) => detail.presentation !== "card");
	const editLayout = details.length > 0 ? { items: [{
		id: "edit",
		label: objectTitle,
		widgets: ["edit"]
	}, ...pageDetails.map((detail) => ({
		id: `details-${detail.relatedObject}`,
		label: capital(detail.relatedObject),
		widgets: [`details-${detail.relatedObject}`]
	}))] } : ["edit", "hidden"];
	return mergeWithSymbols({
		subject,
		subjectTitle: spec.subjectTitle ?? capital(subject),
		object,
		objectTitle,
		classifier: spec.classifier ?? false,
		menu: spec.menu ?? {},
		keyField,
		nameField,
		openLayout,
		parent,
		public: false,
		storedProcedure: spec.storedProcedure ?? false,
		pages: spec.pages ?? "all",
		details,
		schema: { properties: {
			[object]: {
				properties: {
					[keyField]: {},
					[nameColumn]: {
						title: `${objectTitle} Name`,
						filter: true,
						sort: true,
						action: `component/${subject}.${object}.open`
					},
					...sortableProperties
				},
				title: "",
				widget: {
					type: "table",
					listAction: `${subject}.${object}.find`,
					keyField,
					selectionMode: "single",
					columns: [nameColumn],
					parent: "$.selected.navigator",
					...parent ? { master: parent.master } : {},
					...sort ? { listParams: { orderBy: [{
						field: sort.field,
						dir: sort.dir
					}] } } : {},
					scrollHeight: "flex"
				}
			},
			...detailSchemaProps,
			navigator: {
				title: "",
				type: "array",
				widget: {
					type: "navigator",
					...parent ? {
						listAction: parent.listAction,
						keyField: parent.keyField,
						labelField: parent.labelField,
						...parent.parentField ? { parentField: parent.parentField } : {},
						...parent.listParams ? { listParams: parent.listParams } : {}
					} : {}
				}
			}
		} },
		cards: {
			edit: {
				label: objectTitle,
				widgets: [nameField]
			},
			hidden: {
				hidden: true,
				label: "Hidden fields",
				widgets: [`${object}.${keyField}`]
			},
			navigator: {
				label: "",
				widgets: ["navigator"]
			},
			browse: {
				label: "",
				widgets: [object]
			},
			...detail ? { detail: {
				label: "",
				readOnly: true,
				watch: `$.selected.${object}`,
				widgets: [`$.edit.${object}.${nameField.split(".").pop()}`]
			} } : {},
			...detailCards
		},
		browser: {
			title: `Browse ${objectTitle}`,
			icon: "pi pi-list",
			detail,
			permission: {
				browse: `${subject}.${object}.find`,
				add: `${subject}.${object}.add`,
				edit: `${subject}.${object}.edit`,
				delete: `${subject}.${object}.remove`
			},
			resultSet: object,
			navigator: browserNavigator,
			sort,
			toolbar: [
				{
					label: "Create",
					icon: "pi pi-plus",
					action: `component/${subject}.${object}.new`,
					permission: `${subject}.${object}.add`
				},
				{
					label: "Edit",
					icon: "pi pi-pencil",
					enabled: "current",
					method: `component/${subject}.${object}.open`,
					params: "${current}"
				},
				{
					label: "Delete",
					icon: "pi pi-trash",
					enabled: "selected",
					confirm: "Delete selected record?",
					method: `${subject}.${object}.remove`,
					refresh: true,
					params: { [keyField]: "${" + keyField + "}" }
				}
			],
			filter: {}
		},
		editor: { resultSet: object },
		report: {
			title: `${objectTitle} Report`,
			permission: `${subject}.${object}.report`
		},
		layouts: {
			edit: editLayout,
			browse: {
				type: "split",
				panels: [...browserNavigator ? [{
					size: 20,
					minSize: 10,
					cards: ["navigator"]
				}] : [], ...detail ? [{
					size: browserNavigator ? 50 : 70,
					minSize: 30,
					cards: ["browse"]
				}, {
					size: 30,
					minSize: 15,
					cards: ["detail"]
				}] : [{
					size: 100,
					minSize: 30,
					cards: ["browse"]
				}]]
			}
		},
		reports: {},
		deletion: { mode: "prompt" },
		methods: {
			find: `${subject}.${object}.find`,
			get: `${subject}.${object}.get`,
			add: `${subject}.${object}.add`,
			edit: `${subject}.${object}.edit`,
			remove: `${subject}.${object}.remove`,
			report: `${subject}.${object}.report`
		}
	}, {
		...spec,
		parent: void 0,
		details: void 0,
		browser: spec.browser ? {
			...spec.browser,
			sort: void 0
		} : void 0
	});
}
/**
* Everything a resolved model promises but does not state.
*
* Two of these are silent otherwise, and both cost the reader: a browse table is
* always paged, so a page with no order may show a row twice and lose another
* between two pages, and a navigator with nothing to list is a fifth of the page
* spent on an empty panel. The aggregator logs what comes back here once, when
* the pages are built.
*/
function modelWarnings(model) {
	const warnings = [...model.detailWarnings ?? []];
	if (model.pages === "all" && model.browser.sort === false) warnings.push(`[${model.subject}.${model.object}] browse page is paged but no sort could be determined — declare \`nameField\` or \`browser.sort\`; without an order a row may appear twice and another on no page`);
	const navigatorListAction = (model.schema.properties?.navigator?.widget)?.listAction;
	if (model.browser.navigator && !navigatorListAction) warnings.push(`[${model.subject}.${model.object}] navigator is on but nothing lists — declare \`parent\` or set \`browser.navigator: false\``);
	return warnings;
}
function init_defaults() {
	return (init_defaults = __esmMin((() => {})))();
}
// ../../core/blong-fn/model/validation.ts
function tableOf(schemas, subject, object) {
	const table = schemas?.[subject]?.[object];
	return table && typeof table === "object" && table.properties ? table : void 0;
}
function foreignTarget(table, foreignKey) {
	const foreign = table.constraints?.foreign?.[foreignKey];
	if (typeof foreign === "string") return foreign;
	if (foreign && typeof foreign === "object" && typeof foreign.references === "string") return foreign.references;
}
function requiredOf(table) {
	return Array.isArray(table.required) ? [...table.required] : [];
}
/** The branch of a nullable property that rejects null. */
function nonNullBranch(schema) {
	if (!schema) return String();
	const anyOf = schema.anyOf;
	if (Array.isArray(anyOf)) {
		const branches = anyOf.filter((branch) => branch?.type !== "null");
		if (branches.length === 1) return branches[0];
		if (branches.length > 1) return Union(branches);
	}
	return schema;
}
function objectOf(properties, required, additionalProperties) {
	return _Object_({ ...properties }, {
		required,
		additionalProperties
	});
}
function verifyDetail(model, detail, schemas) {
	if (!detail.modelReference) return void 0;
	const table = tableOf(schemas, detail.subject, detail.relatedObject);
	if (!table) return void 0;
	if (!(detail.keyField in (table.properties ?? {}))) return void 0;
	const expected = `${model.subject}.${model.object}.${model.keyField}`;
	if (foreignTarget(table, detail.foreignKey) !== expected) return void 0;
	return {
		detail,
		table
	};
}
function mainRequest(table, keyField, mode) {
	const properties = { ...table.properties ?? {} };
	const required = requiredOf(table).filter((field) => field !== keyField);
	if (mode === "add") delete properties[keyField];
	else {
		if (!(keyField in properties)) properties[keyField] = String();
		properties[keyField] = nonNullBranch(properties[keyField]);
		if (!required.includes(keyField)) required.push(keyField);
	}
	return objectOf(properties, required, true);
}
function getParams(table, keyField) {
	const keySchema = nonNullBranch((table.properties ?? {})[keyField]);
	return _Object_({ [keyField]: keySchema }, {
		required: [keyField],
		additionalProperties: true
	});
}
function relatedEnvelope({ detail, table }) {
	const properties = table.properties ?? {};
	const required = requiredOf(table);
	const keyProperty = nonNullBranch(properties[detail.keyField]);
	const addedProperties = { ...properties };
	delete addedProperties[detail.keyField];
	delete addedProperties[detail.foreignKey];
	const added = objectOf(addedProperties, required.filter((field) => field !== detail.keyField && field !== detail.foreignKey), true);
	const editedProperties = {
		...properties,
		[detail.keyField]: keyProperty
	};
	delete editedProperties[detail.foreignKey];
	const editedRequired = required.filter((field) => field !== detail.foreignKey);
	if (!editedRequired.includes(detail.keyField)) editedRequired.push(detail.keyField);
	const edited = objectOf(editedProperties, editedRequired, true);
	const deleted = _Array_(keyProperty);
	return _Object_({
		added: Optional(_Array_(added)),
		edited: Optional(_Array_(edited)),
		deleted: Optional(deleted)
	}, { additionalProperties: false });
}
function aggregateResult(object, mainTable, verified) {
	const properties = { [object]: objectOf(mainTable.properties ?? {}, requiredOf(mainTable), true) };
	for (const { detail, table } of verified) properties[detail.relatedObject] = _Array_(objectOf(table.properties ?? {}, requiredOf(table), true));
	return _Object_(properties, {
		required: [object, ...verified.map(({ detail }) => detail.relatedObject)],
		additionalProperties: true
	});
}
/**
* Build gateway validation for models with verified related details (`@@D-1334`) and the
* add/edit/get key and envelope rules (`@@D-1335`).
*/
function validation(models, schemas) {
	const validations = {};
	for (const rawModel of models) {
		const model = withDefaults(rawModel);
		const { subject, object, keyField } = model;
		const mainTable = tableOf(schemas, subject, object);
		const details = model.details ?? [];
		const verified = details.map((detail) => verifyDetail(model, detail, schemas)).filter((entry) => entry !== void 0);
		const multiCrud = Boolean(mainTable && verified.length > 0);
		const legacyDetailProps = () => Object.fromEntries(details.filter((detail) => !verified.some((entry) => entry.detail === detail)).map((detail) => [detail.object, Optional(model.schema?.properties?.[detail.object] ?? Unknown())]));
		const crudParams = () => _Object_({
			[object]: model.schema?.properties?.[object] ?? Unknown(),
			...legacyDetailProps()
		});
		const addEditParams = (mode) => {
			if (!multiCrud) return crudParams();
			return _Object_({
				[object]: mainRequest(mainTable, keyField, mode),
				...legacyDetailProps(),
				...Object.fromEntries(verified.map((entry) => [entry.detail.relatedObject, Optional(relatedEnvelope(entry))]))
			});
		};
		const result = () => multiCrud ? aggregateResult(object, mainTable, verified) : Unknown();
		Object.assign(validations, {
			[`${subject}.${object}.find`]: () => ({
				params: Unknown(),
				result: Unknown(),
				description: `Find ${object} with optional paging`
			}),
			[`${subject}.${object}.get`]: () => ({
				params: multiCrud ? getParams(mainTable, keyField) : Unknown(),
				result: result(),
				description: `Get ${object} by key`
			}),
			[`${subject}.${object}.report`]: () => ({
				params: Unknown(),
				result: Unknown(),
				description: `Get report data for ${object} with optional paging`
			}),
			[`${subject}.${object}.edit`]: () => ({
				params: addEditParams("edit"),
				result: result(),
				description: `Edit ${object} by key`
			}),
			[`${subject}.${object}.add`]: () => ({
				params: addEditParams("add"),
				result: result(),
				description: `Add new ${object}`
			}),
			[`${subject}.${object}.remove`]: () => ({
				params: Unknown(),
				result: Unknown(),
				description: `Remove ${object} by key`
			}),
			/**
			* The question a delete asks first: which records still refer to this
			* one, counted per kind. It is a route of its own so the browse page can
			* ask it without a realm handler, and it is authorized by the `remove`
			* action — whoever may delete the record may learn what a delete would
			* take with it, so no capability has to be seeded for it. `@@D-784`
			*/
			[`${subject}.${object}.scan`]: () => ({
				params: Unknown(),
				result: Unknown(),
				description: `Count the records that refer to one ${object}`,
				authorizeAs: `${subject}.${object}.remove`
			}),
			[`${subject}.dropdown.list`]: () => ({
				params: Unknown(),
				result: Unknown(),
				description: `Get dropdown options for all objects in ${subject}`
			})
		});
	}
	return validations;
}
function init_validation() {
	return (init_validation = __esmMin((() => {
		init_build();
	})))();
}
// ../../core/blong-fn/model/index.ts
function init_model() {
	return (init_model = __esmMin((() => {
		init_validation();
	})))();
}
export { modelWarnings as a, init_defaults as i, init_validation as n, withDefaults as o, validation as r, init_model as t };
