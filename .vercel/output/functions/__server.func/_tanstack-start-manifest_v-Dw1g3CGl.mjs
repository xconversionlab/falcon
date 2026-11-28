//#region node_modules/.nitro/vite/services/ssr/assets/_tanstack-start-manifest_v-Dw1g3CGl.js
var tsrStartManifest = () => ({ routes: {
	__root__: {
		filePath: "/workspace/src/routes/__root.tsx",
		children: [
			"/",
			"/account",
			"/ads",
			"/chats",
			"/saved",
			"/search",
			"/sell",
			"/category/$slug",
			"/listing/$id"
		],
		preloads: [
			"/assets/index-CC1iSu4r.js",
			"/assets/rolldown-runtime-CbXtAM7H.js",
			"/assets/widgets-I0Vtb2io.js",
			"/assets/preload-helper-Dcak2Dqj.js"
		],
		scripts: [{ attrs: {
			type: "module",
			async: !0,
			src: "/assets/index-CC1iSu4r.js"
		} }]
	},
	"/": {
		filePath: "/workspace/src/routes/index.tsx",
		children: void 0,
		preloads: [
			"/assets/routes-DjIZpkRG.js",
			"/assets/heart-D72LWQ1h.js",
			"/assets/search-BHg7ccZS.js",
			"/assets/listing-card-C_PJ_87H.js"
		]
	},
	"/account": {
		filePath: "/workspace/src/routes/account.tsx",
		children: void 0,
		preloads: [
			"/assets/account-Y8LGv4zH.js",
			"/assets/heart-D72LWQ1h.js",
			"/assets/shield-1abRMsdM.js"
		]
	},
	"/ads": {
		filePath: "/workspace/src/routes/ads.tsx",
		children: void 0,
		preloads: ["/assets/ads-DU7cT20C.js"]
	},
	"/chats": {
		filePath: "/workspace/src/routes/chats.tsx",
		children: ["/chats/$id"],
		preloads: ["/assets/chats-BU93L1tH.js"]
	},
	"/saved": {
		filePath: "/workspace/src/routes/saved.tsx",
		children: void 0,
		preloads: [
			"/assets/saved-C5qw6iWa.js",
			"/assets/heart-D72LWQ1h.js",
			"/assets/listing-card-C_PJ_87H.js"
		]
	},
	"/search": {
		filePath: "/workspace/src/routes/search.tsx",
		children: void 0,
		preloads: [
			"/assets/search-DKYGwtES.js",
			"/assets/search-BHg7ccZS.js",
			"/assets/listing-card-C_PJ_87H.js"
		]
	},
	"/sell": {
		filePath: "/workspace/src/routes/sell.tsx",
		children: void 0,
		preloads: ["/assets/sell-ATeVRJpG.js"]
	},
	"/category/$slug": {
		filePath: "/workspace/src/routes/category.$slug.tsx",
		children: void 0,
		preloads: ["/assets/category._slug-Bjl9NViT.js", "/assets/listing-card-C_PJ_87H.js"]
	},
	"/chats/$id": {
		filePath: "/workspace/src/routes/chats.$id.tsx",
		children: void 0,
		preloads: ["/assets/chats._id-aCWy5bdn.js"]
	},
	"/listing/$id": {
		filePath: "/workspace/src/routes/listing.$id.tsx",
		children: void 0,
		preloads: [
			"/assets/listing._id-Bmzc-AMi.js",
			"/assets/heart-D72LWQ1h.js",
			"/assets/shield-1abRMsdM.js",
			"/assets/listing-card-C_PJ_87H.js"
		]
	}
} });
//#endregion
export { tsrStartManifest };
