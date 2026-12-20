import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { wt as model, xt as init_types } from "./iframe-BE_2_xzQ.js";
// meta/model/sportConfigModel.ts
var sportConfigModel_default;
function init_sportConfigModel() {
	return (init_sportConfigModel = __esmMin((() => {
		init_types();
		sportConfigModel_default = model(() => async function sportConfigModel() {
			return {
				subject: "sport",
				object: "config",
				pages: "none",
				schema: { properties: { sport: {
					title: "Sport",
					properties: {
						competition: {
							type: "object",
							title: "Competition",
							properties: { defaultRoundCount: {
								title: "Default rounds",
								type: "integer"
							} }
						},
						club: {
							type: "object",
							title: "Club",
							properties: { renewalNoticeDays: {
								title: "Renewal notice (days)",
								type: "integer"
							} }
						}
					}
				} } },
				cards: { competition: {
					label: "Sport",
					widgets: ["sport.competition.defaultRoundCount", "sport.club.renewalNoticeDays"]
				} }
			};
		});
	})))();
}
init_sportConfigModel();
export { sportConfigModel_default as default };
