window.__ModuleLoader__.load({
	id: "dsh-model-center",
	factory: function (require) {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		var react = require("react");
		var react_jsx_runtime = require("react/jsx-runtime");
		var jsx = react_jsx_runtime.jsx;
		var useState = react.useState;
		var useEffect = react.useEffect;
		var useRef = react.useRef;
		var useCallback = react.useCallback;

		var css = ".mc-root{position:relative;display:inline-block;text-align:left}.mc-btn,.mc-btnOpen{display:inline-flex;align-items:center;gap:.5rem;flex-wrap:nowrap;white-space:nowrap;flex:none;background-color:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);padding:.375rem .75rem;border-radius:.5rem;font:inherit;font-size:.75rem;font-weight:500;cursor:pointer;transition:background-color .2s cubic-bezier(.16,1,.3,1),border-color .2s cubic-bezier(.16,1,.3,1),color .2s cubic-bezier(.16,1,.3,1);box-shadow:0 1px 2px 0 rgb(0 0 0 / .08)}.mc-btn:hover{background-color:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-label-dimmed)}.mc-btnOpen{border-color:var(--dsw-alias-label-dimmed)}.mc-countBadge{display:inline-flex;align-items:center;justify-content:center;min-width:1.125rem;height:1.125rem;padding:0 .25rem;border-radius:9999px;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-tertiary);font-size:.625rem;font-weight:600;line-height:1}.mc-chevron{width:.875rem;height:.875rem;color:var(--dsw-alias-label-tertiary);transition:transform .2s ease}.mc-chevronOpen{transform:rotate(180deg)}.mc-dot{width:.5rem;height:.5rem;border-radius:9999px;background:#22c55e;flex:none;box-shadow:0 0 0 2px rgba(34,197,94,.15)}.mc-panel{position:absolute;right:0;top:calc(100% + 6px);z-index:2000;width:420px;height:min(600px,75vh);display:flex;flex-direction:column;border-radius:12px;border:1px solid var(--dsw-alias-border-l2, rgba(127,127,127,.2));background:var(--dsw-alias-bg-layer-2, #1f2125);box-shadow:0 8px 30px rgba(0,0,0,.35);overflow:hidden;text-align:left}.mc-head{display:flex;align-items:flex-start;justify-content:space-between;gap:.5rem;padding:.625rem 1rem .5rem;border-bottom:1px solid var(--dsw-alias-border-l3)}.mc-title{margin:0;font-size:.8125rem;font-weight:600;color:var(--dsw-alias-label-primary)}.mc-updated{font-size:.6875rem;color:var(--dsw-alias-label-tertiary);margin-top:.125rem}.mc-refresh{background:transparent;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);font-size:.6875rem;padding:.25rem .625rem;border-radius:.375rem;cursor:pointer}.mc-refresh:hover{background-color:var(--dsw-alias-interactive-bg-hover)}.mc-tabs{display:flex;gap:.25rem;padding:.5rem .75rem;border-bottom:1px solid var(--dsw-alias-border-l3)}.mc-tab,.mc-tab,.mc-tabActive{flex:1;text-align:center;background:transparent;border:none;color:var(--dsw-alias-label-secondary);font-size:.75rem;padding:.375rem 0;border-radius:.375rem;cursor:pointer;font-weight:500}.mc-tabActive{background-color:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary);font-weight:600}.mc-status{padding:.375rem 1rem;font-size:.6875rem}.mc-statusOk{color:var(--dsw-alias-state-success-primary)}.mc-statusErr{color:var(--dsw-alias-state-danger-primary,var(--dsw-alias-label-secondary))}.mc-filter{margin:.5rem .75rem;padding:.4rem .625rem;background:var(--dsw-alias-bg-layer-3,var(--dsw-alias-bg-layer-2));border:1px solid var(--dsw-alias-border-l2);border-radius:.5rem;font-size:.75rem;color:var(--dsw-alias-label-primary);width:calc(100% - 1.5rem)}.mc-tabBody{flex:1;min-height:0;display:flex;flex-direction:column}.mc-list{overflow-y:auto;padding:.25rem .5rem .5rem;flex:1;min-height:0}.mc-groupTitle{margin:.5rem .25rem .3125rem;font-size:.75rem;font-weight:700;color:var(--dsw-alias-label-tertiary)}.mc-groupCount{font-weight:400;color:var(--dsw-alias-label-dimmed)}.mc-row{display:flex;align-items:center;gap:.5rem;padding:.375rem .5rem;border-radius:.5rem;cursor:pointer}.mc-row:hover{background-color:var(--dsw-alias-interactive-bg-hover)}.mc-rowActive{background-color:var(--dsw-alias-interactive-bg-hover)}.mc-nameRow{display:flex;align-items:center;gap:.375rem;min-width:0;flex:1}.mc-name{display:block;height:1.25rem;line-height:1.25rem;font-size:.75rem;color:var(--dsw-alias-label-primary);font-weight:500;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mc-badge{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:.125rem;min-width:1.875rem;height:1.25rem;padding:0 .375rem;border-radius:.25rem;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-tertiary);font-size:.625rem;line-height:1;box-sizing:border-box}.mc-badgeOfficial{color:var(--dsw-alias-state-success-primary);border-color:var(--dsw-alias-state-success-primary)}.mc-badgeNormal{color:var(--dsw-alias-label-secondary)}.mc-badgeFree{color:var(--dsw-alias-state-success-primary);border-color:var(--dsw-alias-state-success-primary)}.mc-badgeProbing{color:var(--dsw-alias-state-warning-primary,var(--dsw-alias-label-tertiary));border-color:var(--dsw-alias-state-warning-primary,var(--dsw-alias-border-l2))}.mc-currentTag{flex:none;display:inline-flex;align-items:center;justify-content:center;height:1.25rem;font-size:.625rem;color:var(--dsw-alias-label-tertiary);border:1px solid var(--dsw-alias-border-l2);border-radius:.25rem;padding:0 .3125rem;line-height:1;box-sizing:border-box}.mc-spec{flex:none;display:inline-flex;align-items:center;height:1.25rem;font-size:.625rem;color:var(--dsw-alias-label-secondary);line-height:1}.mc-badgeGhost,.mc-metaGhost{visibility:hidden}.mc-metaGhost{min-width:3rem}.mc-rowStatic{cursor:default}.mc-rowStatic:hover{background-color:transparent}.mc-metaRow{display:flex;align-items:center;gap:.1875rem;margin-left:auto;flex:none;white-space:nowrap}.mc-metaRow .mc-meta{margin-left:0}.mc-metaRow .mc-badge{width:2.75rem;padding:0 .125rem}.mc-meta{flex:none;display:inline-flex;align-items:center;justify-content:flex-end;min-width:3rem;height:1.25rem;font-size:.625rem;color:var(--dsw-alias-label-secondary);white-space:nowrap;margin-left:auto;line-height:1;box-sizing:border-box}.mc-empty{padding:1.25rem;text-align:center;font-size:.75rem;color:var(--dsw-alias-label-tertiary)}.mc-err{padding:.375rem 1rem;font-size:.6875rem;color:var(--dsw-alias-state-danger-primary,var(--dsw-alias-label-secondary))}.mc-foot{display:flex;justify-content:space-between;gap:.5rem;padding:.375rem .75rem .5rem;border-top:1px solid var(--dsw-alias-border-l3);font-size:.6875rem;color:var(--dsw-alias-label-tertiary)}.mc-foot>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mc-srcLink{color:inherit;text-decoration:underline dotted;text-underline-offset:2px;cursor:pointer}.mc-srcLink:hover{color:var(--dsw-alias-label-primary);text-decoration-style:solid}.mc-usageGrid{display:grid;grid-template-columns:1fr 1fr 1.55fr 1fr;gap:.5rem;padding:.625rem .75rem}.mc-usageCell{background:var(--dsw-alias-bg-layer-3,var(--dsw-alias-bg-layer-2));border:1px solid var(--dsw-alias-border-l2);border-radius:.5rem;padding:.5rem .375rem;text-align:center}.mc-usageNum{font-size:.9375rem;font-weight:700;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums;letter-spacing:-.01em;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mc-usageLabel{font-size:.6875rem;color:var(--dsw-alias-label-tertiary);margin-top:.1875rem;letter-spacing:.02em}.mc-rowStatic .mc-meta{font-size:.6875rem}.mc-listPad{padding:.375rem .75rem .625rem}.mc-tableCard{border:1px solid var(--dsw-alias-border-l2);border-radius:8px;overflow:hidden;background:var(--dsw-alias-bg-layer-2);min-width:0}.mc-table{width:100%;border-collapse:collapse;font-size:12px;font-variant-numeric:tabular-nums;min-width:0}.mc-table th,.mc-table td{padding:6px 10px;border-bottom:1px solid var(--dsw-alias-border-l2);text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mc-table thead th{background:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 60%,transparent)}.mc-table th{font-size:11px;font-weight:500;color:var(--dsw-alias-label-tertiary)}.mc-table td{color:var(--dsw-alias-label-primary)}.mc-table tbody tr:last-child td{border-bottom:0}.mc-thRight{text-align:right}.mc-tdRight{text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace}.mc-tdStrong{font-weight:600}.mc-trHover:hover td{background:color-mix(in srgb,var(--dsw-alias-state-info-primary,var(--dsw-alias-state-business-primary)) 6%,transparent)}.mc-modelDot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;vertical-align:middle}";

		var tagId = "dsh-model-center/styles";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			var tag = document.createElement("style");
			tag.dataset.plugin = "dsh-model-center";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}

		var fmtCtx = function (n) { return n >= 1000000 ? (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1) + "M" : n >= 1000 ? Math.round(n / 1000) + "K" : String(n); };
		var shortModelName = function (id) { return String(id ?? "").split("/").pop().replace(/:free$/, ""); };
		var MC_DONUT = [
			"var(--dsw-alias-state-business-primary)",
			"var(--dsw-alias-state-success-primary)",
			"var(--dsw-alias-state-warn-primary)",
			"var(--dsw-alias-state-error-primary)",
			"var(--dsw-alias-state-info-primary, var(--dsw-alias-state-business-primary))",
			"var(--dsw-alias-label-tertiary)",
		];

		function priceBadge(entry) {
			if (!entry || typeof entry !== "object") return null;
			var input = entry.input, output = entry.output;
			if ((typeof input === "number" && input === 0) && (typeof output === "number" && output === 0)) return { text: "免费", free: true };
			if (typeof input !== "number" && typeof output !== "number") return null;
			var cur = entry.currency === "CNY" ? "¥" : "$";
			var f = function (n) { return (typeof n === "number" ? (n >= 100 ? n.toFixed(0) : n >= 1 ? n.toFixed(1) : n.toFixed(3)) : "—"); };
			return { text: cur + f(input) + "/" + cur + f(output), free: false };
		}

		function healthOf(id) {
			var s = String(id ?? "").toLowerCase();
			if (s.indexOf("deepseek") !== -1) return { text: "官方", cls: "mc-badgeOfficial" };
			if (s.indexOf("vision") !== -1) return { text: "未测", cls: "mc-badge" };
			return { text: "正常", cls: "mc-badgeNormal" };
		}

		/** 从模型 id 推导简单的「模型功能」标签（视觉/推理/高速/轻量/实验），无法判断时返回 null。 */
		function modelFunc(id) {
			var s = String(id ?? "").toLowerCase();
			if (s.indexOf("vision") !== -1 || s.indexOf("-vl") !== -1 || s.indexOf("vl-") !== -1) return "视觉";
			if (s.indexOf("pro") !== -1 || s.indexOf("max") !== -1 || s.indexOf("plus") !== -1 || s.indexOf("ultra") !== -1) return "推理";
			if (s.indexOf("flash") !== -1 || s.indexOf("turbo") !== -1 || s.indexOf("fast") !== -1) return "高速";
			if (s.indexOf("mini") !== -1 || s.indexOf("air") !== -1 || s.indexOf("lite") !== -1 || s.indexOf("small") !== -1 || s.indexOf("nano") !== -1) return "轻量";
			if (s.indexOf("exp") !== -1) return "实验";
			return null;
		}

		function FreeModelsTab(props) {
			var dataState = useState(null);
			var data = dataState[0], setData = dataState[1];
			var loadingState = useState(false);
			var loading = loadingState[0], setLoading = loadingState[1];
			var errorState = useState(null);
			var error = errorState[0], setError = errorState[1];
			var queryState = useState("");
			var query = queryState[0], setQuery = queryState[1];
			var selectingState = useState(null);
			var selecting = selectingState[0], setSelecting = selectingState[1];
			var statusState = useState(null);
			var status = statusState[0], setStatus = statusState[1];
			var fetchRef = useRef(0);
			var probeState = useState({});
			var probes = probeState[0], setProbes = probeState[1];
			var autoProbeRef = useRef(false);

			/** 单模型实测（仅 :free），deepseek 官方/视觉不测。返回 Promise。 */
			var runProbe = useCallback(function (modelId) {
				var s = String(modelId ?? "").toLowerCase();
				if ((s.indexOf("deepseek") !== -1 && s.indexOf("vision") === -1) || s.indexOf("vision") !== -1) return Promise.resolve();
				setProbes(function (prev) {
					var n = {}; for (var k in prev) n[k] = prev[k]; n[modelId] = { status: "probing" }; return n;
				});
				return fetch("/api/mc/probe?model=" + encodeURIComponent(modelId)).then(function (r) { return r.json(); }).then(function (d) {
					setProbes(function (prev) {
						var n = {}; for (var k in prev) n[k] = prev[k];
						if (d.ok) n[modelId] = { status: "ok", ms: d.ms };
						else if (d.skipped) delete n[modelId];
						else n[modelId] = { status: "fail", ms: d.ms, error: d.error, code: d.status };
						return n;
					});
				}).catch(function () {});
			}, []);

			/** 批量实测（并发上限 4，最多 40 个）。 */
			var probeAll = useCallback(function (ids) {
				var list = ids.slice(0, 40);
				var idx = 0;
				var workers = Math.min(4, list.length);
				var next = function () {
					if (idx >= list.length) return;
					var id = list[idx++];
					runProbe(id).then(next, next);
				};
				for (var w = 0; w < workers; w++) next();
			}, [runProbe]);
			var current = props.currentModel;
			var groups = props.groups ?? [];

			var load = useCallback(function (force) {
				var id = ++fetchRef.current;
				setLoading(true);
				fetch("/api/mc/free" + (force ? "?force=1" : "")).then(function (res) {
					if (!res.ok) throw new Error("HTTP " + res.status);
					return res.json();
				}).then(function (body) {
					if (id !== fetchRef.current) return;
					setData(body);
					setError(body.lastError ?? null);
					if (props.onCount && Array.isArray(body.value)) props.onCount(body.value.length);
				}).catch(function (e) {
					if (id !== fetchRef.current) return;
					setError(String(e?.message ?? e));
				}).finally(function () {
					if (id === fetchRef.current) setLoading(false);
				});
			}, [props]);

			useEffect(function () { void load(false); }, [load]);

			// 首次加载到数据后，自动实测已配置的免费模型（上限 8 个）。
			useEffect(function () {
				var ms = data?.value ?? [];
				if (autoProbeRef.current || ms.length === 0) return;
				autoProbeRef.current = true;
				var targets = [];
				for (var ai = 0; ai < ms.length && targets.length < 8; ai++) {
					if (routeByModelId.has(ms[ai].id)) targets.push(ms[ai].id);
				}
				void probeAll(targets);
			}, [data]);

			var handleSelect = useCallback(function (provider, modelId) {
				if (props.onSelectModel === undefined) return;
				setSelecting(modelId);
				setStatus(null);
				props.onSelectModel(provider, modelId).then(function () {
					setStatus({ ok: true, text: "已切换到 " + modelId });
					setTimeout(function () { setStatus(null); }, 2500);
				}).catch(function (e) {
					setStatus({ ok: false, text: String(e?.message ?? e) });
				}).finally(function () { setSelecting(null); });
			}, [props]);

			var currentModel = current?.model ?? "";
			var routeByModelId = new Map();
			for (var gi = 0; gi < groups.length; gi++) {
				var g = groups[gi];
				for (var mi = 0; mi < (g.models ?? []).length; mi++) {
					var mm = g.models[mi];
					if (!routeByModelId.has(mm.id)) routeByModelId.set(mm.id, g.id);
				}
			}

			var models = data?.value ?? [];
			var rows = models;
			if (query.trim() !== "") {
				var q = query.trim().toLowerCase();
				rows = rows.filter(function (m) { return (m.id + " " + m.name + " " + m.vendor).toLowerCase().indexOf(q) !== -1; });
			}

			var updatedAt = data?.updatedAt ? new Date(data.updatedAt).toLocaleString("zh-CN", { hour12: false }) : "";

			return jsx("div", { className: "mc-tabBody", children: [
				status ? jsx("div", { className: "mc-status " + (status.ok ? "mc-statusOk" : "mc-statusErr"), children: status.ok ? "✓ " + status.text : "✕ " + status.text }) : null,
				jsx("input", { className: "mc-filter", placeholder: "搜索免费模型…（如 glm / qwen / nemotron）", value: query, onChange: function (e) { setQuery(e.target.value); } }),
				error ? jsx("div", { className: "mc-err", children: "⚠ " + error }) : null,
				jsx("div", { className: "mc-list", children: rows.length === 0
					? jsx("div", { className: "mc-empty", children: error === null && !loading && models.length === 0 ? "暂无数据，点击「刷新」拉取" : "没有匹配的模型" })
					: rows.slice(0, 120).map(function (m) {
						var isCurrent = currentModel === m.id;
						var routeProvider = routeByModelId.get(m.id);
						var isConfigured = routeProvider !== undefined;
						var isSwitching = selecting === m.id;
						var hoverParts = [];
						hoverParts.push(isConfigured ? "点击切换 · 路由 " + routeProvider : m.id + " · 未加入任何模型分组");
						if (typeof m.elo === "number") hoverParts.push("竞技场 Elo " + m.elo);
						else hoverParts.push("无能力评测数据");
						if (m.supportsTools) hoverParts.push("工具调用");
						if (m.supportsReasoning) hoverParts.push("推理模式");
						if (typeof m.paramsB === "number") hoverParts.push("参数量约 " + m.paramsB + "B");
						return jsx("div", {
							key: m.id,
							className: "mc-row" + (isCurrent ? " mc-rowActive" : ""),
							style: isConfigured ? undefined : { opacity: 0.55, cursor: "default" },
							onClick: function () { if (routeProvider !== undefined) void handleSelect(routeProvider, m.id); },
							title: hoverParts.join(" · "),
							children: [
								jsx("span", { className: "mc-nameRow", children: [
									jsx("span", { className: "mc-name", title: m.id, children: shortModelName(m.name || m.id) }),
									typeof m.specialty === "string" && m.specialty !== "" ? jsx("span", { className: "mc-spec", children: m.specialty }) : null,
									isCurrent ? jsx("span", { className: "mc-currentTag", children: "当前" }) : null,
									isSwitching ? jsx("span", { className: "mc-currentTag", children: "切换中…" }) : null,
								] }),
								jsx("span", { className: "mc-metaRow mc-metaRowFree", children: [
									(function () {
										var fs = String(m.id ?? "").toLowerCase();
										if (fs.indexOf("deepseek") !== -1) return jsx("span", { className: "mc-badgeOfficial mc-badge", children: "官方" });
										if (fs.indexOf("vision") !== -1) return jsx("span", { className: "mc-badgeNormal mc-badge", children: "未测" });
										var fp = probes[m.id];
										if (fp && fp.status === "probing") return jsx("span", { className: "mc-badgeProbing mc-badge", children: "检测中…" });
										if (fp && fp.status === "ok") return jsx("span", { className: "mc-badgeFree mc-badge", title: "实测正常 · " + fp.ms + "ms", children: "正常" });
										if (fp && fp.status === "fail" && fp.code === 429) return jsx("span", { className: "mc-badgeProbing mc-badge", title: "今日免费额度已用尽（OpenRouter 限流）", children: "限流" });
										if (fp && fp.status === "fail") return jsx("span", { className: "mc-badgeNormal mc-badge", title: "实测异常" + (fp.error ? " · " + fp.error : ""), children: "异常" });
										return jsx("span", { className: "mc-badgeNormal mc-badge", children: "未测" });
									})(),
									jsx("span", { className: "mc-meta", children: "ctx " + fmtCtx(m.contextLength) }),
								] }),
							],
						});
					}) }),
				jsx("div", { className: "mc-foot", children: [
					jsx("span", { children: "免费模型 " + models.length + " 个" }),
					jsx("span", { title: "数据源 https://openrouter.ai/api/v1/models · 能力分 artificialanalysis.ai", children: ["API 提供方 ", jsx("a", { className: "mc-srcLink", href: "https://openrouter.ai", target: "_blank", rel: "noreferrer noopener", children: "OpenRouter" }), " · 每 6h 自动刷新"] }),
				] }),
			] });
		}

		function DealsTab(props) {
			var dataState = useState(null);
			var data = dataState[0], setData = dataState[1];
			var balanceState = useState(null);
			var balance = balanceState[0], setBalance = balanceState[1];
			var loadingState = useState(false);
			var loading = loadingState[0], setLoading = loadingState[1];
			var errorState = useState(null);
			var error = errorState[0], setError = errorState[1];
			var queryState = useState("");
			var query = queryState[0], setQuery = queryState[1];
			var selectingState = useState(null);
			var selecting = selectingState[0], setSelecting = selectingState[1];
			var statusState = useState(null);
			var status = statusState[0], setStatus = statusState[1];
			var fetchRef = useRef(0);
			var current = props.currentModel;

			var load = useCallback(function () {
				var id = ++fetchRef.current;
				setLoading(true);
				fetch("/api/mc/pricing").then(function (res) {
					if (!res.ok) throw new Error("HTTP " + res.status);
					return res.json();
				}).then(function (body) {
					if (id !== fetchRef.current) return;
					setData(body);
					setError(body.lastError ?? null);
				}).catch(function (e) {
					if (id !== fetchRef.current) return;
					setError(String(e?.message ?? e));
				}).finally(function () {
					if (id === fetchRef.current) setLoading(false);
				});
			}, []);

			var loadBalance = useCallback(function () {
				fetch("/api/mc/balance").then(function (res) { return res.ok ? res.json() : null; }).then(function (body) { setBalance(body?.value ?? null); }).catch(function () {});
			}, []);

			useEffect(function () { void load(); void loadBalance(); }, [load, loadBalance]);

			var handleSelect = useCallback(function (provider, modelId) {
				if (props.onSelectModel === undefined) return;
				setSelecting(provider + ":" + modelId);
				setStatus(null);
				props.onSelectModel(provider, modelId).then(function (ok) {
					if (ok) {
						setStatus({ ok: true, text: "已切换到 " + modelId + " (" + provider + ")" });
						setTimeout(function () { setStatus(null); }, 2500);
					} else {
						setStatus({ ok: false, text: "切换失败：" + modelId + " (" + provider + ")" });
					}
				}).catch(function (e) {
					setStatus({ ok: false, text: String(e?.message ?? e) });
				}).finally(function () { setSelecting(null); });
			}, [props]);

			var currentProvider = current?.provider ?? "";
			var currentModel = current?.model ?? "";
			var groups = props.groups ?? [];
			var teamoGroup = null;
			for (var ti = 0; ti < groups.length; ti++) { if (groups[ti].id === "teamo") { teamoGroup = groups[ti]; break; } }
			var teamoIds = new Set((teamoGroup?.models ?? []).map(function (m) { return m.id; }));
			var fallbackIds = ["deepseek-v4-pro", "deepseek-v4-pro-free", "deepseek-v4-flash", "deepseek-v4-flash-free", "deepseek-v4-flash-vision-exp", "glm-5.2", "glm-4-flash", "gpt-5.5", "claude-sonnet-5"];
			var configuredIds = teamoIds.size > 0 ? teamoIds : new Set(fallbackIds);

			var models = data?.value ?? [];
			var rows = query.trim() === "" ? models.filter(function (m) { return configuredIds.has(m.id); }) : models;
			if (query.trim() !== "") {
				var q = query.trim().toLowerCase();
				rows = rows.filter(function (m) { return (m.id + " " + (m.display_name ?? "")).toLowerCase().indexOf(q) !== -1; });
			}
			rows = rows.slice().sort(function (x, y) {
				var px = x?.cost?.input, py = y?.cost?.input;
				if (typeof px === "number" && typeof py === "number") return px - py;
				if (typeof px === "number") return -1;
				if (typeof py === "number") return 1;
				return 0;
			});

			function offLabel(m) {
				var c = m?.cost ?? {}, lc = m?.list_cost ?? {};
				var a = lc.input, b = c.input;
				if (typeof a === "number" && typeof b === "number" && a > 0) {
					var p = (1 - b / a) * 100;
					p = p < 0.05 ? 0 : p;
					if (p >= 30) return { text: p.toFixed(0) + "% off", cls: "mc-badgeOff" };
					if (p > 0) return { text: p.toFixed(0) + "% off", cls: "mc-badge" };
				}
				return { text: "原价", cls: "mc-badge" };
			}
			var fmt = function (n, digits) { return n == null ? "—" : "$" + (typeof n === "number" ? n.toFixed(digits ?? 3) : String(n)); };
			var balanceVal = balance?.balance?.value ?? null;
			var balanceText = balanceVal == null ? "" : "$" + Number(balanceVal).toFixed(2);
			var updatedAt = data?.updatedAt ? new Date(data.updatedAt).toLocaleTimeString("zh-CN", { hour12: false }) : "";

			return jsx("div", { className: "mc-tabBody", children: [
				status ? jsx("div", { className: "mc-status " + (status.ok ? "mc-statusOk" : "mc-statusErr"), children: status.ok ? "✓ " + status.text : "✕ " + status.text }) : null,
				jsx("input", { className: "mc-filter", placeholder: "搜索全部模型…（如 gpt / claude / deepseek）", value: query, onChange: function (e) { setQuery(e.target.value); } }),
				error ? jsx("div", { className: "mc-err", children: "⚠ " + error }) : null,
				jsx("div", { className: "mc-list", children: rows.length === 0
					? jsx("div", { className: "mc-empty", children: "没有匹配的模型" })
					: rows.slice(0, query.trim() === "" ? 30 : 80).map(function (m) {
						var c = m.cost ?? {}, lc = m.list_cost ?? {};
						var off = offLabel(m);
						var isCurrent = currentProvider === "teamo" && currentModel === m.id;
						var isSelecting = selecting === "teamo:" + m.id;
						var unconfigured = !configuredIds.has(m.id);
						var quota = (m.cost && ((typeof m.cost.input === "number" && m.cost.input === 0) || (typeof m.cost.output === "number" && m.cost.output === 0))) ? "免费" : null;
						var hasCtx = typeof m.contextLength === "number" && m.contextLength > 0;
						return jsx("div", {
							key: m.id,
							className: "mc-row" + (isCurrent ? " mc-rowActive" : ""),
							style: unconfigured ? { opacity: 0.55, cursor: "default" } : undefined,
							onClick: function () { if (!unconfigured) void handleSelect("teamo", m.id); },
							title: (unconfigured ? m.id + " 未在 teamo 提供商配置（无法切换）" : "点击切换到 " + m.id) + (hasCtx ? " · 上下文 " + fmtCtx(m.contextLength) : ""),
							children: [
								jsx("span", { className: "mc-nameRow", children: [
									jsx("span", { className: "mc-name", title: m.id, children: m.display_name ?? m.id }),
									modelFunc(m.id) ? jsx("span", { className: "mc-spec", children: modelFunc(m.id) }) : null,
									isCurrent ? jsx("span", { className: "mc-currentTag", children: "当前" }) : null,
									isSelecting ? jsx("span", { className: "mc-currentTag", children: "切换中…" }) : null,
								] }),
								jsx("span", { className: "mc-metaRow mc-metaRowDeals", children: [
									quota ? jsx("span", { className: "mc-badgeNormal mc-badge", children: quota }) : jsx("span", { className: "mc-badge mc-badgeGhost" }),
									jsx("span", { className: "mc-badgeNormal mc-badge", children: isSelecting ? "切换中" : off.text }),
									hasCtx ? jsx("span", { className: "mc-meta", title: "上下文 " + m.contextLength.toLocaleString("zh-CN") + " tokens（OpenRouter 目录匹配）", children: "ctx " + fmtCtx(m.contextLength) }) : null,
									jsx("span", { className: "mc-meta", title: "输入 " + fmt(c.input, 4) + " / 输出 " + fmt(c.output, 4) + "（官方 " + fmt(lc.input) + "/" + fmt(lc.output) + "）", children: fmt(c.input, 2) + "/" + fmt(c.output, 2) }),
								] }),
							],
						});
					}) }),
				jsx("div", { className: "mc-foot", children: [
					jsx("span", { children: balanceText ? "余额 " + balanceText : "价格 USD/1M tokens" }),
					jsx("span", { title: "数据源 https://api.teamorouter.cn", children: ["API 提供方 ", jsx("a", { className: "mc-srcLink", href: "https://teamorouter.cn", target: "_blank", rel: "noreferrer noopener", children: "TeamoRouter" }), " · 更新于 " + (updatedAt || (loading ? "加载中…" : "暂无数据"))] }),
				] }),
			] });
		}

		function SwitchTab(props) {
			var pricingState = useState(null);
			var pricing = pricingState[0], setPricing = pricingState[1];
			var domesticState = useState(null);
			var domestic = domesticState[0], setDomestic = domesticState[1];
			var statusState = useState(null);
			var status = statusState[0], setStatus = statusState[1];
			var selectingState = useState(null);
			var selecting = selectingState[0], setSelecting = selectingState[1];
			var queryState = useState("");
			var query = queryState[0], setQuery = queryState[1];
			var current = props.currentModel;
			var groups = props.groups ?? [];

			var loadPrices = useCallback(function () {
				fetch("/api/mc/pricing").then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { setPricing(d?.value ?? null); }).catch(function () {});
				fetch("/api/mc/prices").then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { setDomestic(d?.value ?? null); }).catch(function () {});
			}, []);

			useEffect(function () { loadPrices(); }, [loadPrices]);

			var currentProvider = current?.provider ?? "";
			var currentModel = current?.model ?? "";

			var priceMap = new Map();
			var ctxMap = new Map();
			for (var pi = 0; pi < (pricing ?? []).length; pi++) {
				var pm = pricing[pi];
				if (pm && pm.id) {
					priceMap.set(pm.id, { currency: "USD", input: pm.cost?.input, output: pm.cost?.output });
					if (typeof pm.contextLength === "number" && pm.contextLength > 0) ctxMap.set(pm.id, pm.contextLength);
				}
			}

			var handleSelect = useCallback(function (provider, modelId) {
				if (props.onSelectModel === undefined) return;
				setSelecting(provider + ":" + modelId);
				setStatus(null);
				props.onSelectModel(provider, modelId).then(function (ok) {
					if (ok) {
						setStatus({ ok: true, text: "已切换到 " + modelId });
						setTimeout(function () { setStatus(null); }, 2500);
					} else {
						setStatus({ ok: false, text: "切换失败：" + modelId });
					}
				}).catch(function (e) {
					setStatus({ ok: false, text: String(e?.message ?? e) });
				}).finally(function () { setSelecting(null); });
			}, [props]);

			var filtered = groups.filter(function (g) {
				var gi = String(g.id ?? "").toLowerCase();
				var gn = String(g.name ?? "").toLowerCase();
				return gi.indexOf("teamo") === -1 && gi.indexOf("openrouter") === -1 && gn.indexOf("teamo") === -1 && gn.indexOf("openrouter") === -1;
			});

			var ql = query.trim().toLowerCase();
			if (ql !== "") {
				filtered = filtered.map(function (g) {
					var matches = (g.models ?? []).filter(function (m) {
						return (String(m.id ?? "") + " " + String(m.name ?? "")).toLowerCase().indexOf(ql) !== -1;
					});
					return { id: g.id, name: g.name, models: matches };
				}).filter(function (g) { return g.models.length > 0; });
			}

			return jsx("div", { className: "mc-tabBody", children: [
				status ? jsx("div", { className: "mc-status " + (status.ok ? "mc-statusOk" : "mc-statusErr"), children: status.ok ? "✓ " + status.text : "✕ " + status.text }) : null,
				jsx("input", { className: "mc-filter", placeholder: "搜索模型…（如 deepseek / glm / qwen）", value: query, onChange: function (e) { setQuery(e.target.value); } }),
				jsx("div", { className: "mc-list", children: filtered.length === 0
					? jsx("div", { className: "mc-empty", children: ql !== "" ? "没有匹配的模型" : "模型目录加载中…或点击「刷新」" })
					: filtered.map(function (g) {
						var groupCurrent = g.id === currentProvider;
						return jsx("div", { key: g.id, className: "mc-group", children: [
							jsx("p", { className: "mc-groupTitle", children: [
								g.name,
								jsx("span", { className: "mc-groupCount", children: " (" + g.models.length + ")" }),
							] }),
							g.models.map(function (m) {
								var isCurrent = groupCurrent && currentModel === m.id;
								var isSelecting = selecting === g.id + ":" + m.id;
								var pb = priceBadge(domestic?.[m.id]) ?? priceBadge(priceMap.get(m.id));
								var pctx = ctxMap.get(m.id);
								var h = healthOf(m.id);
								return jsx("div", {
									key: m.id,
									className: "mc-row" + (isCurrent ? " mc-rowActive" : ""),
									onClick: function () { void handleSelect(g.id, m.id); },
									title: ("点击切换到 " + m.id + " (" + g.name + ")") + (pctx ? " · 上下文 " + fmtCtx(pctx) : ""),
									children: [
										jsx("span", { className: "mc-nameRow", children: [
											jsx("span", { className: "mc-name", title: m.id, children: shortModelName(m.name || m.id) }),
											modelFunc(m.id) ? jsx("span", { className: "mc-spec", children: modelFunc(m.id) }) : null,
											isCurrent ? jsx("span", { className: "mc-currentTag", children: "当前" }) : null,
											isSelecting ? jsx("span", { className: "mc-currentTag", children: "切换中…" }) : null,
										] }),
										jsx("span", { className: "mc-metaRow mc-metaRowSwitch", children: [
											jsx("span", { className: "mc-badgeNormal mc-badge", children: h.text }),
											pctx ? jsx("span", { className: "mc-meta", title: "上下文 " + pctx.toLocaleString("zh-CN") + " tokens（OpenRouter 目录匹配）", children: "ctx " + fmtCtx(pctx) }) : null,
											pb ? jsx("span", { className: "mc-meta", children: pb.text }) : jsx("span", { className: "mc-meta mc-metaGhost" }),
										] }),
									],
								});
							}),
						] });
					}) }),
				jsx("div", { className: "mc-foot", children: [
					jsx("span", { children: filtered.length + " 个提供商" }),
					jsx("span", { children: "点击模型行直接切换 · 价格 TeamoRouter/本地" }),
				] }),
			] });
		}

		function UsageTab() {
			var dataState = useState(null);
			var data = dataState[0], setData = dataState[1];
			var errorState = useState(null);
			var error = errorState[0], setError = errorState[1];
			var loadingState = useState(false);
			var loading = loadingState[0], setLoading = loadingState[1];

			var load = useCallback(function () {
				setLoading(true);
				fetch("/api/dsh-usage-stats/summary").then(function (res) {
					if (!res.ok) throw new Error("HTTP " + res.status);
					return res.json();
				}).then(function (body) {
					setData(body);
					setError(null);
				}).catch(function (e) {
					setError(String(e?.message ?? e));
				}).finally(function () { setLoading(false); });
			}, []);

			useEffect(function () { void load(); }, [load]);

			var tokens = data?.tokens ?? {};
			var cost = data?.cost;
			var modelList = data?.byModel ?? [];
			var windowText = data ? (data.from === data.to ? data.from : data.from + " ~ " + data.to) : "";
			var fmtNum = function (n) { return (typeof n === "number" ? n.toLocaleString("zh-CN") : "—"); };
			var fmtTok = function (n) { return n >= 1000000 ? (n / 1000000).toFixed(2) + "M" : n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n); };
			var cur = data?.costCurrency;
			var costSym = cur === "USD" ? "$" : cur && cur !== "CNY" ? cur + " " : "¥";

			return jsx("div", { className: "mc-tabBody", children: [
				error ? jsx("div", { className: "mc-err", children: "⚠ " + error }) : null,
				jsx("div", { className: "mc-usageGrid", children: [
					jsx("div", { className: "mc-usageCell", children: [
						jsx("div", { className: "mc-usageNum", children: fmtNum(data?.requests) }),
						jsx("div", { className: "mc-usageLabel", children: "请求" }),
					] }),
					jsx("div", { className: "mc-usageCell", children: [
						jsx("div", { className: "mc-usageNum", children: fmtNum(data?.turns) }),
						jsx("div", { className: "mc-usageLabel", children: "回合" }),
					] }),
					jsx("div", { className: "mc-usageCell", children: [
						jsx("div", { className: "mc-usageNum", children: fmtNum(tokens.total) }),
						jsx("div", { className: "mc-usageLabel", children: "总 tokens" }),
					] }),
					jsx("div", { className: "mc-usageCell", children: [
						jsx("div", { className: "mc-usageNum", children: typeof cost === "number" ? cost.toFixed(4) : "—" }),
						jsx("div", { className: "mc-usageLabel", children: "费用" }),
					] }),
				] }),
				jsx("div", { className: "mc-list mc-listPad", children: [
					jsx("div", { className: "mc-groupTitle", children: windowText ? "按模型 · " + windowText : "按模型" }),
					modelList.length === 0
						? jsx("div", { className: "mc-empty", children: loading ? "加载中…" : "暂无用量数据" })
						: jsx("div", { className: "mc-tableCard", children: jsx("table", { className: "mc-table", children: [
							jsx("thead", { children: jsx("tr", { children: [
								jsx("th", { children: "模型" }),
								jsx("th", { className: "mc-thRight", children: "请求" }),
								jsx("th", { className: "mc-thRight", children: "tokens" }),
								jsx("th", { className: "mc-thRight", children: "费用" }),
							] }) }),
							jsx("tbody", { children: modelList.map(function (m, i) {
								return jsx("tr", { key: m.model, className: "mc-trHover", title: m.model, children: [
									jsx("td", { children: [
										jsx("span", { className: "mc-modelDot", style: { background: MC_DONUT[i % MC_DONUT.length] } }),
										jsx("strong", { children: m.model === "__unknown__" ? "未知模型" : shortModelName(m.model) }),
									] }),
									jsx("td", { className: "mc-tdRight", children: fmtNum(m.requests) }),
									jsx("td", { className: "mc-tdRight mc-tdStrong", children: typeof m.tokens === "number" ? fmtTok(m.tokens) : "—" }),
									jsx("td", { className: "mc-tdRight", children: (typeof m.cost === "number" ? costSym + m.cost.toFixed(4) : "—") }),
								] });
							}) }),
						] }) }),
				] }),
				jsx("div", { className: "mc-foot", children: [
					jsx("span", { children: "活跃天数 " + (data?.activeDays ?? 0) + " · 缓存命中率 " + (data?.avgCacheHitRate != null ? Math.round(data.avgCacheHitRate * 100) + "%" : "—") + " · 来源本机日志" }),
					jsx("button", { className: "mc-refresh", type: "button", onClick: function () { void load(); }, children: loading ? "刷新中…" : "刷新" }),
				] }),
			] });
		}

		function ModelCenterButton(props) {
			var rootRef = useRef(null);
			var openState = useState(false);
			var open = openState[0], setOpen = openState[1];
			var tabState = useState("free");
			var tab = tabState[0], setTab = tabState[1];
			var current = props.currentModel;
			var groups = props.groups ?? [];
			var currentModel = current?.model ?? "";

			useEffect(function () {
				if (!open) return;
				var onPointerDown = function (event) {
					if (rootRef.current !== null && !rootRef.current.contains(event.target)) setOpen(false);
				};
				var onKeyDown = function (event) { if (event.key === "Escape") setOpen(false); };
				document.addEventListener("pointerdown", onPointerDown);
				document.addEventListener("keydown", onKeyDown);
				return function () {
					document.removeEventListener("pointerdown", onPointerDown);
					document.removeEventListener("keydown", onKeyDown);
				};
			}, [open]);

			useEffect(function () {
				if (open) props.onRefreshDirectory?.();
			}, [open]);

			var freeCount = props.freeCount;

			return jsx("div", { className: "mc-root", ref: rootRef, children: [
				jsx("button", {
					className: "mc-btn" + (open ? " mc-btnOpen" : ""),
					type: "button",
					"aria-expanded": open,
					"aria-haspopup": "true",
					onClick: function () { setOpen(function (v) { return !v; }); },
					title: "模型中心 · " + (currentModel ? "当前 " + currentModel : "免费 / 优惠 / 切换 / 用量统计"),
					children: [
						jsx("span", { className: "mc-dot", "aria-hidden": "true" }),
						jsx("span", { children: "模型中心" }),
					],
				}),
				open ? jsx("div", { className: "mc-panel", children: [
					jsx("div", { className: "mc-head", children: [
						jsx("div", { children: [
							jsx("p", { className: "mc-title", children: "模型中心" }),
							jsx("div", { className: "mc-updated", children: currentModel ? "当前模型 " + shortModelName(currentModel) : "" }),
						] }),
						jsx("button", { className: "mc-refresh", type: "button", onClick: function () { props.onRefreshDirectory?.(); }, children: "刷新目录" }),
					] }),
					jsx("div", { className: "mc-tabs", children: [
						jsx("button", { type: "button", className: tab === "free" ? "mc-tabActive" : "mc-tab", onClick: function () { setTab("free"); }, children: "免费模型" }),
						jsx("button", { type: "button", className: tab === "deals" ? "mc-tabActive" : "mc-tab", onClick: function () { setTab("deals"); }, children: "优惠模型" }),
						jsx("button", { type: "button", className: tab === "switch" ? "mc-tabActive" : "mc-tab", onClick: function () { setTab("switch"); props.onRefreshDirectory?.(); }, children: "切换模型" }),
						jsx("button", { type: "button", className: tab === "usage" ? "mc-tabActive" : "mc-tab", onClick: function () { setTab("usage"); }, children: "用量统计" }),
					] }),
					tab === "free" ? jsx(FreeModelsTab, { currentModel: current, groups: groups, onSelectModel: props.onSelectModel, onCount: function (n) { props.setFreeCount?.(n); } }) : null,
					tab === "deals" ? jsx(DealsTab, { currentModel: current, groups: groups, onSelectModel: props.onSelectModel }) : null,
					tab === "switch" ? jsx(SwitchTab, { currentModel: current, groups: groups, onSelectModel: props.onSelectModel }) : null,
					tab === "usage" ? jsx(UsageTab, {}) : null,
				] }) : null,
			] });
		}

		function ModelCenterSlot(props) {
			var directory = props.useDirectory(function (s) { return s; });
			var current = directory?.current ?? null;
			var groups = directory?.groups ?? [];
			var fcState = useState(null);
			var freeCount = fcState[0], setFreeCount = fcState[1];
			return jsx(ModelCenterButton, {
				currentModel: current,
				groups: groups,
				freeCount: freeCount,
				setFreeCount: setFreeCount,
				onSelectModel: props.onSelectModel,
				onRefreshDirectory: props.onRefreshDirectory,
			});
		}

		var name = "model-center";
		var inject = ["slots"];

		function apply(ctx) {
			ctx.inject(["slots", "modelDirectories"], function (scope) {
				scope.slots.inject("conversation.session.header.utilities", function () {
					return scope.slots.register({
						name: "conversation.session.header.utilities",
						id: "model-center",
						order: 30,
						inject: function (sessionId) {
							var directory = scope.modelDirectories.directoryFor(sessionId);
							return {
								hooks: { directory: directory.store },
								onSelectModel: function (provider, modelId) {
									return directory.select({ provider: provider, model: modelId }).then(function () { return true; }).catch(function (err) { throw new Error(String(err?.message ?? err)); });
								},
								onRefreshDirectory: function () { void directory.load().catch(function () {}); },
							};
						},
					}, ModelCenterSlot);
				});
			});
		}

		exports.apply = apply;
		exports.inject = inject;
		exports.name = name;
		return module.exports;
	},
});
