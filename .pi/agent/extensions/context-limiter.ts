import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CONFIG_DIR_NAME, getAgentDir, type ExtensionAPI, type ExtensionContext } from "@earendil-works/pi-coding-agent";

const CONFIG_NAME = "context-limiter.json";
const STATUS_KEY = "context-limiter";

interface Config {
	/** Notify the user and show the footer status in yellow. */
	warnAt: number;
	/** Notify the user, and the agent if notifyAgent, and show the footer status in red. */
	alertAt: number;
	/** Also tell the agent at alertAt, so it can wrap up. */
	notifyAgent: boolean;
	/** Compact once the agent settles at or above this size, and show the footer status in the accent color. */
	compactAt: number;
	/** "auto" compacts right away; "ask" asks the user first. */
	compact: "auto" | "ask";
	/** Extra instructions for the summary of the compactions this extension starts. */
	summaryInstructions: string;
	/** Tell the agent after every compaction; it can't tell on its own when recent messages were kept. */
	notifyCompaction: boolean;
}

const DEFAULTS: Readonly<Config> = Object.freeze({
	warnAt: 40_000,
	alertAt: 70_000,
	notifyAgent: true,
	compactAt: 100_000,
	compact: "auto",
	summaryInstructions:
		"Keep the summary under 4,000 characters. Keep goals, decisions, user preferences, open items and next steps. " +
		"Drop resolved threads and details that can be re-read from files or git. " +
		"List the docs that were read, so they can be re-read after this compaction if needed.",
	notifyCompaction: true,
});

type Level = "none" | "warn" | "alert";
const RANK: Record<Level, number> = { none: 0, warn: 1, alert: 2 };

const fmt = (n: number): string => n.toLocaleString("en-US");

function validate(config: Config): string | null {
	const { warnAt, alertAt, compactAt, compact } = config;
	if (![warnAt, alertAt, compactAt].every((n) => typeof n === "number")) return "thresholds must be numbers";
	if (!(warnAt <= alertAt && alertAt <= compactAt)) return "expected warnAt <= alertAt <= compactAt";
	if (compact !== "auto" && compact !== "ask") return 'compact must be "auto" or "ask"';
	if (typeof config.notifyAgent !== "boolean") return "notifyAgent must be a boolean";
	if (typeof config.summaryInstructions !== "string") return "summaryInstructions must be a string";
	if (typeof config.notifyCompaction !== "boolean") return "notifyCompaction must be a boolean";
	return null;
}

/** A missing file is no config; an unreadable or unparsable one is reported and skipped. */
function readConfigFile(ctx: ExtensionContext, path: string): Partial<Config> {
	let raw: string;
	try {
		raw = readFileSync(path, "utf8");
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code !== "ENOENT" && ctx.hasUI)
			ctx.ui.notify(`context-limiter: can't read ${path}, skipping it (${(error as Error).message})`, "error");
		return {};
	}
	try {
		const parsed: unknown = JSON.parse(raw);
		if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) return parsed as Partial<Config>;
		throw new Error("expected a JSON object");
	} catch (error) {
		if (ctx.hasUI) ctx.ui.notify(`context-limiter: invalid ${path}, skipping it (${(error as Error).message})`, "error");
		return {};
	}
}

/** Defaults, then the global file in the agent dir, then the project's file; later keys win. One bad key discards both files. */
function loadConfig(ctx: ExtensionContext): Config {
	const globalPath = join(getAgentDir(), CONFIG_NAME);
	const projectPath = join(ctx.cwd, CONFIG_DIR_NAME, CONFIG_NAME);
	const config: Config = { ...DEFAULTS, ...readConfigFile(ctx, globalPath), ...readConfigFile(ctx, projectPath) };
	const problem = validate(config);
	if (!problem) return config;
	if (ctx.hasUI)
		ctx.ui.notify(`context-limiter: invalid merged config (${problem}), using defaults; check ${globalPath} and ${projectPath}`, "error");
	return DEFAULTS;
}

function levelFor(tokens: number, config: Config): Level {
	if (tokens >= config.alertAt) return "alert";
	if (tokens >= config.warnAt) return "warn";
	return "none";
}

function showStatus(ctx: ExtensionContext, tokens: number, level: Level, compactAt: number): void {
	if (!ctx.hasUI) return;
	const label = `ctx ${fmt(tokens)}`;
	let text: string | undefined;
	// Not a Level: past compactAt the context is about to be compacted, so there is nothing new to notify.
	// Hardcoded bold bright red on black, regardless of theme, so it can't be mistaken for the alert colour.
	if (tokens >= compactAt) text = `\x1b[1;91;40m ${label} \x1b[22;39;49m`;
	else if (level !== "none") text = ctx.ui.theme.fg(level === "alert" ? "error" : "warning", label);
	ctx.ui.setStatus(STATUS_KEY, text);
}

function clearStatus(ctx: ExtensionContext): void {
	if (ctx.hasUI) ctx.ui.setStatus(STATUS_KEY, undefined);
}

export default function (pi: ExtensionAPI): void {
	let config: Config = DEFAULTS;
	let notified: Level = "none";
	let compacting = false;
	// Set when a compaction fails or the user declines, so we don't retry after every reply.
	let compactionSkipped = false;

	function reset(): void {
		notified = "none";
		compacting = false;
		compactionSkipped = false;
	}

	function notify(ctx: ExtensionContext, tokens: number, level: Level): void {
		const threshold = level === "alert" ? config.alertAt : config.warnAt;
		const size = `Context size is ~${fmt(tokens)} tokens (crossed the ${fmt(threshold)} threshold).`;
		if (ctx.hasUI) ctx.ui.notify(size, "warning");
		if (level !== "alert" || !config.notifyAgent) return;
		pi.sendMessage(
			{
				customType: STATUS_KEY,
				content: `${size} Consider wrapping up the current task.`,
				display: true,
			},
			{ deliverAs: "steer" },
		);
	}

	// For callbacks that run late: ctx goes stale if the session was replaced or reloaded meanwhile,
	// and an uncaught throw from a stale ctx kills the process.
	function notifyIfAlive(ctx: ExtensionContext, message: string): void {
		try {
			if (ctx.hasUI) ctx.ui.notify(message, "error");
		} catch {
			// Stale ctx: nothing left to notify.
		}
	}

	async function maybeCompact(ctx: ExtensionContext): Promise<void> {
		const tokens = ctx.getContextUsage()?.tokens ?? null;
		if (compacting || compactionSkipped || tokens === null || tokens < config.compactAt) return;
		// Claimed before the dialog so a second settle can't open another one.
		compacting = true;

		if (config.compact === "ask") {
			const message = `Context is ~${fmt(tokens)} tokens (limit ${fmt(config.compactAt)}).`;
			const confirmed = ctx.hasUI && (await ctx.ui.confirm("Compact the session?", message));
			if (!confirmed) compactionSkipped = true;
			// ctx.compact() aborts the agent, so never compact if a run started while the dialog was open.
			if (!confirmed || !ctx.isIdle()) {
				compacting = false;
				return;
			}
		}

		if (ctx.hasUI) ctx.ui.notify(`context-limiter: compacting at ~${fmt(tokens)} tokens`, "info");
		// session_compact resets state on success.
		ctx.compact({
			customInstructions: config.summaryInstructions || undefined,
			onError: (error) => {
				compacting = false;
				compactionSkipped = true;
				notifyIfAlive(ctx, `context-limiter: compaction failed (${error.message})`);
			},
		});
	}

	pi.on("session_start", (_event, ctx) => {
		config = loadConfig(ctx);
		reset();
		// Resumed sessions would otherwise show nothing until the first turn ends.
		const tokens = ctx.getContextUsage()?.tokens ?? null;
		if (tokens !== null) showStatus(ctx, tokens, levelFor(tokens, config), config.compactAt);
	});

	pi.on("turn_end", (_event, ctx) => {
		// null right after compaction, until the next response reports usage.
		const tokens = ctx.getContextUsage()?.tokens ?? null;
		if (tokens === null) return;

		const level = levelFor(tokens, config);
		showStatus(ctx, tokens, level, config.compactAt);
		if (RANK[level] > RANK[notified]) notify(ctx, tokens, level);
		notified = level;
		if (level === "none") compactionSkipped = false;
	});

	// Covers every compaction: ours, pi's own, and manual /compact.
	pi.on("session_compact", (_event, ctx) => {
		clearStatus(ctx);
		reset();
		if (!config.notifyCompaction) return;
		// Steer reaches a run that continues after compaction; when idle, it waits for the next prompt.
		pi.sendMessage({
			customType: STATUS_KEY,
			content: "The conversation was just compacted: earlier messages were replaced by a summary.",
			display: true,
		});
	});

	// Not agent_end: pi may still retry or continue there, and ctx.compact() aborts the run.
	pi.on("agent_settled", (event, ctx) => {
		if (event.aborted) return;
		// Not awaited: a confirm dialog must not hold up pi's settle.
		maybeCompact(ctx).catch((error: Error) => {
			compacting = false;
			notifyIfAlive(ctx, `context-limiter: ${error.message}`);
		});
	});
}
