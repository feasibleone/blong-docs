import { n as __esmMin, o as __toESM } from "./rolldown-runtime-DpEnGzO4.js";
import { t as require_react } from "./react-dBA6YJJt.js";
import { it as useBlong } from "./App-Dke54ztK.js";
import { t as require_jsx_runtime } from "./jsx-runtime-WLy6qMFy.js";
import { n as Button, o as Dropdown } from "./shell-S5iJ_oKv.js";
import { n as init_src } from "./iframe-DKTLrMeX.js";
// ../../realm/blong-kustomize/src/pages/kustomizeMetricsSeries.ts
/** Every ring name the histories configured, in the order the processes report them. */
function ringsOf(sources) {
	const byName = /* @__PURE__ */ new Map();
	for (const source of sources) for (const ring of source.history?.rings ?? []) if (!byName.has(ring.name)) byName.set(ring.name, {
		name: ring.name,
		intervalMs: ring.intervalMs,
		points: ring.points
	});
	return [...byName.values()];
}
/** The metric names that have at least one point in the chosen ring, sorted. */
function metricNamesOf(sources, ring) {
	const names = /* @__PURE__ */ new Set();
	for (const source of sources) for (const series of source.history?.series ?? []) if ((series.rings?.[ring]?.length ?? 0) > 0) names.add(series.name);
	return [...names].sort((left, right) => left.localeCompare(right));
}
/** The value a point contributes to its chart: rate for counters, average for the rest. */
function pointValue(series, point) {
	if (series.kind === "counter") return point.rate ?? 0;
	if (series.kind === "latency") return point.avg ?? (point.count > 0 ? point.sum / point.count : 0);
	return point.avg ?? (point.samples > 0 ? point.sum / point.samples : 0);
}
/** A human label for one series: the adapter id, or the process metric's kind. */
function seriesLabel(series) {
	const { a, k, r, m } = series.labels ?? {};
	return `${a ? r && !String(a).startsWith(`${r}.`) ? `${r}.${a}` : String(a) : r ? `${r}.${series.name}` : series.key || series.name}${!a && k ? ` (${k})` : ""}${m && m !== "*" ? ` [${m}]` : ""}`;
}
/** Build the lines the chart draws for one metric and ring across every source. */
function chartLinesOf(sources, metric, ring) {
	const lines = [];
	const multiple = sources.length > 1;
	for (const source of sources) for (const series of source.history?.series ?? []) {
		if (series.name !== metric) continue;
		const points = (series.rings?.[ring] ?? []).map((point) => ({
			at: point.at,
			value: pointValue(series, point)
		})).sort((left, right) => left.at - right.at);
		if (points.length === 0) continue;
		lines.push({
			id: `${source.name}:${series.key}`,
			label: `${multiple ? `${source.name} · ` : ""}${seriesLabel(series)}`,
			kind: series.kind,
			points
		});
	}
	return lines;
}
var CHART_COLORS, chartColor;
function init_kustomizeMetricsSeries() {
	return (init_kustomizeMetricsSeries = __esmMin((() => {
		CHART_COLORS = [
			"#4ea1ff",
			"#ffb74d",
			"#81c784",
			"#e57373",
			"#ba68c8",
			"#4db6ac",
			"#f06292",
			"#ffd54f",
			"#9575cd",
			"#aed581"
		];
		chartColor = (index) => CHART_COLORS[(index % CHART_COLORS.length + CHART_COLORS.length) % CHART_COLORS.length];
	})))();
}
// ../../realm/blong-kustomize/src/pages/kustomizeMetricsPage.tsx
function MetricsChart({ lines }) {
	const points = lines.flatMap((line) => line.points);
	if (points.length === 0) return null;
	const width = 960;
	const height = 320;
	const padding = {
		left: 64,
		right: 16,
		top: 16,
		bottom: 36
	};
	const plotWidth = width - padding.left - padding.right;
	const plotHeight = height - padding.top - padding.bottom;
	const minAt = Math.min(...points.map((point) => point.at));
	const maxAt = Math.max(...points.map((point) => point.at));
	const maxValue = Math.max(...points.map((point) => point.value), 0);
	const yMax = maxValue > 0 ? maxValue * 1.1 : 1;
	const x = (at) => maxAt === minAt ? padding.left + plotWidth / 2 : padding.left + (at - minAt) / (maxAt - minAt) * plotWidth;
	const y = (value) => padding.top + plotHeight - Math.max(0, Math.min(1, value / yMax)) * plotHeight;
	const yTicks = [
		0,
		.25,
		.5,
		.75,
		1
	];
	const xTicks = maxAt === minAt ? [minAt] : [
		0,
		1 / 3,
		2 / 3,
		1
	].map((fraction) => minAt + fraction * (maxAt - minAt));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: "kustomize-metrics-chart",
		viewBox: `0 0 ${width} ${height}`,
		role: "img",
		"aria-label": "Metrics history chart",
		"data-testid": "kustomize-metrics-chart",
		children: [
			yTicks.map((fraction) => {
				const yPos = y(yMax * fraction);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: padding.left,
					x2: width - padding.right,
					y1: yPos,
					y2: yPos,
					stroke: "currentColor",
					strokeOpacity: .15
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: padding.left - 8,
					y: yPos + 4,
					textAnchor: "end",
					children: formatValue(yMax * fraction)
				})] }, fraction);
			}),
			xTicks.map((at, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: x(at),
				y: height - padding.bottom + 18,
				textAnchor: index === 0 ? "start" : index === xTicks.length - 1 ? "end" : "middle",
				children: formatTime(at)
			}, at)),
			lines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
				fill: "none",
				stroke: chartColor(index),
				strokeWidth: 2,
				points: line.points.map((point) => `${x(point.at)},${y(point.value)}`).join(" ")
			}), line.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: x(point.at),
				cy: y(point.value),
				r: 2.5,
				fill: chartColor(index)
			}, point.at))] }, line.id))
		]
	});
}
function KustomizeMetricsPage(props) {
	const deploymentName = typeof props["deploymentName"] === "string" ? props["deploymentName"] : void 0;
	const deploymentNamespace = typeof props["deploymentNamespace"] === "string" ? props["deploymentNamespace"] : void 0;
	const { handler } = useBlong();
	const call = handler;
	const [answer, setAnswer] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [requestError, setRequestError] = (0, import_react.useState)();
	const [ringChoice, setRingChoice] = (0, import_react.useState)("");
	const [metricChoice, setMetricChoice] = (0, import_react.useState)("");
	const load = (0, import_react.useCallback)(async () => {
		setLoading(true);
		setRequestError(void 0);
		try {
			const method = call["kustomize.metrics.find"];
			if (!method) {
				setRequestError("kustomize.metrics.find is not available");
				setAnswer(null);
				return;
			}
			const next = await method({
				...deploymentNamespace ? { namespace: deploymentNamespace } : {},
				...deploymentName ? { deploymentName } : {}
			}, {});
			setAnswer(next ?? null);
			if (next?.error) setRequestError(next.error);
		} catch (error) {
			setRequestError(error instanceof Error ? error.message : String(error));
			setAnswer(null);
		} finally {
			setLoading(false);
		}
	}, [
		call,
		deploymentName,
		deploymentNamespace
	]);
	(0, import_react.useEffect)(() => {
		load();
		const timer = window.setInterval(() => void load(), 3e4);
		return () => window.clearInterval(timer);
	}, [load]);
	const sources = (0, import_react.useMemo)(() => answer?.sources ?? [], [answer]);
	const rings = (0, import_react.useMemo)(() => ringsOf(sources), [sources]);
	const activeRing = rings.some((ring) => ring.name === ringChoice) ? ringChoice : rings.find((ring) => ring.name === "minute")?.name ?? rings[0]?.name ?? "";
	const metrics = (0, import_react.useMemo)(() => metricNamesOf(sources, activeRing), [sources, activeRing]);
	const activeMetric = metrics.includes(metricChoice) ? metricChoice : metrics.includes("calls") ? "calls" : metrics[0] ?? "";
	const lines = (0, import_react.useMemo)(() => activeRing && activeMetric ? chartLinesOf(sources, activeMetric, activeRing) : [], [
		sources,
		activeMetric,
		activeRing
	]);
	const sourceErrors = sources.filter((source) => source.error);
	const unit = unitOf(lines[0]?.kind);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "kustomize-metrics",
		"data-testid": "kustomize-metrics",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "kustomize-metrics-toolbar",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "kustomize-metrics-title",
					children: [
						deploymentName ?? "Deployment",
						" metrics",
						deploymentNamespace ? ` · ${deploymentNamespace}` : ""
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kustomize-metrics-controls",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "kustomize-metrics-field",
							children: ["Ring", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dropdown, {
								value: activeRing,
								options: rings.map((ring) => ({
									label: ring.name,
									value: ring.name
								})),
								onChange: (event) => setRingChoice(String(event.value ?? "")),
								disabled: rings.length === 0
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "kustomize-metrics-field",
							children: ["Metric", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dropdown, {
								value: activeMetric,
								options: metrics.map((metric) => ({
									label: metric,
									value: metric
								})),
								onChange: (event) => setMetricChoice(String(event.value ?? "")),
								disabled: metrics.length === 0
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							icon: "pi pi-refresh",
							label: "Refresh",
							onClick: () => void load(),
							disabled: loading
						})
					]
				})]
			}),
			requestError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "kustomize-metrics-error",
				role: "alert",
				children: requestError
			}),
			sourceErrors.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "kustomize-metrics-error",
				role: "alert",
				children: [
					source.name,
					": ",
					source.error
				]
			}, source.name)),
			lines.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricsChart, { lines }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "kustomize-metrics-legend",
				children: lines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "kustomize-metrics-legend-item",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "kustomize-metrics-swatch",
						style: { background: chartColor(index) }
					}), line.label]
				}, line.id))
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "kustomize-metrics-empty",
				children: loading ? "Reading ring buffers…" : rings.length === 0 ? "No ring buffers are available in this deployment yet." : `No points in the ${activeRing || "selected"} ring yet — rings fill as captures complete.`
			}),
			answer?.at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "kustomize-metrics-meta",
				children: [
					"Read at ",
					new Date(answer.at).toLocaleString(),
					unit ? ` · ${activeMetric} (${unit})` : activeMetric ? ` · ${activeMetric}` : "",
					sources.length > 0 ? ` · ${sources.map((source) => `${source.namespace}/${source.name}`).join(", ")}` : ""
				]
			})
		]
	});
}
var import_react, import_jsx_runtime, formatValue, formatTime, unitOf;
function init_kustomizeMetricsPage() {
	return (init_kustomizeMetricsPage = __esmMin((() => {
		init_src();
		import_react = /* @__PURE__ */ __toESM(require_react(), 1);
		init_kustomizeMetricsSeries();
		import_jsx_runtime = require_jsx_runtime();
		formatValue = (value) => {
			if (!Number.isFinite(value)) return "0";
			const abs = Math.abs(value);
			if (abs >= 1e9) return `${(value / 1e9).toFixed(1)}G`;
			if (abs >= 1e6) return `${(value / 1e6).toFixed(1)}M`;
			if (abs >= 1e3) return `${(value / 1e3).toFixed(1)}k`;
			if (abs >= 100) return value.toFixed(0);
			if (abs >= 1) return value.toFixed(2);
			return value.toFixed(3);
		};
		formatTime = (at) => new Date(at).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit",
			hour12: false
		});
		unitOf = (kind) => {
			if (kind === "counter") return "/s";
			if (kind === "latency") return "ms";
			return "";
		};
	})))();
}
init_kustomizeMetricsPage();
export { KustomizeMetricsPage };
