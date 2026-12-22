import { n as __esmMin } from "./rolldown-runtime-DpEnGzO4.js";
import { ht as init_types, yt as orchestrator } from "./iframe-DKTLrMeX.js";
// ../../core/blong-gogo/src/orchestrator/impl/scheduleCron.ts
function parseNumber(value, field, min, max) {
	if (!/^\d+$/.test(value)) throw new Error(`cron ${field} field '${value}' is not a number`);
	const number = Number(value);
	if (!Number.isInteger(number) || number < min || number > max) throw new Error(`cron ${field} field '${value}' is outside ${min}-${max}`);
	return number;
}
function parseField(raw, field, min, max, normalize) {
	const trimmed = raw.trim();
	if (!trimmed) throw new Error(`cron ${field} field is empty`);
	const values = /* @__PURE__ */ new Set();
	const parts = trimmed.split(",");
	for (const rawPart of parts) {
		const part = rawPart.trim();
		if (!part) throw new Error(`cron ${field} field has an empty list item`);
		if (/[A-Za-z]/.test(part)) throw new Error(`cron ${field} field accepts numbers only, not '${part}'`);
		const [rangePart, stepPart, extra] = part.split("/");
		if (extra !== void 0) throw new Error(`cron ${field} field '${part}' has too many steps`);
		let step = 1;
		if (stepPart !== void 0) {
			if (!/^\d+$/.test(stepPart) || Number(stepPart) < 1) throw new Error(`cron ${field} field step '${stepPart}' must be a positive integer`);
			step = Number(stepPart);
		}
		let start;
		let end;
		if (rangePart === "*") {
			start = min;
			end = max;
		} else if (rangePart.includes("-")) {
			const [left, right, more] = rangePart.split("-");
			if (more !== void 0) throw new Error(`cron ${field} field range '${rangePart}' is malformed`);
			start = parseNumber(left, field, min, max);
			end = parseNumber(right, field, min, max);
			if (end < start) throw new Error(`cron ${field} field range '${rangePart}' ends before it starts`);
		} else {
			start = parseNumber(rangePart, field, min, max);
			end = stepPart !== void 0 ? max : start;
		}
		for (let value = start; value <= end; value += step) values.add(normalize ? normalize(value) : value);
	}
	if (values.size === 0) throw new Error(`cron ${field} field matches nothing`);
	return {
		values: [...values].sort((a, b) => a - b),
		restricted: !trimmed.startsWith("*")
	};
}
/** Parse a five-field cron expression, refusing names and out-of-range values. */
function cronParse(expression) {
	if (typeof expression !== "string") throw new Error("cron expression must be a string");
	const fields = expression.trim().split(/\s+/);
	if (fields.length !== 5) throw new Error(`cron expression must have five fields (${FIELD_NAMES.join(" ")}): '${expression}'`);
	const parsed = fields.map((field, index) => parseField(field, FIELD_NAMES[index], FIELD_RANGES[index][0], FIELD_RANGES[index][1], index === 4 ? (value) => value === 7 ? 0 : value : void 0));
	return {
		minute: parsed[0],
		hour: parsed[1],
		dayOfMonth: parsed[2],
		month: parsed[3],
		dayOfWeek: parsed[4]
	};
}
function formatter(timeZone) {
	let instance = formatters.get(timeZone);
	if (!instance) {
		instance = new Intl.DateTimeFormat("en-US", {
			timeZone,
			hourCycle: "h23",
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit"
		});
		formatters.set(timeZone, instance);
	}
	return instance;
}
function partsInZone(ms, timeZone) {
	const parts = formatter(timeZone).formatToParts(new Date(ms));
	const values = {};
	for (const part of parts) {
		if (part.type === "literal") continue;
		values[part.type] = Number(part.value);
	}
	const hour = values.hour === 24 ? 0 : values.hour ?? 0;
	return {
		year: values.year ?? 0,
		month: values.month ?? 1,
		day: values.day ?? 1,
		hour,
		minute: values.minute ?? 0,
		second: values.second ?? 0
	};
}
function zoneOffset(ms, timeZone) {
	const parts = partsInZone(ms, timeZone);
	return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second) - Math.floor(ms / 1e3) * 1e3;
}
/**
* The earlier UTC instant matching a wall-clock time, or `undefined` when that wall time does not
* exist (the spring-forward gap). The probes pick up both sides of a DST change so a repeated
* wall time resolves to the earlier instant.
*/
function resolveWallTime(wall, timeZone) {
	const wallMs = Date.UTC(wall.year, wall.month - 1, wall.day, wall.hour, wall.minute, 0);
	const offsets = /* @__PURE__ */ new Set();
	for (const probe of [
		-48,
		-24,
		0,
		24,
		48
	]) offsets.add(zoneOffset(wallMs + probe * 36e5, timeZone));
	let earliest;
	for (const offset of offsets) {
		const instant = wallMs - offset;
		const parts = partsInZone(instant, timeZone);
		if (parts.year === wall.year && parts.month === wall.month && parts.day === wall.day && parts.hour === wall.hour && parts.minute === wall.minute && parts.second === 0 && (earliest === void 0 || instant < earliest)) earliest = instant;
	}
	return earliest;
}
function daysInMonth(year, month) {
	return new Date(Date.UTC(year, month, 0)).getUTCDate();
}
function dayMatches(parsed, year, month, day) {
	const dom = parsed.dayOfMonth.values.includes(day);
	const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
	const dow = parsed.dayOfWeek.values.includes(weekday);
	if (parsed.dayOfMonth.restricted && parsed.dayOfWeek.restricted) return dom || dow;
	if (parsed.dayOfMonth.restricted) return dom;
	if (parsed.dayOfWeek.restricted) return dow;
	return true;
}
function incrementMinute(wall) {
	wall.minute += 1;
	if (wall.minute < 60) return;
	wall.minute = 0;
	wall.hour += 1;
	if (wall.hour < 24) return;
	wall.hour = 0;
	wall.day += 1;
	const dim = daysInMonth(wall.year, wall.month);
	if (wall.day <= dim) return;
	wall.day = 1;
	wall.month += 1;
	if (wall.month <= 12) return;
	wall.month = 1;
	wall.year += 1;
}
function asMillis(value) {
	if (value instanceof Date) return value.getTime();
	if (typeof value === "number") return value;
	return new Date(value).getTime();
}
/**
* The first occurrence strictly after `after`, in `timeZone` (UTC when omitted).
*
* The search walks wall-clock fields with carry rather than minute by minute, so a sparse
* expression such as `0 0 29 2 *` costs a handful of steps per year.
*/
function cronNext(expression, after, timeZone = "UTC") {
	const parsed = cronParse(expression);
	const afterMs = asMillis(after);
	if (!Number.isFinite(afterMs)) throw new Error("cronNext needs a valid instant");
	const zone = timeZone || "UTC";
	const parts = partsInZone(afterMs, zone);
	const wall = {
		year: parts.year,
		month: parts.month,
		day: parts.day,
		hour: parts.hour,
		minute: parts.minute
	};
	incrementMinute(wall);
	const minutes = parsed.minute.values;
	const hours = parsed.hour.values;
	const months = parsed.month.values;
	const maxYear = parts.year + 100;
	let guard = 0;
	while (wall.year <= maxYear) {
		if (++guard > 5e5) throw new Error(`cron '${expression}' has no occurrence after ${new Date(afterMs).toISOString()}`);
		if (!months.includes(wall.month)) {
			const nextMonth = months.find((month) => month > wall.month);
			if (nextMonth === void 0) {
				wall.year += 1;
				wall.month = months[0];
			} else wall.month = nextMonth;
			wall.day = 1;
			wall.hour = 0;
			wall.minute = 0;
			continue;
		}
		if (wall.minute > 59) {
			wall.minute = 0;
			wall.hour += 1;
		}
		if (wall.hour > 23) {
			wall.hour = 0;
			wall.day += 1;
		}
		const dim = daysInMonth(wall.year, wall.month);
		if (wall.day > dim) {
			wall.day = 1;
			wall.month += 1;
			if (wall.month > 12) {
				wall.month = 1;
				wall.year += 1;
			}
			wall.hour = 0;
			wall.minute = 0;
			continue;
		}
		if (!dayMatches(parsed, wall.year, wall.month, wall.day)) {
			wall.day += 1;
			wall.hour = 0;
			wall.minute = 0;
			continue;
		}
		if (!hours.includes(wall.hour)) {
			const nextHour = hours.find((hour) => hour > wall.hour);
			if (nextHour === void 0) {
				wall.day += 1;
				wall.hour = 0;
				wall.minute = 0;
			} else {
				wall.hour = nextHour;
				wall.minute = 0;
			}
			continue;
		}
		if (!minutes.includes(wall.minute)) {
			const nextMinute = minutes.find((minute) => minute > wall.minute);
			if (nextMinute === void 0) {
				wall.hour += 1;
				wall.minute = 0;
				continue;
			}
			wall.minute = nextMinute;
		}
		const instant = resolveWallTime(wall, zone);
		if (instant === void 0 || instant <= afterMs) {
			incrementMinute(wall);
			continue;
		}
		return new Date(instant);
	}
	throw new Error(`cron '${expression}' has no occurrence within 100 years after ${new Date(afterMs).toISOString()}`);
}
var FIELD_NAMES, FIELD_RANGES, formatters;
function init_scheduleCron() {
	return (init_scheduleCron = __esmMin((() => {
		FIELD_NAMES = [
			"minute",
			"hour",
			"day-of-month",
			"month",
			"day-of-week"
		];
		FIELD_RANGES = [
			[0, 59],
			[0, 23],
			[1, 31],
			[1, 12],
			[0, 7]
		];
		formatters = /* @__PURE__ */ new Map();
	})))();
}
// ../../core/blong-gogo/src/orchestrator/impl/schedulePlan.ts
function asDate(value) {
	if (value === null || value === void 0 || value === "") return void 0;
	const date = value instanceof Date ? value : new Date(String(value));
	return Number.isNaN(date.getTime()) ? void 0 : date;
}
/**
* Answer `wait` while the stored time is still ahead, `run` for the due occurrence (or once when
* catch-up opts in to a missed one), and `skip` when a gap is to be moved past without a run.
*/
function schedulePlan({ record, now, settings }) {
	const nowDate = asDate(now);
	if (!nowDate) throw new Error("schedulePlan needs a valid now");
	const zone = record.scheduleTimeZone || settings?.timeZone || "UTC";
	const expression = record.scheduleCron;
	const stored = asDate(record.scheduleNextRunAt);
	if (!stored) return {
		action: "skip",
		scheduleNextRunAt: cronNext(expression, nowDate, zone).toISOString()
	};
	const nowMs = nowDate.getTime();
	if (stored.getTime() > nowMs) return {
		action: "wait",
		scheduleNextRunAt: stored.toISOString()
	};
	const occurrence = stored.toISOString();
	let steps = 1;
	let cursor = stored;
	while (steps <= SCHEDULE_MAX_STEPS) {
		const next = cronNext(expression, cursor, zone);
		if (next.getTime() > nowMs) break;
		cursor = next;
		steps += 1;
	}
	if (steps === 1) return {
		action: "run",
		occurrence,
		scheduleNextRunAt: cronNext(expression, stored, zone).toISOString()
	};
	const nextAfterNow = cronNext(expression, nowDate, zone).toISOString();
	return record.scheduleCatchUp ? {
		action: "run",
		occurrence,
		scheduleNextRunAt: nextAfterNow
	} : {
		action: "skip",
		scheduleNextRunAt: nextAfterNow
	};
}
var SCHEDULE_MAX_STEPS;
function init_schedulePlan() {
	return (init_schedulePlan = __esmMin((() => {
		init_scheduleCron();
		SCHEDULE_MAX_STEPS = 1e3;
	})))();
}
// ../../core/blong-gogo/src/orchestrator/impl/scheduleLoop.ts
/** Resolve the defaults for a port's configuration block. */
function scheduleSettings(settings) {
	const config = settings && typeof settings === "object" ? settings : {};
	return {
		refreshMs: Number(config.refreshMs ?? 3e4),
		leaseMs: Number(config.leaseMs ?? 6e4),
		heartbeatMs: Number(config.heartbeatMs ?? 2e4),
		retryMs: Number(config.retryMs ?? 5e3),
		timeZone: config.timeZone ?? "UTC",
		resultMaxBytes: Number(config.resultMaxBytes ?? 8192),
		start: config.start !== false,
		state: config.state ?? {},
		job: config.job ?? {}
	};
}
function keyOf(record) {
	return String(record.scheduleId ?? record.scheduleName);
}
function maybeBool(value) {
	if (value === void 0 || value === null) return void 0;
	if (typeof value === "boolean") return value;
	if (typeof value === "number") return value !== 0;
	if (typeof value === "string") return value !== "" && value !== "0" && value !== "false";
	return Boolean(value);
}
function storedIso(date) {
	return (/* @__PURE__ */ new Date(date.getTime() - date.getTimezoneOffset() * 6e4)).toISOString();
}
function isoOrNull(value) {
	if (value === null || value === void 0 || value === "") return null;
	if (value instanceof Date) return Number.isNaN(value.getTime()) ? String(value) : storedIso(value);
	const text = String(value).trim();
	const sql = /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}:\d{2}(?:\.\d+)?)$/.exec(text);
	if (sql) return (/* @__PURE__ */ new Date(`${sql[1]}T${sql[2]}Z`)).toISOString();
	const date = new Date(text);
	if (Number.isNaN(date.getTime())) return text;
	return date.toISOString();
}
function normalizeRecord(raw) {
	const record = { ...raw };
	record.scheduleNextRunAt = isoOrNull(record.scheduleNextRunAt);
	record.scheduleLastStartedAt = isoOrNull(record.scheduleLastStartedAt);
	record.scheduleLastFinishedAt = isoOrNull(record.scheduleLastFinishedAt);
	record.scheduleRunningUntil = isoOrNull(record.scheduleRunningUntil);
	const enabled = maybeBool(record.scheduleEnabled);
	if (enabled !== void 0) record.scheduleEnabled = enabled;
	const catchUp = maybeBool(record.scheduleCatchUp);
	if (catchUp !== void 0) record.scheduleCatchUp = catchUp;
	if (record.scheduleParallelism !== void 0) record.scheduleParallelism = Number(record.scheduleParallelism);
	if (record.scheduleRunningCount !== void 0) record.scheduleRunningCount = Number(record.scheduleRunningCount);
	if (record.scheduleLastDurationMs !== void 0 && record.scheduleLastDurationMs !== null) record.scheduleLastDurationMs = Number(record.scheduleLastDurationMs);
	return record;
}
function paramsOf(value) {
	if (value && typeof value === "object" && !Array.isArray(value)) return value;
	if (typeof value === "string" && value.trim()) try {
		const parsed = JSON.parse(value);
		if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed;
	} catch {}
	return {};
}
function resultTextOf(value) {
	if (value === void 0) return "null";
	try {
		const text = JSON.stringify(value);
		return text === void 0 ? "null" : text;
	} catch {
		return "null";
	}
}
function errorTextOf(error) {
	if (error instanceof Error) return error.message;
	return typeof error === "string" ? error : String(error);
}
function truncateBytes(text, maxBytes) {
	if (!Number.isFinite(maxBytes) || maxBytes <= 0) return text;
	const encoded = new TextEncoder().encode(text);
	if (encoded.length <= maxBytes) return text;
	return new TextDecoder().decode(encoded.subarray(0, maxBytes));
}
function createScheduleLoop(options) {
	const settings = scheduleSettings(options.settings);
	const { state, dispatch, signal, log } = options;
	const nowFn = () => {
		const value = options.now ? options.now() : /* @__PURE__ */ new Date();
		return value instanceof Date ? value : new Date(value);
	};
	let records = /* @__PURE__ */ new Map();
	const inFlight = /* @__PURE__ */ new Map();
	const retries = /* @__PURE__ */ new Map();
	let lastRefresh = -Infinity;
	let stopped = false;
	const emit = (name, params) => {
		try {
			signal?.[name]?.(params);
		} catch {}
	};
	const replaceRecord = (key, record) => {
		records.set(key, normalizeRecord(record));
	};
	const nextDelayMs = (nowArg) => {
		const nowMs = (nowArg instanceof Date ? nowArg : nowArg ? new Date(nowArg) : nowFn()).getTime();
		if (stopped) return settings.refreshMs;
		const refreshRemaining = lastRefresh === -Infinity ? 0 : Math.max(0, settings.refreshMs - (nowMs - lastRefresh));
		let earliest = Infinity;
		for (const record of records.values()) {
			if (record.scheduleEnabled === false) continue;
			const key = keyOf(record);
			const retryAt = retries.get(key);
			if (retryAt !== void 0) earliest = Math.min(earliest, retryAt - nowMs);
			const due = record.scheduleNextRunAt ? Date.parse(record.scheduleNextRunAt) : NaN;
			if (Number.isFinite(due)) earliest = Math.min(earliest, due - nowMs);
		}
		const delay = Math.min(refreshRemaining, earliest);
		return Math.max(0, Number.isFinite(delay) ? delay : settings.refreshMs);
	};
	const refresh = async ($meta) => {
		if (stopped) return {
			count: 0,
			nextDelayMs: settings.refreshMs
		};
		const nowDate = nowFn();
		try {
			const found = await state.find($meta);
			const list = Array.isArray(found) ? found : Array.isArray(found?.items) ? found.items : [];
			const next = /* @__PURE__ */ new Map();
			for (const raw of list) {
				if (!raw || typeof raw !== "object") continue;
				let record = normalizeRecord(raw);
				const key = keyOf(record);
				if (!record.scheduleNextRunAt) try {
					const nextRunAt = cronNext(record.scheduleCron, nowDate, record.scheduleTimeZone || settings.timeZone).toISOString();
					record = normalizeRecord((await state.edit({ schedule: {
						scheduleId: record.scheduleId,
						scheduleNextRunAt: nextRunAt
					} }, $meta))?.schedule ?? {
						...record,
						scheduleNextRunAt: nextRunAt
					});
				} catch (error) {
					log?.warn?.({ err: error }, "schedule could not store a null next run time");
				}
				next.set(key, record);
			}
			records = next;
			lastRefresh = nowDate.getTime();
		} catch (error) {
			emit("frameworkScheduleRefreshFailed", { error: errorTextOf(error) });
			log?.warn?.({ err: error }, "schedule refresh failed");
		}
		return {
			count: records.size,
			nextDelayMs: nextDelayMs(nowDate)
		};
	};
	const execute = async (record, occurrence, $meta) => {
		const key = keyOf(record);
		const startedMs = nowFn().getTime();
		inFlight.set(key, (inFlight.get(key) ?? 0) + 1);
		emit("frameworkScheduleJobStarted", {
			scheduleId: record.scheduleId,
			scheduleName: record.scheduleName,
			occurrence
		});
		let status = "success";
		let resultText = null;
		let errorText = null;
		const dispatchMeta = {
			...$meta ?? {},
			method: record.scheduleMethod,
			mtid: "request"
		};
		let heartbeat;
		if (settings.heartbeatMs > 0 && settings.leaseMs > 0 && settings.heartbeatMs < Infinity) {
			heartbeat = setInterval(() => {
				Promise.resolve().then(() => state.edit({ schedule: {
					scheduleId: record.scheduleId,
					scheduleRunningUntil: new Date(nowFn().getTime() + settings.leaseMs).toISOString()
				} }, $meta)).catch((error) => {
					log?.warn?.({ err: error }, "schedule lease heartbeat failed");
				});
			}, settings.heartbeatMs);
			heartbeat.unref?.();
		}
		try {
			resultText = truncateBytes(resultTextOf(await dispatch(paramsOf(record.scheduleParamsJSON), dispatchMeta)), settings.resultMaxBytes);
		} catch (error) {
			status = "failed";
			errorText = truncateBytes(errorTextOf(error), settings.resultMaxBytes);
		} finally {
			if (heartbeat) clearInterval(heartbeat);
		}
		const finishedMs = nowFn().getTime();
		const durationMs = Math.max(0, finishedMs - startedMs);
		const finishedAt = new Date(finishedMs).toISOString();
		const complete = {
			scheduleId: record.scheduleId,
			occurrence,
			status,
			durationMs,
			resultText,
			errorText,
			now: finishedAt
		};
		try {
			const answer = await state.complete(complete, $meta);
			if (answer && answer.ok === false) log?.warn?.({ scheduleId: record.scheduleId }, "schedule completion found no row");
		} catch (error) {
			log?.warn?.({ err: error }, "schedule complete failed");
		}
		const current = records.get(key) ?? record;
		replaceRecord(key, {
			...current,
			scheduleLastStartedAt: new Date(startedMs).toISOString(),
			scheduleLastFinishedAt: finishedAt,
			scheduleLastStatus: status,
			scheduleLastDurationMs: durationMs,
			scheduleLastResult: resultText,
			scheduleLastError: errorText,
			scheduleRunningCount: Math.max(Number(current.scheduleRunningCount ?? 0) - 1, 0),
			...Number(current.scheduleRunningCount ?? 0) <= 1 ? { scheduleRunningUntil: null } : {}
		});
		inFlight.set(key, Math.max((inFlight.get(key) ?? 1) - 1, 0));
		if (status === "success") emit("frameworkScheduleJobFinished", {
			scheduleId: record.scheduleId,
			scheduleName: record.scheduleName,
			occurrence,
			durationMs
		});
		else emit("frameworkScheduleJobFailed", {
			scheduleId: record.scheduleId,
			scheduleName: record.scheduleName,
			occurrence,
			durationMs,
			error: errorText ?? ""
		});
		return {
			scheduleId: record.scheduleId,
			scheduleName: record.scheduleName,
			occurrence,
			status,
			durationMs,
			resultText,
			errorText
		};
	};
	const tick = async ($meta) => {
		if (stopped) return {
			ran: 0,
			skipped: 0,
			nextDelayMs: settings.refreshMs
		};
		const passNow = nowFn();
		const passMs = passNow.getTime();
		if (passMs - lastRefresh >= settings.refreshMs) await refresh($meta);
		let ran = 0;
		let skipped = 0;
		for (const record of [...records.values()]) {
			if (stopped) break;
			const key = keyOf(record);
			if (record.scheduleEnabled === false) continue;
			if ((inFlight.get(key) ?? 0) > 0) continue;
			const retryAt = retries.get(key);
			if (retryAt !== void 0 && passMs < retryAt) continue;
			let plan;
			try {
				plan = schedulePlan({
					record,
					now: passNow,
					settings
				});
			} catch (error) {
				log?.warn?.({
					err: error,
					scheduleId: record.scheduleId
				}, "schedule could not plan a record");
				continue;
			}
			if (plan.action === "wait") continue;
			if (plan.action === "skip") {
				if (record.scheduleNextRunAt !== plan.scheduleNextRunAt) try {
					const edited = await state.edit({ schedule: {
						scheduleId: record.scheduleId,
						scheduleNextRunAt: plan.scheduleNextRunAt
					} }, $meta);
					replaceRecord(key, edited?.schedule ?? {
						...record,
						scheduleNextRunAt: plan.scheduleNextRunAt
					});
				} catch (error) {
					log?.warn?.({ err: error }, "schedule could not store a skipped occurrence");
				}
				skipped += 1;
				continue;
			}
			const occurrence = plan.occurrence ?? record.scheduleNextRunAt ?? void 0;
			if (!occurrence) continue;
			const claim = {
				scheduleId: record.scheduleId,
				occurrence,
				scheduleNextRunAt: plan.scheduleNextRunAt,
				scheduleRunningUntil: new Date(passMs + settings.leaseMs).toISOString(),
				now: passNow.toISOString()
			};
			let claimed = false;
			try {
				claimed = (await state.claim(claim, $meta))?.claimed === true;
			} catch (error) {
				log?.warn?.({ err: error }, "schedule claim failed");
				continue;
			}
			if (!claimed) {
				retries.set(key, passMs + settings.retryMs);
				emit("frameworkScheduleClaimRefused", {
					scheduleId: record.scheduleId,
					scheduleName: record.scheduleName,
					occurrence
				});
				skipped += 1;
				continue;
			}
			retries.delete(key);
			replaceRecord(key, {
				...record,
				scheduleNextRunAt: plan.scheduleNextRunAt
			});
			await execute(record, occurrence, $meta);
			ran += 1;
		}
		return {
			ran,
			skipped,
			nextDelayMs: nextDelayMs(nowFn())
		};
	};
	const run = async (name, $meta) => {
		if (stopped) throw new Error("schedule loop is stopped");
		const findRecord = () => [...records.values()].find((record) => String(record.scheduleId) === name || record.scheduleName === name || keyOf(record) === name);
		let record = findRecord();
		if (!record) {
			await refresh($meta);
			record = findRecord();
		}
		if (!record) throw new Error(`schedule job '${name}' not found`);
		const key = keyOf(record);
		if (!record.scheduleNextRunAt) {
			const nextRunAt = cronNext(record.scheduleCron, nowFn(), record.scheduleTimeZone || settings.timeZone).toISOString();
			try {
				record = normalizeRecord((await state.edit({ schedule: {
					scheduleId: record.scheduleId,
					scheduleNextRunAt: nextRunAt
				} }, $meta))?.schedule ?? {
					...record,
					scheduleNextRunAt: nextRunAt
				});
				replaceRecord(key, record);
			} catch (error) {
				log?.warn?.({ err: error }, "schedule could not store a null next run time");
			}
		}
		const occurrence = record.scheduleNextRunAt ?? nowFn().toISOString();
		return execute(record, occurrence, $meta);
	};
	const stop = () => {
		stopped = true;
	};
	return {
		tick,
		refresh,
		run,
		nextDelayMs,
		stop
	};
}
function init_scheduleLoop() {
	return (init_scheduleLoop = __esmMin((() => {
		init_scheduleCron();
		init_schedulePlan();
	})))();
}
// ../../core/blong-gogo/src/orchestrator/impl/scheduleMemory.ts
function timeOf(value) {
	if (value === null || value === void 0 || value === "") return void 0;
	const ms = (value instanceof Date ? value : new Date(String(value))).getTime();
	return Number.isNaN(ms) ? void 0 : ms;
}
function sameInstant(left, right) {
	const leftMs = timeOf(left);
	const rightMs = timeOf(right);
	if (leftMs !== void 0 && rightMs !== void 0) return leftMs === rightMs;
	return String(left ?? "") === String(right ?? "");
}
function jobRecord(name, spec, settings) {
	return {
		scheduleId: name,
		scheduleName: spec.name ?? name,
		scheduleMethod: spec.method,
		scheduleParamsJSON: spec.params ?? {},
		scheduleCron: spec.cron,
		scheduleTimeZone: spec.timeZone ?? settings?.timeZone ?? "UTC",
		scheduleParallelism: spec.parallelism ?? 1,
		scheduleCatchUp: spec.catchUp ?? false,
		scheduleEnabled: spec.enabled ?? true,
		scheduleNextRunAt: null,
		scheduleLastStartedAt: null,
		scheduleLastFinishedAt: null,
		scheduleLastStatus: null,
		scheduleLastDurationMs: null,
		scheduleLastResult: null,
		scheduleLastError: null,
		scheduleRunningCount: 0,
		scheduleRunningUntil: null
	};
}
function copy(record) {
	return { ...record };
}
/** Build the four store methods over a `Map`; no database and no clock of its own. */
function scheduleMemory(settings) {
	const rows = /* @__PURE__ */ new Map();
	const ensureJobs = () => {
		for (const [name, spec] of Object.entries(settings?.job ?? {})) if (!rows.has(name)) rows.set(name, jobRecord(name, spec, settings));
	};
	return {
		async find() {
			ensureJobs();
			return [...rows.values()].map(copy);
		},
		async claim(params) {
			ensureJobs();
			const key = String(params.scheduleId);
			const row = rows.get(key);
			if (!row) return { claimed: false };
			if (row.scheduleEnabled === false || Number(row.scheduleEnabled) === 0) return { claimed: false };
			if (!sameInstant(row.scheduleNextRunAt, params.occurrence)) return { claimed: false };
			const until = timeOf(row.scheduleRunningUntil);
			const now = timeOf(params.now) ?? Date.now();
			const leaseExpired = until === void 0 || until < now;
			const count = Number(row.scheduleRunningCount ?? 0);
			const parallelism = Number(row.scheduleParallelism ?? 1);
			if (!leaseExpired && count >= parallelism) return { claimed: false };
			row.scheduleNextRunAt = params.scheduleNextRunAt;
			row.scheduleRunningCount = leaseExpired ? 1 : count + 1;
			row.scheduleRunningUntil = params.scheduleRunningUntil;
			row.scheduleLastStartedAt = params.now;
			return { claimed: true };
		},
		async complete(params) {
			const row = rows.get(String(params.scheduleId));
			if (!row) return { ok: false };
			const count = Math.max(Number(row.scheduleRunningCount ?? 0) - 1, 0);
			row.scheduleRunningCount = count;
			if (count === 0) row.scheduleRunningUntil = null;
			row.scheduleLastFinishedAt = params.now;
			row.scheduleLastStatus = params.status;
			row.scheduleLastDurationMs = params.durationMs;
			row.scheduleLastResult = params.resultText ?? null;
			row.scheduleLastError = params.errorText ?? null;
			return { ok: true };
		},
		async edit(params) {
			const id = params.schedule.scheduleId;
			const key = String(id);
			const existing = rows.get(key);
			const next = {
				...existing ?? {},
				...params.schedule,
				scheduleId: existing?.scheduleId ?? id
			};
			rows.set(key, next);
			return { schedule: copy(next) };
		}
	};
}
// ../../core/blong-gogo/src/orchestrator/common/schedule.ts
function replyOf(value) {
	return Promise.resolve(value);
}
/**
* A `remote.dispatch` answers the value beside the response metadata; unwrap it, and surface an
* error envelope as a thrown error so the caller's failure path sees it.
*/
function answerOf(answered) {
	if (!Array.isArray(answered) || answered.length !== 2) return answered;
	const envelope = answered[1];
	if (!envelope || typeof envelope !== "object") return answered;
	if (envelope.mtid === "response") return answered[0];
	if (envelope.mtid === "error") throw answered[0];
	return answered;
}
function buildState(remote, memory, names = {}) {
	const call = (method, params, $meta) => replyOf(remote.dispatch(params, {
		...$meta ?? {},
		method,
		mtid: "request"
	})).then(answerOf);
	const { find, claim, complete, edit } = names;
	return {
		find: find ? async ($meta) => await call(find, {}, $meta) : ($meta) => memory.find($meta),
		claim: claim ? async (params, $meta) => await call(claim, params, $meta) : (params, $meta) => memory.claim(params, $meta),
		complete: complete ? async (params, $meta) => await call(complete, params, $meta) : (params, $meta) => memory.complete(params, $meta),
		edit: edit ? async (params, $meta) => await call(edit, params, $meta) : (params, $meta) => memory.edit(params, $meta)
	};
}
function snapshotSlice(next, id) {
	if (!next || typeof next !== "object") return void 0;
	const root = next;
	if (root[id] && typeof root[id] === "object") return root[id];
	let current = root;
	for (const part of id.split(".")) {
		if (!current || typeof current !== "object" || !(part in current)) return void 0;
		current = current[part];
	}
	return current && typeof current === "object" ? current : void 0;
}
function clearTimer(self) {
	if (self.scheduleTimer !== void 0) {
		clearTimeout(self.scheduleTimer);
		self.scheduleTimer = void 0;
	}
}
function arm(self) {
	clearTimer(self);
	if (!self.scheduleActive || self.scheduleStopped || !self.scheduleLoop) return;
	if (!scheduleSettings(self.config).start) return;
	const delay = self.scheduleLoop.nextDelayMs();
	const loop = self.scheduleLoop;
	const timer = setTimeout(() => {
		self.scheduleTimer = void 0;
		if (!self.scheduleLoop || self.scheduleLoop !== loop) return;
		if (!self.scheduleActive || self.scheduleStopped) return;
		Promise.resolve(loop.tick()).catch((error) => self.log?.warn?.({ err: error }, "schedule tick failed")).finally(() => {
			if (self.scheduleLoop === loop) arm(self);
		});
	}, Math.max(0, delay));
	timer.unref?.();
	self.scheduleTimer = timer;
}
function rebuild(self, remote) {
	clearTimer(self);
	self.scheduleLoop?.stop();
	const settings = scheduleSettings(self.config);
	const state = buildState(remote, scheduleMemory(settings), settings.state);
	const loop = createScheduleLoop({
		settings: self.config,
		state,
		dispatch: (params, $meta) => replyOf(remote.dispatch(params, $meta)).then(answerOf),
		signal: self.signal,
		log: self.log
	});
	self.scheduleLoop = loop;
	if (!self.scheduleActive || !settings.start) return;
	Promise.resolve(loop.tick()).catch((error) => self.log?.warn?.({ err: error }, "schedule tick failed")).finally(() => {
		if (self.scheduleLoop === loop) arm(self);
	});
}
var schedule_default;
function init_schedule() {
	return (init_schedule = __esmMin((() => {
		init_types();
		init_scheduleLoop();
		schedule_default = orchestrator(({ remote }) => ({
			activation: { default: {
				refreshMs: 3e4,
				leaseMs: 6e4,
				heartbeatMs: 2e4,
				retryMs: 5e3,
				timeZone: "UTC",
				resultMaxBytes: 8192,
				start: true,
				state: {},
				job: {}
			} },
			start() {
				super.connect();
				const started = super.start();
				const self = this;
				self.scheduleActive = true;
				self.scheduleStopped = false;
				rebuild(self, remote);
				return started;
			},
			stop() {
				const self = this;
				self.scheduleActive = false;
				self.scheduleStopped = true;
				clearTimer(self);
				self.scheduleLoop?.stop();
				self.scheduleLoop = void 0;
				return super.stop?.();
			},
			async configChanged(_diff, next) {
				const self = this;
				const slice = self.config?.id ? snapshotSlice(next, self.config.id) : void 0;
				if (slice) {
					const state = slice.state ? {
						...self.config.state ?? {},
						...slice.state
					} : self.config.state;
					Object.assign(self.config, slice, state ? { state } : {});
				}
				if (self.scheduleStopped) return;
				rebuild(self, remote);
			},
			async tick($meta) {
				const self = this;
				if (!self.scheduleLoop) rebuild(self, remote);
				const result = await self.scheduleLoop.tick($meta);
				if (self.scheduleActive && !self.scheduleStopped) arm(self);
				return result;
			},
			async refresh($meta) {
				const self = this;
				if (!self.scheduleLoop) rebuild(self, remote);
				const result = await self.scheduleLoop.refresh($meta);
				if (self.scheduleActive && !self.scheduleStopped) arm(self);
				return result;
			},
			async run(name, $meta) {
				const self = this;
				if (!self.scheduleLoop) rebuild(self, remote);
				return self.scheduleLoop.run(name, $meta);
			}
		}));
	})))();
}
init_schedule();
export { schedule_default as default };
