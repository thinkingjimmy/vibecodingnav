/**
 * [INPUT]: 依赖 Benchmark 契约
 * [OUTPUT]: 对外提供场景共用的基准与已停更的对照基准
 * [POS]: src/content 的方法论实体
 * [PROTOCOL]: 变更时更新此头部，然后检查 README.md
 */
import type { Benchmark, BenchmarkVersion, LText } from "@/lib/contracts";

const tx = (zh: string, en: string): LText => ({ zh, en });

const androidCurrent: BenchmarkVersion = {
  id: "2.0",
  label: tx("2.0 长程", "2.0 long-horizon"),
  asOf: "2026-12-02",
  current: true,
  aliases: ["long", "2"],
  table: "android-long",
  sourceFilter: "weights",
  trackedCount: 24,
  measures: tx("跨模块、耗时很长的 Android 改造：完整功能，而不是单点修改。", "Long Android changes across modules: a whole feature, not a single edit."),
  method: tx(
    "developer.android.com/bench 的 Long-horizon task results。每一行是模型、推理档和 agent harness。列是通过率、CI、完成度、平均耗时和平均成本。",
    "Long-horizon task results on developer.android.com/bench. Each row is a model, a reasoning effort, and an agent harness. Columns are pass rate, CI, completion, average latency, and average cost.",
  ),
  scoreMeaning: tx(
    "百分比是 30 个任务的平均通过率。完成度是失败时离做完还有多近。耗时单位是小时，成本是一整次跑分。",
    "The percent is the average pass rate across 30 tasks. Completion is how close a failed run got. Latency is in hours. Cost is one full run.",
  ),
  caveats: tx(
    "整体通过率不高，置信区间很宽。Claude Fable 5.2（max）和 Claude Sonnet 5.5（max）都是 40.0，来源把 Fable 写在前面，这是并列，不是 Fable 超过 Sonnet。1.0 仍完整保留在本页，作为历史版本，不再作为场景的当前列。",
    "Pass rates are low and intervals are wide. Claude Fable 5.2 (max) and Claude Sonnet 5.5 (max) both score 40.0. The source lists Fable first. That is a tie, not Fable overtaking Sonnet. Version 1.0 stays complete on this page as an archived version, and is no longer the scenario's current column.",
  ),
  updateCadence: tx(
    "页面写着 Latest results as of December 2nd。响应 Last-Modified 是 Fri, 04 Dec 2026 19:04:30 GMT。本页于 2026-12-07 与 #long-horizon-task-results 逐行核对，24 行全部收录。Claude Fable 5.2（max，claude-code）与 Claude Sonnet 5.5（max）都是 40.0，并列第 1，来源 Fable 在前。既有行的分数没变。新的是另一档，不是把 high 改名：没有模型页的 Gemini 4 Neon（xhigh，antigravity-cli）33.3，第 4；没有模型页的 GPT 6.2 Astra（max，codex）31.3，第 5；没有模型页的 Gemini 4 Hydrogen（xhigh，antigravity-cli）28.7，与 GPT 6.1 Terra（max）28.7 并列第 7，来源 Hydrogen 在前；没有模型页的 GPT 6.2 Sol（max，codex）28.0，与 GPT 6 Astra（high）28.0 并列第 9，来源 Astra 在前。原先的 Neon high（antigravity-sdk，26.0）和 Hydrogen high（antigravity-sdk，21.3）不在这张表里，没有补回，也不是 0 分。1.0 表仍是 August 11th 的 32 行，通过率逐行没变。",
    "The page says Latest results as of December 2nd. Last-Modified is Fri, 04 Dec 2026 19:04:30 GMT. This page checked all 24 rows against #long-horizon-task-results on 2026-12-07. Claude Fable 5.2 (max, claude-code) and Claude Sonnet 5.5 (max) both score 40.0 and share #1, with Fable first. Scores of rows that were already listed did not change. The new rows are different tiers, not renamed high rows: Gemini 4 Neon (xhigh, antigravity-cli) 33.3 at #4, GPT 6.2 Astra (max, codex) 31.3 at #5, and Gemini 4 Hydrogen (xhigh, antigravity-cli) 28.7 tied with GPT 6.1 Terra (max) at 28.7 for #7, Hydrogen first. GPT 6.2 Sol (max, codex) 28.0 ties GPT 6 Astra (high) at 28.0 for #9, Astra first. Those four new rows have no model page. The previous Neon high (antigravity-sdk, 26.0) and Hydrogen high (antigravity-sdk, 21.3) are absent. They were not copied back, and the absence is not a zero. The 1.0 table is still the August 11th 32-row board, and the pass rates still match row for row.",
  ),
  links: [{ label: "developer.android.com/bench", href: "https://developer.android.com/bench" }],
};

const androidArchived: BenchmarkVersion = {
  id: "1.0",
  label: tx("1.0", "1.0"),
  asOf: "2026-10-06",
  archived: true,
  aliases: ["1"],
  table: "android-1",
  sourceFilter: "weights",
  trackedCount: 32,
  measures: tx("Android 上的标准任务：新功能、库迁移，以及 Kotlin / Compose 相关的修改。", "Standard Android tasks: new features, library migrations, and Kotlin / Compose changes."),
  method: tx(
    "Android 官方 Android Bench 的 1.0 任务表。分数是多次运行的平均通过率。页面用 weight___open / weight___closed 区分开源权重和闭源，本页筛选沿用这个标记，不重排名次。",
    "The 1.0 task table on the official Android Bench. The score is the average pass rate across runs. The page marks rows weight___open or weight___closed. This page filters on that mark and does not renumber.",
  ),
  scoreMeaning: tx(
    "百分比是任务通过率。CI、平均耗时（小时）和平均成本与来源表同一行。",
    "The percent is the task pass rate. CI, average latency in hours, and average cost are the same cells as the source table.",
  ),
  caveats: tx(
    "前几名的区间经常重叠，分差很小时不要只看名次。这是历史版本，场景页使用当前的 2.0 长程。来源表头把 CI 写成了 Cl range。",
    "Intervals at the top often overlap. A small gap is not a reason to pay for first place. This is an archived version; the scenario uses the current 2.0 long-horizon table. The source heading spells the CI column as Cl range.",
  ),
  updateCadence: tx(
    "页面最新动态写到 2026-10-06。本页于 2026-10-10 与 developer.android.com/bench 的 1.0 表逐行核对，32 行全部收录。",
    "The page's latest update is 2026-10-06. This page checked all 32 rows of the 1.0 table against developer.android.com/bench on 2026-10-10.",
  ),
  links: [
    { label: "developer.android.com/bench", href: "https://developer.android.com/bench" },
    { label: "methodology", href: "https://developer.android.com/bench/methodology/1" },
  ],
};

const frontiercodeCurrent: BenchmarkVersion = {
  id: "2.0",
  label: tx("2.0", "2.0"),
  asOf: "2026-12-01",
  current: true,
  aliases: ["2", "frontiercode-2-0"],
  table: "frontiercode",
  trackedCount: 144,
  measures: tx(
    "通用可合并性：维护者会不会合并这份 PR。2.0 为 132 题套件。任务由维护者编写，用单元测试、评分细则与验证器打分。不公平的联网使用会被清零。在本站作为 general 榜，同时出现在 Web 前端、Android 与 CLI / DevOps 场景。",
    "General mergeability: would the maintainer actually merge this PR? 2.0 is a 132-task suite. Maintainer-crafted tasks, graded by unit tests, rubrics, and verifiers. Runs flagged for unfair internet use are zeroed. On this site it is a general board and appears in the Web frontend, Android, and CLI / DevOps scenarios.",
  ),
  method: tx(
    "Cognition 的 FrontierCode 2.0，当前 Main 集。公开 data.json 的 subsets.main 是 132。本站按全部推理档收录 144 行，不截断。名次 # 按该模型在 Main 上最高分推理档排序。页面分数是一位小数。Score、Pass rate、Flag rate、Cost / rollout、Output tokens 与来源列一致。",
    "Cognition's FrontierCode 2.0, current Main set. The public data.json sets subsets.main to 132. This site imports all 144 reasoning-effort rows, untruncated. The # column ranks models by their best Main effort. The page shows one decimal. Score, Pass rate, Flag rate, Cost / rollout, and Output tokens match the source columns.",
  ),
  scoreMeaning: tx(
    "百分比是可合并性 Score（越高越好）。不公平联网被标记的 run 记 0。综合分按通过率口径：相对榜首比值归一化。",
    "The percent is the mergeability Score (higher is better). Runs flagged for unfair internet use score 0. Composite treats it as a rate board: ratio to the leader.",
  ),
  caveats: tx(
    "本站只收录默认 Main。2026-12-01 的 data.json 以 Claude Fable 5.2 xhigh 50.2% 居首（精确值 0.5018），Claude Opus 5.5 max 47.3%（精确值 0.4734）。页面 changelog 写 2026-10-27 起这是 132 题套件，2026-11-11 全部结果因扫描器更新而重算。2026-10-28 的 102 行快照单独可选，不和今天的分数相减。今天没有的模型，包括那份快照里的 Obsidian 3，不是 0 分。SWE-*、Beam、Inkling、Mistral、Neon、Hydrogen、GPT-6.2 Astra、GPT-6.2 Sol 没有模型页。1.1 仍完整保留。",
    "This page keeps the default Main board only. The 2026-12-01 data.json leads with Claude Fable 5.2 xhigh at 50.2% (exact 0.5018), then Claude Opus 5.5 max at 47.3% (exact 0.4734). The page changelog says the 132-task suite has been current since 2026-10-27, and that all results were rescored on 2026-11-11 after the scanner change. The 2026-10-28 snapshot of 102 rows stays selectable and is not subtracted from today's scores. A model absent today, including Obsidian 3 from that snapshot, is not a zero. SWE-*, Beam, Inkling, Mistral, Neon, Hydrogen, GPT-6.2 Astra, and GPT-6.2 Sol have no model page. Version 1.1 stays complete.",
  ),
  updateCadence: tx(
    "2026-12-01 从 https://cognition.com/data/frontier-code-2.0/data.json 同步。响应 Last-Modified 是 Tue, 01 Dec 2026 00:49:20 GMT。subsets.main 是 132。36 个模型、144 行。页面日期仍标 Nov 24, 2026。旧 frontiercode-leaderboard/data.json 今天是 404。",
    "Synced on 2026-12-01 from https://cognition.com/data/frontier-code-2.0/data.json. The response Last-Modified is Tue, 01 Dec 2026 00:49:20 GMT. subsets.main is 132. 36 models, 144 rows. The page date still reads Nov 24, 2026. The older frontiercode-leaderboard/data.json returns 404 today.",
  ),
  links: [
    { label: "cognition.com/frontiercode", href: "https://cognition.com/frontiercode" },
    { label: "cognition.com/blog/frontier-code-2.0", href: "https://cognition.com/blog/frontier-code-2.0" },
    { label: "data/frontier-code-2.0/data.json", href: "https://cognition.com/data/frontier-code-2.0/data.json" },
  ],
};

const frontiercodeOct: BenchmarkVersion = {
  id: "2026-10-28",
  label: tx("10-28", "10-28"),
  asOf: "2026-10-28",
  archived: true,
  table: "frontiercode",
  trackedCount: 102,
  measures: tx(
    "2026-10-28 抓到的 FrontierCode 2.0 快照，102 行、26 个模型。不和 2026-12-01 的 Main 分数相减。",
    "The FrontierCode 2.0 snapshot fetched on 2026-10-28: 102 rows, 26 models. It is not subtracted from the 2026-12-01 Main scores.",
  ),
  method: tx(
    "当时的完整 data.json。名次按该模型最高分推理档。Obsidian 3 high 是 46.8%。",
    "The complete data.json from that fetch. Rank is the model's best reasoning effort. Obsidian 3 high is 46.8%.",
  ),
  scoreMeaning: tx(
    "百分比是当时的可合并性 Score。不拿到今天的 132 题 Main 上比较。",
    "The percent is that fetch's mergeability Score. It is not compared with today's 132-task Main set.",
  ),
  caveats: tx(
    "这是历史快照。公开页没有把这份快照写成 100 题。今天没有的模型不是 0 分，也不从这里补行。",
    "This is a historical snapshot. The public page does not describe this snapshot as 100 tasks. A model absent today is not a zero, and its row is not copied forward from here.",
  ),
  updateCadence: tx(
    "2026-10-28 从 frontier-code-2.0/data.json 同步，现作为可选历史版本保留。",
    "Synced from frontier-code-2.0/data.json on 2026-10-28 and kept as a selectable archive.",
  ),
  links: [
    { label: "cognition.com/frontiercode", href: "https://cognition.com/frontiercode" },
    { label: "data/frontier-code-2.0/data.json", href: "https://cognition.com/data/frontier-code-2.0/data.json" },
  ],
};

const frontiercodeArchived: BenchmarkVersion = {
  id: "1.1",
  label: tx("1.1", "1.1"),
  asOf: "2026-10-13",
  archived: true,
  aliases: ["1", "frontiercode-1-1"],
  table: "frontiercode",
  trackedCount: 130,
  measures: tx(
    "通用可合并性：维护者会不会合并这份 PR。1.1 历史修订。任务由维护者编写，用单元测试、评分细则与验证器打分。",
    "General mergeability: would the maintainer actually merge this PR? Archived 1.1 revision. Maintainer-crafted tasks, graded by unit tests, rubrics, and verifiers.",
  ),
  method: tx(
    "Cognition 的 FrontierCode 1.1。公开页当时默认 Main 集；本站按「All reasoning levels」收录全部（模型 × 推理档）行。名次 # 按该模型在 Main 上最高分推理档排序。",
    "Cognition's FrontierCode 1.1. The public page then defaulted to the Main set; this site imports every (model × reasoning effort) row from All reasoning levels. The # column ranks models by their best Main effort.",
  ),
  scoreMeaning: tx(
    "百分比是可合并性 Score（越高越好）。不公平联网被标记的 run 记 0。",
    "The percent is the mergeability Score (higher is better). Runs flagged for unfair internet use score 0.",
  ),
  caveats: tx(
    "这是历史版本；场景页使用当前的 2.0。Score (pre-flag) 与 Flag rate (1.0) 在 1.1 Main 数据里为空。",
    "This is an archived version; scenarios use current 2.0. Score (pre-flag) and Flag rate (1.0) are null in the 1.1 Main payload.",
  ),
  updateCadence: tx(
    "本页于 2026-10-13 从 https://cognition.com/data/frontiercode-leaderboard/data.json 的 v1_1.main 同步 130 行；现作为归档保留。",
    "Synced 130 rows from https://cognition.com/data/frontiercode-leaderboard/data.json key v1_1 Main on 2026-10-13; kept here as an archive.",
  ),
  links: [
    { label: "cognition.com/frontiercode", href: "https://cognition.com/frontiercode" },
    { label: "cognition.com/blog/frontier-code-1.1", href: "https://cognition.com/blog/frontier-code-1.1" },
    { label: "data/frontiercode-leaderboard/data.json", href: "https://cognition.com/data/frontiercode-leaderboard/data.json" },
  ],
};

export const benchmarks: Benchmark[] = [
  {
    slug: "lmarena-webdev",
    name: "LMArena WebDev",
    shortName: "WebDev",
    scoreUnit: "",
    compositeKind: "arena",
    asOf: "2026-11-13",
    votes: "1,007,405",
    trackedCount: 158,
    table: "webdev",
    sourceFilter: "license",
    domain: tx("前端", "Frontend"),
    measures: tx(
      "前端 Web 开发：落地页、交互组件、小游戏和完整页面，也包括需要多步推理和工具调用的 Agent 编程流程。",
      "Frontend web work: landing pages, interactive components, small games, and full pages, including agent flows that need several steps and tool calls.",
    ),
    method: tx(
      "用户提交一个需求，两个匿名模型各自生成可交互的 Web 应用，在沙盒里跑起来；用户试用后投票选胜方或平局，只有身份揭晓前的投票计入。",
      "A person submits a brief. Two anonymous models each build an interactive web app and run it in a sandbox. The person votes after trying them. Only votes cast before the identities are revealed count.",
    ),
    scoreMeaning: tx(
      "用 Bradley-Terry 模型从两两对战结果估计相对强度，读法类似国际象棋的 Elo：差 100 分约等于 64% 的胜率。± 是 95% 置信区间，名次下方的区间表示统计上可能的名次范围。",
      "A Bradley-Terry model turns pairwise votes into a strength score, read a bit like chess Elo: 100 points is about a 64% win rate. ± is the 95% interval. The band under the rank is the statistically plausible rank range.",
    ),
    caveats: tx(
      "衡量的是人类偏好（好不好看、能不能跑），不是测试通过率；需求多是单页 demo，对大型代码库和长程重构参考有限。同一模型不同推理档位（max / high）分开排名。标“初步”的模型票数少，名次可能变动。标 AutoEval 的行没有官方名次和票数，是自动评测的临时结果，不进入正式名次和综合分。来源后来给出名次和票数时，该行改为正式结果，不再因为以前是 AutoEval 而被排除，也不保留旧的重复行。",
      "It measures human preference (does it look right, does it run), not test pass rate. Briefs are mostly single-page demos, so it says little about large codebases or long refactors. Effort tiers of the same model are ranked separately. Preliminary rows have few votes and can move. An AutoEval row has no official rank and no votes. It is a provisional automated result and stays out of the official ranks and the composite. When the source later assigns a rank and votes, that row becomes official. A past AutoEval label does not keep it out, and the old duplicate row is not kept.",
    ),
    updateCadence: tx(
      "持续更新。本页榜单日期 2026-11-13，票数 1,007,405。来源写 159 个模型：158 行有正式名次，另 1 行是 AutoEval。2026-11-17 同步。正式第 1 是 Claude Fable 5.2（xHigh）1826（+19/−19，1,445 票）。正式第 2 是 Claude Opus 5.5（max）1816。新增正式行 Qwen4-Max（xHigh）第 6（1750，初步，1,814 票，价格 $1.50 / $4.50，context N/A），没有单独模型页；它有名次，不是 AutoEval。Gemini 4 Hydrogen（High）现为第 11（1704，初步，2,046 票）。Claude Opus 5（High）落到第 21（1657）。当前 AutoEval 仍是 Ernie 5.5 Flash Preview（1668，名次与票数都是 N/A）。主榜 Cost/Task (P50) 列在可读抓取里没有数值，未写入。上一份里的 glm-5v-turbo 这次没有出现。2026-11-25 再打开公开页时，lmarena.ai 会转到 arena.ai，响应是 Cloudflare 403，没有读到完整榜，也没有读到 Neon 或 Hydrogen 的档位原文。不能证明 High 改成 xHigh 是同一条改名还是另一档。本页分数、日期和 gemini-4-hydrogen-high 都没改。快照里没有 Neon 这一行。2026-11-26 和 2026-11-27 再打开，公开页仍转到 arena.ai 并返回 Cloudflare 403。没有完整榜，所以没有写入监测里的 MAI-Code AutoEval，也没有按监测删掉 Ernie。分数、日期和档位标签都没改。",
      "Updated continuously. This page's board date is 2026-11-13, with 1,007,405 votes. The source says 159 models: 158 have official ranks, and one AutoEval row does not. Synced 2026-11-17. Official #1 is Claude Fable 5.2 (xHigh) at 1826 (+19/−19, 1,445 votes). Official #2 is Claude Opus 5.5 (max) at 1816. New official row: Qwen4-Max (xHigh) at #6 (1750, preliminary, 1,814 votes, $1.50 / $4.50, context N/A), with no separate model page. It has a rank, so it is not AutoEval. Gemini 4 Hydrogen (High) is now #11 (1704, preliminary, 2,046 votes). Claude Opus 5 (High) fell to #21 (1657). The current AutoEval row is still Ernie 5.5 Flash Preview (1668, rank and votes both N/A). The Cost/Task (P50) column had no values in the readable fetch, so it is not stored. glm-5v-turbo from the previous copy is absent. On 2026-11-25 the public page redirected from lmarena.ai to arena.ai and returned Cloudflare 403. The full board was not readable, and neither were the Neon or Hydrogen tier strings. A High-to-xHigh change cannot be shown to be a rename of the same entry rather than another tier. Scores, the date, and gemini-4-hydrogen-high were left as they are. This snapshot has no Neon row. On 2026-11-26 and 2026-11-27 the public page again redirected to arena.ai and returned Cloudflare 403. There was no complete board, so the monitor's MAI-Code AutoEval row was not added and Ernie was not removed from the snapshot. Scores, the date, and tier labels were left unchanged.",
    ),
    links: [
      { label: "lmarena.ai/leaderboard/webdev", href: "https://lmarena.ai/leaderboard/webdev" },
      { label: "arena.ai/blog/webdev-arena", href: "https://arena.ai/blog/webdev-arena" },
      { label: "github.com/lmarena/arena-rank", href: "https://github.com/lmarena/arena-rank" },
    ],
  },
  {
    slug: "lmarena-image-to-webdev",
    name: "LMArena Image-to-WebDev",
    shortName: "Image-to-WebDev",
    scoreUnit: "",
    compositeKind: "arena",
    asOf: "2026-11-13",
    votes: "213,813",
    trackedCount: 66,
    table: "webdev",
    sourceFilter: "license",
    domain: tx("前端", "Frontend"),
    measures: tx(
      "看一张图或截图，生成对应的网页。来源页同时把需要多步推理和工具调用的 Agent 编程流程算进这张榜。",
      "Generate a web page from an image or screenshot. The source page also includes agentic coding flows that need several steps and tool use.",
    ),
    method: tx(
      "两个匿名模型各自根据同一张图生成网页，用户看过之后投票选胜方或平局。只计揭晓身份之前的票。",
      "Two anonymous models each build a page from the same image. A person votes after looking. Only votes cast before the identities are revealed count.",
    ),
    scoreMeaning: tx(
      "分数是两两投票估计的相对强度，读法类似 Elo。分数旁的 +30/-30 是页面展示的区间，上下界来自同一套 rating。",
      "The score is a pairwise strength estimate, read like Elo. The +30/-30 beside a score is the interval printed on the page, from that row’s rating bounds.",
    ),
    caveats: tx(
      "衡量的是人对生成页面的偏好，不是测试通过率。同一模型的不同推理档位和 harness 分开排名。标“初步”的行票数较少，名次可能变动。这张榜不是文字需求的 WebDev。",
      "It measures whether a person prefers the generated page, not whether tests pass. Effort tiers and harnesses of the same model are ranked separately. Preliminary rows have fewer votes and can move. This is not the text-prompt WebDev board.",
    ),
    updateCadence: tx(
      "持续更新。本页榜单日期 2026-11-13（213,813 票、66 行），2026-11-17 同步。第 1 是 Claude Opus 5.5（max）1756。新增正式行 Qwen4-Max（xHigh）第 6（1674，初步，1,474 票），没有单独模型页。MiMo-V2.6-Flash 现为第 21（1593）。DeepSeek 的 20260910 档第 13（1611），20261017 档第 14（1609），两行仍分开。帕累托页仍列出 6 个最优点，单任务成本是 Opus $7.48、Sonnet $2.35、GPT-6 Sol Max $1.93、Muse Spark 1.3 Max $1.19、DeepSeek-V4.1-Flash-20260910 Max $0.06、MiMo-V2.6-Flash $0.05。主榜 Cost/Task (P50) 列在可读抓取里没有数值。上一份里的 glm-5v-turbo 这次没有出现。",
      "Updated continuously. This page's board date is 2026-11-13 (213,813 votes, 66 rows), synced 2026-11-17. #1 is Claude Opus 5.5 (max) at 1756. New official row: Qwen4-Max (xHigh) at #6 (1674, preliminary, 1,474 votes), with no separate model page. MiMo-V2.6-Flash is now #21 (1593). DeepSeek's 20260910 tier is #13 (1611) and the 20261017 tier is #14 (1609); the two rows stay separate. The Pareto page still lists six models. Cost per task is Opus $7.48, Sonnet $2.35, GPT-6 Sol Max $1.93, Muse Spark 1.3 Max $1.19, DeepSeek-V4.1-Flash-20260910 Max $0.06, and MiMo-V2.6-Flash $0.05. The main table’s Cost/Task (P50) column had no values in the readable fetch. glm-5v-turbo from the previous copy is absent.",
    ),
    links: [
      { label: "arena.ai/leaderboard/code/image-to-webdev", href: "https://arena.ai/leaderboard/code/image-to-webdev" },
      { label: "arena.ai/.../image-to-webdev/pareto", href: "https://arena.ai/leaderboard/code/image-to-webdev/pareto" },
    ],
  },
  {
    slug: "android-bench",
    name: "Android Bench",
    shortName: "Android Bench",
    scoreUnit: "%",
    compositeKind: "rate",
    asOf: androidCurrent.asOf,
    trackedCount: androidCurrent.trackedCount,
    table: androidCurrent.table,
    sourceFilter: androidCurrent.sourceFilter,
    domain: tx("移动端", "Mobile"),
    measures: androidCurrent.measures,
    method: androidCurrent.method,
    scoreMeaning: androidCurrent.scoreMeaning,
    caveats: androidCurrent.caveats,
    updateCadence: androidCurrent.updateCadence,
    links: androidCurrent.links ?? [],
    versions: [androidCurrent, androidArchived],
  },
  {
    slug: "terminal-bench-4",
    name: "Terminal-Bench 4.0",
    shortName: "Terminal-Bench",
    scoreUnit: "%",
    compositeKind: "rate",
    asOf: "2026-10-06",
    trackedCount: 35,
    table: "terminal",
    domain: tx("终端 Agent", "Terminal agents"),
    measures: tx("终端里的 Agent 任务：安装环境、改配置、跑命令、把自动化做完。", "Agent tasks in a terminal: install a toolchain, edit config, run commands, and finish the automation."),
    method: tx(
      "公开榜单 Terminal-Bench 4.0 的全部 display 行。列与来源一致：Agent、模型、档位、通过率、发布日期、Agent 机构、模型机构、Tokens、成本。并列名次保留来源名次，不改成连续序号。",
      "Every display row on the public Terminal-Bench 4.0 board. Columns match the source: agent, model, effort, accuracy, release date, agent org, model org, tokens, and cost. Tied ranks keep the source rank.",
    ),
    scoreMeaning: tx(
      "通过率用榜单上的 display accuracy，例如 64.8% ± 3.1%，不用未展示的原始小数。成本用 display cost。Grok 4.7 的成本格写着 partial: 324/330。",
      "Accuracy is the board's display accuracy, such as 64.8% ± 3.1%, not the unpublished raw decimal. Cost is display cost. The Grok 4.7 cost cell says partial: 324/330.",
    ),
    caveats: tx("它不衡量界面好不好看。同一通过率下，跑分成本可以差一个数量级。", "It does not measure whether a UI looks right. At a similar pass rate, run cost can differ by an order of magnitude."),
    updateCadence: tx("榜单 updated_at 为 2026-10-06。本页于 2026-10-10 核对全部 35 行。", "The board updated_at is 2026-10-06. This page checked all 35 rows on 2026-10-10."),
    links: [{ label: "tbench.ai", href: "https://tbench.ai" }],
  },
  {
    slug: "slop-index",
    name: "The Slop Index",
    shortName: "Slop Index",
    scoreUnit: "",
    compositeKind: "rate",
    asOf: "2026-12-08",
    votes: "3,578",
    trackedCount: 87,
    table: "score",
    domain: tx("文档与文案", "Docs and copy"),
    measures: tx(
      "模型写邮件、博客/随笔、推文和 Discord 聊天时，有多像聊天机器人（AI slop）。分数越高越不像机器人。",
      "How chatbot-like a model's writing is across email, blog/essays, tweets, and Discord chat. Higher scores mean less chatbot-like writing.",
    ),
    method: tx(
      "Slashy 的 The Slop Index。当前机械文件是 full-merged-v8，87 个模型、96,955 条生成，4 个领域、112 个场景，对照 2022 年前真人写作基线。综合分仍是现场盲测竞技场（40%）加上简洁、模板化、节奏、AI 套话四条机械轴（各 15%）。机械轴在文件里的全部模型上做 min-max。来源榜 Slop Score 0–100，越高越渣；本站已反转为最少 slop 为 #1，分数仍是 100 − 页面 Math.round 后的整数。开放数据在 GitHub。",
      "Slashy's The Slop Index. The mechanical file is now full-merged-v8: 87 models, 96,955 generations, 112 scenarios in four domains, compared with pre-2022 human writing. The blend is still a live blind arena (40%) plus conciseness, templating, rhythm, and AI tells (15% each). Mechanical axes are min-max normalized across every model in the file. The source Slop Score is 0–100, higher = worse; this site inverts so least slop is #1 and still stores 100 − the page's Math.round integer. Open data is on GitHub.",
    ),
    scoreMeaning: tx(
      "本站分数 = 100 − 来源 Slop Score，越高越像真人。来源榜把最高 slop 排第 1；这里已反转，最少 slop 为第 1。综合分按通过率比值相对榜首归一化。",
      "This site's score is 100 − the source Slop Score; higher is more human-like. The source ranks the highest slop as #1; ranks here are inverted so least slop is #1. Composite uses the pass-rate ratio to the leader.",
    ),
    caveats: tx(
      "v8 把模型从 70 扩到 87，机械轴重新做 min-max。和公开 full-merged-v6 文件逐项对照，原来 70 个模型的机械轴数值没有变。综合分移动是归一化集合变了，加上现场票，不是这些模型的机械分变差。页面默认隐藏 superseded_by 的旧版本；分数仍按全部 87 个模型计算。本站保留全部 87 行。这张榜不衡量代码或界面质量。",
      "v8 grows the set from 70 models to 87 and redoes the min-max. Checked against the public full-merged-v6 file, the original 70 models' mechanical axis values are unchanged. A composite move is the new normalization set plus live votes, not those models' mechanical scores getting worse. The page hides superseded_by rows by default; the score is still computed across all 87. This site keeps all 87 rows. It does not measure code or UI quality.",
    ),
    updateCadence: tx(
      "来源 https://theslopindex.com/leaderboard 。2026-12-08 重算。机械文件和 12-07 已下载的 bench.json 逐字节相同：etag 仍是 9b8e2bad9d9e692fcda3b746fbe56af7，MD5 也是这个值，37,855 字节，full-merged-v8，87 个 id、96,955 条生成，机械轴全部相同。Last-Modified 头改成了 Mon, 07 Dec 2026 18:04:02 GMT。id 仍是 echo 的 Prose，机械分仍是 16.4。权重仍是 40/15/15/15/15。人群 Elo 的响应 Date 是 Tue, 08 Dec 2026 01:19:11 GMT，3,578 票。全表第 1 仍是没有模型页的 Prose，来源仍是 19.70，页面 20，本站 80。Elo 1665 到 1691（72 到 76 局）。它自己是 Elo 最高，人群分归一化后仍是满分，所以来源分没动。76 局仍少于前排里 200 局上下的模型，后面可能再摆。DeepSeek V4.1 Flash 是第 3，来源 32.49，页面 32，本站 68。机械分仍是 22.3，Elo 仍是 1580（52 局）。来源从 30.00 到 32.49 是 Prose 把 Elo 上限拉开后的归一化。没有模型页的 GPT-6.2 Astra Pro 是第 2，来源 27.78，页面 28，本站 72，Elo 1608（34 局）。页面默认仍会藏起 DeepSeek。本站保留全部 87 行。",
      "Source https://theslopindex.com/leaderboard . Recomputed 2026-12-08. The mechanical file is byte-for-byte the same as the Dec 7 download: etag 9b8e2bad9d9e692fcda3b746fbe56af7, the MD5 is the same value, 37,855 bytes, full-merged-v8, 87 ids and 96,955 generations, every mechanical axis the same. The Last-Modified header changed to Mon, 07 Dec 2026 18:04:02 GMT. The row whose id is still echo is still Prose, mechanical score still 16.4. Weights are still 40/15/15/15/15. Crowd Elo's Date header was Tue, 08 Dec 2026 01:19:11 GMT, at 3,578 votes. #1 is still Prose, which has no model page. Source is still 19.70, page 20, this site 80. Elo moved from 1665 to 1691 (72 to 76 games). It is the highest Elo, so the normalized crowd term stays at the top and the source score did not move. 76 games is still below the rows with about 200 games, and it can move again. DeepSeek V4.1 Flash is #3 at source 32.49, page 32, this site 68. Its mechanical score is still 22.3 and its Elo is still 1580 (52 games). The source move from 30.00 to 32.49 is normalization after Prose raised the Elo ceiling. GPT-6.2 Astra Pro, which has no model page, is #2 at source 27.78, page 28, this site 72, Elo 1608 (34 games). The page still hides DeepSeek by default. This site keeps all 87 rows.",
    ),
    links: [
      { label: "theslopindex.com/leaderboard", href: "https://theslopindex.com/leaderboard" },
      { label: "github.com/hgaddipati1118/slop-index", href: "https://github.com/hgaddipati1118/slop-index" },
    ],
  },
  {
    slug: "eqbench-creative-writing",
    name: "EQ-Bench Creative Writing v3",
    shortName: "Creative Writing",
    scoreUnit: "",
    compositeKind: "arena",
    asOf: "2026-12-04",
    trackedCount: 149,
    table: "score",
    domain: tx("文档与文案", "Docs and copy"),
    measures: tx(
      "模型在创意写作提示上的表现：人物与洞察、趣味与原创、行文质量、情节与人物连贯、遵从提示、世界与氛围，以及少套话、少炫技词汇、少堆砌比喻。",
      "Creative writing on prompts: character and insight, interest and originality, prose quality, plot and character coherence, following the brief, world and atmosphere, plus avoiding cliches, show-off vocab, and metaphor overload.",
    ),
    method: tx(
      "EQ-Bench Creative Writing v3。32 道写作题各跑 3 次（共 96 条），temp 0.7、min_p 0.1。Claude 4 Sonnet 按 rubric 打绝对分；再用 Claude Sonnet 4.6 与邻近模型成对对战（Glicko，按 + 档计入胜幅），得到相对 Elo。成对评前截断到 4000 字符，并双向评以控制位置偏好。",
      "EQ-Bench Creative Writing v3. Thirty-two writing prompts × 3 iterations (96 items), temp 0.7, min_p 0.1. Claude 4 Sonnet grades a rubric absolute score; Claude Sonnet 4.6 then runs pairwise matchups against neighbors (Glicko, with + margins) for relative Elo. Pairwise inputs are truncated to 4000 characters and judged both ways for position bias.",
    ),
    scoreMeaning: tx(
      "榜单主指标是归一化 Elo（越高越好）。相对分会随新模型加入漂移，故锚定 DeepSeek-R1 = 1500、ministral-3b = 200。综合分按竞技场规则：相对榜首的预期胜率 × 2（榜首 100）。Rubric、Slop、Repetition、Length 等列是来源页辅助指标，不进本站综合分。",
      "The leaderboard metric is normalized Elo (higher is better). Relative ratings drift when models are added, so scores are anchored to DeepSeek-R1 = 1500 and ministral-3b = 200. Composite treats it as an arena board: twice the expected win rate vs the leader (leader = 100). Rubric, Slop, Repetition, and Length stay source-side auxiliaries and do not enter this site's composite.",
    ),
    caveats: tx(
      "LLM 裁判有自我偏好与审美偏差；官方说明这不是角色扮演评测，也不代表你的口味。只测英文。来源页标 🆕 的是新上榜模型，不是本站的「初步」半权行。",
      "An LLM judge has self-preference and taste bias; the authors say this is not a roleplay eval and does not match your taste. English only. Source 🆕 marks newly added models, not this site's preliminary half-weight flag.",
    ),
    updateCadence: tx(
      "来源 https://eqbench.com/creative_writing.html 。2026-12-04 从 creative_writing.js 嵌入的 CSV 抓取全部 149 行、6 列。文件 Last-Modified 是 Thu, 03 Dec 2026 18:46:27 GMT。页面查询串仍写 v=1.0.91。主指标仍是 Elo。和 2026-10-29 的站内快照对照，146 个旧模型都还在，没有删除。Elo 变动在 −5.6 到 +4.8 之间。那份旧快照没有 rubric 列，所以不能用它核对「rubric 未变」。今天的 rubric 存在每行里，不进综合分。CSV 用星号标了 3 个新模型：Amazon-FMR/Ergo Elo 2066.5、rubric 16.28，第 8；glm-5.4 Elo 1989.6、rubric 16.30，第 12；gemini-4-carbon Elo 1799.2、rubric 15.76，第 30。星号不是本站的初步半权。前七名次未变，榜首仍是 gpt-6-astra，Elo 2174.8（昨天站内是 2176.9）。gpt-5.6-terra 是第 21，Elo 1858.2。gpt-5.5 是第 22，Elo 1846.1。没有同分。",
      "Source https://eqbench.com/creative_writing.html . On 2026-12-04 this page fetched all 149 rows and 6 columns from the CSV embedded in creative_writing.js. Last-Modified is Thu, 03 Dec 2026 18:46:27 GMT. The query string still says v=1.0.91. The main metric is still Elo. Against the 2026-10-29 snapshot, all 146 previous models are still present. Elo moved between −5.6 and +4.8. That snapshot did not store the rubric column, so it cannot confirm that rubric scores were unchanged. Today's rubric is stored on each row and does not enter the composite. The CSV stars 3 new models: Amazon-FMR/Ergo at Elo 2066.5, rubric 16.28, #8; glm-5.4 at Elo 1989.6, rubric 16.30, #12; gemini-4-carbon at Elo 1799.2, rubric 15.76, #30. The star is not this site's preliminary half-weight flag. The top seven ranks did not change. #1 is still gpt-6-astra at Elo 2174.8 (the stored value was 2176.9). gpt-5.6-terra is #21 at Elo 1858.2. gpt-5.5 is #22 at Elo 1846.1. There are no ties.",
    ),
    links: [
      { label: "eqbench.com/creative_writing.html", href: "https://eqbench.com/creative_writing.html" },
      { label: "eqbench.com/about.html#creative-writing-v3", href: "https://eqbench.com/about.html#creative-writing-v3" },
      { label: "github.com/EQ-bench/creative-writing-bench", href: "https://github.com/EQ-bench/creative-writing-bench" },
    ],
  },
  {
    slug: "sudo-l7",
    name: "sudo L7",
    shortName: "sudo L7",
    scoreUnit: "%",
    compositeKind: "rate",
    scope: "general",
    asOf: "2026-12-04",
    trackedCount: 27,
    table: "score",
    domain: tx("通用编码能力", "General coding ability"),
    measures: tx(
      "通用编码能力：在真实代码库里完成改动、发现风险、验证危险情况，并把决定说清楚。60 道题由 staff 及以上工程师编写，多数来自私有生产仓库，也有开源项目。在本站作为 general 榜，同时出现在 Web 前端与 Android 场景。",
      "General coding ability: making changes in real codebases, spotting risk, verifying dangerous cases, and explaining the call. 60 tasks written by staff-level engineers, mostly from private production repositories, plus open source. On this site it is a general board and appears in both the Web frontend and Android scenarios.",
    ),
    method: tx(
      "Surge AI 的 sudo L7。专家为每道题写评分细则，模型对照细则打分，并用单元测试、静态分析等可执行检查作证据。博客称共八个维度，点名的有功能正确性、实践判断、思路协作（Thought Partnership）、验证、工程工艺（Engineering Craft）、如实报告（Truthful Reporting）和沟通。",
      "Surge AI's sudo L7. Experts write a rubric for each task. Models grade against it, with unit tests, static analysis, and other executable checks as evidence. The blog describes eight dimensions and names functional correctness, practical judgment, thought partnership, verification, engineering craft, truthful reporting, and communication.",
    ),
    scoreMeaning: tx(
      "百分比是没有漏掉必要要求的任务比例。榜单页只公布这一列。功能正确性上前四名接近：Sol 82.4%，Opus 5.5 82.1%，Astra 81.5%，Sonnet 5.5 79.6%。思路协作上 Opus 76.1%、Sonnet 74.8%，Sol 53.0%、Astra 51.6%。沟通上 Sonnet 72.4%，Sol 44.1%。",
      "The percent is the share of assignments completed without missing essential requirements. The leaderboard page publishes only that column. Functional correctness for the top four is close: Sol 82.4%, Opus 5.5 82.1%, Astra 81.5%, Sonnet 5.5 79.6%. Thought partnership is 76.1% for Opus and 74.8% for Sonnet, against 53.0% for Sol and 51.6% for Astra. Communication is 72.4% for Sonnet and 44.1% for Sol.",
    ),
    caveats: tx(
      "榜很新，只有 60 题，任务集不公开。评分由模型对照专家细则完成。Surge 是 AI 数据供应商。博客里的单任务成本是约数，榜单页没有成本列。",
      "The board is new, the set is 60 tasks, and the tasks stay private. Models grade against expert rubrics. Surge is an AI data vendor. Per-task costs in the blog are approximate; the leaderboard page has no cost column.",
    ),
    updateCadence: tx(
      "博客发布于 2026-10-08。页面 Last Published 是 Thu Dec 03 2026 18:09:55 GMT，响应 Last-Modified 是 Thu, 03 Dec 2026 22:40:12 GMT。本页于 2026-12-04 同步公开主榜 27 行。主表只有 foundational-score 一列。不含 DAYJOB / GDP.xlsx。CMS 的 rank 字段仍全是 1，名次按分数：同分并列，下一名跳号，来源顺序在前的先写。Fable 5.2 仍是 52.2%，第 1。前十一名的分数没有变。新的一行是 Hy4（High reasoning）25.6%，第 12。Hy4 Preview（High reasoning）仍是 15.6%，现在第 19。这是两行，没有合并。Qwen 4 Max 仍是 22.8%，第 13，没有模型页。Mistral Large 4 仍是 13.9%，第 21。新的 Ergo 1.0 是 9.7%，第 26，没有模型页。",
      "The blog was published on 2026-10-08. The page Last Published time is Thu Dec 03 2026 18:09:55 GMT, and the response Last-Modified is Thu, 03 Dec 2026 22:40:12 GMT. This page synced all 27 public main-board rows on 2026-12-04. The main table has one score column, foundational-score. DAYJOB / GDP.xlsx are not included. The CMS rank field is still 1 on every row. Ranks follow the score: ties share a rank, the next rank skips, and the earlier source row is listed first. Fable 5.2 is still #1 at 52.2%. The top eleven scores did not change. The new row is Hy4 (High reasoning) at 25.6%, #12. Hy4 Preview (High reasoning) is still 15.6% and is now #19. Those are two rows, and they are not merged. Qwen 4 Max is still 22.8% at #13 and has no model page. Mistral Large 4 is still 13.9% at #21. New Ergo 1.0 is 9.7% at #26 and has no model page.",
    ),
    links: [
      { label: "surgehq.ai/benchmarks/sudo-l7", href: "https://surgehq.ai/benchmarks/sudo-l7" },
      { label: "surgehq.ai/blog/sudo-l7", href: "https://surgehq.ai/blog/sudo-l7" },
    ],
  },
  {
    slug: "supabase-evals",
    name: "Supabase Evals",
    shortName: "Supabase",
    scoreUnit: "%",
    compositeKind: "rate",
    asOf: "2026-10-30",
    trackedCount: 6,
    kind: "framework",
    version: "benchmark suite · 2026-10-30",
    domain: tx("框架官方评测", "Framework eval"),
    assistedLabel: tx("有 Skills", "With skills"),
    measures: tx(
      "模型在 Supabase 开发旅程上做 Build / Deploy / Investigate / Resolve。公开表按 Agent 汇总 Total%。",
      "Models work Build / Deploy / Investigate / Resolve tasks across the Supabase developer journey. The public table aggregates Total % by agent.",
    ),
    method: tx(
      "Supabase 官方 evals。公开页 Experiment suite：Without skills（skills: []）是基线；Benchmark（加载 supabase 与 supabase-postgres-best-practices）是有 Skills 对照臂。两列分开，不合成一个通过率。",
      "The official Supabase evals. On the public page Experiment suite, Without skills (skills: []) is the baseline; Benchmark (loads supabase and supabase-postgres-best-practices) is the with-skills arm. The two columns stay separate and are not merged into one pass rate.",
    ),
    scoreMeaning: tx(
      "百分比是公开表上的 Total%。名次按 Without skills 基线排列。变化量是 Benchmark（有 Skills）减去基线，单位是百分点，可以为 0 或负数。",
      "The percent is Total % from the public table. Rank follows the Without skills baseline. The change is Benchmark (with skills) minus baseline, in percentage points, and it can be zero or negative.",
    ),
    caveats: tx(
      "Supabase 自己出题、自己评分。测的是模型加上 Supabase，不是框架之间的高低。当前公开榜 6 个 agent。厂商既是题目作者也是评分方。页面分数为整数百分比。",
      "Supabase writes the tasks and grades them. This measures a model together with Supabase, not one framework against another. The public board lists six agents. The vendor authors the tasks and grades them. Page scores are whole percents.",
    ),
    updateCadence: tx(
      "来源页 Experiment suite 同步于 2026-11-02（榜面按 2026-10-30 监视预期对齐）。Without skills 与 Benchmark 分列收录。",
      "Synced the public Experiment suite on 2026-11-02 (board dated to the 2026-10-30 monitor expect). Without skills and Benchmark are kept as separate arms.",
    ),
    links: [
      { label: "supabase.com/evals", href: "https://supabase.com/evals" },
      { label: "github.com/supabase/evals", href: "https://github.com/supabase/evals" },
    ],
  },
  {
    slug: "nextjs-evals",
    name: "Next.js Agent Evals",
    shortName: "Next.js",
    scoreUnit: "%",
    compositeKind: "rate",
    asOf: "2026-10-30",
    trackedCount: 15,
    kind: "framework",
    version: "pass@4 · 2026-10-30",
    domain: tx("框架官方评测", "Framework eval"),
    assistedLabel: tx("有 AGENTS.md", "With AGENTS.md"),
    measures: tx(
      "模型做真实的 Next.js 任务。当前榜是仍在重跑的 agent。更早的「Previously measured」不并进这一列。",
      "Models do real Next.js tasks. The current board is the agents that are still rerun. The older Previously measured rows are not folded into this column.",
    ),
    method: tx(
      "Vercel / Next.js 官方 evals。成功标准是 pass@4：四次里有一次通过即算过。基线没有 AGENTS.md。对照臂带上打包的 Next.js 文档。两列分开。",
      "The official Vercel / Next.js evals. Success is pass@4: one pass in four attempts counts. The baseline has no AGENTS.md. The other arm gets the bundled Next.js docs. The columns stay separate.",
    ),
    scoreMeaning: tx(
      "百分比是同一套题上的 pass@4。名次按没有 AGENTS.md 的基线，并保留来源页上的名次。变化量是有 AGENTS.md 减去基线。",
      "The percent is pass@4 on one task set. Rank follows the no-AGENTS.md baseline and keeps the source page's order. The change is with AGENTS.md minus baseline.",
    ),
    caveats: tx(
      "Vercel 自己出题、自己评分。测的是模型加上 Next.js，不是框架之间的高低。前排多在 90% 以上，贴近天花板。Gemini 4 Argon 与 GPT 6.1 Terra（high）进入 97% 第一档。Pixel Canary（OpenCode）在来源页排第 9，基线 90%，有 AGENTS.md 为 97%，成本 N/A。本站没有这个模型的厂商身份，所以没有单独模型页，名次仍按来源页保留（映射行会空出第 9）。",
      "Vercel writes the tasks and grades them. This measures a model together with Next.js, not one framework against another. The front sits above 90%, near the ceiling. Gemini 4 Argon and GPT 6.1 Terra (high) join the 97% first tier. Pixel Canary (OpenCode) is 9th on the source page, 90% baseline and 97% with AGENTS.md, cost N/A. This site has no vendor identity for that model, so it has no model page. Its rank stays the source rank (mapped rows leave a gap at #9).",
    ),
    updateCadence: tx(
      "来源页写明最后一次运行是 2026-10-30。本页于 2026-11-02 同步当前榜 16 行中的 15 个可映射模型，不含 Previously measured。",
      "The source page dates the last run 2026-10-30. This page synced 15 mappable models from the 16-row current board on 2026-11-02 and left out Previously measured.",
    ),
    links: [{ label: "nextjs.org/evals", href: "https://nextjs.org/evals" }],
  },
  {
    slug: "convex-evals",
    name: "Convex Evals",
    shortName: "Convex",
    scoreUnit: "%",
    compositeKind: "rate",
    asOf: "2026-12-07",
    trackedCount: 33,
    kind: "framework",
    version: "32c305f646a2a7502c4112e31ed48f5cb36f022650b026fac526a2e8a8c78453",
    domain: tx("框架官方评测", "Framework eval"),
    assistedLabel: tx("有指南", "With guidelines"),
    webLabel: tx("无指南 + 网页", "No guidelines + web"),
    measures: tx(
      "模型写 Convex 代码并实际跑起来。当前版本 124 题，2026-11-18 16:28 SGT 发布。基线是 No Guidelines：不提供指南，也不能上网。112 题的旧榜完整留在历史版本里。",
      "Models write Convex code and the harness runs it. The current version has 124 tasks and was minted 2026-11-18 16:28 SGT. The baseline is No Guidelines: no supplied guidelines and no web access. The 112-task board stays complete as an archived version.",
    ),
    method: tx(
      "Convex 官方 coding evals。名次只用 No Guidelines。With Guidelines 是另一列：加载官方 AI rules。No Guidelines + Web 再一列：可以搜索和打开网页，仍然没有指南。各列不平均、不相加。",
      "The official Convex coding evals. Rank uses only No Guidelines. With Guidelines is another column: the official AI rules are loaded. No Guidelines + Web is a third column: the model may search and open pages, still without guidelines. The columns are not averaged or added.",
    ),
    scoreMeaning: tx(
      "百分比是当前版本 124 题上的通过率，保留到两位小数。有指南列只在同一版本有这次运行时出现。缺测是待重跑，不是 0 分，也不和 112 题的旧分相减。",
      "The percent is the pass rate on the current 124 tasks, kept to two decimals. The with-guidelines column appears only when that model has a run on the same version. A missing run is pending, not a zero, and it is not subtracted from a 112-task score.",
    ),
    caveats: tx(
      "Convex 自己出题、自己评分。当前默认是 124 题，哈希 32c305f646a2a7502c4112e31ed48f5cb36f022650b026fac526a2e8a8c78453，发布时间 2026-11-18 16:28:13 SGT。无指南和有指南只在同一版本里对照。没有出现在 124 题里的模型是待重跑，不是被移除，也不是 0 分。112 题的旧结果留在历史版本，不和 124 题相减。公开页面的 With Guidelines 没有 experiment 字段；experiment=with_guidelines 仍是服务器错误。",
      "Convex writes the tasks and grades them. The current default is 124 tasks, hash 32c305f646a2a7502c4112e31ed48f5cb36f022650b026fac526a2e8a8c78453, minted 2026-11-18 16:28:13 SGT. No Guidelines and With Guidelines are compared only inside the same version. A model absent from the 124-task board is waiting for a rerun. It was not removed and it is not a zero. The 112-task results stay on the archived version and are not subtracted from 124-task scores. The public With Guidelines category has no experiment field; experiment=with_guidelines still returns a server error.",
    ),
    updateCadence: tx(
      "2026-12-07 先核对版本再抓取。公开客户端的 With Guidelines 仍然没有 experiment 字段；experiment=with_guidelines 和 experiment=null 仍是服务器错误。空参数是有指南，experiment=no_guidelines 是无指南。当前仍是 124 题，哈希 32c305f6…，发布时间仍是 2026-11-18 16:28:13 SGT。有指南 33 行，无指南 33 行。有指南 Fable 精确值仍是 0.9946236559139785（显示 99.46，3 次，最近一次仍是 2026-12-02 00:23:18 UTC），单独第 1，今天没有再跑。Opus 与 Argon 精确值都仍是 0.9879032258064516（显示 98.79），现在并列第 3，来源 Opus 在前。两行今天没有再跑。Argon 仍是 2026-11-27 12:07:10 UTC 的 2 次。Opus 最近一次仍是 2026-12-02 00:13:41 UTC，次数仍是 2。没有模型页的 Neon 是新跑：精确值 0.9899193548387097（显示 98.99，4 次，最近一次 2026-12-05 20:04:31 UTC），单独第 2。昨天它是 0.9865591397849464（显示 98.66，3 次）。有指南的 GPT-6.2 Astra 新跑为 0.9704301075268819（显示 97.04，6 次，2026-12-05 20:04:22 UTC），仍是第 7。Grok 4.6 新跑为 0.9556451612903226（显示 95.56，2 次，2026-12-05 04:05:20 UTC），仍是第 9。Amazon Ergo 新跑为 0.9489247311827956（显示 94.89，6 次，2026-12-06 16:04:34 UTC），第 10。无指南列源上也有新跑：Astra 0.9126344086021504（显示 91.26，6 次，2026-12-05 20:04:32 UTC），仍是第 2；Neon 0.9112903225806451（显示 91.13，4 次，2026-12-05 20:13:04 UTC），仍是第 3；Argon 0.9059139784946236（显示 90.59，3 次，2026-12-06 04:05:44 UTC），第 5。两列榜首 Fable 都没有再跑。有指南的 GPT-6 Luna 分数仍是 0.8629032258064516（显示 86.29，2 次，最近一次仍是 2026-12-02 01:07:59 UTC）。新行插进来之后，名次是第 21。今天没有再跑。GPT-6.1 Terra 重新出现。有指南精确值 0.9596774193548387（显示 95.97，1 次，2026-12-03 08:08:17 UTC），第 8。无指南精确值 0.8790322580645161（显示 87.9，1 次，2026-12-03 08:23:58 UTC），第 9。12-01 曾有过一次很低的首跑，随后从两列消失。这次按今天的源行导入，不和那次低分混算。有指南的 Amazon Ergo 新跑为 0.9435483870967742（显示 94.35，4 次，2026-12-03 08:08:12 UTC），第 11。有指南的 Hy4 flash 新跑为 0.907258064516129（显示 90.73，6 次，2026-12-03 20:05:46 UTC），第 17。有指南的 GLM 5.3 Flash 新跑为 0.5766129032258065（显示 57.66，2 次，2026-12-03 16:07:25 UTC），第 33。无指南的 Amazon Ergo 次数从 3 增到 4，最近一次 2026-12-03 08:08:12 UTC，精确值 0.7903225806451613，显示仍是 79.03，第 12。无指南的 Hy4 flash 新跑为 0.668010752688172（显示 66.8，6 次，2026-12-03 20:05:49 UTC），第 20。无指南的 GLM 5.3 Flash 分数仍是 0.45161290322580644，次数从 1 增到 2，最近一次 2026-12-03 16:07:14 UTC，第 27。两列榜首、Neon、有指南的 Luna 与昨天的精确值相同。112 题归档没有重写，无指南仍是 2026-11-12。这次没有导入网页列。",
      "Fetched on 2026-12-07 after checking the version. The public With Guidelines category still has no experiment field. experiment=with_guidelines and experiment=null still return a server error. An empty query is With Guidelines, and experiment=no_guidelines is No Guidelines. It is still 124 tasks, hash 32c305f6…, minted 2026-11-18 16:28:13 SGT. With Guidelines has 33 rows and No Guidelines has 33. With Guidelines, Fable is still exactly 0.9946236559139785 (display 99.46, 3 runs, latest still 2026-12-02 00:23:18 UTC), alone at #1. It was not rerun today. Opus and Argon are still both exactly 0.9879032258064516 (display 98.79) and now share #3, with Opus first. Neither row was rerun today. Argon is still the 2 runs from 2026-11-27 12:07:10 UTC. Opus's latest run is still 2026-12-02 00:13:41 UTC, still 2 runs. Neon, which has no model page, is a new run: exactly 0.9899193548387097 (display 98.99, 4 runs, latest 2026-12-05 20:04:31 UTC), alone at #2. Yesterday it was 0.9865591397849464 (display 98.66, 3 runs). With Guidelines, GPT-6.2 Astra is a new run at 0.9704301075268819 (display 97.04, 6 runs, 2026-12-05 20:04:22 UTC) and is still #7. Grok 4.6 is a new run at 0.9556451612903226 (display 95.56, 2 runs, 2026-12-05 04:05:20 UTC) and is still #9. Amazon Ergo is a new run at 0.9489247311827956 (display 94.89, 6 runs, 2026-12-06 16:04:34 UTC) at #10. The No Guidelines column also has new runs: Astra 0.9126344086021504 (display 91.26, 6 runs, 2026-12-05 20:04:32 UTC) is still #2; Neon 0.9112903225806451 (display 91.13, 4 runs, 2026-12-05 20:13:04 UTC) is still #3; Argon 0.9059139784946236 (display 90.59, 3 runs, 2026-12-06 04:05:44 UTC) is #5. Fable was not rerun at the top of either column. With Guidelines, GPT-6 Luna is still exactly 0.8629032258064516 (display 86.29, 2 runs, latest still 2026-12-02 01:07:59 UTC). After the new row was inserted it is #21. It was not rerun today. GPT-6.1 Terra is back. With Guidelines it is exactly 0.9596774193548387 (display 95.97, 1 run, 2026-12-03 08:08:17 UTC) at #8. No Guidelines it is exactly 0.8790322580645161 (display 87.9, 1 run, 2026-12-03 08:23:58 UTC) at #9. A very low first run appeared on Dec 1 and then left both columns. This capture imports today's source rows and does not mix them with that low run. With Guidelines, Amazon Ergo is a new run at 0.9435483870967742 (display 94.35, 4 runs, 2026-12-03 08:08:12 UTC) at #11. With Guidelines, Hy4 flash is a new run at 0.907258064516129 (display 90.73, 6 runs, 2026-12-03 20:05:46 UTC) at #17. With Guidelines, GLM 5.3 Flash is a new run at 0.5766129032258065 (display 57.66, 2 runs, 2026-12-03 16:07:25 UTC) at #33. No Guidelines, Amazon Ergo went from 3 runs to 4, latest 2026-12-03 08:08:12 UTC, exactly 0.7903225806451613. The display is still 79.03, at #12. No Guidelines, Hy4 flash is a new run at 0.668010752688172 (display 66.8, 6 runs, 2026-12-03 20:05:49 UTC) at #20. No Guidelines, GLM 5.3 Flash is still 0.45161290322580644. Its run count went from 1 to 2, latest 2026-12-03 16:07:14 UTC, at #27. The leaders of both columns, Neon, and With Guidelines Luna match yesterday's exact values. The 112-task archive was not rewritten, and its No Guidelines column is still 2026-11-12. The web column was not imported.",
    ),
    links: [
      { label: "convex.dev/evals", href: "https://www.convex.dev/evals" },
      { label: "No Guidelines", href: "https://www.convex.dev/llm-leaderboard/no-guidelines" },
      { label: "With Guidelines", href: "https://www.convex.dev/llm-leaderboard/with-guidelines" },
      { label: "No Guidelines + Web", href: "https://www.convex.dev/evals/coding/no-guidelines-with-web" },
    ],
    versions: [
      {
        id: "124",
        label: tx("124 题", "124 tasks"),
        asOf: "2026-12-07",
        current: true,
        aliases: ["32c305f646a2a7502c4112e31ed48f5cb36f022650b026fac526a2e8a8c78453"],
        trackedCount: 33,
        measures: tx("当前版本，124 题。只收录已经在这一版重跑过的模型。", "Current version, 124 tasks. Only models already rerun on this version are listed."),
        method: tx("无指南是基线。有指南是同一 124 题版本的另一列。这次没有导入网页列。", "No Guidelines is the baseline. With Guidelines is another column on the same 124-task version. The web column was not imported this time."),
        scoreMeaning: tx("通过率保留两位小数。缺的一列是待重跑，不是 0。", "Pass rate kept to two decimals. A missing column is pending, not zero."),
        caveats: tx("无指南 33 行，有指南 33 行。Gemini 4 Neon、GPT-6.2 Astra、GPT-6.2 Sol、Hy4 flash、Step 5 Preview、MiniMax M3.1 Flash、Muse Ember、Amazon Ergo、Inkling 2 Small、Inkling 2 Mini 没有模型页。GPT-6.1 Terra 今天两列都在，有指南第 8、无指南第 9，各 1 次。12-01 的低分首跑没有填回来。还没出现在 124 题里的模型，112 题成绩不搬进这张表。", "No Guidelines has 33 rows and With Guidelines has 33. Gemini 4 Neon, GPT-6.2 Astra, GPT-6.2 Sol, Hy4 flash, Step 5 Preview, MiniMax M3.1 Flash, Muse Ember, Amazon Ergo, Inkling 2 Small, and Inkling 2 Mini have no model page. GPT-6.1 Terra is on both columns today, #8 with guidelines and #9 without, one run each. The low Dec 1 first run was not copied back. A model that is still absent from the 124-task board does not have its 112-task score copied here."),
        updateCadence: tx("2026-12-07 抓取。哈希未变，仍是 124 题，发布于 2026-11-18 16:28:13 SGT。有指南 33 行，无指南 33 行。榜首仍是 Fable。有指南的 Neon 是新跑，单独第 2。无指南列也有新跑。不是 112 题。", "Fetched 2026-12-07. The hash is unchanged. It is still 124 tasks, minted 2026-11-18 16:28:13 SGT. With Guidelines has 33 rows and No Guidelines has 33. Fable is still first. With Guidelines, Neon is a new run and is alone at #2. The No Guidelines column also has new runs. This is not the 112-task board."),
      },
      {
        id: "112",
        label: tx("112 题", "112 tasks"),
        asOf: "2026-11-18",
        archived: true,
        aliases: ["92a60e0bb2f156b5ac44e6ea3f5d03a91deb434b9d002d14819d1fc2b6e35cdb"],
        trackedCount: 44,
        measures: tx("历史版本，112 题。有指南是 2026-11-18 的快照，无指南是 2026-11-12，网页列是 2026-10-08。", "Archived version, 112 tasks. With Guidelines is the 2026-11-18 snapshot, No Guidelines is 2026-11-12, and the web column is 2026-10-08."),
        method: tx("三列都只属于 112 题。不和 124 题的分数相减。", "All three columns belong to the 112-task version. They are not subtracted from 124-task scores."),
        scoreMeaning: tx("通过率保留两位小数。112 题里缺的格子也不是 0 分。", "Pass rate kept to two decimals. A missing cell inside the 112-task board is not a zero either."),
        caveats: tx("Fable 5.2 有指南仍是 98.81，Argon 仍是 98.66，分差约 0.0015，不是明确胜出。无指南快照更旧，并排不是同一天。", "Fable 5.2 with guidelines is still 98.81 and Argon is still 98.66. The gap is about 0.0015, not a clear win. The no-guidelines snapshot is older, so the side-by-side is not same-day."),
        updateCadence: tx("这份历史榜按原抓取日期保留，没有用后来仍在变动的 112 题现场结果覆盖。", "This archive keeps the original fetch dates. It was not overwritten with the later live 112-task results, which were still moving."),
      },
    ],
  },
  {
    slug: "reactbench",
    name: "ReactBench",
    shortName: "ReactBench",
    scoreUnit: "%",
    compositeKind: "rate",
    asOf: "2026-10-19",
    trackedCount: 85,
    kind: "ecosystem",
    version: "v1.2",
    domain: tx("生态评测", "Ecosystem eval"),
    measures: tx(
      "在真实 React 仓库里做写功能和修问题。v1.2 有 39 题、37 个仓库、85 个配置。运行方是 Million，不是 React 团队，也不是 Meta。",
      "Write features and fix issues in real React repositories. v1.2 has 39 tasks, 37 repositories, and 85 configurations. Million runs it. The React team does not, and neither does Meta.",
    ),
    method: tx(
      "公开数据 reactbench.com/data 的 v1.2 榜。每个推理档位单独一行，不把同一模型的多档合成一个分数。本页列出能对应到站内模型的 44 行，名次是 85 行全榜里的名次。",
      "The v1.2 board in the public reactbench.com/data file. Each effort tier is its own row. Tiers of one model are not merged into one score. This page lists the 44 rows that map to models on this site. The rank is the rank in the full 85-row board.",
    ),
    scoreMeaning: tx(
      "百分比是通过率。区间是数据文件里的置信区间。成本是该配置的平均花费。",
      "The percent is the pass rate. The interval is the confidence interval in the data file. Cost is the average spend of that configuration.",
    ),
    caveats: tx(
      "这是生态评测，不是 React 或 Meta 的官方评测。不要写成「官方」，也不要和 Supabase、Next.js、Convex 的官方评测合成一个数。数据文件没有单独的运行日期，版本是 v1.2。85 个配置里，没有对应站内模型的行不在这张表上。",
      "This is an ecosystem eval, not an official React or Meta eval. Do not call it official, and do not merge it with the Supabase, Next.js, or Convex evals into one number. The data file has no separate run date. The version is v1.2. Configurations without a model on this site are left off this table.",
    ),
    updateCadence: tx("2026-10-19 同步 reactbench.com/data 的 v1.2（85 个配置）。", "Synced v1.2 of reactbench.com/data on 2026-10-19 (85 configurations)."),
    links: [{ label: "reactbench.com/data", href: "https://www.reactbench.com/data" }],
  },
  {
    slug: "frontiercode",
    name: "FrontierCode",
    shortName: "FrontierCode",
    scoreUnit: "%",
    compositeKind: "rate",
    scope: "general",
    asOf: frontiercodeCurrent.asOf,
    trackedCount: frontiercodeCurrent.trackedCount,
    table: frontiercodeCurrent.table,
    domain: tx("通用可合并性", "General mergeability"),
    measures: frontiercodeCurrent.measures,
    method: frontiercodeCurrent.method,
    scoreMeaning: frontiercodeCurrent.scoreMeaning,
    caveats: frontiercodeCurrent.caveats,
    updateCadence: frontiercodeCurrent.updateCadence,
    links: frontiercodeCurrent.links ?? [],
    versions: [frontiercodeCurrent, frontiercodeOct, frontiercodeArchived],
  },
  {
    slug: "deepswe-v1-1",
    name: "DeepSWE v1.1",
    shortName: "DeepSWE",
    scoreUnit: "%",
    compositeKind: "rate",
    scope: "general",
    asOf: "2026-09-22",
    trackedCount: 28,
    table: "score",
    domain: tx("通用长程工程", "General long-horizon engineering"),
    measures: tx(
      "通用长程工程：在真实开源仓库里完成功能级改动。113 道题，跨 Go、Python、TypeScript、JavaScript、Rust 等，覆盖 91 个活跃仓库。Agent 在隔离环境里提交改动，再在干净容器里评分。在本站作为 general 榜，同时出现在 Web 前端、Android 与 CLI / DevOps 场景。",
      "General long-horizon engineering: feature-sized changes in real open-source repos. 113 tasks across Go, Python, TypeScript, JavaScript, Rust, and more, spanning 91 active repositories. The agent commits in an isolated environment and is graded in a pristine container. On this site it is a general board and appears in the Web frontend, Android, and CLI / DevOps scenarios.",
    ),
    method: tx(
      "Datacurve 的 DeepSWE v1.1。任务从零编写，不用既有 commit / PR 改编。统一用 Pier 跑 mini-swe-agent。本站按官方 Best 视图：每个模型只取 Pass@1 最高的一档推理配置；同分取更高 effort。",
      "Datacurve's DeepSWE v1.1. Tasks are written from scratch, not adapted from existing commits or PRs. All public scores use Pier with mini-swe-agent. This site follows the official Best view: one row per model at its highest Pass@1 reasoning tier; ties break toward higher effort.",
    ),
    scoreMeaning: tx(
      "百分比是 Pass@1：已评分 rollout 尝试中的通过率。上下文窗口失败与 agent 超时计为失败；供应商 / 验证器 / 网络错误排除在外。越高越好。",
      "The percent is Pass@1: attempt pass rate over scored rollout attempts. Context-window failures and agent timeouts count as failures; provider, verifier, and network errors are excluded. Higher is better.",
    ),
    caveats: tx(
      "公开榜默认 Best 视图会隐藏部分旧模型；本站收录全部 28 个模型各自的 Best 配置。所有行共用 mini-swe-agent，不比较 Claude Code / Codex 等原生 CLI。成本列是来源 JSON 的平均单任务成本，站点展示数字可能因计价口径略有出入。",
      "The public Best chart hides some older models; this page keeps all 28 models at their Best config. Every row uses mini-swe-agent, so native CLIs such as Claude Code or Codex are not compared. The cost column is mean per-task cost from the source JSON; the site UI may round costs differently.",
    ),
    updateCadence: tx(
      "来源榜标注更新于 2026-09-22；artifact generated_at 为 2026-09-22T06:27:15Z。本页于 2026-10-11 从 https://deepswe.datacurve.ai/artifacts/v1.1/leaderboard-live.json 同步 28 行 Best 配置。",
      "The source board is marked updated 2026-09-22; artifact generated_at is 2026-09-22T06:27:15Z. This page synced 28 Best-config rows from https://deepswe.datacurve.ai/artifacts/v1.1/leaderboard-live.json on 2026-10-11.",
    ),
    links: [
      { label: "deepswe.datacurve.ai", href: "https://deepswe.datacurve.ai/" },
      { label: "deepswe.datacurve.ai/blog/deepswe-v1-1", href: "https://deepswe.datacurve.ai/blog/deepswe-v1-1" },
      { label: "github.com/datacurve-ai/deep-swe", href: "https://github.com/datacurve-ai/deep-swe" },
    ],
  },
  {
    slug: "swe-bench-verified",
    name: "SWE-bench Verified",
    shortName: "SWE-bench",
    scoreUnit: "%",
    compositeKind: "rate",
    asOf: "2026-02-26",
    retired: true,
    domain: tx("停更", "Retired"),
    measures: tx("真实 GitHub issue 的修复通过率。", "Pass rate on real GitHub issues."),
    method: tx("SWE-bench Verified。本站所见的最后更新日期是 2026-02-26，其后未见新一代模型被收录。", "SWE-bench Verified. The last update we show is 2026-02-26. Newer model generations are not listed after that."),
    scoreMeaning: tx("百分比是 issue 修复通过率。", "The percent is the issue-fix pass rate."),
    caveats: tx("超过 90 天未更新，不作为主要证据。", "Older than 90 days. Not primary evidence."),
    updateCadence: tx("自 2026 年 2 月起未收录新一代模型。", "No new-generation models have been added since February 2026."),
    links: [{ label: "swebench.com", href: "https://www.swebench.com" }],
  },
  {
    slug: "aider-polyglot",
    name: "Aider Polyglot",
    shortName: "Aider",
    scoreUnit: "%",
    compositeKind: "rate",
    asOf: "2025-11-20",
    retired: true,
    domain: tx("停更", "Retired"),
    measures: tx("多语言代码编辑的通过率。", "Pass rate on polyglot code edits."),
    method: tx("Aider Polyglot 榜。最后更新日期 2025-11-20。", "The Aider Polyglot board. Last update 2025-11-20."),
    scoreMeaning: tx("百分比是编辑通过率。", "The percent is the edit pass rate."),
    caveats: tx("榜单已停更，不作为主要证据。", "The board has stopped. Not primary evidence."),
    updateCadence: tx("2025-11-20 之后无更新。", "No update after 2025-11-20."),
    links: [{ label: "aider.chat/docs/leaderboards", href: "https://aider.chat/docs/leaderboards/" }],
  },
];
