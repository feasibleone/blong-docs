import { n as __esmMin, r as __exportAll } from "./rolldown-runtime-DpEnGzO4.js";
// meta/model/sportAthleteDetails.ts
var sportAthleteDetails_exports = /* @__PURE__ */ __exportAll({ sportAthleteDetails: () => sportAthleteDetails });
var sportAthleteDetails;
function init_sportAthleteDetails() {
	return (init_sportAthleteDetails = __esmMin((() => {
		sportAthleteDetails = [
			{
				object: "participation",
				keyField: "participationId",
				foreignKey: "athleteId"
			},
			{
				object: "campaign",
				keyField: "campaignId",
				foreignKey: "athleteId",
				presentation: "card",
				tab: "olympic"
			},
			{
				object: "qualification",
				keyField: "qualificationId",
				foreignKey: "athleteId"
			}
		];
	})))();
}
export { sportAthleteDetails as n, sportAthleteDetails_exports as r, init_sportAthleteDetails as t };
