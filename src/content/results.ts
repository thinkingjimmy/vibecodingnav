/**
 * [INPUT]: 依赖 Result 契约与设计稿中的榜单行
 * [OUTPUT]: 对外提供按基准存放的成绩，名次与分数只在这里出现一次
 * [POS]: src/content 的成绩表，场景页与模型页都从这里读
 * [PROTOCOL]: 变更时更新此头部，然后检查 README.md
 */
import type { Ci, Result, VendorId, WeightClass } from "@/lib/contracts";
import android1 from "./boards/android-1.json";
import androidLong from "./boards/android-long.json";
import deepsweRows from "./boards/deepswe.json";
import frontiercodeRows from "./boards/frontiercode.json";
import frontiercodeOctRows from "./boards/frontiercode-2026-10-28.json";
import frontiercode1Rows from "./boards/frontiercode-1.json";
import sudoRows from "./boards/sudo.json";
import terminalRows from "./boards/terminal.json";
import convexNoRows from "./boards/convex-no.json";
import convexWithRows from "./boards/convex-with.json";
import convex124NoRows from "./boards/convex-124-no.json";
import convex124WithRows from "./boards/convex-124-with.json";
import imageToWebdevRows from "./boards/image-to-webdev.json";
import webdevRows from "./boards/webdev.json";
import slopIndexRows from "./boards/slop-index.json";
import eqbenchCreativeWritingRows from "./boards/eqbench-creative-writing.json";

interface BoardJson {
  rank: number;
  label: string;
  modelSlug?: string;
  effort?: string;
  vendor?: VendorId;
  letter?: string;
  org?: string;
  licenseText?: string;
  weights?: WeightClass;
  agent?: string;
  agentOrg?: string;
  score: number;
  scoreText: string;
  ciText?: string;
  ciPm?: number;
  ciLow?: number;
  ciHigh?: number;
  rankSpread?: string;
  votes?: string;
  tokenPrice?: string;
  runCost?: string;
  context?: string;
  completion?: string;
  latency?: string;
  tokens?: string;
  passRate?: string;
  flagRate?: string;
  releaseDate?: string;
  preliminary?: boolean;
  provisional?: "autoeval";
}

function displayedScore(row: BoardJson) {
  if (row.scoreText.includes("%")) {
    const match = row.scoreText.match(/[\d.]+/);
    if (match) return Number(match[0]);
  }
  return row.score;
}

function boardCi(row: BoardJson): Ci | undefined {
  if (row.ciPm != null) return { kind: "pm", value: row.ciPm };
  if (row.ciLow != null && row.ciHigh != null) return { kind: "range", low: row.ciLow, high: row.ciHigh };
  return undefined;
}

function board(benchmark: string, asOf: string, rows: BoardJson[], version?: string): Result[] {
  return rows.map((row) => ({
    benchmark,
    asOf,
    version,
    rank: row.rank,
    rankSpread: row.rankSpread,
    provisional: row.provisional,
    modelSlug: row.modelSlug,
    label: row.label,
    vendor: row.vendor,
    letter: row.letter,
    org: row.org,
    licenseText: row.licenseText,
    weights: row.weights,
    agent: row.agent,
    agentOrg: row.agentOrg,
    effort: row.effort,
    setting: [row.effort, row.agent].filter(Boolean).join(" · ") || undefined,
    score: displayedScore(row),
    scoreText: row.scoreText,
    ci: boardCi(row),
    ciText: row.ciText,
    votes: row.votes,
    tokenPrice: row.tokenPrice,
    runCost: row.runCost,
    context: row.context,
    completion: row.completion,
    latency: row.latency,
    tokens: row.tokens,
    passRate: row.passRate,
    flagRate: row.flagRate,
    releaseDate: row.releaseDate,
    preliminary: row.preliminary || undefined,
  }));
}

interface ConvexSource {
  model: string;
  formattedName?: string;
  totalScore: number;
  runCount: number;
  averageRunCostUsd: number;
  sourceIndex: number;
}

/** 只映射已有模型页的行。名次按来源全表计算，未映射的行留出空号。日期档用 effort 分开，不并成一行。 */
const CONVEX_MODEL: Record<string, { slug: string; effort?: string }> = {
  "anthropic/claude-fable-5.2": { slug: "claude-fable-5-2" },
  "anthropic/claude-fable-5.1": { slug: "claude-fable-5-1" },
  "anthropic/claude-fable-5": { slug: "claude-fable-5" },
  "anthropic/claude-opus-5.5": { slug: "claude-opus-5-5" },
  "anthropic/claude-opus-5": { slug: "claude-opus-5" },
  "anthropic/claude-opus-4.8": { slug: "claude-opus-4-8" },
  "anthropic/claude-sonnet-5.5": { slug: "claude-sonnet-5-5" },
  "anthropic/claude-sonnet-5": { slug: "claude-sonnet-5" },
  "anthropic/claude-haiku-5.5": { slug: "claude-haiku-5-5" },
  "openai/gpt-6-astra": { slug: "gpt-6-astra" },
  "openai/gpt-6.1-terra": { slug: "gpt-6-1-terra" },
  "openai/gpt-6.1-sol": { slug: "gpt-6-1-sol" },
  "openai/gpt-6-luna": { slug: "gpt-6-luna" },
  "openai/gpt-5.6-sol": { slug: "gpt-5-6-sol" },
  "openai/gpt-5.6-terra": { slug: "gpt-5-6-terra" },
  "openai/gpt-5.6-luna": { slug: "gpt-5-6-luna" },
  "openai/gpt-5.5": { slug: "gpt-5-5" },
  "google/gemini-4-argon": { slug: "gemini-4-argon" },
  "google/gemini-4-carbon": { slug: "gemini-4-carbon" },
  "google/gemini-3.8-flash": { slug: "gemini-3-8-flash" },
  "google/gemini-3.1-pro-preview": { slug: "gemini-3-1-pro" },
  "x-ai/grok-4.7": { slug: "grok-4-7" },
  "x-ai/grok-4.6": { slug: "grok-4-6" },
  "x-ai/grok-4.5": { slug: "grok-4-5" },
  "meta/muse-wonder": { slug: "muse-wonder" },
  "meta/muse-spark-1.3": { slug: "muse-spark-1-3" },
  "moonshotai/kimi-k3.1-pro": { slug: "kimi-k3-1-pro" },
  "moonshotai/kimi-k3": { slug: "kimi-k3" },
  "tencent/hy4-preview": { slug: "hy4-preview" },
  "xiaomi/mimo-v2.6-pro": { slug: "mimo-v2-6-pro" },
  "xiaomi/mimo-v2.6-flash": { slug: "mimo-v2-6-flash" },
  "minimax/minimax-m3": { slug: "minimax-m3" },
  "z-ai/glm-5.3": { slug: "glm-5-3" },
  "z-ai/glm-5.3-flash": { slug: "glm-5-3-flash" },
  "z-ai/glm-5.2": { slug: "glm-5-2" },
  "deepseek/deepseek-v4.1-flash": { slug: "deepseek-v4-1-flash" },
  "deepseek/deepseek-v4.1-flash-1017": { slug: "deepseek-v4-1-flash", effort: "1017" },
  "deepseek/deepseek-v4.1-flash-1214": { slug: "deepseek-v4-1-flash", effort: "1214" },
  "deepseek/deepseek-v4-flash": { slug: "deepseek-v4-flash", effort: "0423" },
  "deepseek/deepseek-v4-flash-0731": { slug: "deepseek-v4-flash", effort: "0731" },
  "deepseek/deepseek-v4-pro": { slug: "deepseek-v4-pro", effort: "0423" },
};

function convexMoney(value: number) {
  if (value >= 1) return `$${value.toFixed(2)}`;
  return `$${value.toFixed(5).replace(/0+$/, "").replace(/\.$/, "")}`;
}

/** 124 题按通过次数和题数还原比例。原始浮点差 1 ULP 时，同一比例仍算并列。112 题归档仍按原始浮点排名。 */
function convexSameRate(row: ConvexSource, previous: ConvexSource | undefined, version: string) {
  if (!previous) return false;
  if (version !== "124") return row.totalScore === previous.totalScore;
  const runs = Math.round(row.runCount);
  const previousRuns = Math.round(previous.runCount);
  const passes = Math.round(row.totalScore * runs * 124);
  const previousPasses = Math.round(previous.totalScore * previousRuns * 124);
  return passes * previousRuns === previousPasses * runs;
}

function convexArm(rows: ConvexSource[], arm: "baseline" | "assisted", asOf: string, version: string): Result[] {
  const sorted = [...rows].sort((a, b) => b.totalScore - a.totalScore || a.sourceIndex - b.sourceIndex);
  let previous: ConvexSource | undefined;
  let rank = 0;
  const out: Result[] = [];
  sorted.forEach((row, index) => {
    if (!convexSameRate(row, previous, version)) {
      rank = index + 1;
    }
    previous = row;
    const mapped = CONVEX_MODEL[row.model];
    const runs = `${Math.round(row.runCount)} runs`;
    const score = Math.round(row.totalScore * 10000) / 100;
    if (!mapped) {
      const label = row.formattedName?.split(": ").slice(1).join(": ") || row.model;
      out.push({
        benchmark: "convex-evals",
        asOf,
        version,
        label,
        letter: label[0]?.toUpperCase() ?? "?",
        score,
        arm,
        rank,
        setting: runs,
        runCost: convexMoney(row.averageRunCostUsd),
      });
      return;
    }
    out.push(fw("convex-evals", asOf, mapped.slug, score, {
      version,
      arm,
      rank,
      effort: mapped.effort,
      setting: mapped.effort ? `${mapped.effort} · ${runs}` : runs,
      runCost: convexMoney(row.averageRunCostUsd),
    }));
  });
  return out;
}


type NextRow = {
  label: string;
  slug?: string;
  effort?: string;
  harness: string;
  base: number;
  assisted: number;
  cost: string;
  duration: string;
  date?: string;
};

function nextjsBoard(): Result[] {
  const current: NextRow[] = [
    { label: "GPT 6.1 Terra (high)", slug: "gpt-6-1-terra", effort: "high", harness: "Codex", base: 100, assisted: 100, cost: "$0.080", duration: "169.36s" },
    { label: "Claude Opus 5.5 (high)", slug: "claude-opus-5-5", effort: "high", harness: "Claude Code", base: 100, assisted: 100, cost: "$0.215", duration: "275.52s" },
    { label: "Gemini 4 Argon", slug: "gemini-4-argon", harness: "OpenCode", base: 100, assisted: 100, cost: "$0.445", duration: "269.59s" },
    { label: "GPT-6.3 Astra (high)", effort: "high", harness: "Codex", base: 100, assisted: 100, cost: "$0.518", duration: "211.76s" },
    { label: "GPT-6.2 Astra (high)", effort: "high", harness: "Codex", base: 100, assisted: 100, cost: "$0.566", duration: "260.55s" },
    { label: "Gemini 4 Neon", harness: "OpenCode", base: 100, assisted: 100, cost: "$0.599", duration: "325.64s" },
    { label: "Claude Fable 5.2 (high)", slug: "claude-fable-5-2", effort: "high", harness: "Claude Code", base: 100, assisted: 100, cost: "$0.605", duration: "174.99s" },
    { label: "Grok 4.7", slug: "grok-4-7", harness: "OpenCode", base: 96, assisted: 96, cost: "$0.174", duration: "340.47s" },
    { label: "GPT-6.2 Sol (high)", effort: "high", harness: "Codex", base: 93, assisted: 100, cost: "$0.191", duration: "254.97s" },
    { label: "Gemini 3.8 Flash", slug: "gemini-3-8-flash", harness: "OpenCode", base: 93, assisted: 100, cost: "$0.615", duration: "441.39s" },
    { label: "Pixel Canary", harness: "OpenCode", base: 93, assisted: 100, cost: "N/A", duration: "1005.28s" },
    { label: "GPT 6 Luna (high)", slug: "gpt-6-luna", effort: "high", harness: "Codex", base: 86, assisted: 96, cost: "$0.011", duration: "277.23s" },
    { label: "Kimi K3", slug: "kimi-k3", harness: "OpenCode", base: 86, assisted: 100, cost: "$0.270", duration: "350.63s" },
    { label: "MiniMax M3", slug: "minimax-m3", harness: "OpenCode", base: 82, assisted: 93, cost: "$0.050", duration: "234.46s" },
    { label: "Cursor Composer 2.5", slug: "cursor-composer-2-5", harness: "Cursor", base: 82, assisted: 96, cost: "$0.060", duration: "266.93s" },
    { label: "GLM 5.2", slug: "glm-5-2", harness: "OpenCode", base: 82, assisted: 100, cost: "$0.147", duration: "378.28s" },
    { label: "Claude Sonnet 5", slug: "claude-sonnet-5", harness: "Claude Code", base: 82, assisted: 100, cost: "$0.349", duration: "258.32s" },
    { label: "Kimi K2.7 Code", slug: "kimi-k2-7-code", harness: "OpenCode", base: 75, assisted: 93, cost: "$0.134", duration: "318.37s" },
  ];
  const previous: NextRow[] = [
    { label: "GPT 6 Sol (high)", slug: "gpt-6-sol", effort: "high", harness: "Codex", base: 100, assisted: 100, cost: "$0.247", duration: "284.24s", date: "Sep 22, 2026" },
    { label: "Claude Fable 5.1 (high)", slug: "claude-fable-5-1", effort: "high", harness: "Claude Code", base: 100, assisted: 100, cost: "$0.676", duration: "244.19s", date: "Sep 9, 2026" },
    { label: "Claude Opus 5", slug: "claude-opus-5", harness: "Claude Code", base: 96, assisted: 100, cost: "$1.90", duration: "360.60s", date: "Sep 9, 2026" },
    { label: "Muse Spark Open", harness: "OpenCode", base: 93, assisted: 100, cost: "$0.220", duration: "321.96s", date: "Oct 16, 2026" },
    { label: "GPT 6 Astra (high)", slug: "gpt-6-astra", effort: "high", harness: "Codex", base: 93, assisted: 100, cost: "$0.842", duration: "230.49s", date: "Sep 9, 2026" },
    { label: "GPT 5.6 Sol (ultra)", slug: "gpt-5-6-sol", effort: "ultra", harness: "Codex", base: 79, assisted: 79, cost: "$0.660", duration: "316.09s", date: "Sep 8, 2026" },
    { label: "Claude Fable 5 (high)", slug: "claude-fable-5", effort: "high", harness: "Claude Code", base: 79, assisted: 79, cost: "$1.70", duration: "256.22s", date: "Sep 8, 2026" },
    { label: "Grok 4.6", slug: "grok-4-6", harness: "OpenCode", base: 71, assisted: 71, cost: "$0.142", duration: "228.25s", date: "Aug 13, 2026" },
    { label: "GPT 5.4 (xhigh)", slug: "gpt-5-4", effort: "xhigh", harness: "Codex", base: 68, assisted: 71, cost: "$0.233", duration: "212.43s", date: "Jul 17, 2026" },
    { label: "GPT 5.3 Codex (xhigh)", effort: "xhigh", harness: "Codex", base: 68, assisted: 75, cost: "$0.243", duration: "275.96s", date: "Aug 27, 2026" },
    { label: "Claude Opus 4.8", slug: "claude-opus-4-8", harness: "Claude Code", base: 68, assisted: 75, cost: "$0.293", duration: "158.88s" },
    { label: "Grok 4.5", slug: "grok-4-5", harness: "OpenCode", base: 64, assisted: 75, cost: "$0.069", duration: "138.20s", date: "Jul 8, 2026" },
    { label: "GPT 5.5 Pro", slug: "gpt-5-5", harness: "Codex", base: 64, assisted: 68, cost: "$17.67", duration: "753.33s", date: "Apr 26, 2026" },
    { label: "Cursor Composer 2.0", harness: "Cursor", base: 57, assisted: 71, cost: "$0.028", duration: "111.22s", date: "Apr 6, 2026" },
    { label: "GLM 5.1", harness: "OpenCode", base: 57, assisted: 75, cost: "$0.071", duration: "244.18s", date: "Apr 16, 2026" },
    { label: "Gemini 3.1 Pro Preview", slug: "gemini-3-1-pro", harness: "Gemini CLI", base: 57, assisted: 71, cost: "$0.106", duration: "239.15s", date: "Apr 6, 2026" },
    { label: "Claude Opus 4.6", harness: "Claude Code", base: 57, assisted: 75, cost: "$0.191", duration: "181.16s", date: "Apr 6, 2026" },
    { label: "Claude Opus 4.7 (max)", effort: "max", harness: "Claude Code", base: 57, assisted: 75, cost: "$0.389", duration: "136.45s", date: "Apr 16, 2026" },
    { label: "Kimi K2.6", harness: "OpenCode", base: 50, assisted: 75, cost: "$0.051", duration: "189.25s", date: "Jun 17, 2026" },
    { label: "Gemini 3.0 Pro Preview", harness: "Gemini CLI", base: 50, assisted: 64, cost: "$0.162", duration: "256.44s", date: "Apr 6, 2026" },
    { label: "GPT 5.2 Codex (xhigh)", effort: "xhigh", harness: "Codex", base: 46, assisted: 64, cost: "$0.124", duration: "137.86s", date: "Apr 6, 2026" },
    { label: "Claude Sonnet 4.6", slug: "claude-sonnet-4-6", harness: "Claude Code", base: 43, assisted: 75, cost: "$0.123", duration: "147.04s", date: "Apr 6, 2026" },
    { label: "MiniMax M2.7", harness: "OpenCode", base: 36, assisted: 46, cost: "$0.025", duration: "288.67s", date: "Apr 6, 2026" },
    { label: "Claude Sonnet 4.5", harness: "Claude Code", base: 36, assisted: 64, cost: "$0.115", duration: "140.90s", date: "Apr 6, 2026" },
    { label: "Kimi K2.5", harness: "OpenCode", base: 18, assisted: 46, cost: "$0.018", duration: "133.78s", date: "Apr 6, 2026" },
  ];
  const emit = (rows: NextRow[], version: string, asOf: string) => {
    let rank = 0;
    let prev: number | undefined;
    return rows.flatMap((row, index) => {
      if (prev === undefined || row.base !== prev) rank = index + 1;
      prev = row.base;
      const setting = [row.effort, row.harness, row.date].filter(Boolean).join(" · ");
      const base: Result = {
        benchmark: "nextjs-evals",
        asOf,
        version,
        score: row.base,
        rank,
        arm: "baseline",
        setting,
        runCost: row.cost,
        latency: row.duration,
        label: row.label,
      };
      if (row.slug) base.modelSlug = row.slug;
      else base.letter = row.label[0];
      if (row.effort) base.effort = row.effort;
      if (row.date) base.releaseDate = row.date;
      const assisted: Result = { ...base, arm: "assisted", score: row.assisted, rank: undefined };
      return [base, assisted];
    });
  };
  return [...emit(current, "current", "2026-12-12"), ...emit(previous, "previously", "2026-12-08")];
}

function nextjsAppBoard(): Result[] {
  const rows: Array<{ label: string; slug?: string; agent?: string; score: number; ci: string; tokens?: string; cost: string; time?: string }> = [
    { label: "Claude Fable 5.2", slug: "claude-fable-5-2", agent: "Claude Code", score: 44, ci: "31%–58%", tokens: "7.9M", cost: "$6.60", time: "23.1 min" },
    { label: "Claude Opus 5.6", agent: "Claude Code", score: 42, ci: "29%–56%", tokens: "3.3M", cost: "$2.84", time: "19.9 min" },
    { label: "Claude Sonnet 5.6", agent: "Claude Code", score: 27, ci: "17%–41%", tokens: "3.7M", cost: "$1.48", time: "16.7 min" },
    { label: "GPT 6.3 Astra", agent: "Codex", score: 19, ci: "10%–32%", tokens: "5.8M", cost: "$4.46", time: "11.3 min" },
    { label: "Gemini 4 Neon", agent: "Pi", score: 15, ci: "7%–28%", tokens: "6.1M", cost: "$2.73", time: "19.9 min" },
    { label: "GPT 6.2 Sol", agent: "Codex", score: 15, ci: "7%–27%", tokens: "3.5M", cost: "$0.89", time: "8.2 min" },
    { label: "DeepSeek V4.1 Flash", slug: "deepseek-v4-1-flash", agent: "Pi", score: 4, ci: "1%–14%", tokens: "7.2M", cost: "$0.14", time: "10.1 min" },
    { label: "GPT 6 Luna", slug: "gpt-6-luna", agent: "Codex", score: 4, ci: "1%–14%", tokens: "5.6M", cost: "$0.10", time: "8.5 min" },
    { label: "Claude Haiku 5.5", slug: "claude-haiku-5-5", agent: "Claude Code", score: 0, ci: "0%–7%", tokens: "3.3M", cost: "$0.22", time: "8.4 min" },
  ];
  let rank = 0;
  let prev: number | undefined;
  return rows.map((row, index) => {
    if (prev === undefined || row.score !== prev) rank = index + 1;
    prev = row.score;
    const [low, high] = row.ci.replace(/%/g, "").split("–").map(Number);
    const result: Result = {
      benchmark: "nextjs-app-evals",
      asOf: "2026-12-22",
      label: row.label,
      score: row.score,
      scoreText: String(row.score),
      rank,
      arm: "baseline",
      agent: row.agent,
      setting: [row.agent, row.tokens, row.time, row.ci].filter(Boolean).join(" · "),
      runCost: row.cost,
      tokens: row.tokens,
      latency: row.time,
      ciText: row.ci,
      ci: { kind: "range", low, high },
    };
    if (row.slug) result.modelSlug = row.slug;
    else result.letter = row.label[0];
    return result;
  });
}

function fw(
  benchmark: string,
  asOf: string,
  modelSlug: string,
  score: number,
  extra: Partial<Result> = {},
): Result {
  return { benchmark, asOf, modelSlug, score, arm: extra.arm ?? "baseline", ...extra };
}

function reactBench(): Result[] {
  const rows: [number, string, number, string, number, number, string][] = [
    [1, "claude-opus-5-5", 54.4, "max", 49.5, 59.2, "$5.64"],
    [2, "claude-opus-5-5", 50.8, "xhigh", 48.9, 52.6, "$1.62"],
    [3, "claude-fable-5-1", 49.2, "max", 47.4, 51.1, "$5.50"],
    [4, "gpt-5-6-sol", 46.7, "max", 41.5, 51.8, "$3.06"],
    [5, "claude-fable-5-1", 46.2, "xhigh", 42.6, 49.7, "$3.74"],
    [6, "claude-opus-5-5", 46.2, "high", 43.0, 49.3, "$0.67"],
    [7, "claude-fable-5", 44.6, "max", 42.1, 47.2, "$12.76"],
    [8, "claude-fable-5-1", 44.1, "high", 42.2, 46.0, "$1.74"],
    [9, "claude-opus-5-5", 43.6, "medium", 38.6, 48.6, "$0.49"],
    [10, "claude-fable-5", 43.1, "xhigh", 36.6, 49.5, "$9.17"],
    [11, "claude-opus-5", 42.1, "max", 38.6, 45.5, "$5.94"],
    [12, "claude-opus-5", 41.5, "high", 35.7, 47.4, "$3.68"],
    [13, "gpt-5-6-sol", 41.0, "xhigh", 36.8, 45.2, "$2.02"],
    [14, "claude-fable-5", 40.5, "high", 38.6, 42.4, "$6.80"],
    [15, "gpt-5-6-terra", 39.0, "max", 36.5, 41.4, "$1.13"],
    [16, "gpt-5-6-terra", 37.4, "high", 34.9, 40.0, "$0.40"],
    [17, "gpt-5-6-sol", 36.9, "high", 34.9, 38.9, "$1.58"],
    [18, "gpt-5-6-terra", 36.9, "xhigh", 33.5, 40.3, "$0.60"],
    [20, "claude-opus-5", 36.4, "xhigh", 32.1, 40.7, "$4.93"],
    [22, "claude-fable-5", 35.4, "low", 31.1, 39.7, "$3.05"],
    [24, "gpt-5-6-sol", 34.9, "medium", 29.0, 40.7, "$1.10"],
    [26, "claude-opus-5", 34.4, "medium", 30.3, 38.4, "$2.04"],
    [28, "claude-fable-5-1", 33.8, "medium", 32.8, 34.9, "$1.12"],
    [32, "gpt-5-6-luna", 33.8, "max", 30.5, 37.2, "$0.84"],
    [33, "gpt-5-6-sol", 33.8, "low", 30.2, 37.5, "$0.59"],
    [35, "claude-fable-5-1", 32.8, "low", 26.6, 39.1, "$0.84"],
    [37, "claude-opus-4-8", 32.3, "max", 29.3, 35.3, "$6.77"],
    [38, "claude-sonnet-5", 32.3, "xhigh", 28.9, 35.7, "$3.17"],
    [41, "gpt-5-6-luna", 32.3, "high", 28.2, 36.4, "$0.38"],
    [45, "claude-sonnet-5", 31.3, "max", 29.4, 33.2, "$4.74"],
    [46, "gpt-5-6-luna", 31.3, "xhigh", 25.9, 36.6, "$0.57"],
    [47, "claude-opus-4-8", 30.8, "xhigh", 28.0, 33.5, "$5.63"],
    [48, "claude-opus-5-5", 30.8, "low", 27.6, 33.9, "$0.24"],
    [51, "claude-sonnet-5", 30.3, "high", 27.8, 32.7, "$2.31"],
    [53, "gpt-5-6-terra", 29.7, "medium", 27.2, 32.3, "$0.25"],
    [56, "claude-opus-4-8", 28.2, "medium", 22.5, 33.9, "$3.41"],
    [57, "gpt-5-6-terra", 28.2, "low", 25.5, 31.0, "$0.21"],
    [58, "claude-opus-4-8", 27.7, "high", 22.6, 32.8, "$4.08"],
    [60, "claude-opus-5", 27.2, "low", 23.8, 30.6, "$1.19"],
    [71, "claude-sonnet-5", 22.6, "medium", 19.2, 25.9, "$1.44"],
    [73, "claude-opus-4-8", 22.1, "low", 20.0, 24.1, "$1.84"],
    [79, "gpt-5-6-luna", 20.0, "medium", 15.7, 24.3, "$0.15"],
    [82, "claude-sonnet-5", 16.9, "low", 13.9, 19.9, "$0.74"],
    [84, "gpt-5-6-luna", 10.8, "low", 7.1, 14.5, "$0.066"],
  ];
  return rows.map(([rank, modelSlug, score, effort, low, high, runCost]) => fw("reactbench", "2026-10-19", modelSlug, score, {
    rank,
    effort: effort || undefined,
    setting: effort || undefined,
    runCost,
    ci: { kind: "range", low, high },
  }));
}

export const results: Result[] = [
  ...board("lmarena-webdev", "2026-11-13", webdevRows as BoardJson[]),
  ...board("lmarena-image-to-webdev", "2026-11-13", imageToWebdevRows as BoardJson[]),
  ...board("terminal-bench-4", "2026-10-06", terminalRows as BoardJson[]),
  ...board("slop-index", "2026-12-09", slopIndexRows as BoardJson[]),
  ...board("eqbench-creative-writing", "2026-12-04", eqbenchCreativeWritingRows as BoardJson[]),
  ...board("sudo-l7", "2026-12-22", sudoRows as BoardJson[]),
  ...board("deepswe-v1-1", "2026-09-22", deepsweRows as BoardJson[]),
  ...board("frontiercode", "2026-12-24", frontiercodeRows as BoardJson[], "2.0"),
  ...board("frontiercode", "2026-10-28", frontiercodeOctRows as BoardJson[], "2026-10-28"),
  ...board("frontiercode", "2026-10-13", frontiercode1Rows as BoardJson[], "1.1"),
  ...board("android-bench", "2026-12-07", androidLong as BoardJson[], "2.0"),
  ...board("android-bench", "2026-10-06", android1 as BoardJson[], "1.0"),
  fw("supabase-evals", "2026-12-31", "claude-opus-5-5", 90, { rank: 1, effort: "medium", setting: "medium · Claude Code" }),
  fw("supabase-evals", "2026-12-31", "grok-4-7", 84, { rank: 2, effort: "high", setting: "high · Grok Build" }),
  fw("supabase-evals", "2026-12-31", "gpt-6-1-sol", 83, { rank: 3, effort: "medium", setting: "medium · Codex" }),
  fw("supabase-evals", "2026-12-31", "kimi-k3", 83, { rank: 3, setting: "OpenCode" }),
  fw("supabase-evals", "2026-12-31", "claude-sonnet-5-5", 75, { rank: 5, effort: "medium", setting: "medium · Claude Code" }),
  fw("supabase-evals", "2026-12-31", "gpt-6-luna", 74, { rank: 6, effort: "medium", setting: "medium · Codex" }),
  { benchmark: "supabase-evals", asOf: "2026-12-31", label: "Qwen4-35B-A3B", letter: "Q", score: 71, rank: 7, effort: "high", setting: "high · OpenCode", arm: "baseline" },
  fw("supabase-evals", "2026-12-31", "claude-opus-5-5", 93, { arm: "assisted", effort: "medium", setting: "medium · Claude Code" }),
  fw("supabase-evals", "2026-12-31", "claude-sonnet-5-5", 86, { arm: "assisted", effort: "medium", setting: "medium · Claude Code" }),
  fw("supabase-evals", "2026-12-31", "grok-4-7", 83, { arm: "assisted", effort: "high", setting: "high · Grok Build" }),
  fw("supabase-evals", "2026-12-31", "gpt-6-1-sol", 81, { arm: "assisted", effort: "medium", setting: "medium · Codex" }),
  fw("supabase-evals", "2026-12-31", "kimi-k3", 81, { arm: "assisted", setting: "OpenCode" }),
  fw("supabase-evals", "2026-12-31", "gpt-6-luna", 77, { arm: "assisted", effort: "medium", setting: "medium · Codex" }),
  { benchmark: "supabase-evals", asOf: "2026-12-31", label: "Qwen4-35B-A3B", letter: "Q", score: 74, rank: 7, effort: "high", setting: "high · OpenCode", arm: "assisted" },
  ...nextjsBoard(),
  ...nextjsAppBoard(),
  ...convexArm(convex124NoRows as ConvexSource[], "baseline", "2026-12-31", "124"),
  ...convexArm(convex124WithRows as ConvexSource[], "assisted", "2026-12-22", "124"),
  ...convexArm(convexNoRows as ConvexSource[], "baseline", "2026-11-12", "112"),
  ...convexArm(convexWithRows as ConvexSource[], "assisted", "2026-11-18", "112"),
  fw("convex-evals", "2026-10-08", "gemini-4-argon", 95.76, { version: "112", arm: "web", runCost: "$2.77", setting: "4 runs" }),
  fw("convex-evals", "2026-10-08", "claude-opus-5-5", 95.09, { version: "112", arm: "web", runCost: "$6.83", setting: "4 runs" }),
  fw("convex-evals", "2026-10-08", "gpt-6-1-sol", 92.19, { version: "112", arm: "web", runCost: "$1.80", setting: "4 runs" }),
  fw("convex-evals", "2026-10-08", "gpt-6-astra", 91.07, { version: "112", arm: "web", runCost: "$8.51", setting: "1 run" }),
  fw("convex-evals", "2026-10-08", "claude-fable-5", 89.29, { version: "112", arm: "web", runCost: "$9.63", setting: "1 run" }),
  fw("convex-evals", "2026-10-08", "claude-fable-5-1", 89.29, { version: "112", arm: "web", runCost: "$13.60", setting: "1 run" }),
  fw("convex-evals", "2026-10-08", "gpt-5-6-sol", 89.29, { version: "112", arm: "web", runCost: "$2.62", setting: "1 run" }),
  fw("convex-evals", "2026-10-08", "claude-sonnet-5-5", 88.39, { version: "112", arm: "web", runCost: "$1.62", setting: "5 runs" }),
  fw("convex-evals", "2026-10-08", "claude-opus-5", 85.71, { version: "112", arm: "web", runCost: "$6.67", setting: "2 runs" }),
  fw("convex-evals", "2026-10-08", "claude-opus-4-8", 85.71, { version: "112", arm: "web", runCost: "$7.45", setting: "1 run" }),
  fw("convex-evals", "2026-10-08", "muse-wonder", 84.46, { version: "112", arm: "web", runCost: "$8.67", setting: "5 runs" }),
  fw("convex-evals", "2026-10-08", "claude-sonnet-5", 80.36, { version: "112", arm: "web", runCost: "$2.42", setting: "1 run" }),
  fw("convex-evals", "2026-10-08", "grok-4-5", 80.36, { version: "112", arm: "web", runCost: "N/A", setting: "1 run" }),
  fw("convex-evals", "2026-10-08", "gpt-5-6-terra", 79.46, { version: "112", arm: "web", runCost: "$2.42", setting: "1 run" }),
  fw("convex-evals", "2026-10-08", "claude-haiku-5-5", 78.44, { version: "112", arm: "web", runCost: "$0.3318", setting: "7 runs" }),
  fw("convex-evals", "2026-10-08", "deepseek-v4-1-flash", 75, { version: "112", arm: "web", runCost: "$0.38832", setting: "5 runs" }),
  fw("convex-evals", "2026-10-08", "kimi-k3", 74.55, { version: "112", arm: "web", runCost: "$2.14", setting: "2 runs" }),
  fw("convex-evals", "2026-10-08", "muse-spark-1-3", 74.29, { version: "112", arm: "web", runCost: "$2.58", setting: "5 runs" }),
  fw("convex-evals", "2026-10-08", "gpt-6-luna", 69.2, { version: "112", arm: "web", runCost: "$0.28928", setting: "4 runs" }),
  fw("convex-evals", "2026-10-08", "gpt-5-6-luna", 61.61, { version: "112", arm: "web", runCost: "$0.3875", setting: "1 run" }),
  fw("convex-evals", "2026-10-08", "minimax-m3", 54.46, { version: "112", arm: "web", runCost: "$0.94328", setting: "1 run" }),
  fw("convex-evals", "2026-10-08", "glm-5-3-flash", 54.02, { version: "112", arm: "web", runCost: "$0.13019", setting: "2 runs" }),
  fw("convex-evals", "2026-10-08", "glm-5-2", 52.68, { version: "112", arm: "web", runCost: "$1.69", setting: "1 run" }),
  fw("convex-evals", "2026-10-08", "deepseek-v4-flash", 51.79, { version: "112", arm: "web", runCost: "$0.42619", setting: "1 run" }),
  fw("convex-evals", "2026-10-08", "deepseek-v4-pro", 50.89, { version: "112", arm: "web", runCost: "$1.00", setting: "1 run" }),
  fw("convex-evals", "2026-10-08", "glm-5-3", 37.95, { version: "112", arm: "web", runCost: "$0.44806", setting: "2 runs" }),
...reactBench(),
];
