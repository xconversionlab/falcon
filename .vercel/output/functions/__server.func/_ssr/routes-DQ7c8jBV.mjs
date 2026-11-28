import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as Search, v as Heart, w as ChevronDown } from "../_libs/lucide-react.mjs";
import { A as queryListings, b as CATEGORIES, g as press, l as CategoryIcon, v as useMarket } from "./router-DeordKHk.mjs";
import { t as ListingGrid } from "./listing-card-Dwg_0UiA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DQ7c8jBV.js
var import_jsx_runtime = require_jsx_runtime();
function HomePage() {
	const city = useMarket((state) => state.city);
	const listings = useMarket((state) => state.listings);
	const setLocationOpen = useMarket((state) => state.setLocationOpen);
	const local = queryListings(listings, {
		city: city === "All India" ? null : city,
		sort: "new"
	});
	const away = city === "All India" ? [] : queryListings(listings, { sort: "new" }).filter((listing) => listing.city !== city);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full pb-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-20 border-b border-line bg-paper/95 px-4 pt-3 pb-3 backdrop-blur-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/falcon-wordmark.png",
							alt: "Falcon",
							className: "h-8 w-auto"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/saved",
							"aria-label": "Saved ads",
							className: cnPress("grid size-11 place-items-center rounded-full"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setLocationOpen(true),
						className: "mt-1 flex h-11 items-center gap-1 text-left text-sm font-extrabold text-navy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: city
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/search",
						search: {
							q: "",
							cat: "",
							sort: "new",
							cond: "",
							min: "",
							max: "",
							scope: "city"
						},
						className: "flex h-12 items-center gap-2 rounded-control border border-line bg-surface px-3 text-sm font-bold text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 text-navy" }), "Search mobiles, cars, sofas"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-scrollbar flex gap-3 overflow-x-auto px-4 py-4",
				children: CATEGORIES.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/category/$slug",
					params: { slug: category.slug },
					className: "flex w-16 shrink-0 flex-col items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-14 place-items-center rounded-card bg-brand-soft text-navy",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
							slug: category.slug,
							className: "size-6"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-center text-xs font-extrabold",
						children: category.label
					})]
				}, category.slug))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: city === "All India" ? "Fresh recommendations" : `Fresh in ${city}`,
					count: local.length
				}), local.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingGrid, { items: local }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "rounded-card border border-line bg-surface px-4 py-6 text-sm font-semibold text-muted",
					children: [
						"Nothing posted in ",
						city,
						" yet. Try another city, or look further away."
					]
				})]
			}),
			away.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "Further away",
					count: away.length
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingGrid, { items: away })]
			}) : null
		]
	});
}
function SectionTitle({ title, count }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-3 flex items-baseline justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg font-extrabold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-xs font-extrabold text-muted tabular-nums",
			children: [count, " ads"]
		})]
	});
}
function cnPress(className) {
	return `${press} ${className}`;
}
//#endregion
export { HomePage as component };
