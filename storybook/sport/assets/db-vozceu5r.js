import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { bt as handler, xt as init_types } from "./iframe-BE_2_xzQ.js";
// ../blong-party/meta/db/db.ts
var db_default;
function init_db() {
	return (init_db = __esmMin((() => {
		init_types();
		db_default = handler(() => ({ config: { schema: { tables: {
			"party.person": {
				order: 360,
				resource: { nameColumn: "personName" },
				edges: [{
					predicate: "belongsTo",
					table: "party_unit",
					object: "unit",
					objectKey: "unitId",
					nameField: "unitName"
				}],
				acl: {
					mode: "scoped",
					scopes: ["belongsTo"],
					addScope: { predicate: "belongsTo" }
				}
			},
			"party.organization": {
				order: 360,
				resource: { nameColumn: "legalName" },
				acl: {
					mode: "scoped",
					selfScope: true
				}
			},
			"party.unit": {
				order: 360,
				resource: { nameColumn: "unitName" },
				edges: [{
					predicate: "belongsTo",
					table: "party_organization",
					object: "organization",
					objectKey: "organizationId",
					nameField: "organizationName"
				}, {
					predicate: "isPartOf",
					table: "party_unit",
					object: "parentUnit",
					objectKey: "unitId",
					nameField: "unitName",
					reverse: true
				}],
				acl: {
					mode: "scoped",
					scopes: ["belongsTo"],
					addScope: { predicate: "belongsTo" }
				}
			},
			"party.contact": 360,
			"party.address": 360,
			"party.identifier": 360,
			"party.consent": {
				order: 360,
				resource: { nameColumn: "consentName" },
				edges: [{
					predicate: "belongsTo",
					table: "party_person",
					object: "person",
					objectKey: "personId",
					nameField: "lastName"
				}],
				acl: { mode: "explicit" }
			}
		} } } }));
	})))();
}
init_db();
export { db_default as default };
