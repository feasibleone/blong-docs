import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { wt as model, xt as init_types } from "./iframe-BE_2_xzQ.js";
import { n as sportAthleteDetails, t as init_sportAthleteDetails } from "./sportAthleteDetails-CV9DwNPp.js";
// meta/model/sportAthleteModel.ts
var sportAthleteModel_default;
function init_sportAthleteModel() {
	return (init_sportAthleteModel = __esmMin((() => {
		init_types();
		init_sportAthleteDetails();
		sportAthleteModel_default = model(() => async function sportAthleteModel() {
			return {
				subject: "sport",
				object: "athlete",
				objectTitle: "Athlete",
				public: true,
				storedProcedure: true,
				deletion: { mode: "prompt" },
				menu: {
					group: "Registry",
					order: 3
				},
				nameField: "athlete.personName",
				schema: { properties: {
					athlete: {
						properties: {
							personName: {
								title: "Full Name",
								filter: true,
								widget: {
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
							athleteStatus: {
								title: "Status",
								required: true,
								widget: { options: [
									{
										value: "active",
										label: "Active"
									},
									{
										value: "retired",
										label: "Retired"
									},
									{
										value: "suspended",
										label: "Suspended"
									}
								] }
							},
							careerStartDate: {
								title: "Career Start",
								widget: { type: "date" }
							},
							careerEndDate: {
								title: "Career End",
								widget: { type: "date" }
							},
							primarySportId: {
								title: "Sport",
								widget: { dropdown: "sport.sport" }
							},
							primaryDisciplineId: {
								title: "Main Discipline",
								widget: {
									dropdown: "sport.discipline",
									optionsFilter: { sportId: "athlete.primarySportId" }
								}
							},
							currentFederationId: {
								title: "Federation",
								widget: { dropdown: "sport.federation" }
							},
							currentClubId: {
								title: "Club",
								widget: { dropdown: "sport.club" }
							},
							athleteNote: {
								title: "Notes",
								widget: { type: "textArea" }
							}
						},
						widget: { columns: [
							"personName",
							"birthDate",
							"athleteStatus",
							"primarySportId",
							"currentFederationId"
						] }
					},
					/** Awards — the conferrals on this athlete. */
					conferrals: {
						title: "Awards",
						items: { properties: {
							awardId: {
								title: "Award",
								widget: { dropdown: "sport.award" }
							},
							conferralDate: { title: "Conferred On" },
							conferralStatus: {
								title: "Status",
								widget: { options: [
									{
										value: "nominated",
										label: "Nominated"
									},
									{
										value: "confirmed",
										label: "Confirmed"
									},
									{
										value: "cancelled",
										label: "Cancelled"
									}
								] }
							},
							basisNote: { title: "Basis" }
						} },
						widget: {
							type: "table",
							columns: [
								"awardId",
								"conferralDate",
								"conferralStatus"
							],
							actions: {
								allowAdd: false,
								allowEdit: false,
								allowDelete: false
							}
						}
					},
					/** Documents — the attachments filed against this athlete. */
					attachments: {
						title: "Documents",
						items: { properties: {
							documentId: {
								title: "Document",
								widget: { dropdown: "sport.document" }
							},
							attachmentRole: {
								title: "Role",
								widget: { options: [
									{
										value: "proof",
										label: "Proof"
									},
									{
										value: "photo",
										label: "Photograph"
									},
									{
										value: "decision",
										label: "Decision"
									},
									{
										value: "other",
										label: "Other"
									}
								] }
							},
							attachedDate: { title: "Attached" },
							attachmentNote: { title: "Notes" }
						} },
						widget: {
							type: "table",
							columns: [
								"documentId",
								"attachmentRole",
								"attachedDate"
							],
							actions: {
								allowAdd: false,
								allowEdit: false,
								allowDelete: false
							}
						}
					}
				} },
				details: sportAthleteDetails,
				cards: {
					browse: {
						label: "Athletes",
						widgets: ["athlete"]
					},
					person: {
						label: "",
						className: "col-12 md:col-4 xl:col-3",
						widgets: ["athlete.photoUrl", {
							name: "athlete.personName",
							id: "personName",
							widget: { type: "display" }
						}]
					},
					identity: {
						label: "Basic Identification",
						className: "col-12 md:col-8 xl:col-9",
						widgets: [
							"athlete.firstName",
							"athlete.middleName",
							"athlete.lastName",
							"athlete.internationalName",
							"athlete.birthDate",
							"athlete.gender",
							"athlete.nationality",
							"athlete.citizenship",
							"athlete.athleteStatus"
						]
					},
					profile: {
						label: "Sports Profile",
						widgets: [
							"athlete.primarySportId",
							"athlete.primaryDisciplineId",
							"athlete.currentFederationId",
							"athlete.currentClubId",
							"athlete.careerStartDate",
							"athlete.careerEndDate",
							"athlete.athleteNote"
						]
					},
					awardsCard: {
						label: "Awards and Recognition",
						className: "col-12",
						readOnly: true,
						widgets: ["conferrals"]
					},
					documentsCard: {
						label: "Documents",
						className: "col-12",
						readOnly: true,
						widgets: ["attachments"]
					},
					detail: {
						label: "",
						readOnly: true,
						watch: "$.selected.athlete",
						widgets: [
							"$.edit.athlete.photoUrl",
							"$.edit.athlete.personName",
							"$.edit.athlete.athleteStatus",
							"$.edit.athlete.birthDate",
							"$.edit.athlete.gender",
							"$.edit.athlete.nationality",
							"$.edit.athlete.careerStartDate"
						]
					}
				},
				layouts: {
					edit: {
						orientation: "left",
						items: [
							{
								id: "identity",
								label: "Identification",
								icon: "pi pi-id-card",
								widgets: ["person", "identity"]
							},
							{
								id: "profile",
								label: "Sports Profile",
								icon: "pi pi-user",
								widgets: ["profile"]
							},
							{
								id: "results",
								label: "Results",
								icon: "pi pi-flag",
								widgets: ["details-participation"]
							},
							{
								id: "olympic",
								label: "Olympic Status",
								icon: "pi pi-star",
								widgets: ["details-campaign"]
							},
							{
								id: "awards",
								label: "Awards",
								icon: "pi pi-trophy",
								widgets: ["awardsCard"]
							},
							{
								id: "documents",
								label: "Documents",
								icon: "pi pi-file",
								widgets: ["documentsCard"]
							}
						]
					},
					editSplit: [["person", "identity"], ["profile"]]
				},
				browser: {
					title: "Athletes",
					icon: "pi pi-user",
					permission: {
						browse: "sport.athlete.find",
						add: "sport.athlete.add",
						edit: "sport.athlete.edit",
						delete: "sport.athlete.remove"
					},
					toolbar: [
						{
							label: "Create",
							icon: "pi pi-plus",
							action: "component/sport.athlete.new",
							permission: "sport.athlete.add"
						},
						{
							label: "Edit",
							icon: "pi pi-pencil",
							enabled: "current",
							method: "component/sport.athlete.open",
							params: "${current}"
						},
						{
							label: "Report",
							icon: "pi pi-chart-bar",
							action: "component/sport.athlete.report"
						},
						{
							label: "Delete",
							icon: "pi pi-trash",
							enabled: "selected",
							confirm: "Delete the selected athlete?",
							method: "sport.athlete.remove",
							params: { athleteId: "${athleteId}" },
							refresh: true
						}
					]
				}
			};
		});
	})))();
}
init_sportAthleteModel();
export { sportAthleteModel_default as default };
