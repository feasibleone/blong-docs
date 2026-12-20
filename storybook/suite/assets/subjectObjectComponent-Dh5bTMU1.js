const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./iframe-BhojQQah.js","./rolldown-runtime-DpEnGzO4.js","./preload-helper-Dd0jen5G.js","./react-dBA6YJJt.js","./browser-BFI3d8P5.js","./App-Bb5aONzz.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-DlU9fI1p.css"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { t as require_react } from "./react-dBA6YJJt.js";
import { t as require_jsx_runtime } from "./jsx-runtime-WLy6qMFy.js";
import { n as mergePortalConfigs } from "./portalConfig-BKE9jbZ0.js";
import { a as withDefaults, i as modelWarnings, n as init_blong_mock } from "./blong-mock-DlQH8qC3.js";
// ../../core/blong-browser/src/model/menu.ts
/** Stable, language-independent identifier for a group title. */
function menuGroupId(title) {
	return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
/** Where a model's browse page belongs in the menubar. */
function menuPlacement(model) {
	const menu = model.menu ?? {};
	if (menu.hidden || model.pages === "none") return void 0;
	if (model.classifier) return {
		root: menu.root ?? "Classifiers",
		group: menu.group ?? model.subjectTitle
	};
	if (menu.group && !menu.root) return { root: menu.group };
	return {
		root: menu.root ?? model.subjectTitle,
		...menu.group && { group: menu.group }
	};
}
/** The menubar leaf for a model's browse page. */
function menuLeaf(model) {
	const menu = model.menu ?? {};
	return {
		title: menu.title ?? model.objectTitle,
		method: model.pages === "single" ? `${model.subject}.${model.object}.open` : `${model.subject}.${model.object}.browse`,
		...menu.icon && { icon: menu.icon },
		...menu.order !== void 0 && { order: menu.order }
	};
}
/**
* Add one page to the menu tree in place.
*
* `menus` is the aggregator's accumulated map — root title → its entries — so a
* second realm contributing to `Classifiers` finds the root already there and
* merges into its own submenu, and a suite that adds a group of its own does not
* lose the generated ones.
*/
function addMenuEntry(menus, model) {
	const placement = menuPlacement(model);
	if (!placement) return;
	const root = menus[placement.root] ||= [];
	const leaf = menuLeaf(model);
	if (!placement.group) {
		root.push(leaf);
		return;
	}
	let group = root.find((entry) => typeof entry === "object" && "items" in entry && entry.title === placement.group);
	if (!group) {
		group = {
			id: menuGroupId(`${placement.root}-${placement.group}`),
			title: placement.group,
			items: []
		};
		root.push(group);
	}
	group.items.push(leaf);
}
/**
* The order an entry asks for, or `undefined` when the model named none.
*
* A group sorts by this first and then by label, so a realm that orders two of
* its pages gets those two at the top and the rest alphabetically, and a realm
* that orders none gets an alphabetically sorted menu without doing anything.
*/
function ordered(entry) {
	return typeof entry === "object" && "method" in entry && entry.order !== void 0;
}
function orderValue(entry) {
	return typeof entry === "object" && "method" in entry ? entry.order ?? 0 : 0;
}
/** Sort one group's entries in place: explicit order first, then alphabetical. */
function sortEntries(items) {
	items.sort((left, right) => {
		const leftOrdered = ordered(left);
		const rightOrdered = ordered(right);
		if (leftOrdered && rightOrdered) return orderValue(left) - orderValue(right);
		if (leftOrdered) return -1;
		if (rightOrdered) return 1;
		return left.title.localeCompare(right.title, void 0, { sensitivity: "base" });
	});
	for (const entry of items) if (typeof entry === "object" && "items" in entry) sortEntries(entry.items);
}
/** Drop the sort key the menu model does not carry (`IAction` has no `order`). */
function emitted(entry) {
	if (typeof entry !== "object" || !("method" in entry)) return entry;
	const { order: _order, ...leaf } = entry;
	return leaf;
}
/**
* The generated menu, with the shared classifier root last: a realm's own pages
* are what its people open all day, and reference data is looked up by exception.
*/
function menuGroups(menus) {
	const groups = Object.entries(menus).map(([title, items]) => {
		sortEntries(items);
		return {
			id: menuGroupId(title),
			title,
			items: items.map(emitted)
		};
	});
	return [...groups.filter((group) => group.title !== CLASSIFIER_ROOT), ...groups.filter((group) => group.title === CLASSIFIER_ROOT)];
}
var CLASSIFIER_ROOT;
function init_menu() {
	return (init_menu = __esmMin((() => {
		CLASSIFIER_ROOT = "Classifiers";
	})))();
}
// ../../core/blong-browser/src/model/compose.ts
/** Capitalize the first letter, skipping a leading `$` placeholder. */
function capital$1(s) {
	return s.replace(/^(\$*)([a-z])/, (_m, pre, c) => pre + c.toUpperCase());
}
/** Whether a layout config is a tab or steps layout. */
function isTabLayout(config) {
	return !Array.isArray(config) && "items" in config;
}
/** Whether a layout config is a split layout. */
function isSplitLayout(config) {
	return !Array.isArray(config) && config.type === "split" && "panels" in config;
}
/** Match the longest loaded model key that prefixes a qualified card reference. */
function matchReference(value, models) {
	let matchedKey = "";
	for (const key of Object.keys(models)) {
		if (!value.startsWith(`${key}.`)) continue;
		if (key.length <= matchedKey.length) continue;
		if (!value.slice(key.length + 1)) continue;
		matchedKey = key;
	}
	if (!matchedKey) return void 0;
	const target = models[matchedKey];
	const cardName = value.slice(matchedKey.length + 1);
	const card = target?.cards?.[cardName];
	if (!target || !card) return void 0;
	return {
		modelKey: matchedKey,
		cardName,
		target,
		card,
		key: value
	};
}
/** Whether a string looks like a qualified card reference (`subject.object.card`). */
function looksQualified(value) {
	return value.split(".").length >= 3;
}
/** Add the referenced model's schema properties, leaving existing declarations first. */
function mergeTargetSchema(state, target) {
	for (const [name, property] of Object.entries(target.schema?.properties ?? {})) if (!(name in state.properties)) state.properties[name] = property;
}
/**
* Resolve one layout card name: keep a local card, import a referenced model's card, or drop an
* unknown qualified reference so an unloaded realm contributes no card.
*/
function resolveCardName(value, state) {
	if (state.cards[value]) return value;
	const reference = matchReference(value, state.models);
	if (reference) {
		mergeTargetSchema(state, reference.target);
		state.cards[reference.key] = reference.card;
		return reference.key;
	}
	if (looksQualified(value)) {
		state.missing.push(value);
		return;
	}
	return value;
}
function resolveFlatRow(row, state) {
	if (typeof row === "string") return resolveCardName(row, state);
	if (!Array.isArray(row)) return row;
	const kept = [];
	for (const item of row) if (typeof item === "string") {
		const name = resolveCardName(item, state);
		if (name) kept.push(name);
	} else if (Array.isArray(item)) {
		const group = item.map((name) => resolveCardName(name, state)).filter((name) => name !== void 0);
		if (group.length) kept.push(group);
	}
	return kept.length ? kept : void 0;
}
function resolveTabItem(item, state) {
	if (item.component) return item;
	const widgets = [];
	for (const entry of item.widgets) if (typeof entry === "string") {
		const name = resolveCardName(entry, state);
		if (name) widgets.push(name);
	} else if (Array.isArray(entry)) {
		const group = entry.map((name) => resolveCardName(name, state)).filter((name) => name !== void 0);
		if (group.length) widgets.push(group);
	}
	if (!widgets.length) return void 0;
	return {
		...item,
		widgets
	};
}
function resolveLayouts(layouts, state) {
	const result = {};
	for (const [key, layout] of Object.entries(layouts ?? {})) if (Array.isArray(layout)) result[key] = layout.map((row) => resolveFlatRow(row, state)).filter((row) => row !== void 0);
	else if (isSplitLayout(layout)) result[key] = {
		...layout,
		panels: layout.panels.map((panel) => ({
			...panel,
			cards: panel.cards.map((name) => resolveCardName(name, state)).filter((name) => name !== void 0)
		})).filter((panel) => panel.cards.length > 0)
	};
	else if (isTabLayout(layout)) result[key] = {
		...layout,
		items: layout.items.map((item) => resolveTabItem(item, state)).filter((item) => item !== void 0)
	};
	else result[key] = layout;
	return result;
}
/** Collect every leaf field path under one schema property, used when a part declares no cards. */
function leafPaths(properties, prefix) {
	const paths = [];
	for (const [name, property] of Object.entries(properties ?? {})) {
		const path = `${prefix}.${name}`;
		const nested = property?.properties;
		if (nested && typeof nested === "object" && Object.keys(nested).length) paths.push(...leafPaths(nested, path));
		else paths.push(path);
	}
	return paths;
}
function tabWidgetNames(item) {
	return item.widgets.flatMap((entry) => Array.isArray(entry) ? entry : [entry]);
}
/** Clone a value deeply enough that resolving one host cannot mutate the loaded model. */
function cloneValue(value) {
	return structuredClone(value);
}
/** Remove the FK field from a property's field map and required list. */
function withoutForeignKey(property, foreignKey) {
	const out = cloneValue(property ?? {});
	if (out.properties) delete out.properties[foreignKey];
	if (Array.isArray(out.required)) out.required = (out.required ?? []).filter((field) => field !== foreignKey);
	return out;
}
/** A generated card placed inside an existing tab without duplicating it. */
function ensureCardInTab(layout, tabId, cardId) {
	const items = layout.items.map((item) => ({
		...item,
		widgets: item.widgets.map((entry) => Array.isArray(entry) ? [...entry] : entry)
	}));
	if (items.some((item) => item.widgets.some((entry) => Array.isArray(entry) ? entry.includes(cardId) : entry === cardId))) return {
		...layout,
		items
	};
	const target = items.find((item) => item.id === tabId);
	if (target) target.widgets = [...target.widgets, cardId];
	else if (items[0]) items[0].widgets = [...items[0].widgets, cardId];
	else items.push({
		id: tabId,
		label: capital$1(tabId),
		widgets: [cardId]
	});
	return {
		...layout,
		items
	};
}
function tabsHaveCard(layout, cardId) {
	return layout.items.some((item) => item.widgets.some((entry) => Array.isArray(entry) ? entry.includes(cardId) : entry === cardId));
}
/** Resolve one related-model detail and merge its schema/UI under the detail key. */
function resolveDetail(state, detail) {
	const detailKey = detail.relatedObject;
	const hostKey = `${state.raw.subject}.${state.raw.object}`;
	const hostProperty = state.properties[detailKey];
	if (detail.modelReference === false) return;
	if (detail.modelKey === hostKey) {
		const warning = `[${hostKey}] detail ${detail.object} references its own model — ignored`;
		detail.warning = warning;
		detail.modelFound = false;
		state.warnings.push(warning);
		return;
	}
	const rawRelated = state.models[detail.modelKey];
	if (!rawRelated) {
		const warning = `[${hostKey}] related model ${detail.modelKey} is not loaded — detail ${detail.object} keeps its inline schema`;
		detail.warning = warning;
		detail.modelFound = false;
		state.warnings.push(warning);
		return;
	}
	detail.modelFound = true;
	const related = withDefaults(rawRelated);
	const relatedProperty = related.schema?.properties?.[detail.relatedObject];
	const relatedFields = relatedProperty?.properties ?? {};
	const overrideFields = (detail.schema?.properties?.[detail.relatedObject] ?? detail.schema?.properties?.[detailKey])?.properties ?? {};
	const hostFields = {
		...hostProperty?.properties ?? {},
		...hostProperty?.items?.properties ?? {}
	};
	const mergedFields = {
		...cloneValue(relatedFields),
		...cloneValue(overrideFields),
		...cloneValue(hostFields)
	};
	delete mergedFields[detail.foreignKey];
	const hostColumns = hostProperty?.widget?.columns;
	const relatedColumns = relatedProperty?.widget?.columns;
	const columns = (hostColumns ?? relatedColumns ?? Object.keys(mergedFields)).filter((column) => column !== detail.foreignKey && column in mergedFields);
	const actions = hostProperty?.widget?.actions ?? {
		allowAdd: true,
		allowEdit: true,
		allowDelete: true
	};
	const rawRelatedCards = rawRelated.cards ?? {};
	const relatedCardNames = Object.keys(rawRelatedCards);
	const cardsForEditor = {};
	for (const name of relatedCardNames) {
		const card = related.cards?.[name] ?? rawRelatedCards[name];
		if (card) cardsForEditor[name] = cloneValue(card);
	}
	for (const [name, card] of Object.entries(detail.cards ?? {})) cardsForEditor[name] = cloneValue(card);
	const detailEditor = Object.keys(cardsForEditor).length > 0 ? (() => {
		const relatedSchema = cloneValue(related.schema ?? {});
		const editorProperties = { ...relatedSchema.properties ?? {} };
		editorProperties[detail.relatedObject] = withoutForeignKey({
			...relatedProperty ?? {},
			properties: mergedFields
		}, detail.foreignKey);
		const editorCards = { ...cardsForEditor };
		const declaredLayouts = {
			...related.layouts ?? {},
			...detail.layouts ?? {}
		};
		const layoutKey = rawRelated.openLayout ?? "edit";
		const editorLayouts = {};
		for (const [key, value] of Object.entries(declaredLayouts)) editorLayouts[key] = cloneValue(value);
		let editorLayout = layoutKey;
		if (!(layoutKey in editorLayouts)) {
			const cardNames = Object.keys(editorCards);
			editorLayout = "cards";
			editorLayouts.cards = cardNames;
		}
		return {
			schema: {
				...relatedSchema,
				properties: editorProperties
			},
			cards: editorCards,
			layouts: editorLayouts,
			layout: editorLayout,
			object: detail.relatedObject
		};
	})() : void 0;
	state.properties[detailKey] = {
		...hostProperty ?? {},
		title: hostProperty?.title && hostProperty.title !== capital$1(detailKey) ? hostProperty.title : relatedProperty?.title ?? hostProperty?.title ?? capital$1(detailKey),
		type: "array",
		widget: {
			...hostProperty?.widget ?? {},
			type: "table",
			keyField: detail.keyField,
			actions,
			columns,
			foreignKey: detail.foreignKey,
			...detailEditor ? { detailEditor } : {}
		},
		items: {
			type: "object",
			properties: mergedFields
		}
	};
	const cardId = `details-${detailKey}`;
	if (!(cardId in state.cards)) state.cards[cardId] = {
		label: capital$1(detailKey),
		widgets: [detailKey]
	};
	const layoutKeys = /* @__PURE__ */ new Set([state.resolved.openLayout ?? "edit"]);
	if ("edit" in state.layouts) layoutKeys.add("edit");
	for (const layoutKey of layoutKeys) {
		const layout = state.layouts[layoutKey];
		if (detail.presentation === "card") {
			if (layout && isTabLayout(layout) && detail.tab) state.layouts[layoutKey] = ensureCardInTab(layout, detail.tab, cardId);
			continue;
		}
		if (layout && isTabLayout(layout)) {
			if (tabsHaveCard(layout, cardId)) continue;
			state.layouts[layoutKey] = {
				...layout,
				items: [...layout.items, {
					id: cardId,
					label: capital$1(detailKey),
					widgets: [cardId]
				}]
			};
		}
	}
}
/**
* Resolve references from a model's layouts: a card named `<subject>.<object>.<card>` is imported
* from the loaded model with that key, including its schema properties. A config model with a page
* (`object: 'config'`) also auto-discovers every loaded `object: 'config'`, `pages: 'none'` model
* and adds a tab per realm, so no realm names another in the editor.
*/
function resolveModelReferences(raw, resolved, models) {
	const state = {
		models,
		cards: { ...resolved.cards },
		properties: { ...resolved.schema?.properties ?? {} },
		missing: []
	};
	const layouts = resolveLayouts(resolved.layouts ?? {}, state);
	const detailWarnings = [];
	if (resolved.details?.length) {
		const detailState = {
			raw,
			resolved,
			models,
			properties: state.properties,
			cards: state.cards,
			layouts,
			warnings: detailWarnings
		};
		for (const detail of resolved.details) resolveDetail(detailState, detail);
	}
	const openLayout = resolved.openLayout;
	if (raw.object === "config" && (raw.pages ?? "all") !== "none") {
		const ownKey = `${raw.subject}.${raw.object}`;
		const parts = [];
		for (const [key, model] of Object.entries(models)) {
			if (!model || key === ownKey) continue;
			if (model.object !== "config" || (model.pages ?? "all") !== "none") continue;
			parts.push(model);
		}
		const existing = layouts[openLayout];
		const tabLayout = existing && isTabLayout(existing) ? {
			...existing,
			items: [...existing.items]
		} : {
			orientation: "left",
			items: []
		};
		if (!tabsHaveOwnTab(tabLayout, raw)) tabLayout.items = [{
			id: raw.subject,
			label: raw.subjectTitle ?? capital$1(raw.subject),
			widgets: ownRawCardNames(raw)
		}, ...tabLayout.items];
		layouts[openLayout] = tabLayout;
		for (const part of parts) {
			mergeTargetSchema(state, part);
			const rootKey = part.schema?.properties?.[part.subject] ? part.subject : part.object;
			const rootProperty = part.schema?.properties?.[rootKey];
			const cardKeys = [];
			for (const [cardName, card] of Object.entries(part.cards ?? {})) {
				const key = `${part.subject}.${part.object}.${cardName}`;
				state.cards[key] = card;
				cardKeys.push(key);
			}
			if (!cardKeys.length) {
				const fields = leafPaths(rootProperty?.properties, rootKey);
				if (fields.length) {
					const key = `${part.subject}.${part.object}.general`;
					state.cards[key] = {
						label: rootProperty?.title ?? part.objectTitle ?? capital$1(part.subject),
						widgets: fields
					};
					cardKeys.push(key);
				}
			}
			if (!cardKeys.length) continue;
			if (tabLayout.items.some((item) => item.id === part.subject || tabWidgetNames(item).some((name) => cardKeys.includes(name)))) continue;
			const rootTitle = rootProperty?.title ?? part.objectTitle ?? capital$1(part.subject);
			const icon = part.menu?.icon ?? part.browser?.icon;
			tabLayout.items = [...tabLayout.items, {
				id: part.subject,
				label: rootTitle,
				...icon ? { icon } : {},
				widgets: cardKeys
			}];
		}
	}
	return {
		...resolved,
		openLayout,
		schema: {
			...resolved.schema,
			properties: state.properties
		},
		cards: state.cards,
		layouts,
		...detailWarnings.length ? { detailWarnings } : {}
	};
}
function ownRawCardNames(raw) {
	return Object.keys(raw.cards ?? {});
}
function tabsHaveOwnTab(layout, raw) {
	return layout.items.some((item) => item.id === raw.subject);
}
function init_compose() {
	return (init_compose = __esmMin((() => {
		init_blong_mock();
	})))();
}
// ../../core/blong-browser/src/model/component/subjectObjectBrowse.ts
async function subjectObjectBrowse(model, blong) {
	const { subject, object, browser, cards, layouts, keyField, methods, deletion } = model;
	/**
	* The model's own delete button carries the model's deletion mode — the four
	* behaviours are configured once on the model rather than repeated on a toolbar.
	*
	* The scan action defaults to the object's own `scan`, which the validation
	* generator declares for every public model: a realm that configures a deletion
	* mode writes no handler for it. `@@D-784`
	*/
	const withDeletion = (button) => button.method === methods.remove ? {
		...button,
		deletion: {
			...deletion,
			mode: deletion?.mode ?? "prompt",
			entity: `${subject}.${object}`,
			keyField,
			edit: methods.edit,
			get: methods.get,
			scan: deletion?.scan ?? `${subject}.${object}.scan`
		}
	} : button;
	return async () => ({
		title: browser.title,
		permission: browser.permission.browse,
		icon: browser.icon,
		component: async () => {
			const [schemaOverride, { Editor }] = await Promise.all([blong.handler.subjectObjectSchema({
				subject,
				object
			}, {}), __vitePreload(() => import("./iframe-BhojQQah.js").then((n) => (n.S(), n.x)), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url)]);
			const schema = blong.lib.merge({}, model.schema, schemaOverride);
			function BrowsePage(props) {
				return Editor({
					schema,
					toolbar: [{
						label: "",
						icon: "pi pi-refresh",
						action: "__refresh__",
						title: "Refresh"
					}, ...(browser.toolbar ?? []).map(withDeletion)],
					cards,
					layouts,
					layout: "browse",
					editable: false,
					editMode: false,
					refreshNamespace: `${subject}.${object}`,
					title: browser.title,
					className: "blong-subject-object-browse",
					feedbackContext: {
						subject,
						object,
						page: "browse"
					},
					...props
				});
			}
			return BrowsePage;
		}
	});
}
function init_subjectObjectBrowse() {
	return (init_subjectObjectBrowse = __esmMin((() => {
		init_preload_helper();
	})))();
}
// ../../core/blong-browser/src/model/component/subjectObjectNew.ts
async function subjectObjectNew(model, blong) {
	const { objectTitle, browser, methods, subject, object } = model;
	return async () => ({
		title: `Create ${objectTitle}`,
		permission: browser.permission.add,
		icon: "pi pi-plus",
		component: async () => {
			const [schemaOverride, { Editor }] = await Promise.all([model.pages === "single" ? Promise.resolve(void 0) : blong.handler.subjectObjectSchema({
				subject,
				object
			}, {}), __vitePreload(() => import("./iframe-BhojQQah.js").then((n) => (n.S(), n.x)), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url)]);
			const schema = schemaOverride ? blong.lib.merge({}, model.schema, schemaOverride) : model.schema;
			const defaultValue = {};
			const title = {
				new: `Create ${objectTitle}`,
				edit: `Edit ${objectTitle}`
			};
			function NewPage(props) {
				return Editor({
					schema,
					cards: model.cards,
					layout: "edit",
					layouts: model.layouts,
					loadAction: methods.get,
					createAction: methods.add,
					saveAction: methods.edit,
					value: defaultValue,
					mode: "new",
					editable: false,
					title,
					feedbackContext: {
						subject,
						object,
						page: "new"
					},
					modelObject: object,
					details: model.details,
					...props
				});
			}
			return NewPage;
		}
	});
}
function init_subjectObjectNew() {
	return (init_subjectObjectNew = __esmMin((() => {
		init_preload_helper();
	})))();
}
// ../../core/blong-browser/src/model/component/subjectObjectOpen.ts
async function subjectObjectOpen(model, blong) {
	const { objectTitle, keyField, browser, methods, subject, object } = model;
	return async () => ({
		title: `Edit ${objectTitle}`,
		permission: browser.permission.edit,
		icon: "pi pi-pencil",
		component: async (params) => {
			const [schemaOverride, { Editor }] = await Promise.all([model.pages === "single" ? Promise.resolve(void 0) : blong.handler.subjectObjectSchema({
				subject,
				object
			}, {}), __vitePreload(() => import("./iframe-BhojQQah.js").then((n) => (n.S(), n.x)), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url)]);
			const schema = schemaOverride ? blong.lib.merge({}, model.schema, schemaOverride) : model.schema;
			const loadParams = model.pages === "single" || !params ? void 0 : params[keyField] !== void 0 ? { [keyField]: params[keyField] } : void 0;
			function OpenPage(props) {
				return Editor({
					schema,
					cards: model.cards,
					layout: model.openLayout,
					layouts: model.layouts,
					loadAction: methods.get,
					loadParams,
					saveAction: methods.edit,
					mode: "edit",
					editable: true,
					title: `Edit ${objectTitle}`,
					feedbackContext: {
						subject,
						object,
						page: "open"
					},
					modelObject: object,
					details: model.details,
					...props
				});
			}
			return OpenPage;
		}
	});
}
function init_subjectObjectOpen() {
	return (init_subjectObjectOpen = __esmMin((() => {
		init_preload_helper();
	})))();
}
// ../../core/blong-browser/src/model/component/subjectObjectReport.tsx
/** Capitalise the first character of a string */
function capital(s) {
	return s.charAt(0).toUpperCase() + s.slice(1);
}
/**
* Build the report schema from the model.
*
* - `params` card fields: flat filter fields extracted from `object` properties where
*   `filter: true` (or the explicit list in `reportDef.params`).
* - `result` table field: array widget using `listAction` + columns from the model or reportDef.
*
* The params are stored as flat top-level fields so they are passed directly as filter params
* to the `listAction` (e.g. `{coralName: 'Pink', paging: {...}}`).  This is compatible with
* the standard `find` API which accepts flat filter keys alongside `paging` / `orderBy`.
*/
function buildReportSchema(model, mergedSchema, reportDef) {
	const { object, keyField } = model;
	const objectProps = mergedSchema.properties?.[object]?.properties ?? {};
	const paramFields = reportDef.params ?? Object.entries(objectProps).filter(([, v]) => v.filter).map(([k]) => k);
	const browseColumns = reportDef.columns ?? mergedSchema.properties?.[object]?.widget?.columns ?? [model.nameField.split(".").pop()];
	const resultItemProperties = Object.fromEntries(browseColumns.map((col) => [col, objectProps[col] ?? {}]).concat([[keyField, objectProps[keyField] ?? {}]]));
	return { properties: {
		...Object.fromEntries(paramFields.map((f) => [f, objectProps[f] ?? {}])),
		result: {
			type: "array",
			title: "",
			widget: {
				type: "table",
				listAction: reportDef.action ?? model.methods.find,
				columns: browseColumns,
				keyField,
				resultSet: reportDef.resultSet ?? "items",
				actions: {
					allowEdit: false,
					allowDelete: false
				}
			},
			items: { properties: resultItemProperties }
		}
	} };
}
/**
* Report page factory.
*
* Builds an Editor-based report page with two cards:
* - **params**: filter fields that the user fills in before running the report.
* - **result**: a server-fetched table that populates when the user clicks "Run Report".
*
* @param model    Resolved model spec.
* @param blong    Handler proxy from the orchestrator context.
* @param reportId Optional report identifier. Defaults to `${subject}${Capital(object)}List`
*                 which generates a standard list report using `methods.find`.
*/
async function subjectObjectReport(model, blong, reportId) {
	const { subject, object } = model;
	const defaultId = `${subject}${capital(object)}List`;
	const id = reportId ?? defaultId;
	const reportDef = model.reports[id] ?? {};
	const title = reportDef.title ?? model.report.title;
	const permission = reportDef.permission ?? model.report.permission;
	return async () => ({
		title,
		permission,
		icon: "pi pi-chart-bar",
		component: async () => {
			const [schemaOverride, { Editor }] = await Promise.all([blong.handler.subjectObjectSchema({
				subject,
				object
			}, {}), __vitePreload(() => import("./iframe-BhojQQah.js").then((n) => (n.S(), n.x)), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url)]);
			const reportSchema = buildReportSchema(model, blong.lib.merge({}, model.schema, schemaOverride), reportDef);
			const reportCards = {
				params: {
					label: "",
					widgets: Object.keys(reportSchema.properties ?? {}).filter((k) => k !== "result"),
					className: "col-12",
					fieldClass: " md:col-4 xl:col-3"
				},
				result: {
					label: "Results",
					widgets: ["result"],
					className: "col-12"
				}
			};
			const reportLayouts = { report: ["params", "result"] };
			function ReportPage(props) {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, {
					schema: reportSchema,
					cards: reportCards,
					layouts: reportLayouts,
					layout: "report",
					queryAction: reportDef.action ?? model.methods.find,
					editable: false,
					feedbackContext: {
						subject,
						object,
						page: `report.${reportId ?? id}`
					},
					...props
				});
			}
			return ReportPage;
		}
	});
}
var import_jsx_runtime;
function init_subjectObjectReport() {
	return (init_subjectObjectReport = __esmMin((() => {
		require_react();
		import_jsx_runtime = require_jsx_runtime();
		init_preload_helper();
	})))();
}
// ../../core/blong-browser/src/model/component/subjectObjectComponent.ts
async function component(models, blong) {
	const components = {};
	this.config.context ||= { menus: {} };
	this.config.context.menus = {};
	const modelsByKey = Object.fromEntries(models.map((model) => [`${model.subject}.${model.object}`, model]));
	for (const rawModel of models) {
		const model = resolveModelReferences(rawModel, withDefaults(rawModel), modelsByKey);
		const { subject, object } = model;
		for (const warning of modelWarnings(model)) this.signal?.browserModelIncomplete?.({ warning });
		if (model.pages === "none") continue;
		if (model.pages === "all") {
			components[`${subject}.${object}.browse`] = await subjectObjectBrowse(model, blong);
			components[`${subject}.${object}.new`] = await subjectObjectNew(model, blong);
		}
		components[`${subject}.${object}.open`] = await subjectObjectOpen(model, blong);
		if (model.pages === "all" && model.report?.permission) {
			components[`${subject}.${object}.report`] = await subjectObjectReport(model, blong);
			for (const reportId of Object.keys(model.reports)) components[`${subject}.${object}.report.${reportId}`] = await subjectObjectReport(model, blong, reportId);
		}
		addMenuEntry(this.config.context.menus, model);
	}
	components.portalConfigGet = async () => {
		const portal = this.config.portal ?? {};
		const generatedMenu = menuGroups(this.config.context?.menus ?? {});
		const { menu } = portal.menuMode === "replace" ? { menu: portal.menu } : mergePortalConfigs([{ menu: generatedMenu }, portal]);
		return {
			...portal,
			name: portal.name ?? "blong-portal",
			title: portal.title ?? "Blong",
			...menu ? { menu } : {}
		};
	};
	return components;
}
function init_subjectObjectComponent() {
	return (init_subjectObjectComponent = __esmMin((() => {
		init_blong_mock();
		init_menu();
		init_compose();
		init_subjectObjectBrowse();
		init_subjectObjectNew();
		init_subjectObjectOpen();
		init_subjectObjectReport();
	})))();
}
init_subjectObjectComponent();
export { component as default };
