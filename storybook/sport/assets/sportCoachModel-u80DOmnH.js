import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { wt as model, xt as init_types } from "./iframe-BE_2_xzQ.js";
// meta/model/sportCoachModel.ts
var sportCoachModel_default;
function init_sportCoachModel() {
	return (init_sportCoachModel = __esmMin((() => {
		init_types();
		sportCoachModel_default = model(() => async function sportCoachModel() {
			return {
				subject: "sport",
				object: "coach",
				objectTitle: "Coach",
				public: true,
				deletion: { mode: "prompt" },
				menu: {
					group: "Registry",
					order: 4
				},
				nameField: "coach.personName",
				schema: { properties: { coach: {
					properties: {
						personName: {
							title: "Full Name",
							filter: true,
							widget: {
								type: "display",
								hideLabel: true,
								align: "center"
							}
						},
						firstName: {
							title: "First Name",
							required: true
						},
						middleName: { title: "Middle Name" },
						lastName: {
							title: "Last Name",
							required: true,
							filter: true
						},
						internationalName: { title: "International Spelling" },
						birthDate: {
							title: "Date of Birth",
							widget: { type: "date" }
						},
						gender: {
							title: "Gender",
							widget: { options: [{
								value: "female",
								label: "Female"
							}, {
								value: "male",
								label: "Male"
							}] }
						},
						nationality: { title: "Nationality" },
						citizenship: { title: "Citizenship" },
						photoUrl: {
							title: "Photograph",
							widget: {
								type: "blobImage",
								namespace: "party",
								accept: "image/*",
								size: 140,
								hideLabel: true,
								align: "center"
							}
						},
						coachStatus: {
							title: "Status",
							required: true,
							widget: { options: [{
								value: "active",
								label: "Active"
							}, {
								value: "inactive",
								label: "Inactive"
							}] }
						},
						careerStartDate: {
							title: "Career Start",
							widget: { type: "date" }
						},
						primarySportId: {
							title: "Sport",
							widget: { dropdown: "sport.sport" }
						},
						currentFederationId: {
							title: "Federation",
							widget: { dropdown: "sport.federation" }
						},
						certificationNumber: { title: "Certification No" },
						certificationStatus: {
							title: "Certification Status",
							widget: { options: [
								{
									value: "active",
									label: "Active"
								},
								{
									value: "inactive",
									label: "Inactive"
								},
								{
									value: "terminated",
									label: "Terminated"
								}
							] }
						},
						certificationValidUntil: {
							title: "Certification Valid Until",
							widget: { type: "date" }
						},
						coachNote: {
							title: "Notes",
							widget: { type: "textArea" }
						}
					},
					widget: { columns: [
						"personName",
						"certificationStatus",
						"primarySportId",
						"currentFederationId"
					] }
				} } },
				cards: {
					browse: {
						label: "Coaches",
						widgets: ["coach"]
					},
					person: {
						label: "",
						className: "col-12 md:col-4 xl:col-3",
						widgets: ["coach.photoUrl", "coach.personName"]
					},
					identity: {
						label: "Basic Identification",
						className: "col-12 md:col-8 xl:col-9",
						widgets: [
							"coach.firstName",
							"coach.middleName",
							"coach.lastName",
							"coach.internationalName",
							"coach.birthDate",
							"coach.gender",
							"coach.nationality",
							"coach.citizenship",
							"coach.coachStatus"
						]
					},
					activity: {
						label: "Coaching Activity",
						widgets: [
							"coach.primarySportId",
							"coach.currentFederationId",
							"coach.careerStartDate",
							"coach.certificationNumber",
							"coach.certificationStatus",
							"coach.certificationValidUntil",
							"coach.coachNote"
						]
					},
					detail: {
						label: "",
						readOnly: true,
						watch: "$.selected.coach",
						widgets: [
							"$.edit.coach.photoUrl",
							"$.edit.coach.personName",
							"$.edit.coach.coachStatus",
							"$.edit.coach.birthDate",
							"$.edit.coach.gender",
							"$.edit.coach.nationality",
							"$.edit.coach.certificationStatus"
						]
					}
				},
				layouts: {
					edit: {
						orientation: "left",
						items: [{
							id: "identity",
							label: "Identification",
							icon: "pi pi-id-card",
							widgets: ["person", "identity"]
						}, {
							id: "activity",
							label: "Coaching Activity",
							icon: "pi pi-briefcase",
							widgets: ["activity"]
						}]
					},
					editSplit: [["person", "identity"], "activity"]
				},
				browser: {
					title: "Coaches",
					icon: "pi pi-briefcase",
					permission: {
						browse: "sport.coach.find",
						add: "sport.coach.add",
						edit: "sport.coach.edit",
						delete: "sport.coach.remove"
					},
					toolbar: [
						{
							label: "Create",
							icon: "pi pi-plus",
							action: "component/sport.coach.new",
							permission: "sport.coach.add"
						},
						{
							label: "Edit",
							icon: "pi pi-pencil",
							enabled: "current",
							method: "component/sport.coach.open",
							params: "${current}"
						},
						{
							label: "Delete",
							icon: "pi pi-trash",
							enabled: "selected",
							confirm: "Delete the selected coach?",
							method: "sport.coach.remove",
							params: { coachId: "${coachId}" },
							refresh: true
						}
					]
				}
			};
		});
	})))();
}
init_sportCoachModel();
export { sportCoachModel_default as default };
