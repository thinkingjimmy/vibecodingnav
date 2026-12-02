# boards/

> L2 | 父级: ../README.md

成员清单
webdev.json: LMArena WebDev 159 行，2026-11-17 从 lmarena.ai/leaderboard/webdev 的公开榜解析（页面日期 2026-11-13，1,007,405 票）。158 行有正式名次。Claude Fable 5.2 xHigh 是正式第 1（1826，1,445 票）。新增正式行 qwen4-max-xhigh 第 6（1750，初步，1,814 票），无 modelSlug。gemini-4-hydrogen-high 现为第 11（1704，初步）。1 行 provisional=autoeval 仍是 Ernie 5.5 Flash Preview（1668，votes N/A，无 rank）。上一份的 glm-5v-turbo 这次没有出现。主榜 Cost/Task (P50) 列在可读抓取中为空，未入库。2026-11-25 和 2026-11-26 公开页都返回 Cloudflare 403，没有改分数、日期或 gemini-4-hydrogen-high；快照里没有 Neon，也没有写入新的 AutoEval 行
convex-no.json: Convex 112 题 No Guidelines 的历史快照，44 行，2026-11-12，本轮未改。哈希 92a60e0bb2f156b5ac44e6ea3f5d03a91deb434b9d002d14819d1fc2b6e35cdb
convex-with.json: Convex 112 题 With Guidelines 的历史快照，2026-11-18，本轮未改。不和 124 题混表
convex-124-no.json: 当前 124 题 No Guidelines，2026-12-02 抓取，哈希未变，32 行。Fable 5.2 精确值 0.9569892473118280，第 1，最近一次 2026-12-02 00:24:26 UTC，次数仍是 3。GPT-6.1 Sol 精确值仍是 0.9072580645161290，第 4，不是新跑。GPT-6.1 Terra 不在名单里，没有补回。Amazon Ergo、Inkling 2 Small、Inkling 2 Mini、Neon、Astra、GPT-6.2 Sol、Hy4 flash、Step 5 Preview、Muse Ember、MiniMax M3.1 Flash 没有 modelSlug
convex-124-with.json: 当前 124 题 With Guidelines，同一哈希，2026-12-02，32 行。Fable 5.2 精确值 0.9946236559139785，第 1。Opus 与 Argon 精确值都是 0.9879032258064516，并列第 2，来源 Opus 在前。Argon 仍是 2026-11-27 的 2 次。GPT-6 Luna 最近一次退回 2026-11-20，次数 2 降到 1，精确值 0.8467741935483871。GPT-6.1 Terra 不在名单里。没有把 112 题旧行并进来
image-to-webdev.json: LMArena Image-to-WebDev 66 行，2026-11-17 从 lmarena.ai/leaderboard/image-to-webdev 解析，榜单日期 2026-11-13，213,813 票。新增正式行 qwen4-max-xhigh 第 6（1674，初步），无 modelSlug。MiMo-V2.6-Flash 第 21。DeepSeek 20260910 第 13、20261017 第 14，两行分开。pareto 只属于帕累托页列出的 6 个模型；paretoTaskCost 是该页印出的单任务成本（Opus $7.48、Sonnet $2.35、GPT-6 Sol Max $1.93、Muse $1.19、DeepSeek 20260910 $0.06、MiMo $0.05）；paretoPrice 与 blend 仍是榜上 token 价的 (输入 + 3×输出) / 4，因为主榜没有单任务成本数值。上一份的 glm-5v-turbo 这次没有出现
android-1.json: Android Bench 历史版本 1.0 的 32 行，基准 slug 是 android-bench。2026-11-09 与页面 August 11th 表逐格核对，32 行一致，未改
android-long.json: Android Bench 当前版本 2.0 长程的 22 行。2026-11-27 从 developer.android.com/bench 解析，页面写 Latest results as of November 25th。Claude Fable 5.2（max）与 Claude Sonnet 5.5（max）都是 40.0，并列第 1，来源 Fable 在前。Gemini 4 Neon、Qwen4-Max、Gemini 4 Hydrogen、Inkling 2 Small 没有 modelSlug。1.0 未改
terminal.json: Terminal-Bench 4.0 的 35 行 display
sudo.json: sudo L7 公开主榜 25 行，2026-11-24 解析（页面 Last Published Fri Nov 20 2026 20:09:14 GMT，响应 Last-Modified Tue, 24 Nov 2026 00:26:30 GMT，不含 DAYJOB / GDP.xlsx）。CMS rank 全是 1。Qwen 4 Max 是 22.8%，第 12，没有 modelSlug，不并进 Qwen 3.8 Max。Hy4 Preview 仍是 15.6%，单独第 18
deepswe.json: DeepSWE v1.1 的 28 行 Best 配置，2026-10-11 从 https://deepswe.datacurve.ai/artifacts/v1.1/leaderboard-live.json 抓取（generated_at 2026-09-22）；每模型只保留 Pass@1 最高的一档推理配置
frontiercode.json: FrontierCode 2.0 当前 Main，2026-12-01 从 https://cognition.com/data/frontier-code-2.0/data.json 抓取。subsets.main 是 132。36 个模型、144 行。Claude Fable 5.2 xhigh 精确值 0.5018，页面 50.2%。不和 10-28 快照相减
frontiercode-2026-10-28.json: FrontierCode 2.0 的 2026-10-28 快照，102 行、26 个模型。Obsidian 3 high 46.8%。可选历史版本，不补进当前榜
frontiercode-1.json: FrontierCode 1.1 Main 的 130 行归档，2026-10-13 从旧 data.json 的 v1_1 抓取
slop-index.json: The Slop Index 87 行，2026-12-02 用 theslopindex.com/bench.json（full-merged-v8，87 个模型、96,955 条生成，Last-Modified Tue, 01 Dec 2026 23:18:50 GMT）和 /api/leaderboard?mode=v1&domain=all 重算。响应 Date 为 Wed, 02 Dec 2026 01:08:57 GMT，2,911 票。和 12-01 的文件对照，机械轴数值全部相同。权重仍是 40/15/15/15/15，页面整数仍是 Math.round，本站分数仍是 100 − 该整数。全表第 1 是 DeepSeek V4.1 Flash，来源 23.84，Elo 1580。Muse Ember 没有 modelSlug，第 2，来源 25.82，Elo 1616
eqbench-creative-writing.json: EQ-Bench Creative Writing v3 146 行，2026-10-29 从 eqbench.com/creative_writing.html 的 creative_writing.js（v=1.0.91）嵌入 CSV 抓取；主指标归一化 Elo（越高越好）

这些文件是来源页的逐行副本。`results.ts` 只做模型页映射，不删行、不重排。框架评测的行写在 `results.ts`，不进这些 JSON。Slop Index 是唯一在入库前反转名次与分数方向的榜，说明写在基准与场景文案里。

Android 的两份 JSON、FrontierCode 的三份 JSON 各自是同一个基准的不同版本，不是两个场景列。场景、首页和 90 天判断只用 `current`。ReactBench、Terminal-Bench、Convex 仍是单条 `version` 字符串，没有第二份可核对的原榜，所以不拆成 `versions`。

## 融合表的模型对齐

场景页的融合表不另存一份分数。对齐规则：

- 有 `modelSlug` 的行是同一个模型。`:max`、`:high` 这类 `effort`，以及 `agent` harness，留在原行里。
- 每一列只取该模型在这张榜基线臂上名次最好的一行。名次相同则分数更高的一行。
- 格子悬停带上与目录名不同的来源 `label`、`effort` 和 `agent`，用来说明用的是哪一档。
- 没有 `modelSlug` 的行按 `label` 单独成行，不用名字去猜另一张榜。
- 融合表格子仍是各榜原始名次；模型没出现在某一张榜上，格子是「—」。完整原榜在基准页。
- 默认排序与首页卡片用方法 C 综合分（见 `src/lib/composite.ts`）：每张榜相对榜首归一化（榜首 100；竞技场按对榜首胜率，通过率按比值），再按场景 `boards[].weight` 加权；缺榜按该榜中位水平半权计入；初步行半权。综合分只用于排序和首页摘要，不替代格子里的原始名次/分数。
- 融合表列序、评分模态权重表与小多图均按 `boards[].weight` 降序（同权保持声明顺序），不硬编码。
- Web 前端权重（列序）：WebDev 1.0、Image-to-WebDev 0.6、sudo L7 0.6、DeepSWE v1.1 0.6、FrontierCode 0.6、Next.js 0.4、ReactBench 0.4。Android 权重：Android Bench 当前版本 1.0、sudo L7 0.6、DeepSWE v1.1 0.6、FrontierCode 0.6。CLI 权重：Terminal-Bench 1.0、DeepSWE v1.1 0.6、FrontierCode 0.6。写文档和文案：Slop Index 1.0、EQ-Bench Creative Writing v3 0.6（竞技场 Elo）。sudo L7、DeepSWE 与 FrontierCode 是通用编码 / 长程工程 / 可合并性榜（`scope: general`，通过率），按比值相对榜首归一化，可同时出现在多个场景。
- `Benchmark.scope`：`specific`（默认）最多属于一个场景；`general` 可跨场景复用（目前 sudo L7、DeepSWE v1.1 与 FrontierCode）。构建期只对 specific 做“一张榜一个场景”校验。
- 综合分四舍五入后同分并列；并列后再比主榜名次。首页卡片还要求出现在主榜、已观测权重 ≥ 总权重 50%（Web 前端即 ≥ 2.1 / 4.2，Android 即 ≥ 1.4 / 2.8，CLI 即 ≥ 1.1 / 2.2，写文档即 ≥ 0.8 / 1.6），且有模型页。
- 基准有 `versions` 时，这一列只用 `current` 那一版。归档版本留在基准页。

[PROTOCOL]: 变更时更新此头部，然后检查 README.md
