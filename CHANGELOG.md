<!--
- [INPUT]: 依赖代码、数据、配置与 docs/CURRENT.md 的实际变更
- [OUTPUT]: 对外提供按时间倒序排列的项目迭代记录
- [POS]: 项目根目录的版本记忆；docs/CURRENT.md 描述现在，docs/archive/ 保存历史方案，本文件记录演进过程
- [PROTOCOL]: 变更时更新此头部，然后检查 README.md
-->

# Changelog

本文件记录 VibeCodingNav（前身 AIEvalIndex）的有效迭代。最新记录置顶；尚未完成的工作留在 `docs/CURRENT.md`，只有已经落地的变化进入这里。

## 2026-12-31

### 变更

- Supabase Evals 从 6 行增到 7 行。页面 changelog 写 Dec 29, 2026：Added Qwen 4, refreshed Kimi K3, and reran the declarative schema scenario for all models。Without skills 与 Benchmark 仍分列，名次按 Without skills。新增没有模型页的 Qwen4-35B-A3B（high，OpenCode），Without skills 71%，第 7，Benchmark 74%。没有新建模型页。
- Without skills：Opus 5.5 仍是 90%，第 1。Grok 4.7 84%，第 2。GPT-6.1 Sol 与 Kimi K3 都是 83%，并列第 3，来源 Sol 在前。Sonnet 5.5 75%，第 5。Luna 74%，第 6。Benchmark 默认表：Opus 93%，Sonnet 86%，Grok 83%，Sol 与 Kimi 都是 81%，并列第 4，来源 Sol 在前，Luna 77%，Qwen 74%。分类分数 Build / Deploy / Investigate / Resolve 按公开表收录在说明里。不进场景综合分。
- Convex 124 题有指南仍是 38 行，和上一份相同，没有改。无指南仍是 46 行，没有新增也没有删除。四次重跑。没有日期后缀的 DeepSeek V4.1 Flash 为 0.6935483870967742（显示 69.35，4 次，2026-12-30 12:05:40 SGT），第 20 到第 22。1017 精确值没变，第 21 到第 20。Inkling 2 Small 精确值没变，第 22 到第 21。三行分开。Muse Ember 1.1 为 0.5987903225806452（显示 59.88，4 次，2026-12-31 00:05:24 SGT），第 31。Hy4.1 flash 为 0.5786290322580645（显示 57.86，4 次，2026-12-30 12:05:42 SGT），第 32。Qwen4 35B A3B 为 0.3435483870967742（显示 34.35，5 次，2026-12-30 16:05:31 SGT），仍是第 42。前 19 名次和分数没变。Claude Opus 5.6 与 Claude Sonnet 5.6 仍都是 5 次、598/620，并列第 1。112 题归档没改，无指南仍是 2026-11-12。不进场景综合分。

## 2026-12-30

### 变更

- LMArena WebDev 没有改。公开页和对应的 json 仍是 Cloudflare 403，普通无头浏览器也是 Attention Required。没有完整 180 行表。监测的 Dec 29 数字，以及前 15 名和帕累托前沿，都没有写入。WebDev 仍是 2026-11-13 的 159 行。
- Convex 124 题有指南仍是 38 行，和上一份相同，没有改。无指南从 45 行增到 46 行。新增没有模型页的 Kimi K3.2 Flash，精确值 0.6048387096774194（显示 60.48，1 次，75/124，2026-12-30 00:05:08 SGT），第 31。没有新建模型页。它和 Kimi K3.1 Pro、Kimi K3 分开。
- 无指南三次重跑。Grok 4.7 为 0.7701612903225806（显示 77.02，2 次，2026-12-30 00:05:11 SGT），仍是第 18。MiniMax M4 为 0.6774193548387096（显示 67.74，2 次，2026-12-29 20:06:42 SGT），第 26 到第 24。Mistral 5 Flash 为 0.6505376344086021（显示 65.05，3 次，2026-12-29 12:11:54 SGT），仍是第 27。Hy4 flash 精确值没变，第 25 到第 26。前 20 名次没变。Claude Opus 5.6 与 Claude Sonnet 5.6 仍都是 5 次、598/620，显示都是 96.45，并列第 1。112 题归档没改，无指南仍是 2026-11-12。不进场景综合分。

## 2026-12-29

### 变更

- LMArena WebDev 和图片转网页都没有改。公开页和对应的 json 仍是 Cloudflare 403，普通无头浏览器也是 Attention Required。没有完整 179 行表，也没有完整 77 行表。监测的 Dec 28 数字，以及前 15 名和帕累托前沿，都没有写入。WebDev 仍是 2026-11-13 的 159 行，图片转网页仍是同一天的 66 行。
- Convex 124 题有指南仍是 38 行，和上一份相同，没有改。无指南仍是 45 行，没有新增也没有删除。十一次重跑。Claude Opus 5.6 原始浮点 0.9645161290322581，Claude Sonnet 5.6 原始浮点 0.964516129032258，都是 5 次、598/620，显示都是 96.45，并列第 1，来源 Opus 在前。原始浮点差 1 ULP，JSON 保留原值。Fable 新跑为 0.95852534562212（显示 95.85，7 次），仍是第 3。Neon 新跑为 0.9062499999999999（显示 90.62，8 次），第 9。Hy4.1 flash 新跑为 0.6182795698924731（显示 61.83，3 次），第 30，不再和 Gemini 3.8 Flash 并列。另外重跑了 GPT-6.3 Astra、GPT-6.2 Astra、1214、Inkling 2 Small、Kimi K3.1 Pro、Solar Mini 4.5。112 题归档没改，无指南仍是 2026-11-12。不进场景综合分。

## 2026-12-28

### 变更

- Convex 124 题有指南仍是 38 行，和上一份相同，没有改。无指南从 44 行增到 45 行。新增没有模型页的 Hy4.1 flash，精确值 0.6370967741935484（显示 63.71，2 次，2026-12-26 20:05:57 SGT）。它和 Gemini 3.8 Flash 精确值相同，两行并列第 29，来源 Gemini 在前。Hy4.1 flash 和 Hy4 flash 分开，没有新建模型页。
- 无指南十四次重跑。没有模型页的 Claude Opus 5.6 为 0.965725806451613（显示 96.57，4 次），仍是第 1。Claude Sonnet 5.6 为 0.9637096774193548（显示 96.37，4 次），第 2。Fable 精确值没变，第 3。另外重跑了 Opus 5.5、Argon、GPT-6.2 Sol、Sonnet 5.5、Amazon Ergo、Muse Wonder、GPT-6 Luna、Hy4 flash、Mistral 5 Flash、Muse Ember 1.1、Inkling 2 Mini、Qwen4 35B A3B。112 题归档没改，无指南仍是 2026-11-12。不进场景综合分。

## 2026-12-25

### 变更

- Convex 124 题有指南仍是 38 行，和上一份相同，没有改。无指南从 43 行增到 44 行。新增没有模型页的 MiniMax M4，精确值 0.6693548387096774（显示 66.94，1 次，2026-12-24 20:05:58 SGT），第 27。没有新建模型页。
- 无指南六次重跑：没有模型页的 Claude Opus 5.6 为 0.9650537634408604（显示 96.51，3 次），仍是第 1。Claude Sonnet 5.6 为 0.9596774193548386（显示 95.97，3 次），仍是第 3。GPT-6.3 Astra 为 0.9161290322580644（显示 91.61，5 次），仍是第 4。DeepSeek V4.1 Flash 1214 精确值仍是 0.7096774193548386，次数 6，仍是第 19。1017 为 0.7048387096774194（显示 70.48，5 次），第 20 到第 21。没有日期后缀的 DeepSeek V4.1 Flash 精确值没变，第 21 到第 20。三行分开。GLM 5.4 为 0.40322580645161293（显示 40.32，6 次），第 37。Fable 精确值没变，第 2。112 题归档没改，无指南仍是 2026-11-12。不进场景综合分。

## 2026-12-24

### 变更

- LMArena WebDev 和图片转网页都没有改。公开页和对应的 json 仍是 Cloudflare 403，普通无头浏览器也是 Attention Required。没有完整 177 行表，也没有完整 75 行表。监测的 Dec 23 数字，以及前 15 名和帕累托前沿，都没有写入。WebDev 仍是 2026-11-13 的 159 行，图片转网页仍是同一天的 66 行。
- FrontierCode 当前 Main 从 40 个模型、163 行增到 41 个模型、166 行。新增 DeepSeek V4.1 Flash 1214，Devin CLI，low 精确值 0.2285（页面 22.9%），high 0.2616（页面 26.2%），max 0.3003（页面 30.0%），第 18。映射到已有模型页，和 1017 分开。其余 163 行的分数、通过率、标记率、成本和 tokens 没变，第 18 名及以后往后移 1。榜首仍是没有模型页的 Claude Opus 5.6。
- Convex 124 题有指南仍是 38 行，和上一份相同，没有改。无指南从 42 行增到 43 行。新增没有模型页的 Mistral 5 Flash，精确值 0.6774193548387096（显示 67.74，1 次），第 25。没有模型页的 Claude Opus 5.6 新跑为 0.9637096774193549（显示 96.37，2 次），第 1。Fable 精确值没变，第 2。Sonnet 5.6 新跑为 0.9556451612903226（显示 95.56，2 次），第 3。另外重跑了 Amazon Ergo、1214、Muse Ember 1.1、MiniMax M3.1 Flash、Solar Mini 4.5。112 题归档没改。不进场景综合分。

## 2026-12-22 晚

### 变更

- LMArena WebDev 没有改。公开页、`arena.ai/leaderboard/code/webdev` 和 `arena.ai/leaderboard/webdev.json` 仍是 Cloudflare 403，普通无头浏览器也是 Attention Required。没有完整 176 行表。监测的 Dec 21、1,158,475 票、176 个模型，以及前 15 名和帕累托前沿，都没有写入。快照仍是 2026-11-13 的 159 行。
- sudo L7 公开主榜从 29 行增到 30 行。新增 Claude Opus 5.6（Adaptive/Max）52.8%，第 1，没有模型页。Fable 5.2 仍是 52.2%，第 2。其余 29 行分数没变，名次都往后移 1。GPT 6.2 Astra、Gemini 4 Neon、Gemini Helium 仍都是 38.3%，三行并列第 6，来源顺序是 Astra、Neon、Helium。
- Next.js 全应用 pass@1 换成 December 22, 2026。口径改成 Next.js 16.5（16.5.1 和 16.5.3）的共同任务，9 行。不能和上一份 16.5.1 快照相减。Fable 5.2 是 44%，第 1。没有模型页的 Opus 5.6 是 42%，第 2；Sonnet 5.6 是 27%，第 3。Neon 与 GPT 6.2 Sol 都是 15%，并列第 5，来源 Neon 在前，Neon 的 harness 是 Pi。DeepSeek 与 Luna 都是 4%，并列第 7，来源 DeepSeek 在前。Haiku 是 0%，第 9。GPT 6.2 Astra、Opus 5.5、Grok 4.7、Kimi K3、Sonnet 5.5、GLM 5.3 Flash 不在新表里，不是 0 分。pass@4 的 AGENTS.md 榜仍是 December 12, 2026，没改。综合分仍用 pass@4。
- sudo L7 的榜首从 52.2 换成 52.8，Web 和 Android 的综合分按新榜首重新归一化。

## 2026-12-22

### 变更

- LMArena WebDev 没有改。公开页、`arena.ai/leaderboard/code/webdev` 和 `arena.ai/leaderboard/webdev.json` 仍是 Cloudflare 403，普通无头浏览器也是 Attention Required。没有完整 175 行表。监测的 Dec 21、1,157,233 票、175 个模型，以及前 15 名和帕累托前沿，都没有写入。快照仍是 2026-11-13 的 159 行。
- FrontierCode 当前 Main 仍是 132 题。从 `https://cognition.com/data/frontier-code-2.0/data.json` 导入 40 个模型、163 行。页面 changelog 写 Dec 20, 2026：Added Claude Opus 5.6 and Claude Sonnet 5.6。Opus 5.6 xhigh 精确值 0.576，页面 57.6%，第 1。Sonnet 5.6 xhigh 精确值 0.5206，页面 52.1%，第 2。两行都没有模型页。Fable 5.2 xhigh 仍是 0.5018（页面 50.2%），第 3。其余格子没变。10-28 快照没动。榜首变了，所以场景综合分按新榜首重新归一化。
- Convex 两个口径仍是 124 题，同一哈希。有指南仍是 38 行，没有新增模型。GPT-6.3 Astra 重跑后从和第 5 的 GPT-6.1 Sol 并列变成单独第 6。无指南从 39 行增到 42 行，新增没有模型页的 Claude Opus 5.6（第 2）、Claude Sonnet 5.6（第 3）、Muse Ember 1.1（第 28）。无指南 Fable 新跑后仍是第 1，精确值 0.9610215053763441。不进场景综合分。112 题归档未改。

## 2026-12-21

### 变更

- LMArena WebDev 没有改。`lmarena.ai/leaderboard/webdev`、`arena.ai/leaderboard/code/webdev` 和 `arena.ai/leaderboard/webdev.json` 仍是 Cloudflare 403，普通无头浏览器也是 Attention Required。没有完整 173 行表。静态公开页即使只露出前 15 名和帕累托前沿，也不写入。快照仍是 2026-11-13 的 159 行。
- sudo L7 公开主榜从 28 行增到 29 行。新增 Gemini Helium（xHigh reasoning）38.3%，没有模型页。它与 GPT 6.2 Astra、Gemini 4 Neon 都是 38.3%，三行并列第 5，来源顺序是 Astra、Neon、Helium。其余 28 行分数没变。Fable 5.2 仍是 52.2%，第 1。
- FrontierCode 当前 Main 仍是 132 题。从 `https://cognition.com/data/frontier-code-2.0/data.json` 导入 38 个模型、153 行。页面 changelog 写 Dec 18, 2026：Added Gemini Helium。Helium 四个推理档，最高档 xhigh 精确值 0.3696，页面一位小数 37.0%，第 13，没有模型页。其余模型格子没变，只是名次顺延。10-28 快照没动。
- Gemini Helium 没有模型页，不进场景综合分。Web、Android、CLI 前五没有变。

## 2026-12-16

### 变更

- LMArena WebDev 没有改。公开页、`arena.ai/leaderboard/webdev.json` 和普通无头浏览器仍是 Cloudflare 403。快照仍是 2026-11-13 的 159 行。监测的 Dec 16 数字没有写入。
- Convex 两个口径仍是 124 题，同一哈希。有指南仍是 38 行，无指南从 38 行增到 39 行。无指南新增 Grok 4.7，精确值 0.7741935483870968，第 16，用已有模型页。有指南 Argon 与 Neon 都是新跑，精确值不同，Argon 第 2、Neon 第 3，不是并列。不进场景综合分。112 题归档未改。

## 2026-12-15

### 变更

- LMArena WebDev 没有改。公开页仍是 301 到 arena.ai 后 Cloudflare 403，普通无头浏览器也是 Attention Required。快照仍是 2026-11-13 的 159 行。监测的 Dec 15 数字没有写入。
- Convex 两个口径仍是 124 题，同一哈希，发布时间仍是 2026-11-18 16:28:13 SGT。有指南和无指南都从 2026-12-07 的 33 行更新为 38 行。相对那份快照新增 GPT-6.3 Astra、Solar Mini 4.5、GLM 5.4、Qwen4 35B A3B（都没有模型页）和 DeepSeek V4.1 Flash 1214。1214 与 1017 分开。两列榜首仍是 Fable，最近一次都是 12-13。只有 1214 的最近一次是 12-15。不进场景综合分。112 题归档未改。

## 2026-12-14

### 变更

- LMArena WebDev 没有改。公开页仍是 301 到 arena.ai 后 Cloudflare 403，普通无头浏览器也是 Attention Required。快照仍是 2026-11-13 的 159 行。监测的 Dec 14 数字没有写入。
- Next.js 全应用 pass@1 同步为 Updated December 12, 2026，Next.js 16.5.1，13 行。表格 9 行，图表另有 4 行。不进场景综合分。Gemini 4 Neon 的官方 harness 是 Pi。
- Next.js AGENTS.md pass@4 同步为 Last run date December 12, 2026。当前榜 18 行，新增 GPT-6.3 Astra（high）100% / 100%。Previously measured 仍是 25 行。综合分继续用这张榜。
- sudo L7 公开主榜 28 行。新增 GPT 6.3 Astra（Max reasoning）39.4%，第 4。其余分数没变。
- FrontierCode 当前 Main 仍是 132 题。data.json 恢复，37 个模型、149 行。新增 GPT-6.3 Astra，max 精确值 0.4412（页面 44.1%），第 5。10-28 快照没动。
- 框架评测表的并列不再按名字重排，沿用来源顺序。

## 2026-12-11

### 变更

- LMArena WebDev 没有改。公开页仍是 301 到 arena.ai 后 Cloudflare 403。快照仍是 2026-11-13 的 159 行。监测的 Dec 11 数字没有写入。
- Next.js 全应用 pass@1 另建一张榜，7 行，页面日期 December 9, 2026，Next.js 16.5.1。不进场景综合分。旧的 pass@4 AGENTS.md 榜仍是综合分来源。2026-12-11 核对 https://nextjs.org/evals/agents-md，导出时间未变，当前榜 17 行、Previously measured 25 行没有重写。

## 2026-12-09

### 变更

- LMArena WebDev 没有改。公开页和 `https://arena.ai/leaderboard/code/webdev` 仍是 Cloudflare 403。普通无头浏览器也被拦。快照仍是 2026-11-13 的 159 行。
- Next.js Agent Evals 同步为 Last run date December 8, 2026。当前榜 17 行。基线 100% 的六行并列第 1，来源把 GPT 6.1 Terra（high）写在最前。Previously measured 的 25 行留在历史版本，包括从当前榜移走的 GPT 6 Sol（high）、Claude Fable 5.1（high）、GPT 6 Astra（high）。
- The Slop Index 按 Wed, 09 Dec 2026 01:00:13 GMT 的现场投票重算 87 行（3,647 票）。机械文件与 12-08 逐字节相同。来源顺序第 1 是没有模型页的 GPT-6.2 Astra Pro，来源 18.11，Elo 1640（37 局）。Prose 是第 2，来源仍是 19.70，Elo 1646（82 局）。

## 2026-12-08

### 变更

- The Slop Index 按 Tue, 08 Dec 2026 01:19:11 GMT 的现场投票重算 87 行（3,578 票）。机械文件与 12-07 逐字节相同，etag `9b8e2bad9d9e692fcda3b746fbe56af7`，机械轴相同。第 1 仍是没有模型页的 Prose，来源仍是 19.70，页面 20，本站 80，Elo 1691（76 局）。DeepSeek V4.1 Flash 是第 3，来源 32.49，页面 32，本站 68，Elo 仍是 1580（52 局），机械分仍是 22.3。没有模型页的 GPT-6.2 Astra Pro 是第 2，来源 27.78。
- 其他榜没有改。WebDev 仍是 11 月 13 日快照。Android 长程仍是 24 行。Convex 两列仍是 12-07 的 33 行。

## 2026-12-07

### 变更

- LMArena WebDev 没有改。公开页和 `https://arena.ai/leaderboard/code/webdev` 仍是 Cloudflare 403。快照仍是 2026-11-13 的 159 行。图片转网页仍是 66 行。
- Android Bench 2.0 长程同步为 24 行。页面写 Latest results as of December 2nd。Fable 5.2 与 Sonnet 5.5 仍并列 40.0。新的是另一档：Neon xhigh 33.3 第 4，GPT 6.2 Astra max 31.3 第 5，Hydrogen xhigh 28.7 与 Terra 28.7 并列第 7，GPT 6.2 Sol max 28.0 与 Astra high 28.0 并列第 9。原先的 Neon high 和 Hydrogen high 不在表里，没有补回。1.0 的 32 行通过率没变。
- The Slop Index 按 Mon, 07 Dec 2026 01:10:14 GMT 的现场投票重算 87 行（3,529 票）。机械文件 etag 与 12-04 相同，机械轴相同。第 1 是没有模型页的 Prose，来源 19.70，Elo 1665（72 局）。DeepSeek V4.1 Flash 是第 2，来源 30.00，页面 30，本站 70，Elo 仍是 1580（52 局），机械分仍是 22.3。
- Convex 先核对版本：仍是 124 题，同一哈希。两列仍是 33 行。有指南 Fable 仍是 0.9946236559139785，单独第 1。Neon 新跑为 0.9899193548387097（显示 98.99，4 次，2026-12-05 20:04:31 UTC），单独第 2。Opus 与 Argon 仍并列第 3。无指南列也有新跑，榜首没变。

## 2026-12-04

### 变更

- LMArena WebDev 和图片转网页没有改。公开页和 `https://arena.ai/leaderboard/code/webdev` 在普通请求和普通浏览器里都是 Cloudflare 403，没有读到完整表。WebDev 快照仍是 2026-11-13 的 159 行，图片转网页仍是 66 行。
- sudo L7 公开主榜同步为 27 行。页面 Last Published 是 Thu Dec 03 2026 18:09:55 GMT。主表只有 foundational-score。Fable 5.2 仍是 52.2%，第 1。前十一名分数没变。Hy4（High reasoning）25.6% 是新的第 12，和 Hy4 Preview 15.6%（现在第 19）是两行。Ergo 1.0 是 9.7%，第 26。Mistral Large 4 仍是 13.9%，第 21。
- The Slop Index 按 Fri, 04 Dec 2026 01:05:48 GMT 的现场投票重算 87 行（3,309 票）。机械文件仍是 full-merged-v8。和 12-03 逐项对照，87 个 id 的机械轴相同，只有 id 为 echo 的一行改名为 Prose。第 1 仍是 DeepSeek V4.1 Flash，来源 24.38，页面仍是 24，本站仍是 76，Elo 仍是 1580（52 局），机械分仍是 22.3。
- EQ-Bench Creative Writing v3 从嵌入 CSV 导入 149 行、6 列。Elo 是主指标。和 2026-10-29 的站内快照比，旧模型都在，Elo 变动在 −5.6 到 +4.8。榜首仍是 gpt-6-astra，Elo 2174.8。星号新模型是 Amazon-FMR/Ergo（2066.5）、glm-5.4（1989.6）、gemini-4-carbon（1799.2）。rubric 不进综合分。
- Convex 先核对版本：仍是 124 题，同一哈希。两列都是 33 行。榜首精确值没变。GPT-6.1 Terra 重新出现：有指南 0.9596774193548387（显示 95.97，1 次，2026-12-03 08:08:17 UTC），第 8；无指南 0.8790322580645161（显示 87.9，1 次，2026-12-03 08:23:58 UTC），第 9。不和 12-01 的低分首跑混算。

## 2026-12-03

### 变更

- LMArena WebDev 和图片转网页没有改。公开页转到 arena.ai 后，普通请求和普通浏览器都是 Cloudflare 403，没有读到完整表。快照仍是 2026-11-13：WebDev 159 行，图片转网页 66 行。
- Convex 先核对版本：仍是 124 题，哈希 `32c305f646a2a7502c4112e31ed48f5cb36f022650b026fac526a2e8a8c78453`。两列仍是 32 行。两列榜首、有指南的 Neon、无指南的 Neon 与昨天的精确值相同，没有再跑。有指南的 GPT-6 Luna 是新跑，精确值 0.8629032258064516（显示 86.29，2 次，最近一次 2026-12-02 01:07:59 UTC），第 20。昨天它还是退回 11-20 的 1 次。有指南的 Muse Spark 1.3 分数未变（0.8709677419354839，显示 87.1），次数 1 增到 2，最近一次 2026-12-03 00:15:25 UTC，仍是第 19。无指南新跑：Amazon Ergo 0.7903225806451614（显示 79.03，3 次，2026-12-02 00:28:00 UTC，仍第 11）；DeepSeek V4.1 Flash 0.7258064516129032（显示 72.58，2 次，2026-12-02 01:01:20 UTC，仍第 14）；GPT-6 Luna 0.6827956989247311（显示 68.28，3 次，2026-12-02 01:08:02 UTC，仍第 18）；Muse Spark 1.3 0.6491935483870968（显示 64.92，2 次，2026-12-03 00:15:26 UTC，第 21）。GPT-6.1 Terra 仍不在两列名单里，没有补回。
- The Slop Index 按 Thu, 03 Dec 2026 01:03:08 GMT 的现场投票重算 87 行（2,985 票）。机械文件 etag 与 12-02 相同，机械轴逐项相同。第 1 仍是 DeepSeek V4.1 Flash，来源从 23.84 到 24.05，页面仍是 24，本站仍是 76，人群 Elo 仍是 1580（52 局），机械分仍是 22.3。没有模型页的 Inkling 2 Mini 是第 2，来源 25.74，8 局。没有模型页的 Muse Ember 是第 7，来源 28.62，Elo 1596（22 局）。写文档综合分随之重算。Web、Android、CLI 没变。

## 2026-12-02

### 变更

- Convex 先核对版本：仍是 124 题，哈希 `32c305f646a2a7502c4112e31ed48f5cb36f022650b026fac526a2e8a8c78453`，发布时间仍是 2026-11-18 16:28:13 SGT。有指南 32 行，无指南 32 行。有指南 Fable 精确值 0.9946236559139785（显示 99.46，3 次，最近一次 2026-12-02 00:23:18 UTC），第 1。这是新跑，次数没增，时间更晚。Opus 与 Argon 精确值都是 0.9879032258064516（显示 98.79），并列第 2，来源 Opus 在前。Argon 仍是 2026-11-27 12:07:10 UTC 的 2 次。Opus 最近一次是 2026-12-02 00:13:41 UTC，次数仍是 2，比 11-30 更晚，是新跑。Neon 有指南精确值 0.9865591397849464（显示 98.66，3 次，最近一次 2026-12-02 00:47:02 UTC），无指南精确值 0.9139784946236559（显示 91.4，3 次，最近一次 2026-12-02 00:47:36 UTC）。两列最近一次都比 11-30 更晚，次数仍是 3，是新跑，不是退回 11-27。有指南的 GPT-6 Luna 最近一次退回 2026-11-20 02:40:37 UTC，次数从 2 降到 1，精确值回到 0.8467741935483871（显示 84.68）。这是撤回 11-30 那次。GPT-6.1 Terra 两列今天都不在名单里，没有补回，也不是 0 分。112 题归档未改。
- The Slop Index 按 Wed, 02 Dec 2026 01:08:57 GMT 的现场投票重算 87 行（2,911 票）。机械文件仍是 full-merged-v8。和 12-01 的文件逐项对照，机械轴数值全部相同，变的是 spread。全表第 1 是 DeepSeek V4.1 Flash，来源 23.84，页面 24，本站 76，人群 Elo 仍是 1580（52 局）。没有模型页的 Muse Ember 是第 2，来源 25.82，Elo 1616（21 局，昨天 1639、20 局）。名次移动来自 Elo 轴重新归一化和少局数投票，不是机械分变了。写文档综合分随之重算。Web、Android、CLI 综合分没变。

## 2026-12-01

### 变更

- 图生网页没有改。公开页转到 arena.ai 后仍是 Cloudflare 403。快照仍是 2026-11-13 的 66 行。WebDev 同样没有改。
- FrontierCode 当前 Main 从 2026-12-01 的 `frontier-code-2.0/data.json` 同步。`subsets.main` 是 132，36 个模型、144 行。响应 Last-Modified 是 Tue, 01 Dec 2026 00:49:20 GMT。页面日期仍标 Nov 24, 2026。Claude Fable 5.2 xhigh 精确值 0.5018（页面 50.2%），第 1。Claude Opus 5.5 max 精确值 0.4734（页面 47.3%），第 2。2026-10-28 的 102 行快照改成可选历史版本，不和今天的分数相减。今天没有的模型，包括那份快照里的 Obsidian 3，不是 0 分。旧 `frontiercode-leaderboard/data.json` 是 404。
- Convex 先核对版本：仍是 124 题，哈希 `32c305f646a2a7502c4112e31ed48f5cb36f022650b026fac526a2e8a8c78453`。有指南 30 行，无指南 30 行。有指南 Argon 精确值仍是 0.9879032258064516（显示 98.79，2 次，最近一次仍是 2026-11-27 12:07:10 UTC），现在单独第 1。Neon 重跑为 0.6774193548387096（显示 67.74，3 次，2026-11-30 12:07:05 UTC），第 21。无指南第 1 是 GPT-6.1 Sol，精确值仍是 0.9072580645161290（显示 90.73），不是重跑。GPT-6.1 Terra 两列都是 2026-12-01 的 1 次运行，行保留，不写成已经可比的正式成绩。112 题归档未改。
- The Slop Index 换成 full-merged-v8（87 个模型、96,955 条生成，Last-Modified Mon, 30 Nov 2026 23:55:00 GMT）。权重、`Math.round` 和 100 − 页面整数都没改。和公开 full-merged-v6 对照，原来 70 个模型的机械轴数值全部相同。人群 Elo 捕获于 Tue, 01 Dec 2026 01:09:59 GMT，2,872 票。全表第 1 是 Muse Ember，来源 25.15，人群 Elo 1639。DeepSeek V4.1 Flash 第 2，来源 26.52，人群 Elo 1580。名次移动来自 87 个模型重新归一化，不是机械分变差。

## 2026-11-30

### 变更

- Convex 先核对版本：仍是 124 题，哈希 `32c305f646a2a7502c4112e31ed48f5cb36f022650b026fac526a2e8a8c78453`，发布时间仍是 2026-11-18 16:28:13 SGT。有指南 27 行，无指南 28 行。有指南 Argon 与没有模型页的 Neon 精确值都是 0.9879032258064516（显示 98.79，各 2 次，最近一次 2026-11-27 12:07 UTC），并列第 1，来源 Argon 在前。这是重跑，不是把上一轮 0.9919354838709677（显示 99.19）收成一位小数。Fable 有指南精确值 0.9220430107526881（显示 92.2，3 次，最近一次 2026-11-28 00:10:50 UTC），第 10。无指南第 1 是 GPT-6.2 Astra，精确值 0.9133064516129032（显示 91.33，4 次），单独第 1。Fable 无指南精确值 0.9032258064516130（显示 90.32，3 次，最近一次 2026-11-28 00:10:53 UTC），第 4。Opus 无指南精确值 0.9032258064516129，显示也是 90.32，但是第 5，不是并列。112 题归档未改。
- The Slop Index 按 Mon, 30 Nov 2026 01:04:45 GMT 的现场投票重算 70 行（2,808 票）。机械文件仍是 full-merged-v6，etag 与 Last-Modified 都没变，Last-Modified 仍是 Fri, 27 Nov 2026 00:55:07 GMT。第 1 仍是 DeepSeek V4.1 Flash，来源从 25.70 到 24.30（页面 24，本站 76）。没有模型页的 Muse Ember 仍是第 2，来源 26.87。Mercury 2.5 第 7，来源 29.75。Particle 1 第 19，来源 34.45。GPT-6 Astra Pro 第 21。写文档综合分随这张榜重算，权重未改。
- LMArena WebDev 没有改。2026-11-30 公开页仍转到 arena.ai 并返回 Cloudflare 403。快照仍是 2026-11-13 的 159 行。

## 2026-11-27

### 变更

- Android Bench 2.0 长程从 developer.android.com/bench 全量同步。页面写 Latest results as of November 25th。来源 22 行，映射 18，未映射 4。Claude Fable 5.2（max）与 Claude Sonnet 5.5（max）仍是 40.0，并列第 1，来源 Fable 在前。前六名分数没有变。新增没有模型页的 Gemini 4 Neon（high）26.0 第 7、Qwen4-Max（xhigh）24.7 第 8、Gemini 4 Hydrogen（high）21.3 与 Argon 并列第 12、Inkling 2 Small（high）16.7 第 16。Gemini 3.8 Flash 仍是 8.0 第 21，Gemini 3.7 Flash 仍是 7.3 第 22。1.0 的 32 行未改。
- The Slop Index 按 Fri, 27 Nov 2026 01:18:26 GMT 的现场投票重算 70 行（2,785 票）。机械文件仍是 full-merged-v6，etag 未变，Last-Modified 是 Fri, 27 Nov 2026 00:55:07 GMT。第 1 仍是 DeepSeek V4.1 Flash，来源 25.70（页面 26，本站 74）。前 9 名的来源分没有变。Particle 1 从第 17 到第 10，来源 31.53（页面 32，本站 68），没有模型页。GPT-6 Luna 第 17，来源 33.57。GPT-6 Astra Pro 第 21。写文档综合分随这张榜重算，权重未改。
- LMArena WebDev 没有改。2026-11-27 公开页仍转到 arena.ai 并返回 Cloudflare 403。没有写入监测里的 MAI-Code AutoEval，也没有按监测删掉 Ernie。快照仍是 2026-11-13 的 159 行。

## 2026-11-26

### 变更

- The Slop Index 按 Thu, 26 Nov 2026 01:01:51 GMT 的现场投票重算 70 行（2,782 票）。机械文件仍是 full-merged-v6（70 个模型、77,943 条生成，etag 未变）。响应 Last-Modified 是 Wed, 25 Nov 2026 18:42:31 GMT。70 行都有 Elo。页面整数仍是 `Math.round`，本站分数仍是 100 − 该整数。这次 DeepSeek V4.1 Flash 是第 1，来源 25.70（页面 26，本站 74）。没有模型页的 Muse Ember 是第 2，来源 26.80（页面 27，本站 73）。差 1.10，不是并列。Haiku 5.5 第 3（来源 26.88）。GPT-6 Sol Pro 第 6（来源 29.17）。Hunyuan 4 Preview 第 10（来源 32.11）。GPT-6 Luna Pro 第 22。写文档综合分随这张榜重算，权重未改。
- Convex 先核对版本：仍是 124 题，哈希 `32c305f646a2a7502c4112e31ed48f5cb36f022650b026fac526a2e8a8c78453`，发布时间仍是 2026-11-18 16:28:13 SGT。公开页面的 With Guidelines 没有 experiment 字段；`experiment=with_guidelines` 仍是服务器错误。有指南 27 行，无指南 28 行。有指南 Fable 5.2 精确值 0.9959677419354839（显示 99.6，2 次），单独第 1。Argon 与没有模型页的 Gemini 4 Neon 精确值都是 0.9919354838709677（显示 99.19），并列第 2，来源 Argon 在前。无指南 Fable 仍是 0.9596774193548387（显示 95.97）。Neon 与 GPT-6.1 Sol 精确值都是 0.9112903225806451（显示 91.13），并列第 3，来源 Neon 在前。112 题归档未改。缺行仍是待重跑，不是 0 分。网页列没有导入。
- LMArena WebDev 没有改。2026-11-26 公开页仍转到 arena.ai 并返回 Cloudflare 403，没有读到完整榜。没有写入监测里的 AutoEval，11 月 13 日的 159 行和档位标签保持原样。

## 2026-11-25

### 变更

- The Slop Index 按 Wed, 25 Nov 2026 01:02:16 GMT 的现场投票重算 70 行（2,766 票）。机械文件仍是 full-merged-v6（70 个模型、77,943 条生成，etag 与 11-24 相同）。响应 Last-Modified 是 Wed, 25 Nov 2026 00:37:21 GMT。70 行都有 Elo。页面整数是 JavaScript `Math.round`，本站分数仍是 100 − 该整数。第 1 仍是 Muse Ember，来源 25.29（页面 25，本站 75，没有模型页）。DeepSeek V4.1 Flash 仍是第 2，来源 26.58（页面 27，本站 73）。Grok 4.6 从第 8 落到第 11，来源 33.24（页面 33，本站 67），已不在前 10。写文档综合分随这张榜重算，权重未改。
- 核对 11 月 24 日 Particle 1：当时入库是来源 35.46、页面整数 35、本站 65。100 − 35 = 65，JSON 里的分数就是 65。说明写成 64 是报告笔误，不是榜上的错分。这次捕获是来源 34.35、页面 34、本站 66。
- LMArena WebDev 没有改。2026-11-25 打开公开页时，lmarena.ai 转到 arena.ai 并返回 Cloudflare 403，没有读到完整榜，也没有读到 Neon 或 Hydrogen 的档位原文。不能证明 High 改成 xHigh 是同一条改名。快照仍是 2026-11-13 的 159 行，gemini-4-hydrogen-high 仍是第 11（1704）。快照里没有 Neon。

## 2026-11-24

### 变更

- sudo L7 公开主榜仍是 25 行。页面 Last Published 是 Fri Nov 20 2026 20:09:14 GMT，响应 Last-Modified 是 Tue, 24 Nov 2026 00:26:30 GMT。CMS rank 仍全是 1。Fable 5.2 仍是 52.2% 第 1。Qwen 4 Max 从 15.6% 变为 22.8%，按分数是第 12，不再和 Hy4 Preview 并列。Hy4 仍是 15.6%，单独第 18。MiniMax M3.1 Flash 到 Hy4 的分数没有变。Qwen 4 Max 仍没有模型页。
- The Slop Index 按 Tue, 24 Nov 2026 01:05:52 GMT 的现场投票重算 70 行（2,746 票）。机械文件仍是 full-merged-v6（70 个模型、77,943 条生成，etag 未变，Last-Modified 仍是 Sun, 22 Nov 2026 16:23:41 GMT）。70 行都有 Elo。反转仍是 100 − 页面整数。前两名只换了个很小的身位：Muse Ember 来源 25.29（页面 25，本站 75，没有模型页），DeepSeek V4.1 Flash 来源 25.68（页面 26，本站 74）。不是并列。GPT-6 Sol Pro 落到第 11（来源 33.26）。GLM-5.3 Prime 第 6（来源 30.69）。Particle 1 第 15（来源 35.46，没有模型页）。Nex N2.6 第 23。写文档综合分随这张榜重算，权重未改。

## 2026-11-23

### 变更

- WebDev 公开页日期是 Nov 22, 2026，1,044,803 票。可读抓取仍只有前 15 名、帕累托和一份画到第 163 名的未绘制名单，没有完整票数和区间，因此没有覆盖 2026-11-13 的 159 行全量榜。
- Image-to-WebDev 公开页日期是 Nov 20, 2026，218,511 票，页头 70 个模型。可读抓取同样只有前 15 名和未绘制名单，没有覆盖 2026-11-13 的 66 行全量榜。
- The Slop Index 按 Mon, 23 Nov 2026 01:07:34 GMT 的现场投票重算 70 行（2,715 票）。机械文件仍是 full-merged-v6（70 个模型、77,943 条生成，etag 未变；Last-Modified 变为 Sun, 22 Nov 2026 16:23:41 GMT）。70 行都有人群 Elo。反转仍是 100 − 页面四舍五入后的 Slop Score。反转后 DeepSeek V4.1 Flash 第 1（来源 24.72），Muse Ember 第 2（25.59，没有模型页），GPT-5.6 Sol 第 3（27.43）。
- Convex 当前版本仍是 124 题，哈希 32c305f646a2a7502c4112e31ed48f5cb36f022650b026fac526a2e8a8c78453，发布时间仍是 2026-11-18 16:28:13 SGT。有指南 26 行，无指南 27 行。有指南里 Fable 5.2 与 Argon 精确值都是 0.9919354838709677（显示 99.19），并列，来源 Fable 在前。这不是和 112 题旧分的对比。112 题归档未改。缺行仍是待重跑，不是 0 分。

## 2026-11-20

### 变更

- sudo L7 公开主榜同步为 25 行。页面 Last Published 是 Thu Nov 19 2026 00:57:56 GMT。CMS rank 仍全是 1，名次按分数并列。Fable 5.2 仍是 52.2% 第 1。GPT 6.2 Astra 与 Gemini 4 Neon 都是 38.3%，并列第 4，来源把 Astra 写在前面。新增未映射 Qwen 4 Max，与 Hy4 Preview 都是 15.6%，并列第 17。Muse Spark 1.3 仍是 12.8%，落到第 21。
- The Slop Index 按 Fri, 20 Nov 2026 01:04:00 GMT 的现场投票重算 70 行（2,621 票）。机械文件仍是 full-merged-v6（70 个模型、77,943 条生成，Last-Modified Wed, 18 Nov 2026 00:58:42 GMT）。70 行都有人群 Elo。反转仍是 100 − 页面四舍五入后的 Slop Score。反转后 GPT-6 Sol Pro 第 1（来源 26.49，页面 26，本站 74，没有模型页），GPT-5.6 Sol 第 2（27.43），DeepSeek V4.1 Flash 第 3（28.42）。Muse Ember 第 17。Gemini 3.1 Pro 第 21。写文档综合分随这张榜重算，权重未改。
- Convex 当前 124 题两列各重抓为 10 行，哈希未变，发布时间仍是 2026-11-18 16:28:13 SGT。有指南第 1 是 Fable 5.2（0.9919354838709677，显示 99.19，1 次）。Sonnet 5.5 与 GPT-6.1 Sol 精确分相同，并列第 3。无指南第 1 也是 Fable 5.2（0.9596774193548387，显示 95.97）。GPT-6.2 Astra、GPT-6.2 Sol、Hy4 flash、Step 5 Preview 没有模型页。112 题归档未改。现场网页列已有 5 行，这次没有写进 124 题表。缺行仍是待重跑，不是 0 分。

## 2026-11-19

### 变更

- Android Bench 2.0 长程从 developer.android.com/bench 同步为 18 行，页面日期 November 18th。Claude Fable 5.2（max）40.0 与 Claude Sonnet 5.5（max）40.0 并列第 1，来源把 Fable 写在前面，不记成超过。1.0 的 32 行未改。
- sudo L7 公开主榜同步为 24 行。CMS 的 rank 字段仍全是 1，名次按分数并列。Fable 5.2 仍是 52.2% 第 1。Gemini 4 Neon 与 GPT 6.2 Astra 都是 38.3%，并列第 4。不含 DAYJOB / GDP.xlsx。
- Convex 当前版本换成 124 题，哈希 32c305f646a2a7502c4112e31ed48f5cb36f022650b026fac526a2e8a8c78453，发布于 2026-11-18 16:28 SGT。有指南和无指南各 2 行，只含 GPT-6.1 Sol 和未映射的 Step 5 Preview。112 题旧榜按原日期归档：有指南 2026-11-18、无指南 2026-11-12、网页列 2026-10-08。不跨版本相减，缺行是待重跑而不是 0 分。
- WebDev 这次可读抓取只给出前 15 名、帕累托和未绘制名单，没有完整票数、区间和其余分数行，因此没有用残表覆盖 11 月 13 日的全量榜。Slop Index 本轮未改。

## 2026-11-18

### 变更

- The Slop Index 按 Wed, 18 Nov 2026 01:02:49 GMT 的现场投票重算 70 行（2,589 票）。机械文件仍是 full-merged-v6（70 个模型、77,943 条生成，Last-Modified Wed, 18 Nov 2026 00:58:42 GMT）。70 行都有人群 Elo，上一份没有 Elo 的 6 行不再使用中性 50。反转仍是 100 − 页面四舍五入后的 Slop Score。反转后 GPT-5.6 Sol 第 1（来源 27.43），DeepSeek V4.1 Flash 第 2（27.49），Haiku 5.5 第 3（28.26）。写文档综合分随这张榜重算，权重未改。
- Convex 有指南列从公开页面使用的 `runs:leaderboardScores`（不带 experiment）重抓，47 行，映射 39。`experiment=with_guidelines` 仍是服务器错误。Fable 5.2 精确值仍是 0.9880952380952381（显示 98.81，3 次），Argon 仍是 0.9866071428571429（显示 98.66，10 次）。分差约 0.0015，不是有意义的胜出。Carbon 重跑为 0.9508928571428572（显示 95.09，2 次，2026-11-18），与 Grok 4.5 并列第 10。新增未映射 GPT-6.2 Sol，与 Hy4 flash 精确值相同，并列第 18。无指南列仍是 2026-11-12 的快照。

## 2026-11-17

### 变更

- LMArena WebDev 从 https://lmarena.ai/leaderboard/webdev 全量同步。页面日期 2026-11-13，1,007,405 票。来源 159 个模型 = 158 行正式名次 + 1 行 AutoEval。正式第 1 是 Claude Fable 5.2（xHigh）1826（1,445 票）。新增正式初步行 Qwen4-Max（xHigh）第 6（1750，1,814 票），没有模型页，也不并进 Qwen3.8 Max。Ernie 5.5 Flash Preview 1668 仍是唯一 AutoEval，无官方名次和票数。上一份的 glm-5v-turbo 这次没有出现。
- LMArena Image-to-WebDev 从 https://lmarena.ai/leaderboard/image-to-webdev 全量同步。页面日期 2026-11-13，213,813 票，66 行。第 1 是 Claude Opus 5.5（max）1756。新增正式初步行 Qwen4-Max（xHigh）第 6（1674，1,474 票），没有模型页。MiMo-V2.6-Flash 第 21（1593）。帕累托页单任务成本改为 Opus $7.48、GPT-6 Sol Max $1.93、Muse Spark 1.3 Max $1.19。散点轴仍是 token 混合价。
- Convex 有指南列从公开页面使用的 `runs:leaderboardScores`（不带 experiment）重抓，46 行，映射 39。`experiment=with_guidelines` 仍是服务器错误。Fable 5.2 精确值 0.9880952380952381（3 次，显示 98.81），Argon 仍是 0.9866071428571429（10 次，显示 98.66）。分差约 0.0015，不是有意义的胜出。新增未映射 Hy4 flash 与 Qwen3.8 Flash。无指南列仍是 2026-11-12 的 44 行快照，和这次有指南列不是同一天，并排差值不能当成同日对比。
- The Slop Index 按 Tue, 17 Nov 2026 01:02:19 GMT 的现场数据重算 70 行（2,507 票）。机械文件已换成 full-merged-v6（70 个模型、77,943 条生成），与“机械未变”的观察不一致。反转仍是 100 − 页面四舍五入后的 Slop Score。反转后 GPT-5.6 Sol 第 1（来源 27.43，页面 27，本站 73），Haiku 5.5 第 2（27.66）。6 个没有人群 Elo 的模型按页面公式把竞技场轴记为中性 50。Mercury 2.5、Hunyuan 4、Inkling 2 Small 没有模型页，行仍保留。Web 前端和写文档综合分随这几张榜重算，权重未改。

## 2026-11-16

### 变更

- Convex 有指南列从公开页面使用的 `runs:leaderboardScores`（不带 experiment）重抓，44 行，映射 39。`experiment=with_guidelines` 仍是服务器错误；公开页面的 With Guidelines 分类本身没有 experiment 字段。Gemini 4 Argon 与 Claude Fable 5.2 的精确值是 0.9866071428571429 和 0.9866071428571428，显示都是 98.66，来源顺序是 Argon 在前。这是展示并列，不是明确胜出。无指南列仍是 2026-11-12 的快照。
- The Slop Index 按 2026-11-16 01:07:31 GMT 的现场投票重算 58 行（2,494 票）。机械轴口径未改，反转仍是 100 − 页面四舍五入后的 Slop Score。反转后 GPT-5.6 Sol 仍是第 1（来源 25.88），Haiku 5.5 第 2（27.73），GLM-5.3 第 11（34.92）。写文档综合分随这张榜重算，权重未改。

## 2026-11-13

### 变更

- LMArena WebDev 从 https://lmarena.ai/leaderboard/webdev 全量同步。页面日期 2026-11-11，997,838 票。来源 159 个模型 = 158 行正式名次 + 1 行 AutoEval。正式第 1 仍是 Claude Fable 5.2（xHigh）1838（1,215 票）。新增正式行 Gemini 4 Hydrogen（High）第 10（1704，初步，1,997 票），没有单独模型页。AutoEval 仍是 Ernie 5.5 Flash Preview 1668，无官方名次和票数。
- sudo L7 从 https://surgehq.ai/benchmarks/sudo-l7 的公开主榜同步为 19 行（页面 Last Published 2026-11-12）。Claude Fable 5.2（Adaptive/Max）52.2% 居首；Sonnet 5.5 仍是 50.6%，第 2。新增 MiniMax M3.1 Flash 第 7（18.9%）和 Inkling 2 Small 第 13（14.1%），都不建模型页。不含 DAYJOB / GDP.xlsx。
- The Slop Index 按现场投票重算 58 行（2,456 票）。机械轴未改口径。反转后最少 slop 为第 1：GPT-5.6 Sol（来源 25.9）、GLM-5.3（来源 29.0）、Haiku 5.5、Grok 4.5、Sonnet 5.5（来源 31.3）。Web、Android 和写文档综合分随这三张榜重算，权重未改。

## 2026-11-12

### 变更

- LMArena WebDev 从 https://lmarena.ai/leaderboard/webdev 全量同步。页面日期仍是 2026-11-10，票数 995,980。来源 158 个模型 = 157 行正式名次 + 1 行 AutoEval。Claude Fable 5.2（xHigh）从上一份的 AutoEval（1832，无票数、无名次）转为正式第 1（1836，994 票）。旧 AutoEval 行删除，没有重复。正式第 2 是 Claude Opus 5.5（max）1814。当前 AutoEval 是 Ernie 5.5 Flash Preview（1668，无官方名次、无票数），不进综合分。
- Android Bench 2.0 长程从 https://developer.android.com/bench 全量同步：页面日期 November 11th，14 行增至 17 行。新增 Gemini 4 Carbon（high）第 7（23.3）、Claude Haiku 5.5（max）第 10（20.7）、Muse Wonder（max）第 12（13.3）。Sonnet 5.5（max）仍是第 1（40.0）。1.0 的 32 行与 August 11th 页面一致，未改。
- Convex 两列从 fabulous-panther-525.convex.cloud 的 `runs:leaderboardScores` 分开同步，仍只在框架页。No Guidelines 44 行，Fable 5.2 仍是 95.54%；Gemini 4 Carbon 新进第 6（86.61%）。With Guidelines 44 行，Fable 5.2 仍是 99.11%；Carbon 新进第 10（95.54%）。`experiment=with_guidelines` 仍是服务器错误，有指南列继续用空参数查询。版本哈希未变。Web 前端与 Android 综合分随正式榜重算，权重未改。

## 2026-11-11

### 变更

- LMArena WebDev 从 https://lmarena.ai/leaderboard/webdev 全量同步：页面日期 2026-11-10，994,531 票。来源 157 个模型 = 156 行正式名次 + 1 行 AutoEval。正式第 1 是 Claude Opus 5.5（max）1813。Claude Sonnet 5.5（xHigh）第 2（1772）；GPT-6 Astra（max）第 4（1765）。GPT-6.1 Sol（max）第 5 与 Claude Fable 5.1（max）第 6 分数同为 1743，来源名次没有并成并列。AutoEval 仍是 Claude Fable 5.2（xHigh）1832，无官方名次、无票数，不进综合分。新增正式行 Unisound U2 Flash 第 34（1608）。
- LMArena Image-to-WebDev 从 https://lmarena.ai/leaderboard/image-to-webdev 全量同步：66 行，榜单日期 2026-11-10，210,832 票。Opus 5.5（max）第 1（1752）。新增 DeepSeek-V4.1-Flash-20261017（max）第 13（1609），与 20260910 档分开。Grok 4.7（xHigh）落到第 21。帕累托页仍是 6 个模型，单任务成本改为 Opus $7.41、Muse Spark 1.3 $1.20。Web 前端综合分随这两张榜重算，权重未改。

## 2026-11-10

### 变更

- LMArena WebDev 再同步公开榜：页面日期仍是 2026-11-08，984,664 票。来源写 156 个模型，其中 155 行有正式名次，另 1 行是 AutoEval。Claude Fable 5.2（xHigh）1832，名次与票数都是 N/A，单独标成非正式结果，不进入正式名次、综合分、场景结论和首页排名。正式第 1 仍是 Claude Opus 5.5（max）1818。新增正式行 Muse Ember（max）第 34（1608，初步）。
- Convex Evals 从 fabulous-panther-525.convex.cloud 分开同步两张榜，版本哈希未变。No Guidelines 43 行，Claude Fable 5.2 95.54% 第 1，GPT-6 Astra 89.73% 第 2。With Guidelines 42 行，Claude Fable 5.2 99.11% 第 1，Gemini 4 Argon 98.75% 第 2。两列不合并。仍只在框架页，不进场景。No Guidelines + Web 未刷新。

## 2026-11-09

### 变更

- LMArena WebDev 从 https://lmarena.ai/leaderboard/webdev 全量同步：154 行，榜单日期 2026-11-08，985,908 票。Claude Opus 5.5（max）第 1（1818）；Claude Sonnet 5.5（xHigh）第 2（1773）；Gemini 4 Carbon（high）第 3（1768，初步）。新增 Inkling 2 Small（第 21，初步），不并入 Inkling Small。主榜 Cost/Task (P50) 在可读抓取中没有数值，未入库。
- LMArena Image-to-WebDev 从 https://lmarena.ai/leaderboard/image-to-webdev 全量同步：65 行，榜单日期 2026-11-08，208,770 票。Opus 5.5（max）第 1（1751）；Sonnet 5.5（xHigh）第 2（1744）；Fable 5.1（max）第 3（1724）。帕累托页现为 6 个模型，并改印单任务成本；散点横轴仍用 token 混合价。
- Android Bench 2.0 长程从 https://developer.android.com/bench 同步：14 行，页面写 Latest results as of November 4th。新增 GPT 6.1 Terra（max）第 4（28.7）、Kimi K3.1 Pro（max）第 6（24.0，open weights）、Deepseek V4.1 Flash 1017（high）第 9（17.3，该行标记为 closed weights）。1.0 的 32 行与页面 August 11th 表一致，未改。Next.js 数据未改。Web 前端与 Android 综合分随这三张榜重算，权重未改。

## 2026-11-02

### 变更

- Next.js Agent Evals 从 https://nextjs.org/evals 同步当前榜（Last run 2026-10-30）：15 个可映射模型（来源 16 行，Pixel Canary 仍无模型页）。97% 第一档现为 Opus 5.5 / GPT 6 Sol / Gemini 4 Argon / Fable 5.1 / GPT 6.1 Terra；Luna high 81%（#14）。Web 前端综合分随 Next.js 权重 0.4 重算。
- Supabase Evals 从 https://supabase.com/evals 同步 Experiment suite：Without skills 为基线（Opus 5.5 medium 90% 第 1），Benchmark 为有 Skills 对照臂（Opus 93%）。Sonnet 5 → Sonnet 5.5；GPT-6 sol → GPT-6.1 Sol。仅框架页 / 工具箱条目，不进场景融合表。

## 2026-10-29

### 变更

- LMArena WebDev 从 https://lmarena.ai/leaderboard/webdev 全量同步：153 行，榜单日期 2026-10-27，952,039 票。Claude Opus 5.5（max）第 1（1810）；GPT-6 Astra（max）第 2（1773）；Claude Sonnet 5.5（xHigh）第 3（1770）。新增 **Gemini 4 Carbon（high）** 第 4（1768，初步），模型 slug `gemini-4-carbon`，与 Argon 分开。
- EQ-Bench Creative Writing v3 从 creative_writing.js 嵌入 CSV 全量同步：146 行。榜首 GPT-6 Astra（Elo 2176.9）；新增 Moonshot **Kimi K3.1 Pro** 第 2（Elo 2172.6），映射到既有 slug `kimi-k3-1-pro`。Web 前端与写文档综合分随榜重算。

## 2026-10-28

### 变更

- sudo L7 从 https://surgehq.ai/benchmarks/sudo-l7 全量同步：16 行。Claude Sonnet 5.5 Adaptive/Max 第 1（50.6%）；Opus 5.5 第 2（45.6%）；GPT 6.1 Sol 第 3（33.9%）。Kimi K3.1 Pro 与 Qwen 3.8 Max 并列第 6（16.7%），不是独占第 7。
- LMArena WebDev 从 https://lmarena.ai/leaderboard/webdev 全量同步：152 行，榜单日期 2026-10-27，950,329 票。Claude Opus 5.5（max）第 1（1809）；Gemini 4 Argon（high）第 10（1680）；新增 GPT-6.1 Terra（max）第 14（1671），模型 slug `gpt-6-1-terra`。
- The Slop Index 从 https://www.theslopindex.com/leaderboard 全量同步：58 行（2,170 票）。反转后 Inkling Small 第 1（100 − 24 = 76）；Haiku 5.5 约第 4（100 − 28 = 72）。此前「Haiku 仍第 1」预期已过时。
- Android Bench 2.0 长程从 https://developer.android.com/bench 同步：11 行（as of Oct 26）。Claude Sonnet 5.5（max）claude-code 第 1（40.0%）；Opus 5.5 第 2（37.3%）；GPT 6.1 Sol（max）第 3（29.3%）；Gemini 4 Argon（high）第 6（21.3%）。
- FrontierCode 升级为 **2.0**（稳定 slug `frontiercode`，`versions` 含当前 2.0 与归档 1.1）。从 https://cognition.com/data/frontier-code-2.0/data.json 同步 102 行（26 模型 × 全部推理档）。完整 JSON 榜首 Obsidian 3 high ~46.8%（公开 HTML 表省略该行）；Opus 5.5 max ~45.5% 次之。旧预期 GPT-6.1 Terra #14 46.66 不在 2.0 数据中。`frontiercode-1-1` 旧址跳转到 `?v=1.1`。
- Convex Evals 刷新 No Guidelines（41→35 映射）与 With Guidelines（40→35 映射；空 args 默认查询）。有指南臂 Gemini 4 Argon ~98.72% 第 1，GPT-5.6 Sol ~98.21% 第 2，GPT-6 Astra ~97.02% 第 7。Web 臂本轮未刷新。

## 2026-10-26

### 变更

- LMArena WebDev 从 https://lmarena.ai/leaderboard/webdev 全量同步：151 行，榜单日期 2026-10-22，923,854 票。Claude Opus 5.5（max）第 1（1807）；新增 Moonshot Kimi K3.1 Pro（max）第 8（1692，初步），模型 slug `kimi-k3-1-pro`，与 Kimi K3 分开。
- The Slop Index 从 https://www.theslopindex.com/leaderboard 全量同步：58 行（2,091 票）。来源 Slop Score 越高越差；本站反转后 Haiku 5.5 第 1（100 − 17 = 83）。DeepSeek V4（0813）仍在源榜第 41，未消失。
- EQ-Bench Creative Writing v3 从 creative_writing.js 嵌入 CSV 全量同步：145 行。榜首 GPT-6 Astra（Elo 2174.0）；新增 Meta muse-wonder 第 9（Elo 2007.0）。
- Convex Evals 从 fabulous-panther-525.convex.cloud 同步 No Guidelines（39）/ With Guidelines（38）/ No Guidelines + Web（28）；有指南臂 Claude Opus 5 第 9（94.64%）。写文档与 Web 前端综合分随榜重算。

## 2026-10-20

### 变更

- LMArena WebDev 从 https://lmarena.ai/leaderboard/webdev 全量同步：149 行，榜单日期 2026-10-19，903,893 票。Claude Opus 5.5（max）第 1（1807）；新增 Muse Wonder Full（max）第 6（1726），与 Muse Wonder 统一到同一模型。
- LMArena Image-to-WebDev 从 https://lmarena.ai/leaderboard/image-to-webdev 全量同步：65 行，榜单日期 2026-10-19，191,568 票。Claude Opus 5.5（max）第 1（1753）；DeepSeek-V4.1-Flash-20260910（max）第 13（1606），与 DeepSeek V4.1 Flash 统一。帕累托最优点增至 7 个（新增 MiMo-V2.6-Pro）。
- Convex Evals 从 fabulous-panther-525.convex.cloud 同步 No Guidelines 与 With Guidelines（各 38 个模型，同模型多档保留最佳一行）：新增 GPT-5.5 无指南第 14（77.68%）、有指南第 17（89.29%）；No Guidelines + Web 未在本轮刷新。Web 前端综合分随两张 LMArena 榜重算（榜首 Claude Opus 5.5，99 分）。

## 2026-10-19

### 变更

- 首页 Hero 与站点默认 `<title>` / meta description / Open Graph / Twitter 文案更新：中文「每一项编程任务，都有最懂它的 AI。」／「真实评测排名，契合工具随心搭。」；英文「The best AI for every coding task.」／「Ranked by real benchmarks, paired with the tools that fit。」标题后缀改为 `| VibeCodingNav`。
- LMArena WebDev 从 https://lmarena.ai/leaderboard/webdev 全量同步：146 行，榜单日期 2026-10-19，900,155 票。Claude Opus 5.5（max）第 1（1806）；新增 DeepSeek-V4.1-Flash-20261017（max）第 12（1670），与 20260910 档一并映射到 `deepseek-v4-1-flash`。
- ReactBench 从 https://www.reactbench.com/data 同步 v1.2：85 个配置，站内映射 44 行。Claude Opus 5.5（max）54.4% 居首。
- Convex Evals 从 fabulous-panther-525.convex.cloud 同步 No Guidelines / With Guidelines（默认查询，对照页面）/ No Guidelines + Web；框架页展示三列，`convex-ai-rules` 改为 uplift。Web 前端综合分随 WebDev 与 ReactBench 重算。

## 2026-10-18

### 变更

- 工具箱「动效」中的 React Bits（https://reactbits.dev/）：按官网重写中英一句话说明（免费开源动画 React 组件：文字特效、背景、交互卡片与微交互，可看演示并复制源码），补全 GitHub 仓库与 `npx shadcn@latest add @react-bits/…` 安装示例，并更新分类选用提示。

## 2026-10-14

### 变更

- LMArena WebDev 从 https://lmarena.ai/leaderboard/webdev 全量同步：143 行，榜单日期 2026-10-13，878,407 票。Claude Opus 5.5（max）仍第 1（1811）；新增 Meta muse-wonder-max 第 15（1651），并加入模型页对齐。Web 前端综合分随主榜重算。

## 2026-10-13

### 新增

- 新增通用榜 FrontierCode 1.1（Cognition）：测 PR 可合并性（维护者会不会合并），单元测试 + 评分细则 + 验证器；不公平联网使用清零。2026-10-13 从 https://cognition.com/data/frontiercode-leaderboard/data.json（`v1_1` Main）同步 130 行，与页面 All reasoning levels 一致（43 模型全部推理档；# 为最佳档名次）。列：Score、Pass rate、Flag rate、Cost / rollout、Output tokens（及 harness）。`scope: general`，挂入 Web 前端 / Android / CLI·DevOps，方法 C 权重 0.6。维度标签「能否合并」，图标 Phosphor GitMerge。榜首 Claude Opus 5.5（medium）54.6%。

### 变更

- `Benchmark.scope: general` 现包括 sudo L7、DeepSWE v1.1 与 FrontierCode 1.1；三场景融合表与综合分均增加 FrontierCode 列。首页观测权重门槛随总权重调整（Web ≥ 2.1 / 4.2，Android ≥ 1.4 / 2.8，CLI ≥ 1.1 / 2.2）。

## 2026-10-12

### 新增

- 「写文档和文案」挂入 EQ-Bench Creative Writing v3（https://eqbench.com/creative_writing.html）：2026-10-12 从页面 `creative_writing.js`（v=1.0.91）嵌入 CSV 抓取全部 140 行，主指标归一化 Elo（越高越好；锚定 DeepSeek-R1=1500、ministral-3b=200）。方法 C 权重 0.6，Slop Index 仍为 1.0；列序按权重为「像真人」→「创意写作」。维度标签「创意写作」，图标 Phosphor PenNib。基准页含完整原榜；Creative Writing 29/140 行映射到本站模型；Slop Index 同步补齐 Grok 4.5 / Muse Spark 1.1 等可对齐 `modelSlug`。
- 工具箱「字体」分类新增 Best Free Fonts（https://bestfreefonts.com/）：精选免费字体目录，强调真正免费，收录字体常见为 SIL Open Font License；与 qiaomu-cover-fonts 等同列。
- 全站接入 Google Analytics GA4（`G-ZBKDEBT9C6`）：经 `@next/third-parties` 的 `GoogleAnalytics` 挂在共用 `DocumentShell`，中英根布局一并覆盖；测量 ID 集中在 `GA_MEASUREMENT_ID`；仅生产构建注入（`next dev` 不加载），静态导出 HTML 含 gtag.js。

### 变更

- 写文档和文案场景由单榜变为双榜综合分；首页该卡与场景 takeaway 随融合表重算（不再等于单看 Slop Index）。
- Android 场景融合表里 Android Bench 的白话维度标签由「长程任务」改为「安卓开发」（英 Android dev），列头图标由 DeviceMobile 改为 Phosphor AndroidLogo，避免与 DeepSWE「长程工程」混淆。列头悬停说明、评分模态权重/例子/小多图与 i18n 均走同一 `dimension` 字段。

### 修复

- 场景融合表列头改为单行（`whitespace-nowrap`）：图标、白话标签与排序箭头同一行垂直居中；各榜列固定最小宽度 10rem，表宽超出版心时在表内横向滚动，模型 / 综合分 / 上榜三列横向 sticky。表上同步日期与表格内容右缘对齐（工具栏并入融合表同一 `px-4` 盒）。

## 2026-10-11

### 新增

- 新增通用榜 DeepSWE v1.1（Datacurve）：113 道长程工程题，Pass@1，来源更新 2026-09-22。2026-10-11 从 https://deepswe.datacurve.ai/artifacts/v1.1/leaderboard-live.json 同步 28 行 Best 配置（每模型最高 Pass@1 推理档）。`scope: general`，挂入 Web 前端 / Android / CLI·DevOps，方法 C 权重 0.6。维度标签「长程工程」，图标 Phosphor RoadHorizon。榜首 GPT 6 Astra 74.1%，Gemini 3.8 Flash 73.8%，Claude Opus 5 73.6%。
- 新增场景「写文档和文案」（Write docs & copy），挂 The Slop Index 一张榜。2026-10-11 从 https://theslopindex.com/leaderboard 抓取 39 行（当时 1,795 票）；开放数据 https://github.com/hgaddipati1118/slop-index 。来源 Slop Score 越高越差、#1 最渣；本站反转为最少 slop 为 #1，分数存 100 − Slop Score。维度标签「像真人」，图标 Phosphor Article。未另建推荐组合（工具箱无可对应文案栈）。首页 featured 场景增至 4 张。
- Web 前端增加 LMArena Image-to-WebDev。完整榜 64 行，榜单日期 2026-10-09，177,108 票。基准页在原榜之后画出分数对混合价格，实心点是帕累托页列出的 6 个模型。
- 场景综合分（方法 C）：每张榜相对榜首归一化（竞技场按对榜首胜率，通过率按比值，榜首 100），按场景权重加权；缺榜按中位水平半权计入，初步行半权。只用于融合表默认排序和首页卡片；融合表格子仍是各榜原始名次。
- 基准增加 `scope`：`specific`（默认）最多属于一个场景；`general` 可跨场景复用。目前仅 sudo L7 为 `general`。
- 场景页「评分方法」说明：归一化、权重、缺榜半权公式与场景注意点；有合适样本时用小多图说明「单榜第 1 ≠ 综合第 1」。
- 场景页头部第三轮：介绍句 + 构建期从融合表生成的 takeaway（诚实标并列）+ 行内「怎么算的？」；表上轻工具栏（按综合分排序 / 同步日期）；表后「推荐组合」四列网格链到组合页。

### 变更

- 场景融合表的基准列按 `boards[].weight` 降序排列（同权保持声明顺序）；评分模态权重表与小多图共用同一顺序。Web 前端因此为：盲测投票 → 还原设计 → 工程判断 → 长程工程 → Next.js 任务 → React 任务。Android：长程任务 → 工程判断 → 长程工程。CLI：终端任务 → 长程工程。
- `Benchmark.scope: general` 现包括 sudo L7 与 DeepSWE v1.1；DeepSWE 同时出现在三个场景的融合表与综合分中。
- 场景表上工具栏去掉「格子里是各榜原始名次」提示，右侧只保留「本页同步 {date}」。
- 「综合分怎么算」模态按「公式 → 一个例子 → 为什么合起来看 → 权重 → 缺榜 → 注意事项」重排：公式用排版分数式对齐方法 C；例子在构建期用 `explainCompositeScore` 拆真实模型（Web 为 Claude Fable 5.1 = 84）；小多图移到「为什么合起来看」，柱下标榜名、柱高为 s_b、斜线为缺榜。无「单榜第 1 但综合更低」样本的场景省略图，仍保留公式与例子。
- 融合表 WebDev 维度标签「偏好」改为「盲测投票」（英 Blind votes）。可排序列头统一为「图标 + 标签 + 右侧排序箭头」；未激活列悬停/聚焦时箭头淡显，当前排序列实色。综合分、上榜与各榜名次左对齐并对齐列头文字起点（有图标的列对齐图标起点），沿用等宽数字。
- 场景页「评分方法 →」改为居中模态（约 880px / 80vh）：左侧目录可平滑滚到各节并随滚动高亮；窄屏目录收到顶部横向列表。Esc、遮罩点击与关闭按钮可关，焦点回触发按钮但不画重焦点环。
- 场景页头部改为介绍句、数据 takeaway 与行内「怎么算的？」；去掉无信息量副标题、独立「评分方法 →」按钮、头部组合行与头部同步日期（同步日期移到表上工具栏）。
- 融合表列头改为 Phosphor 图标 + 白话维度标签（内容数据双语）；悬停/聚焦列头显示基准名（链到基准页）、测什么、主办方、权重与样本量。点击列头仍排序。无权重圆点。
- 场景融合表默认按综合分排序，增加「综合分」列。首页场景卡片改为名次 + 厂商标 + 模型名 + 综合分；悬停或键盘聚焦可看各榜名次与归一化分。仍保持桌面三列。
- 首页和场景列表的卡片去掉标题下的基准名称。首页与场景列表（`/scenarios`、`/zh/scenarios`）桌面均为一行三列，较窄时改为两列，再窄时一列。
- Android Bench 1.0 与 2.0 长程合并为一个基准。当前版本是 2.0 长程，场景和首页只用这一版。1.0 仍是完整的 32 行，在基准页标为历史版本。旧地址会打开合并页并选中对应版本。过期判断看当前版本。
- 基准页的完整榜单在滚动时，筛选和表头吸在导航下方。横向滑动时表头仍与各列对齐。
- sudo L7 归入「做 Web 前端」：融合表新增一列，方法 C 综合分权重 0.6（与图生网页同级，通过率按比值相对榜首）。首页与场景列表改为三张卡片。
- sudo L7 同时进入「做一个 Android App」：融合表多一列，方法 C 权重 0.6（Android Bench 当前版本主榜权重 1.0）。基准页「出现在场景」回链到 Web 前端与 Android。

### 修复

- 融合表列头说明弹层只保留基准名链接、权重与 1–2 句说明；去掉主办方与票数/模型数/日期元数据行，并移除对应 `runBy` / `dataNote` 内容字段与「主办」文案。
- 「评分方法」与搜索等对话框的右上角关闭改为仅 Phosphor X 图标按钮（`aria-label` 为「关闭」/ Close）；去掉「Esc 关闭」可见文案，Esc 仍可关。
- 融合表「综合分」「上榜」列头与维度列头同用前景色；「出现」改名为「上榜」（英 On boards）；列头说明弹层去掉底部「打开基准页」链，标题链到基准页保留。
- 融合表维度列头：Phosphor 图标与标签同一行（图标在左约 14px），与数值列底对齐；含链接的说明改用锚定表头的 Popover（悬停桥接、焦点可进链接、Esc 关闭），不再跟随指针。只读分数明细仍跟随指针。
- 场景卡片与融合表的分数明细浮层改为跟随指针（右下约 12px），碰撞时翻转/平移留在视口内；键盘聚焦时锚在行起点附近，不再钉在行尾溢到下一张卡片。
- 焦点环只在键盘 Tab 时出现，颜色是半透明前景，不再是粗黑框。用 Esc 或点击关掉搜索后，焦点回到按钮，但不显示这个环。
- 主导航只在对应栏目高亮。首页 `/` 与 `/zh/` 不再把「场景」标成当前页。
- 榜单筛选和表头按导航的实际高度吸在导航正下方。窄屏导航折成两行时不再被盖住。
- 场景融合表的列头同样吸在导航下，滚动后不再只剩模型行。

### 移除

- 移除场景「生产级改动与架构决策」。旧地址 `/scenarios/production-changes/` 与 `/zh/scenarios/production-changes/` 跳到 Web 前端场景。

## 2026-10-10

### 新增

- 新增框架官方评测 Supabase Evals、Next.js Agent Evals、Convex Evals，以及生态评测 ReactBench（Million，不是 React / Meta 官方）。基线与有材料、网页臂分列，不合成一个分数。Convex 的 With Guidelines 因公开查询报错未收录。
- 新增场景「生产级改动与架构决策」和基准 sudo L7。分数按 Surge 公开榜的列表顺序收录 12 行，博客里的单任务成本只写在说明里，不进榜单列。
- 站点重建为 VibeCodingNav：按场景挑选模型与工具。英文在 `/`，中文在 `/zh/`。
- 内容模型包含场景榜单、模型、基准、工具分类、库 / Skill / 插件 / Prompt / 工具，以及「做 X」组合页。构建期校验引用，并生成反向链接。
- 榜单挑选在构建期计算：榜首、输出或跑分成本不超过榜首一半的最高名次、宽松开源许可中的最高名次。基准超过 90 天或已停更时降为非主要证据。
- 首页、场景、模型、工具箱、条目详情、组合、基准与更新日志按 v7 信息架构生成静态页。

### 变更

- 场景页改为融合表：一行一个模型，一列一张榜，格子是该模型在这张榜上最好的名次。缺席写「—」，不估算。默认只平均实际出现的榜；平均名次相同，则出现的榜更多者在前，再比主榜名次。表头链到基准页。完整原榜改在基准页，超过 20 行可展开。
- Web 前端对齐 LMArena WebDev、Next.js Agent Evals 和 ReactBench。Android 对齐 1.0 与 2.0 长程。Supabase 与 Convex 仍只在条目页。同一模型的推理档位和 agent 组合并到最好的一档，悬停可看来源行。
- 首页卡片按同一平均名次取前 5。多榜卡片左侧是平均名次，右侧是各榜名次；单榜卡片仍显示主榜分数。
- 「用开源模型做前端」改跳到 LMArena WebDev 基准页，「大型重构与迁移」改跳到 Android Bench 2.0 长程基准页。
- 首页场景榜单只显示 6 张卡片，标题右侧的「查看更多」进入场景列表。场景列表使用和首页相同的卡片。
- 公开榜按来源页完整收录：LMArena WebDev 142 行、Android Bench 1.0 的 32 行、Android Bench 2.0 长程 10 行、Terminal-Bench 4.0 的 35 行、sudo L7 的 12 行。列、顺序、并列名次和页面上的分数与来源一致。超过 20 行默认收起，可展开全部。
- Android 场景用页签放 1.0 和长程两张表。开源权重是 WebDev 与 Android 榜上的筛选，筛选不改来源名次。首页卡片取各场景主榜来源名次的前 5，全栈 SaaS 与其余五张一起出现在首页。
- Terminal-Bench 里 GPT-6.1 Sol max 与 GPT-6 Astra max 并列第 3，展示成本是 $634.24。sudo L7 以 Claude Opus 5.5 为首，与 Claude Sonnet 5.5 同为 45。
- 榜单卡片里的模型名可点，进入对应模型页。悬停用手型，名字不加下划线，也不铺底色。
- 首页榜单卡片右上角改为「查看更多 →」，去掉底部的「查看完整榜单」。基准名称可点，进入对应基准页。
- 场景、模型、组合、基准页面的版心改为与首页相同的 1200px，页脚一起对齐。
- 首页去掉开工提示、榜单与工具箱的说明句，以及「全部场景」「还有」这一行。
- 包名与站点元数据改为 vibecodingnav / vibecodingnav.com。视觉改为 Geist、Geist Mono 与 zinc 单色，亮色和暗色由 CSS 变量切换。
- 静态导出配置保持 `output: export` 与目录式尾斜杠，未改部署设置。
- 页头标记改为 Phosphor 的终端图标。有 LobeHub 单色标的 AI 厂商改用该标，其余厂商仍用字母标。

### 修复

- 榜单列宽按列固定。切换全部、专有、开源权重，或展开全部行时，表格不再随当前行的文字左右伸缩。
- Android Bench 2.0 长程补齐来源页的 agent、置信区间、完成率、耗时、成本和后 3 行。此前只存了前 7 行通过率，且只有第一名有区间。
- sudo L7 的 HTML 把每行 rank 都写成 1，名次改按列表顺序。榜单不再把博客成本当成一列。
- 基准超过 90 天后，组合页撤下模型推荐并标出过期，静态构建不再因为挑选为空而失败。
- 内容日期按年月日回写校验，拒绝 2026-02-30 这类溢出日期。

### 移除

- 移除派生场景「用开源模型做前端」和「大型重构与迁移」。旧地址跳到 Web 前端榜，以及 Android 场景的长程页签。
- 移除场景「做全栈 SaaS」和「做 iOS App」。一张基准只属于一个场景。全栈组合页保留，模型依据改为命令行场景的 Terminal-Bench，并单独引用 Next.js、Supabase、Convex 和 ReactBench。旧地址分别跳到组合页和场景列表。
- 移除 AIEvalIndex 的模型详情、社区评价、六语言路由和对应测试。日语、韩语、西班牙语、法语不再生成页面。

### 文档

- README 与 `docs/CURRENT.md` 改为当前站点的路由和数据流。

## 记录规范

- 使用 `YYYY-MM-DD` 作为迭代标题；同日多次迭代可继续追加在同一日期下。
- 按 `新增`、`变更`、`修复`、`移除`、`文档` 分类，只保留实际影响。
- 每条记录说明结果，不复述实现过程；破坏性变化必须明确标注。

## 2026-07-24

### 新增

- GPT-5.6 Sol (max) 跑分表接入 OpenAI 发布页的 11 项核心官方评测，覆盖专业工作、编码、计算机使用、多模态、学术与工具使用，并明确排除 Sol Ultra 多智能体成绩。

### 变更

- GPT-5.6 Sol (max) 的 Intelligence Index 改用官方精确值 58.9，比较锚点统一为 Claude Fable 5、GPT-5.5 与 Claude Opus 4.8；OpenAI 成为首要评分来源，Artificial Analysis 继续承载速度、延迟与上下文等独立运行指标。
- 已收录模型的主 Intelligence Index 抽取为轻量单一真相源，详情页与 Header 模型目录不再重复维护分数。

### 修复

- 修复 GPT-5.6 在模型目录、详情页与测试中分别显示 59、59 和 58 的数据漂移。

## 2026-07-20

### 新增

- 新增 GPT-5.6 Sol (max) 六语言静态详情页，复用 K3 的 Hero、跑分对照、社区结论、来源流与 Footer 结构；核心智能、速度、价格、延迟和上下文指标来自用户指定的 Artificial Analysis 页面快照。
- OpenAI 模型加入 Header 模型菜单并开放详情路由，英文路径为 `/models/gpt-5-6-sol/`，其余语言沿用 locale 前缀。

### 变更

- 模型内容契约新增可选模型级 SEO、厂商 logo/官网与指标说明，Hero 不再硬编码 Moonshot 身份，并能正确显示专有模型的权重状态。

### 修复

- 将更名前的 `/models/gpt-5-5-max/` 及其本地化路径纳入静态参数并解析到 GPT-5.6 Sol (max)，修复旧开发标签页在 `output: export` 下触发的 `generateStaticParams` 500 错误；SEO canonical 始终保持新 slug。

## 2026-07-19

### 新增

- Kimi K3 Hero 的 Moonshot AI 厂商署名新增官网外链，并在新页面安全打开。
- Community Verdict 后新增 Community Reviews 原声流：以 blog / X / YouTube 三类平台化卡片呈现四条真实评价来源，关键短语按情绪色与当前语言高亮，并接入真实视频封面与来源外链。
- Header 新增截图同构的 Models 厂商分组菜单：使用 OpenAI、Anthropic、Moonshot、Google 官方 logo 展示十个模型及分数，当前 Kimi K3 可访问，未收录模型保持明确不可用。
- 根路径新增 noindex 临时占位与 Kimi K3 直接入口，为后续正式 Home 保留独立信息架构。

### 变更

- 模型页迁入可扩展 slug 路由：英文使用 `/models/kimi-k3/`，其他五种语言使用 `/{locale}/models/kimi-k3/`；共享模型注册表、页面组装与 SEO metadata，canonical/hreflang 同步新 URL。
- 语言菜单改为在相同模型 slug 间切换语言；Header/Footer 品牌入口统一指向根占位页。
- Kimi Hero 与模型菜单统一使用 `public/model-logos/moonshot.svg`，厂商标记集中到模型 logo 资产目录。
- Benchmark 对照表按编辑式参考重构：新增可开关的 Compare 胶囊筛选、来源虚线链接、蓝色 Kimi 表头与更明确的 Wins 收口线；隐藏比较项时同步重算行内最佳成绩与胜出项，并保留全局 Header 下方的吸顶表头。
- 六语言字典和模型内容契约新增原声流标题、动作标签、卡片展示元数据与逐语言关键短语；Footer 的 Reviews 导航改为直达新板块。
- Community Verdict 按编辑式参考收口：评分面板改为紧凑白底小圆角，情绪分布统一为绿/米灰/红，赢点与短板改为无底色符号加逐行分隔，并移除重复的 Review sources；Community Reviews 去除重复眉标，固定首排三列与次排居中结构，卡片改为 4px 小圆角并支持同卡正负双色短语高亮。
- Community Reviews 的 Peter 视频卡片换用与参考一致的深绿斜纹编辑式封面；六语言新增原声流正负图例，评价数据契约由单组高亮升级为 positive / negative 双组关键短语。
- 顶部四张指标卡改为紧凑圆角布局：数值与单位同排，排名徽章和进度条按强调/中性色区分，说明文案去除重复单位并保持同一底线。
- Footer 收回与正文一致的 `max-w-5xl` 版心，品牌、说明、导航与元信息统一到页面既有的 Newsreader / JetBrains Mono 字阶；桌面改为紧凑三栏，移动端保持自然堆叠。

### 移除

- 移除旧的 `/en/`、`/zh-CN/` 等 locale 首页、根路径语言自动跳转组件与重复的 `public/moonshot.svg`。

## 2026-07-18

### 变更

- Header 新增六语言 Models、Leaderboard、Methodology 桌面端导航，分别定位模型概览、跑分对照与数据方法说明；窄屏隐藏以保留品牌与语言入口。
- Hero 按新版设计稿改版：新增 Reasoning · Multimodal 眉标与右上角发布/权重日期，标题放大至 72px，规格条改为首 token / 输出用量 / 参数量 / 模态四组；四张指标卡换为排名徽章 + 蓝色进度条布局（Intelligence / Output Speed / Price / Context Window）。
- 跑分表去卡片化：移除圆角边框容器，表头下改用深色分隔线，副标题右对齐斜体（"against frontier anchors · higher is better"）；锚点列改用短名（Fable 5 / GPT-5.6 / Opus 4.8），Kimi 列数值统一强调蓝；注释与来源图标默认隐身、行悬停或聚焦时浮现。
- 六语言字典同步新 Hero/指标卡/跑分副标文案；锚点成绩去掉尾缀 `.0`（70 / 73 / 59 / 83 / 91 / 88）。
- 指标卡货币符号修正：Newsreader 的断笔画 `$` 字形在大字号下突兀，统一回落 Georgia 单笔画字形并按 0.82em 缩放。
- 跑分注释提示迁移到 shadcn Base UI Tooltip（新增 `ui/tooltip.tsx`）：portal 渲染 + 浮动定位，修复纯 CSS 绝对定位提示被 `overflow-x-auto` 滚动容器裁剪的问题，默认 100ms 悬停延迟。
- 跑分表移除独立来源列，将注释悬浮提示和新窗口来源入口收拢到 Benchmark 列图标区。
- Kimi K3 成绩列只保留背景高亮，加粗改为按每行数值动态标记最佳成绩。
- 跑分表底部新增六语言胜出项统计，按每行最高分动态计数，并列最高分各记一项。
- Hero 规格条移除顶部横线；跑分表头在页面滚动时吸附于全局 Header 下方。
- Hero 标题新增 Moonshot AI 官方单色标记，与 Kimi K3 名称共同承载模型身份。
- 跑分区标题重构为蓝色眉标、`Kimi K3 vs. frontier anchors` 衬线比较标题与等宽规则说明；六语言同步说明每行最佳成绩加粗。
- Hero 指标卡将四列断点推迟到宽屏，中等宽度改为规整的 2×2 布局，并统一标题区高度，避免标题换行造成数值与进度条错位。
- Hero 的 Moonshot 标记改为与模型名称基线对齐；跑分吸顶表头改用独立内阴影分隔线，并放大 Kimi K3 列名，修复滚动时边线消失与模型层级不足。
- Community Reviews 重构为 Community Verdict：新增本地化结论标题、3.8/5 社区评分与情绪分布、精简赢点/短板双栏，并将长评价卡片收束为紧凑来源回链。
- Footer 重构为全宽编辑式信息区：新增品牌说明、Explore / About 页内导航、首要数据源与更新时间元信息，并完成六语言与移动端布局适配。

## 2026-07-17

### 变更（目录与代码品味重构）

- 顶层文档目录 `dev/`、`todo/` 与根目录 `design-qa.md` 合并为单一 `docs/`（`docs/CURRENT.md`、`docs/design-qa.md`、`docs/archive/`），消除文档三处散落。
- 工具配置 `eslint.config.mjs`、`vitest.config.ts`、`playwright.config.ts` 从 `config/` 移回根目录，恢复生态自动发现；`lint`/`test`/`test:e2e` 脚本不再需要 `--config` 标志。
- 两套根布局的字体声明与 body 样式抽取为 `src/app/shell.tsx` 的 `DocumentShell`，消除重复文档外壳。
- `matchLocale` 改为基础语言码前缀匹配，删除 `zh` 硬编码特殊分支。

### 移除（目录与代码品味重构）

- 删除与 `preview` 重复的 `start` 脚本。
- 删除设计 QA 截图目录与验收记录（原 `dev/design-qa/`、`design-qa.md`）；`AGENTS.md` 新增规则：QA 以文字结论呈现，不向仓库保存截图，`tests/baseline/` 视觉金本不受影响。
- `tests/` 加入 GEB 分形文档系统豁免（测试用例本身即行为契约），清理目录内 README 与测试文件的 L2/L3 契约及 `[PROTOCOL]` 标记，保留普通导航 README。
- 清理本地生成产物 `out/` 与 `test-results/`（均已被 `.gitignore` 覆盖，从不进入版本库，`pnpm build` 可随时再生）。

### 变更

- Header 品牌标记精简为方形汇聚棱镜：移除外部光线，以三块灰阶三角面在内部焦点汇合表达多源评分聚合，并与浏览器标签复用同一透明 PNG 资产。
- Header 收紧标记、字标与垂直留白，校准品牌组合的视觉中心，置顶时保持与页面一致的实色背景。
- 六语言营销副标题迁入 Footer，与数据源、免责声明和翻译说明统一承接页尾信息。
- Header 语言切换器改为仅显示当前国旗的 shadcn Base UI 单选菜单，保留本地语言记忆并完善键盘与读屏交互。
- Header 语言触发器统一为无底色的 Phosphor Globe 图标，切换后不再显示当前语言国旗。

### 新增

- 接入最小化 shadcn `base-nova` 配置、Base UI Dropdown Menu primitive 与六语言国旗/原生名元数据。
- 引入 `@phosphor-icons/react`，统一承载 Header 地球触发器与菜单选中图标。

### 文档

- 增加 `public/` 品牌资产地图与 Header 视觉验收记录，保持代码、资产和架构文档同构。

### 重构

- 将自写模板生成器全量迁移到 Next.js 16 App Router、React 19、strict TypeScript 与 Tailwind CSS 4。
- 将模型 JSON 和六语言 JSON 字典迁为 `satisfies` 校验的类型化内容模块，保留英文双层兜底。
- 将生产输出从 `dist/` 改为 Next.js `out/` 纯静态导出，Vercel 改用框架零配置部署。

### 移除

- 删除 `templates/`、`scripts/`、旧 `data/`、旧 `i18n/`、Tailwind 3 配置与自定义 Vercel 配置。

### 测试

- 增加 Vitest 语言/兜底单测、Playwright 六语言流程测试及四张重构前视觉金本。
- 验证 Next.js 静态构建生成根页、404 和六个语言页面，重构后视觉截图与旧站一致。

### 新增

- 完成 Kimi K3 静态多语言 MVP：Hero、跑分对照、社区评价、共识与数据源回链。
- 增加 en、zh-CN、ja、ko、es、fr 六语言构建、英文兜底、根路径语言检测和 hreflang。
- 增加 `pnpm dev` 本地开发环，支持内容监听重建、Tailwind watch 与静态服务。
- 增加 Vercel 静态部署配置，生产构建输出到 `dist/`。

### 文档

- 将历史需求与设计基线从 `dev/` 迁移到 `todo/`。
- 新增 `dev/CURRENT.md`，作为当前能力、边界与下一步的单一真相源。
- 建立根目录 Changelog，后续迭代统一记录在本文件。
- 新增项目级 `AGENTS.md`，明确 `dev/`、`todo/` 的 GEB 文档豁免和重大更新的 Changelog 约束。
- 清理 `dev/`、`todo/` 现有文件中的 L2/L3 契约与 `[PROTOCOL]` 标记，使目录现状与豁免规则一致。

[PROTOCOL]: 变更时更新此头部，然后检查 README.md
