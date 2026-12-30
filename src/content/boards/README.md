# boards/

> L2 | 父级: ../README.md

成员清单
webdev.json: LMArena WebDev 159 行，2026-11-17 从 lmarena.ai/leaderboard/webdev 的公开榜解析（页面日期 2026-11-13，1,007,405 票）。158 行有正式名次。Claude Fable 5.2 xHigh 是正式第 1（1826，1,445 票）。新增正式行 qwen4-max-xhigh 第 6（1750，初步，1,814 票），无 modelSlug。gemini-4-hydrogen-high 现为第 11（1704，初步）。1 行 provisional=autoeval 仍是 Ernie 5.5 Flash Preview（1668，votes N/A，无 rank）。上一份的 glm-5v-turbo 这次没有出现。主榜 Cost/Task (P50) 列在可读抓取中为空，未入库。2026-11-25 和 2026-11-26 公开页都返回 Cloudflare 403，没有改分数、日期或 gemini-4-hydrogen-high；快照里没有 Neon，也没有写入新的 AutoEval 行。2026-12-04、2026-12-07、2026-12-09、2026-12-11、2026-12-14、2026-12-15、2026-12-16、2026-12-21、2026-12-22 和 2026-12-22 晚间公开页、arena.ai/leaderboard/code/webdev 和 arena.ai/leaderboard/webdev.json 仍是 Cloudflare 403，普通无头浏览器也是 Attention Required，没有改这份快照。2026-12-22 晚间没有完整 176 行表，前 15 名或帕累托前沿这种局部视图也没有写入。2026-12-24 公开页、code/webdev 和 webdev.json 仍是 Cloudflare 403，没有完整 177 行表，监测的 Dec 23、1,163,800 票、177 个模型也没有写入。2026-12-29 仍是 Cloudflare 403，没有完整 179 行表，监测的 Dec 28、1,184,957 票、179 个模型也没有写入。2026-12-30 仍是 Cloudflare 403，没有完整 180 行表，监测的 Dec 29、1,190,473 票、180 个模型也没有写入
convex-no.json: Convex 112 题 No Guidelines 的历史快照，44 行，2026-11-12，本轮未改。哈希 92a60e0bb2f156b5ac44e6ea3f5d03a91deb434b9d002d14819d1fc2b6e35cdb
convex-with.json: Convex 112 题 With Guidelines 的历史快照，2026-11-18，本轮未改。不和 124 题混表
convex-124-no.json: 当前 124 题 No Guidelines，2026-12-30 抓取，哈希未变，46 行。anthropic/claude-opus-5.6 原始浮点 0.9645161290322581，anthropic/claude-sonnet-5.6 原始浮点 0.964516129032258，都是 5 次、598/620，并列第 1，来源 Opus 在前。新增 moonshotai/kimi-k3.2-flash，精确值 0.6048387096774194，1 次，第 31，无 modelSlug。x-ai/grok-4.7 新跑为 0.7701612903225806，2 次，仍是第 18。minimax/minimax-m4 新跑为 0.6774193548387096，2 次，第 24。mistralai/mistral-5-flash 新跑为 0.6505376344086021，3 次，仍是第 27
convex-124-with.json: 当前 124 题 With Guidelines，同一哈希，2026-12-22，38 行。没有新增模型。Fable 精确值仍是 0.9951612903225806，单独第 1。GPT-6.1 Sol 仍是 0.9838709677419355，单独第 5。没有 modelSlug 的 GPT-6.3 Astra 重跑为 0.9798387096774194，第 6，不再并列
image-to-webdev.json: LMArena Image-to-WebDev 66 行，2026-11-17 从 lmarena.ai/leaderboard/image-to-webdev 解析，榜单日期 2026-11-13，213,813 票。2026-12-24 公开页和 image-to-webdev.json 仍是 Cloudflare 403，没有完整 75 行表，没有改这份快照。2026-12-29 仍是 Cloudflare 403，没有完整 77 行表，监测的 Dec 28、255,931 票、77 个模型也没有写入。新增正式行 qwen4-max-xhigh 第 6（1674，初步），无 modelSlug。MiMo-V2.6-Flash 第 21。DeepSeek 20260910 第 13、20261017 第 14，两行分开。pareto 只属于帕累托页列出的 6 个模型；paretoTaskCost 是该页印出的单任务成本（Opus $7.48、Sonnet $2.35、GPT-6 Sol Max $1.93、Muse $1.19、DeepSeek 20260910 $0.06、MiMo $0.05）；paretoPrice 与 blend 仍是榜上 token 价的 (输入 + 3×输出) / 4，因为主榜没有单任务成本数值。上一份的 glm-5v-turbo 这次没有出现
android-1.json: Android Bench 历史版本 1.0 的 32 行，基准 slug 是 android-bench。2026-11-09 与页面 August 11th 表逐格核对，32 行一致，未改
android-long.json: Android Bench 当前版本 2.0 长程的 24 行。2026-12-07 从 developer.android.com/bench 解析，页面写 Latest results as of December 2nd。Claude Fable 5.2（max）与 Claude Sonnet 5.5（max）都是 40.0，并列第 1。新的是 Neon xhigh、GPT 6.2 Astra、Hydrogen xhigh、GPT 6.2 Sol，都没有 modelSlug。原先的 Neon high 和 Hydrogen high 不在表里。1.0 的 32 行通过率没变
terminal.json: Terminal-Bench 4.0 的 35 行 display
sudo.json: sudo L7 公开主榜 30 行，2026-12-22 晚间解析（响应 Last-Modified Tue, 22 Dec 2026 20:16:49 GMT，不含 DAYJOB / GDP.xlsx）。CMS rank 全是 1。新增 Claude Opus 5.6（Adaptive/Max）52.8%，第 1，没有 modelSlug。Fable 5.2 仍是 52.2%，第 2。其余 29 行分数没变。GPT 6.2 Astra、Neon、Helium 仍都是 38.3%，三行并列第 6，来源顺序是 Astra、Neon、Helium
deepswe.json: DeepSWE v1.1 的 28 行 Best 配置，2026-10-11 从 https://deepswe.datacurve.ai/artifacts/v1.1/leaderboard-live.json 抓取（generated_at 2026-09-22）；每模型只保留 Pass@1 最高的一档推理配置
frontiercode.json: FrontierCode 2.0 当前 Main，2026-12-24 从 https://cognition.com/data/frontier-code-2.0/data.json 抓取。Last-Modified Wed, 23 Dec 2026 23:20:11 GMT。subsets.main 仍是 132。41 个模型、166 行。新增 DeepSeek V4.1 Flash 1214，devin-cli，max 精确值 0.3003，页面 30.0%，第 18，modelSlug 是已有的 deepseek-v4-1-flash，和 1017 分开。Claude Opus 5.6 xhigh 精确值仍是 0.576，页面 57.6%，第 1，没有 modelSlug。其余 163 行格子没变。不和 10-28 快照相减
frontiercode-2026-10-28.json: FrontierCode 2.0 的 2026-10-28 快照，102 行、26 个模型。Obsidian 3 high 46.8%。可选历史版本，不补进当前榜
frontiercode-1.json: FrontierCode 1.1 Main 的 130 行归档，2026-10-13 从旧 data.json 的 v1_1 抓取
slop-index.json: The Slop Index 87 行，2026-12-09 重算。机械文件与 12-08 逐字节相同，etag 9b8e2bad9d9e692fcda3b746fbe56af7，仍是 full-merged-v8。人群 Elo 响应 Date 为 Wed, 09 Dec 2026 01:00:13 GMT，3,647 票。第 1 是 GPT-6.2 Astra Pro，来源 18.11，页面 18，本站 82，Elo 1640（37 局），没有 modelSlug。Prose 是第 2，来源仍是 19.70，页面 20，本站 80，Elo 1646（82 局）
eqbench-creative-writing.json: EQ-Bench Creative Writing v3 149 行，2026-12-04 从 creative_writing.js 嵌入 CSV 抓取全部 6 列。主指标仍是 Elo。gpt-6-astra 2174.8 第 1。星号新模型 Amazon-FMR/Ergo、glm-5.4、gemini-4-carbon 留在表里。rubric 不进综合分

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
