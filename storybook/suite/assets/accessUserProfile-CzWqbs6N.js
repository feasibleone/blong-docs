const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./accessUserProfilePage-Dq-mgZ2h.js","./rolldown-runtime-DpEnGzO4.js","./react-dBA6YJJt.js","./App-Bb5aONzz.js","./preload-helper-Dd0jen5G.js","./jsx-runtime-WLy6qMFy.js","./appStore-Cu-Ni51D.js","./browserConfig-D099iGns.js","./shell-S5iJ_oKv.js","./react-dom-APvmjNld.js","./App-BNmtWGBR.css","./iframe-BhojQQah.js","./browser-BFI3d8P5.js","./iframe-DlU9fI1p.css","./accessUserProfilePage-BdyqRfHR.css"])))=>i.map(i=>d[i]);
import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { n as init_preload_helper, t as __vitePreload } from "./preload-helper-Dd0jen5G.js";
import { vt as handler, yt as init_types } from "./iframe-BhojQQah.js";
// ../../realm/blong-access/browser/orchestrator/component/accessUserProfile.ts
var accessUserProfile_default;
function init_accessUserProfile() {
	return (init_accessUserProfile = __esmMin((() => {
		init_types();
		init_preload_helper();
		accessUserProfile_default = handler(function accessUserProfile() {
			return { "access.user.profile": async () => ({
				title: "Profile",
				component: async () => {
					const { AccessUserProfilePage } = await __vitePreload(async () => {
						const { AccessUserProfilePage } = await import("./accessUserProfilePage-Dq-mgZ2h.js");
						return { AccessUserProfilePage };
					}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]), import.meta.url);
					return AccessUserProfilePage;
				}
			}) };
		});
	})))();
}
init_accessUserProfile();
export { accessUserProfile_default as default };
