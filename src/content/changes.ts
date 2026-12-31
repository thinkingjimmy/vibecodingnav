/**
 * [INPUT]: 依赖 ChangeEntry 契约
 * [OUTPUT]: 对外提供首页与 /changes 使用的变更记录
 * [POS]: src/content 的编辑日志，不替代榜单上的分数
 * [PROTOCOL]: 变更时更新此头部，然后检查 README.md
 */
import type { ChangeEntry, LText } from "@/lib/contracts";

const tx = (zh: string, en: string): LText => ({ zh, en });

export const changes: ChangeEntry[] = [
  {
    date: "12-31",
    kind: "board",
    source: "supabase.com / convex.dev",
    text: tx(
      "**Supabase 与 Convex 无指南**：基线是 008cd62。Supabase 公开页 changelog 写 Dec 29, 2026：Added Qwen 4, refreshed Kimi K3, and reran the declarative schema scenario for all models。Without skills 与 Benchmark 分列。名次按 Without skills。7 行。新增没有模型页的 Qwen4-35B-A3B，Without skills 71%，第 7，没有新建模型页。Opus 5.5 无 Skills 仍是 90%，第 1。Grok 4.7 无 Skills 84%，第 2。GPT-6.1 Sol 与 Kimi K3 无 Skills 都是 83%，并列第 3，来源 Sol 在前。Benchmark 默认表：Opus 93%，Sonnet 86%，Grok 83%，Sol 与 Kimi 都是 81%，并列第 4，来源 Sol 在前。Convex 仍是 124 题同一哈希。有指南 38 行没改。无指南仍是 46 行。没有日期后缀的 DeepSeek V4.1 Flash 新跑为 0.6935483870967742，第 22。1017 精确值没变，第 20。Inkling 2 Small 精确值没变，第 21。三行分开。Muse Ember 1.1 新跑为 0.5987903225806452，第 31。Hy4.1 flash 新跑为 0.5786290322580645，第 32。Qwen4 35B A3B 新跑为 0.3435483870967742，仍是第 42。前 19 名次没变。Opus 5.6 与 Sonnet 5.6 仍都是 598/620，并列第 1。112 题归档没改，无指南仍是 2026-11-12。两张框架榜都不进综合分。场景前五没变。",
      "**Supabase and Convex No Guidelines**: the baseline is 008cd62. The Supabase page changelog says Dec 29, 2026: Added Qwen 4, refreshed Kimi K3, and reran the declarative schema scenario for all models. Without skills and Benchmark stay in separate columns. Rank follows Without skills. There are 7 rows. New row: Qwen4-35B-A3B, which has no model page, at 71% without skills, #7. No model page was created. Opus 5.5 is still 90% without skills at #1. Grok 4.7 is 84% without skills at #2. GPT-6.1 Sol and Kimi K3 are both 83% without skills and share #3, with Sol first. The default Benchmark table: Opus 93%, Sonnet 86%, Grok 83%, and Sol and Kimi both 81%, sharing #4, with Sol first. Convex is still the same 124-task hash. With Guidelines stays at 38 rows and was not changed. No Guidelines is still 46 rows. The undated DeepSeek V4.1 Flash row is a new run at 0.6935483870967742, #22. 1017's exact value did not change, and it is #20. Inkling 2 Small's exact value did not change, and it is #21. The three rows stay separate. Muse Ember 1.1 is a new run at 0.5987903225806452, #31. Hy4.1 flash is a new run at 0.5786290322580645, #32. Qwen4 35B A3B is a new run at 0.3435483870967742 and is still #42. The top 19 ranks did not change. Opus 5.6 and Sonnet 5.6 are still both 598/620 and share #1. The 112-task archive was not changed. No Guidelines on that archive is still 2026-11-12. Neither framework board enters the composite. The scenario top fives did not change.",
    ),
  },
  {
    date: "12-30",
    kind: "board",
    source: "convex.dev",
    text: tx(
      "**Convex 无指南**：基线是 d496998。WebDev 公开页仍是 Cloudflare 403，11 月 13 日的快照没改。没有完整 180 行表。Convex 仍是 124 题同一哈希。有指南 38 行没改。无指南从 45 行增到 46 行。新增没有模型页的 Kimi K3.2 Flash，精确值 0.6048387096774194（显示 60.48，1 次，75/124），第 31，没有新建模型页。它和 Kimi K3.1 Pro、Kimi K3 分开。Grok 4.7 新跑为 0.7701612903225806（显示 77.02，2 次），仍是第 18。MiniMax M4 新跑为 0.6774193548387096（显示 67.74，2 次），第 24。Mistral 5 Flash 新跑为 0.6505376344086021（显示 65.05，3 次），仍是第 27。前 20 名次没变。Opus 5.6 与 Sonnet 5.6 仍都是 598/620，并列第 1。112 题归档没改，无指南仍是 2026-11-12。不进综合分。场景前五没变。",
      "**Convex No Guidelines**: the baseline is d496998. The WebDev page is still Cloudflare 403, so the Nov 13 snapshot was not changed. There was no complete 180-row table. Convex is still the same 124-task hash. With Guidelines stays at 38 rows and was not changed. No Guidelines grew from 45 rows to 46. New row: Kimi K3.2 Flash, which has no model page, at exactly 0.6048387096774194 (display 60.48, 1 run, 75/124) at #31. No model page was created. It stays separate from Kimi K3.1 Pro and Kimi K3. Grok 4.7 is a new run at 0.7701612903225806 (display 77.02, 2 runs) and is still #18. MiniMax M4 is a new run at 0.6774193548387096 (display 67.74, 2 runs) at #24. Mistral 5 Flash is a new run at 0.6505376344086021 (display 65.05, 3 runs) and is still #27. The top 20 ranks did not change. Opus 5.6 and Sonnet 5.6 are still both 598/620 and share #1. The 112-task archive was not changed. No Guidelines on that archive is still 2026-11-12. Convex does not enter the composite. The scenario top fives did not change.",
    ),
  },
  {
    date: "12-29",
    kind: "board",
    source: "convex.dev",
    text: tx(
      "**Convex 无指南**：基线是 0402d41。WebDev 和图片转网页公开页仍是 Cloudflare 403，11 月 13 日的快照没改。没有完整 179 行表，也没有完整 77 行表。Convex 仍是 124 题同一哈希。有指南 38 行没改。无指南仍是 45 行。Opus 5.6 原始浮点 0.9645161290322581，Sonnet 5.6 原始浮点 0.964516129032258，都是 598/620，显示 96.45，并列第 1，来源 Opus 在前。差 1 ULP，不是胜出。Fable 新跑为 0.95852534562212，仍是第 3。Neon 新跑后第 9。Hy4.1 flash 新跑后第 30，不再和 Gemini 3.8 Flash 并列。112 题归档没改，无指南仍是 2026-11-12。不进综合分。场景前五没变。",
      "**Convex No Guidelines**: the baseline is 0402d41. The WebDev and image-to-webdev pages are still Cloudflare 403, so the Nov 13 snapshots were not changed. There was no complete 179-row table and no complete 77-row table. Convex is still the same 124-task hash. With Guidelines stays at 38 rows and was not changed. No Guidelines is still 45 rows. Opus 5.6 has raw float 0.9645161290322581 and Sonnet 5.6 has raw float 0.964516129032258. Both are 598/620 and display 96.45, and they share #1, with Opus first. The 1 ULP gap is not a win. Fable is a new run at 0.95852534562212 and is still #3. Neon is #9 after a new run. Hy4.1 flash is #30 after a new run and no longer ties Gemini 3.8 Flash. The 112-task archive was not changed. No Guidelines on that archive is still 2026-11-12. Convex does not enter the composite. The scenario top fives did not change.",
    ),
  },
  {
    date: "12-28",
    kind: "board",
    source: "convex.dev",
    text: tx(
      "**Convex 无指南**：基线是 01b5cad。仍是 124 题同一哈希。有指南 38 行没改。无指南 45 行。新增没有模型页的 Hy4.1 flash，精确值 0.6370967741935484，和 Gemini 3.8 Flash 并列第 29，来源 Gemini 在前。它和 Hy4 flash 分开，没有新建模型页。没有模型页的 Opus 5.6 新跑为 0.965725806451613，仍是第 1。Sonnet 5.6 新跑为 0.9637096774193548，第 2。Fable 精确值没变，第 3。另外十二行也是重跑。112 题归档没改，无指南仍是 2026-11-12。不进综合分。场景前五没变。",
      "**Convex No Guidelines**: the baseline is 01b5cad. It is still the same 124-task hash. With Guidelines stays at 38 rows and was not changed. No Guidelines has 45 rows. New row: Hy4.1 flash, which has no model page, at exactly 0.6370967741935484. It ties Gemini 3.8 Flash at #29, with Gemini first. It stays separate from Hy4 flash, and no model page was created. Opus 5.6, which has no model page, is a new run at 0.965725806451613 and is still #1. Sonnet 5.6 is a new run at 0.9637096774193548 at #2. Fable's exact value did not change, and it is #3. Twelve other rows are also reruns. The 112-task archive was not changed. No Guidelines on that archive is still 2026-11-12. Convex does not enter the composite. The scenario top fives did not change.",
    ),
  },
  {
    date: "12-25",
    kind: "board",
    source: "convex.dev",
    text: tx(
      "**Convex 无指南**：基线是 7572f65。仍是 124 题同一哈希。有指南 38 行没改。无指南 44 行。新增没有模型页的 MiniMax M4，精确值 0.6693548387096774（显示 66.94，1 次），第 27，没有新建模型页。没有模型页的 Opus 5.6 新跑为 0.9650537634408604，仍是第 1。Sonnet 5.6 新跑为 0.9596774193548386，仍是第 3。GPT-6.3 Astra 新跑为 0.9161290322580644，仍是第 4。1214 精确值没变，次数到 6，仍是第 19。1017 新跑为 0.7048387096774194，第 21。没有日期后缀的 DeepSeek 行精确值没变，第 20。三行分开。GLM 5.4 新跑为 0.40322580645161293，第 37。Fable 精确值没变，第 2。112 题归档没改，无指南仍是 2026-11-12。不进综合分。场景前五没变。",
      "**Convex No Guidelines**: the baseline is 7572f65. It is still the same 124-task hash. With Guidelines stays at 38 rows and was not changed. No Guidelines has 44 rows. New row: MiniMax M4, which has no model page, at exactly 0.6693548387096774 (display 66.94, 1 run) at #27. No model page was created. Opus 5.6, which has no model page, is a new run at 0.9650537634408604 and is still #1. Sonnet 5.6 is a new run at 0.9596774193548386 and is still #3. GPT-6.3 Astra is a new run at 0.9161290322580644 and is still #4. 1214's exact value did not change; the run count is 6 and it is still #19. 1017 is a new run at 0.7048387096774194 at #21. The undated DeepSeek row's exact value did not change, and it is #20. The three rows stay separate. GLM 5.4 is a new run at 0.40322580645161293 at #37. Fable's exact value did not change, and it is #2. The 112-task archive was not changed. No Guidelines on that archive is still 2026-11-12. Convex does not enter the composite. The scenario top fives did not change.",
    ),
  },
  {
    date: "12-24",
    kind: "board",
    source: "cognition.com / convex.dev",
    text: tx(
      "**FrontierCode 与 Convex 无指南**：基线是 42fe714。WebDev 和图片转网页公开页仍是 Cloudflare 403，11 月 13 日的快照没改。没有完整 177 行表，也没有完整 75 行表。FrontierCode 41 个模型、166 行。新增 DeepSeek V4.1 Flash 1214，Devin CLI，max 精确值 0.3003（页面 30.0%），第 18，映射到已有模型页，和 1017 分开。其余 163 行格子没变。榜首仍是没有模型页的 Opus 5.6。Convex 仍是 124 题同一哈希。有指南 38 行没改。无指南 43 行。新增没有模型页的 Mistral 5 Flash，精确值 0.6774193548387096，第 25，不和并列第 23 的两行同分。没有模型页的 Opus 5.6 新跑为 0.9637096774193549，第 1。Fable 精确值没变，第 2。不进综合分。场景前五没变。",
      "**FrontierCode and Convex No Guidelines**: the baseline is 42fe714. The WebDev and image-to-webdev pages are still Cloudflare 403, so the Nov 13 snapshots were not changed. There was no complete 177-row table and no complete 75-row table. FrontierCode has 41 models and 166 rows. New row: DeepSeek V4.1 Flash 1214, Devin CLI, max exact 0.3003 (page 30.0%) at #18, mapped to the existing model page and kept separate from 1017. The other 163 rows did not change. The leader is still Claude Opus 5.6, which has no model page. Convex is still the same 124-task hash. With Guidelines stays at 38 rows and was not changed. No Guidelines has 43 rows. New row: Mistral 5 Flash, which has no model page, at exactly 0.6774193548387096, #25, not tied with the two rows that share #23. Opus 5.6, which has no model page, is a new run at 0.9637096774193549 and is #1. Fable's exact value did not change, and it is #2. Convex does not enter the composite. The scenario top fives did not change.",
    ),
  },
  {
    date: "12-22",
    kind: "board",
    source: "surgehq.ai / nextjs.org",
    text: tx(
      "**sudo 与 Next.js 全应用**：基线是 90bbb37。WebDev 公开页、code/webdev 和 webdev.json 仍是 Cloudflare 403，11 月 13 日的 159 行快照没改。没有完整 176 行表。sudo 主榜 30 行。新增没有模型页的 Claude Opus 5.6（Adaptive/Max）52.8%，第 1。Fable 5.2 仍是 52.2%，第 2。其余分数没变。GPT 6.2 Astra、Neon、Helium 仍都是 38.3%，并列第 6，来源 Astra、Neon、Helium。Next.js 全应用 pass@1 换成 December 22。口径改成 Next.js 16.5（16.5.1 和 16.5.3）共同任务，9 行，不能和上一份 16.5.1 快照相减。Fable 44%，第 1。没有模型页的 Opus 5.6 42%，第 2；Sonnet 5.6 27%，第 3。Neon 与 GPT 6.2 Sol 都是 15%，并列第 5，Neon 用 Pi。Haiku 0%，第 9。六行不在新表里，不是 0 分。pass@4 仍是 December 12，没改，综合分仍用它。sudo 榜首变了，Web 和 Android 综合分按新榜首归一化。",
      "**sudo and Next.js full-app**: the baseline is 90bbb37. The WebDev page, code/webdev, and webdev.json are still Cloudflare 403, so the Nov 13 snapshot of 159 rows was not changed. There was no complete 176-row table. The sudo main board has 30 rows. New row: Claude Opus 5.6 (Adaptive/Max) at 52.8%, #1, with no model page. Fable 5.2 is still 52.2% at #2. The other scores did not change. GPT 6.2 Astra, Neon, and Helium are still all 38.3% and share #6, in source order Astra, Neon, Helium. The Next.js full-app pass@1 board is now December 22. The scope is the Next.js 16.5 common tasks (16.5.1 and 16.5.3), 9 rows, and these scores are not subtracted from the previous 16.5.1 snapshot. Fable is 44% at #1. Opus 5.6 is 42% at #2 and Sonnet 5.6 is 27% at #3. Neither has a model page. Neon and GPT 6.2 Sol both score 15% and share #5. Neon uses Pi. Haiku is 0% at #9. Six rows are not on the new table. That is not a zero. The pass@4 board is still December 12 and was not changed. The composite still uses it. The sudo leader changed, so Web and Android composites renormalize to the new leader.",
    ),
  },
  {
    date: "12-22",
    kind: "board",
    source: "cognition.com / convex.dev",
    text: tx(
      "**FrontierCode 与 Convex**：基线是 12-21 的 0b59836。WebDev 公开页、code/webdev 和 webdev.json 仍是 Cloudflare 403，11 月 13 日的 159 行快照没改。没有完整 175 行表，前 15 名和帕累托前沿也没写入。FrontierCode 仍是 132 题，163 行。页面 changelog 写 Dec 20, 2026：Added Claude Opus 5.6 and Claude Sonnet 5.6。Opus 5.6 xhigh 精确值 0.576（页面 57.6%），第 1。Sonnet 5.6 xhigh 精确值 0.5206（页面 52.1%），第 2。两行没有模型页。Fable xhigh 仍是 0.5018，第 3。10-28 快照没动。Convex 仍是 124 题，同一哈希。有指南 38 行，没有新增。GPT-6.3 Astra 重跑后不再和 GPT-6.1 Sol 并列第 5，现在单独第 6。无指南 42 行。新增没有模型页的 Opus 5.6（0.9596774193548387，第 2）、Sonnet 5.6（0.9435483870967742，第 3）、Muse Ember 1.1（0.6048387096774194，第 28）。无指南 Fable 新跑为 0.9610215053763441，仍是第 1。112 题归档没动。不进综合分。新榜首会让 FrontierCode 的归一化变，场景前五要按新综合分看。",
      "**FrontierCode and Convex**: the baseline is 0b59836 from Dec 21. The WebDev page, code/webdev, and webdev.json are still Cloudflare 403, so the Nov 13 snapshot of 159 rows was not changed. There was no complete 175-row table, and a top-15 or Pareto view was not written. FrontierCode is still 132 tasks, now 163 rows. The page changelog says Dec 20, 2026: Added Claude Opus 5.6 and Claude Sonnet 5.6. Opus 5.6 xhigh is exactly 0.576 (page 57.6%) at #1. Sonnet 5.6 xhigh is exactly 0.5206 (page 52.1%) at #2. Neither has a model page. Fable xhigh is still 0.5018 at #3. The Oct 28 snapshot was not touched. Convex is still 124 tasks, same hash. With Guidelines has 38 rows and added nothing. GPT-6.3 Astra no longer shares #5 with GPT-6.1 Sol. It is #6 alone. No Guidelines has 42 rows. New rows, none with a model page: Opus 5.6 at 0.9596774193548387, #2; Sonnet 5.6 at 0.9435483870967742, #3; Muse Ember 1.1 at 0.6048387096774194, #28. No Guidelines, Fable is a new run at 0.9610215053763441 and is still #1. The 112-task archive was not touched. Convex does not enter the composite. The new FrontierCode leader changes that board's normalization, so the scenario top fives follow the new composites.",
    ),
  },
  {
    date: "12-21",
    kind: "board",
    source: "surgehq.ai / cognition.com",
    text: tx(
      "**sudo 与 FrontierCode**：基线是 12-16 的 b3e7e5e。WebDev 公开页、code/webdev 和 webdev.json 仍是 Cloudflare 403，11 月 13 日的 159 行快照没改。静态公开页即使只露出前 15 名和帕累托前沿，也不写入。sudo 主榜 29 行。新增 Gemini Helium（xHigh reasoning）38.3%，没有模型页。它与 GPT 6.2 Astra、Gemini 4 Neon 都是 38.3%，三行并列第 5，来源顺序是 Astra、Neon、Helium。其余分数没变。Fable 仍是 52.2%。FrontierCode 仍是 132 题，153 行。页面 changelog 写 Dec 18, 2026：Added Gemini Helium。Helium xhigh 精确值 0.3696（页面 37.0%），第 13，没有模型页。Fable xhigh 仍是 0.5018。10-28 快照没动。Helium 不进综合分。Web、Android、CLI 前五没变。",
      "**sudo and FrontierCode**: the baseline is b3e7e5e from Dec 16. The WebDev page, code/webdev, and webdev.json are still Cloudflare 403, so the Nov 13 snapshot of 159 rows was not changed. A partial top-15 or Pareto view, if one were public, was not written. The sudo main board has 29 rows. New row: Gemini Helium (xHigh reasoning) at 38.3%, with no model page. It ties GPT 6.2 Astra and Gemini 4 Neon at 38.3%. The three rows share #5, in source order Astra, Neon, Helium. The other scores did not change. Fable is still 52.2%. FrontierCode is still 132 tasks, now 153 rows. The page changelog says Dec 18, 2026: Added Gemini Helium. Helium xhigh is exactly 0.3696 (page 37.0%) at #13, with no model page. Fable xhigh is still 0.5018. The Oct 28 snapshot was not touched. Helium does not enter the composite. The Web, Android, and CLI top fives did not change.",
    ),
  },
  {
    date: "12-16",
    kind: "board",
    source: "convex.dev",
    text: tx(
      "**Convex 124 题**：基线是 12-15 的 1a1bdac。WebDev 公开页仍是 Cloudflare 403，11 月 13 日的 159 行快照没改。Convex 先核对版本，仍是 124 题，哈希 32c305f6…，发布时间仍是 2026-11-18 16:28:13 SGT。有指南仍是 38 行，无指南 39 行。无指南新增 Grok 4.7，精确值 0.7741935483870968（显示 77.42，1 次，2026-12-15 23:39:07 UTC / 2026-12-16 07:39:07 SGT），第 16，用已有模型页。有指南没有新增。Fable 两列仍是第 1，精确值没变。有指南 Argon 新跑为 0.9919354838709676（显示 99.19，3 次，2026-12-16 00:12:02 UTC），第 2。Neon 新跑为 0.9905913978494624（显示 99.06，6 次，2026-12-15 08:07:14 UTC），第 3。精确值不同，不是并列。没有日期后缀的 DeepSeek V4.1 Flash 两列都是新跑，不和 1214、1017 合并。Sol 与没有模型页的 GPT-6.3 Astra 有指南仍并列第 5。Terra 两列仍是 12-03 的 1 次。112 题归档未改。不进综合分。",
      "**Convex 124 tasks**: the baseline is 1a1bdac from Dec 15. The WebDev page is still Cloudflare 403, so the Nov 13 snapshot of 159 rows was not changed. The Convex version was checked first. It is still 124 tasks, hash 32c305f6…, minted 2026-11-18 16:28:13 SGT. With Guidelines is still 38 rows. No Guidelines is 39. No Guidelines adds Grok 4.7 at exactly 0.7741935483870968 (display 77.42, 1 run, 2026-12-15 23:39:07 UTC / 2026-12-16 07:39:07 SGT) at #16, on the existing model page. With Guidelines added nothing. Fable is still #1 on both columns, and the exact values did not change. With Guidelines, Argon is a new run at 0.9919354838709676 (display 99.19, 3 runs, 2026-12-16 00:12:02 UTC) at #2. Neon is a new run at 0.9905913978494624 (display 99.06, 6 runs, 2026-12-15 08:07:14 UTC) at #3. The exact values differ, so they are not tied. The undated DeepSeek V4.1 Flash row is a new run on both columns and is not merged with 1214 or 1017. With Guidelines, Sol and GPT-6.3 Astra, which has no model page, still share #5. Terra is still the single Dec 3 run on both columns. The 112-task archive was not changed. Convex does not enter the composite.",
    ),
  },
  {
    date: "12-15",
    kind: "board",
    source: "convex.dev",
    text: tx(
      "**Convex 124 题**：基线是 12-14 的 735c7bb。WebDev 公开页仍是 Cloudflare 403，11 月 13 日的 159 行快照没改。Convex 先核对版本，仍是 124 题，哈希 32c305f6…，发布时间仍是 2026-11-18 16:28:13 SGT。有指南、无指南都是 38 行。站内上一份是 12-07 的 33 行。相对那份快照，两列都新增没有模型页的 GPT-6.3 Astra、Solar Mini 4.5、GLM 5.4、Qwen4 35B A3B，以及 DeepSeek V4.1 Flash 1214。1214 和 1017 分开。有指南 Fable 仍是第 1，精确值 0.9951612903225806（显示 99.52，5 次，2026-12-13 04:06:29 UTC）。无指南 Fable 仍是第 1，精确值 0.9612903225806452（显示 96.13，5 次，2026-12-13 04:13:53 UTC）。有指南 Sol 与 GPT-6.3 Astra 精确值都是 0.9838709677419355，并列第 5，来源 Sol 在前。1214 的最近一次是 2026-12-15 00:13 UTC，这是今天的新跑。GPT-6.3 Astra 的跑是 12-14。Terra 两列仍是 12-03 的 1 次。112 题归档未改。不进综合分。",
      "**Convex 124 tasks**: the baseline is 735c7bb from Dec 14. The WebDev page is still Cloudflare 403, so the Nov 13 snapshot of 159 rows was not changed. The Convex version was checked first. It is still 124 tasks, hash 32c305f6…, minted 2026-11-18 16:28:13 SGT. Both columns have 38 rows. The previous snapshot on this site is the 33-row fetch from Dec 7. Relative to that snapshot, both columns add GPT-6.3 Astra, Solar Mini 4.5, GLM 5.4, and Qwen4 35B A3B, which have no model page, plus DeepSeek V4.1 Flash 1214. 1214 stays separate from 1017. With Guidelines, Fable is still #1 at exactly 0.9951612903225806 (display 99.52, 5 runs, 2026-12-13 04:06:29 UTC). No Guidelines, Fable is still #1 at exactly 0.9612903225806452 (display 96.13, 5 runs, 2026-12-13 04:13:53 UTC). With Guidelines, Sol and GPT-6.3 Astra are both exactly 0.9838709677419355 and share #5, with Sol first. 1214's latest run is 2026-12-15 00:13 UTC. That is today's new run. GPT-6.3 Astra's runs are from Dec 14. Terra is still the single Dec 3 run on both columns. The 112-task archive was not changed. Convex does not enter the composite.",
    ),
  },
  {
    date: "12-14",
    kind: "board",
    source: "nextjs.org / surgehq.ai / cognition.com",
    text: tx(
      "**Next.js、sudo 与 FrontierCode**：基线是 12-11 的 7d2f6b1。WebDev 公开页仍是 Cloudflare 403，11 月 13 日的 159 行快照没改。Next.js 全应用 pass@1 换成 December 12 的 13 行，不进综合分。Fable 5.2 是 42%，第 1。Neon 官方 harness 写成 Pi，21%，与没有模型页的 GPT 6.2 Astra 并列第 3。Haiku 5.5 与 GLM 5.3 Flash 都是 0%，并列第 12，图表没写 harness。pass@4 当前榜 18 行，新增没有模型页的 GPT-6.3 Astra（high）100%。Previously measured 仍是 25 行。综合分仍用 pass@4。sudo 主榜 28 行，新增 GPT 6.3 Astra 39.4%，第 4，没有模型页。Fable 仍是 52.2%。FrontierCode 仍是 132 题，149 行。GPT-6.3 Astra max 精确值 0.4412（页面 44.1%），第 5。Fable xhigh 仍是 0.5018。10-28 快照没动。框架评测表的并列沿用来源顺序。",
      "**Next.js, sudo, and FrontierCode**: the baseline is 7d2f6b1 from Dec 11. The WebDev page is still Cloudflare 403, so the Nov 13 snapshot of 159 rows was not changed. The Next.js full-app pass@1 board is now the December 12 set of 13 rows and does not enter the composite. Fable 5.2 is 42% at #1. The official harness on Neon is Pi, at 21%, tied with GPT 6.2 Astra at #3. GPT 6.2 Astra has no model page. Haiku 5.5 and GLM 5.3 Flash both score 0% and share #12. The chart does not name a harness for either. The pass@4 current board has 18 rows. New row: GPT-6.3 Astra (high) at 100%, with no model page. Previously measured is still 25 rows. The composite still uses pass@4. The sudo main board has 28 rows. New row: GPT 6.3 Astra at 39.4%, #4, with no model page. Fable is still 52.2%. FrontierCode is still 132 tasks, now 149 rows. GPT-6.3 Astra max is exactly 0.4412 (page 44.1%) at #5. Fable xhigh is still 0.5018. The Oct 28 snapshot was not touched. Tied rows on framework evals now follow source order.",
    ),
  },
  {
    date: "12-11",
    kind: "board",
    source: "nextjs.org",
    text: tx(
      "**Next.js 全应用**：WebDev 公开页仍是 Cloudflare 403，11 月 13 日的 159 行快照没改。分支上没有 12-10 的提交，基线是 12-09 的 ca05077。新的 pass@1 全应用榜 7 行，页面日期 December 9, 2026，Next.js 16.5.1。Fable 5.2 是 41%，第 1。Opus 5.5 与没有模型页的 GPT 6.2 Astra 都是 15%，并列第 3。Haiku 5.5 与 GPT 6 Luna 都是 0%，并列第 6。Luna 写入的是 0%、CI 0%–16%、成本 $0.07；图表没有 harness，tokens 和耗时也没有。这张榜不进综合分。旧 pass@4 榜再核对仍是 December 8 的 17 + 25 行，综合分继续用它。",
      "**Next.js full-app**: the WebDev page is still Cloudflare 403, so the Nov 13 snapshot of 159 rows was not changed. This branch has no Dec 10 commit. The baseline is ca05077 from Dec 9. The new pass@1 full-app board has 7 rows. The page date is December 9, 2026, on Next.js 16.5.1. Fable 5.2 is 41% at #1. Opus 5.5 and GPT 6.2 Astra, which has no model page, both score 15% and share #3. Haiku 5.5 and GPT 6 Luna both score 0% and share #6. Luna is stored as 0%, CI 0%–16%, and cost $0.07. The chart does not name a harness, and tokens and time are absent. This board does not enter the composite. The old pass@4 board was checked again and is still the December 8 set of 17 + 25 rows. The composite still uses that board.",
    ),
  },
  {
    date: "12-09",
    kind: "board",
    source: "nextjs.org / theslopindex.com",
    text: tx(
      "**Next.js 与 Slop**：WebDev 公开页仍是 Cloudflare 403，11 月 13 日的 159 行快照没改。Next.js 当前榜 17 行，Last run date December 8, 2026。六行基线都是 100%，并列第 1，来源 Terra 在前。Previously measured 25 行留在历史版本。Slop 87 行重算，3,647 票，捕获时间 Wed, 09 Dec 2026 01:00:13 GMT。机械文件与 12-08 逐字节相同。来源顺序第 1 是没有模型页的 GPT-6.2 Astra Pro，来源 18.11，Elo 1640（37 局）。Prose 是第 2，来源仍是 19.70，Elo 1646（82 局）。",
      "**Next.js and Slop**: the WebDev page is still Cloudflare 403, so the Nov 13 snapshot of 159 rows was not changed. The Next.js current board has 17 rows. Last run date is December 8, 2026. Six rows score 100% and share #1, with Terra first. The 25 Previously measured rows stay on the archived version. The Slop Index recomputed all 87 rows at 3,647 votes, captured Wed, 09 Dec 2026 01:00:13 GMT. The mechanical file is byte-for-byte the same as Dec 8. First in source order is GPT-6.2 Astra Pro, which has no model page, at source 18.11, Elo 1640 (37 games). Prose is #2 at source 19.70, Elo 1646 (82 games).",
    ),
  },
  {
    date: "12-08",
    kind: "board",
    source: "theslopindex.com",
    text: tx(
      "**Slop**：87 行重算，3,578 票，捕获时间 Tue, 08 Dec 2026 01:19:11 GMT。机械文件与 12-07 逐字节相同，etag 仍是 9b8e2bad9d9e692fcda3b746fbe56af7。第 1 仍是没有模型页的 Prose，来源仍是 19.70，Elo 1691（76 局）。76 局仍不算多。DeepSeek 是第 3，来源 32.49，Elo 仍是 1580（52 局），机械分仍是 22.3。来源从 30.00 到 32.49 是归一化。没有模型页的 GPT-6.2 Astra Pro 是第 2，来源 27.78，Elo 1608（34 局）。写文档综合分随之重算。Web、Android、CLI 没改榜，前五没变。",
      "**Slop**: all 87 rows recomputed at 3,578 votes, captured Tue, 08 Dec 2026 01:19:11 GMT. The mechanical file is byte-for-byte the same as Dec 7. The etag is still 9b8e2bad9d9e692fcda3b746fbe56af7. #1 is still Prose, which has no model page, at source 19.70, Elo 1691 (76 games). 76 games is still a modest sample. DeepSeek is #3 at source 32.49. Its Elo is still 1580 (52 games) and its mechanical score is still 22.3. The source move from 30.00 to 32.49 is normalization. GPT-6.2 Astra Pro, which has no model page, is #2 at source 27.78, Elo 1608 (34 games). The docs composite was recomputed. Web, Android, and CLI boards were not changed, so those top fives did not change.",
    ),
  },
  {
    date: "12-07",
    kind: "board",
    source: "developer.android.com / theslopindex.com / convex.dev",
    text: tx(
      "**Android、Slop 与 Convex**：WebDev 公开页仍是 Cloudflare 403，11 月 13 日的 159 行快照没改。Android 长程 24 行，页面日期 December 2nd。Fable 与 Sonnet 仍并列 40.0。Neon xhigh 33.3 是第 4，和已经不在表里的 Neon high 不是同一行。Slop 87 行重算，3,529 票，捕获时间 Mon, 07 Dec 2026 01:10:14 GMT。机械文件 etag 与 12-04 相同。第 1 是没有模型页的 Prose，来源 19.70，Elo 1665（72 局）。DeepSeek 是第 2，来源 30.00，Elo 仍是 1580（52 局），机械分仍是 22.3。Convex 仍是 124 题同一哈希。有指南 Neon 新跑为 0.9899193548387097（显示 98.99），单独第 2。Fable 仍是第 1。",
      "**Android, Slop, and Convex**: the WebDev page is still Cloudflare 403, so the Nov 13 snapshot of 159 rows was not changed. Android long-horizon has 24 rows. The page date is December 2nd. Fable and Sonnet still tie at 40.0. Neon xhigh at 33.3 is #4, and it is not the Neon high row, which is no longer on the table. The Slop Index recomputed all 87 rows at 3,529 votes, captured Mon, 07 Dec 2026 01:10:14 GMT. The mechanical file has the same etag as Dec 4. #1 is Prose, which has no model page, at source 19.70, Elo 1665 (72 games). DeepSeek is #2 at source 30.00. Its Elo is still 1580 (52 games) and its mechanical score is still 22.3. Convex is still the same 124-task hash. With Guidelines, Neon is a new run at 0.9899193548387097 (display 98.99), alone at #2. Fable is still #1.",
    ),
  },
  {
    date: "12-04",
    kind: "board",
    source: "surgehq.ai / theslopindex.com / eqbench.com / convex.dev",
    text: tx(
      "**sudo、Slop、创意写作与 Convex**：WebDev 和图片转网页公开页仍是 Cloudflare 403，11 月 13 日的快照没改。sudo 主榜 27 行。Fable 5.2 仍是 52.2%。Hy4（High reasoning）25.6% 是第 12，Hy4 Preview 仍是 15.6%，两行没有合并。Slop 87 行重算，3,309 票，捕获时间 Fri, 04 Dec 2026 01:05:48 GMT。机械轴逐项相同，id 仍是 echo 的一行改名为 Prose。第 1 仍是 DeepSeek V4.1 Flash，来源 24.38，页面仍是 24，本站仍是 76，Elo 仍是 1580（52 局）。创意写作导入 149 行。榜首仍是 gpt-6-astra，Elo 2174.8。Convex 仍是 124 题同一哈希，两列 33 行。GPT-6.1 Terra 重新出现：有指南 0.9596774193548387（显示 95.97），无指南 0.8790322580645161（显示 87.9）。写文档综合分随之重算。Web、Android、CLI 前五没变。",
      "**sudo, Slop, creative writing, and Convex**: the WebDev and image-to-webdev pages are still Cloudflare 403, so the Nov 13 snapshots were not changed. The sudo main board has 27 rows. Fable 5.2 is still 52.2%. Hy4 (High reasoning) is #12 at 25.6%, and Hy4 Preview is still 15.6%. The two rows are not merged. The Slop Index recomputed all 87 rows at 3,309 votes, captured Fri, 04 Dec 2026 01:05:48 GMT. The mechanical axes match item by item. The row whose id is still echo is now named Prose. #1 is still DeepSeek V4.1 Flash at source 24.38. The page is still 24, this site is still 76, and Elo is still 1580 (52 games). Creative writing imported 149 rows. #1 is still gpt-6-astra at Elo 2174.8. Convex is still the same 124-task hash, with 33 rows in each column. GPT-6.1 Terra is back: With Guidelines 0.9596774193548387 (display 95.97), No Guidelines 0.8790322580645161 (display 87.9). The docs composite was recomputed. The Web, Android, and CLI top fives did not change.",
    ),
  },
  {
    date: "12-03",
    kind: "board",
    source: "theslopindex.com / convex.dev",
    text: tx(
      "**Slop 与 Convex**：WebDev 和图片转网页公开页仍是 Cloudflare 403，11 月 13 日的快照没改。Slop 87 行重算，2,985 票，捕获时间 Thu, 03 Dec 2026 01:03:08 GMT。机械文件 etag 与昨天相同，机械轴逐项相同。第 1 仍是 DeepSeek V4.1 Flash，来源 24.05，页面仍是 24，本站仍是 76，Elo 仍是 1580（52 局）。没有模型页的 Inkling 2 Mini 是第 2，来源 25.74，8 局。Muse Ember 是第 7，来源 28.62，Elo 1596（22 局）。移动来自归一化和少局数投票。Convex 仍是 124 题同一哈希，两列仍是 32 行。榜首没变，有指南和无指南的 Neon 也没有再跑。有指南的 GPT-6 Luna 新跑为 0.8629032258064516（显示 86.29）。有指南的 Muse Spark 1.3 分数未变，次数增到 2。无指南新跑是 Amazon Ergo 0.7903225806451614、DeepSeek V4.1 Flash 0.7258064516129032、GPT-6 Luna 0.6827956989247311、Muse Spark 1.3 0.6491935483870968。Terra 仍不在名单里。Web、Android、CLI 综合分没变。",
      "**Slop and Convex**: the WebDev and image-to-webdev pages are still Cloudflare 403, so the Nov 13 snapshots were not changed. The Slop Index recomputed all 87 rows at 2,985 votes, captured Thu, 03 Dec 2026 01:03:08 GMT. The mechanical file has the same etag as yesterday, and the mechanical axes match item by item. #1 is still DeepSeek V4.1 Flash at source 24.05. The page is still 24, this site is still 76, and Elo is still 1580 (52 games). Inkling 2 Mini, which has no model page, is #2 at source 25.74 on 8 games. Muse Ember is #7 at source 28.62, Elo 1596 (22 games). The move is normalization plus a small number of votes. Convex is still the same 124-task hash, and both columns still have 32 rows. The leaders did not change, and Neon was not rerun on either column. With Guidelines, GPT-6 Luna is a new run at 0.8629032258064516 (display 86.29). With Guidelines, Muse Spark 1.3 kept its score and went to 2 runs. No Guidelines new runs are Amazon Ergo 0.7903225806451614, DeepSeek V4.1 Flash 0.7258064516129032, GPT-6 Luna 0.6827956989247311, and Muse Spark 1.3 0.6491935483870968. Terra is still absent. The Web, Android, and CLI composites did not change.",
    ),
  },
  {
    date: "12-02",
    kind: "board",
    source: "convex.dev / theslopindex.com",
    text: tx(
      "**Convex 与 Slop**：先核对哈希，仍是 124 题、2026-11-18 16:28:13 SGT。有指南、无指南都是 32 行。有指南 Fable 精确值 0.9946236559139785（显示 99.46，3 次，最近一次 2026-12-02 00:23:18 UTC），第 1，是新跑。Opus 与 Argon 精确值都是 0.9879032258064516（显示 98.79），并列第 2，来源 Opus 在前。Argon 仍是 11-27 的 2 次。有指南的 GPT-6 Luna 最近一次退回 2026-11-20，次数 2 降到 1，精确值回到 0.8467741935483871。这是撤回，不是自己涨回去。GPT-6.1 Terra 两列都不在名单里，没有补回。Slop 87 行重算，2,911 票，捕获时间 Wed, 02 Dec 2026 01:08:57 GMT。机械轴和昨天逐项相同。全表第 1 是 DeepSeek V4.1 Flash，来源 23.84，Elo 仍是 1580。Muse Ember 第 2，来源 25.82，Elo 1616（21 局）。移动来自归一化和少局数投票。Web、Android、CLI 综合分没变。",
      "**Convex and Slop**: the hash was checked first. It is still 124 tasks, minted 2026-11-18 16:28:13 SGT. Both columns have 32 rows. With Guidelines, Fable is exactly 0.9946236559139785 (display 99.46, 3 runs, latest 2026-12-02 00:23:18 UTC) at #1. That is a new run. Opus and Argon are both exactly 0.9879032258064516 (display 98.79) and share #2, with Opus first. Argon is still the 2 runs from Nov 27. With Guidelines, GPT-6 Luna's latest run rolled back to 2026-11-20 and the run count fell from 2 to 1. The exact value is back to 0.8467741935483871. That is a retraction, not a score that rose on its own. GPT-6.1 Terra is absent from both columns and was not copied back. The Slop Index recomputed all 87 rows at 2,911 votes, captured Wed, 02 Dec 2026 01:08:57 GMT. The mechanical axes match yesterday item by item. On the full table #1 is DeepSeek V4.1 Flash at source 23.84, Elo still 1580. Muse Ember is #2 at source 25.82, Elo 1616 (21 games). The move is normalization plus a small number of votes. The Web, Android, and CLI composites did not change.",
    ),
  },
  {
    date: "12-01",
    kind: "board",
    source: "cognition.com/frontiercode",
    text: tx(
      "**FrontierCode、Convex 与 Slop**：图生网页和 WebDev 公开页仍是 Cloudflare 403，快照未改。FrontierCode 当前 Main 是 132 题，144 行。Fable 5.2 xhigh 精确值 0.5018（页面 50.2%），第 1。Opus 5.5 max 精确值 0.4734（页面 47.3%），第 2。2026-10-28 的 102 行快照单独保留，不相减。Convex 仍是 124 题同一哈希。有指南、无指南都是 30 行。有指南 Argon 精确值仍是 0.9879032258064516，单独第 1。无指南第 1 是 GPT-6.1 Sol，精确值仍是 0.9072580645161290，不是重跑。Slop 换成 full-merged-v8，87 行，2,872 票。原来 70 个模型的机械轴没变。全表第 1 是没有模型页的 Muse Ember，来源 25.15。",
      "**FrontierCode, Convex, and Slop**: the image-to-webdev and WebDev pages are still Cloudflare 403, so those snapshots were not changed. FrontierCode's current Main set is 132 tasks and 144 rows. Fable 5.2 xhigh is exactly 0.5018 (page 50.2%) at #1. Opus 5.5 max is exactly 0.4734 (page 47.3%) at #2. The 2026-10-28 snapshot of 102 rows stays separate and is not subtracted. Convex is still the same 124-task hash. Both columns have 30 rows. With Guidelines, Argon is still exactly 0.9879032258064516 and is alone at #1. No Guidelines #1 is GPT-6.1 Sol, still exactly 0.9072580645161290, not a rerun. Slop moved to full-merged-v8, 87 rows, 2,872 votes. The original 70 models' mechanical axes did not change. On the full table #1 is Muse Ember, which has no model page, at source 25.15.",
    ),
  },
  {
    date: "11-30",
    kind: "board",
    source: "convex.dev / theslopindex.com",
    text: tx(
      "**Convex 124 题与 Slop**：先核对哈希，仍是 124 题、2026-11-18 16:28:13 SGT。有指南 27 行，无指南 28 行。有指南 Argon 与没有模型页的 Neon 精确值都是 0.9879032258064516（显示 98.79），并列第 1，来源 Argon 在前。这是重跑，不是把 99.19 收成一位小数。Fable 有指南显示 92.2，第 10。无指南第 1 是 GPT-6.2 Astra，精确值 0.9133064516129032（显示 91.33）。Fable 无指南显示 90.32，第 4。112 题归档未改。Slop 70 行重算，捕获时间 Mon, 30 Nov 2026 01:04:45 GMT，2,808 票。机械文件仍是 full-merged-v6。第 1 仍是 DeepSeek V4.1 Flash，来源 24.30。Particle 1 第 19，来源 34.45，没有模型页。WebDev 公开页仍是 Cloudflare 403，159 行快照未改。",
      "**Convex 124 tasks and Slop**: the hash was checked first. It is still 124 tasks, minted 2026-11-18 16:28:13 SGT. With Guidelines has 27 rows and No Guidelines has 28. With Guidelines, Argon and Neon, which has no model page, are both exactly 0.9879032258064516 (display 98.79) and share #1, with Argon first. That is a rerun, not one-decimal rounding of 99.19. With Guidelines, Fable displays 92.2 at #10. No Guidelines #1 is GPT-6.2 Astra at exactly 0.9133064516129032 (display 91.33). No Guidelines Fable displays 90.32 at #4. The 112-task archive was not changed. The Slop Index recomputed all 70 rows, captured Mon, 30 Nov 2026 01:04:45 GMT, at 2,808 votes. The mechanical file is still full-merged-v6. #1 is still DeepSeek V4.1 Flash at source 24.30. Particle 1 is #19 at source 34.45 and has no model page. The WebDev page is still Cloudflare 403, so the 159-row snapshot was not changed.",
    ),
  },
  {
    date: "11-27",
    kind: "board",
    source: "developer.android.com / theslopindex.com",
    text: tx(
      "**Android 2.0 与 Slop**：Android 长程 22 行，页面日期 November 25th。Fable 5.2 与 Sonnet 5.5 仍是 40.0，并列第 1，来源 Fable 在前。新增没有模型页的 Neon 26.0、Qwen4-Max 24.7、Hydrogen 21.3（与 Argon 并列第 12）、Inkling 2 Small 16.7。Gemini 3.8 Flash 和 3.7 Flash 仍在表末。1.0 未改。Slop 70 行重算，捕获时间 Fri, 27 Nov 2026 01:18:26 GMT，2,785 票。第 1 仍是 DeepSeek V4.1 Flash，来源 25.70。前 9 名来源分没变。Particle 1 第 10，来源 31.53，没有模型页。WebDev 公开页仍是 Cloudflare 403，159 行快照未改。",
      "**Android 2.0 and Slop**: the Android long-horizon board has 22 rows, page date November 25th. Fable 5.2 and Sonnet 5.5 are still 40.0 and share #1, with Fable first. New rows without model pages: Neon 26.0, Qwen4-Max 24.7, Hydrogen 21.3 (tied with Argon at #12), and Inkling 2 Small 16.7. Gemini 3.8 Flash and 3.7 Flash are still at the bottom. Version 1.0 was not changed. The Slop Index recomputed all 70 rows, captured Fri, 27 Nov 2026 01:18:26 GMT, at 2,785 votes. #1 is still DeepSeek V4.1 Flash at source 25.70. The top 9 source scores did not change. Particle 1 is #10 at source 31.53 and has no model page. The WebDev page is still Cloudflare 403, so the 159-row snapshot was not changed.",
    ),
  },
  {
    date: "11-26",
    kind: "board",
    source: "theslopindex.com / convex.dev",
    text: tx(
      "**Slop、Convex 124 题与 WebDev**：Slop 70 行重算，捕获时间 Thu, 26 Nov 2026 01:01:51 GMT，2,782 票。机械文件仍是 full-merged-v6。反转仍是 100 − 页面整数。这次第 1 是 DeepSeek V4.1 Flash，来源 25.70。没有模型页的 Muse Ember 是第 2，来源 26.80。差 1.10。Convex 先核对哈希，仍是 124 题、2026-11-18 16:28:13 SGT。有指南 27 行，无指南 28 行。有指南 Fable 精确值 0.9959677419354839（显示 99.6），单独第 1。Argon 与没有模型页的 Neon 精确值相同，并列第 2，来源 Argon 在前。无指南 Neon 与 GPT-6.1 Sol 精确值相同，并列第 3，来源 Neon 在前。112 题归档未改。WebDev 公开页仍是 Cloudflare 403，159 行快照未改。",
      "**Slop, Convex 124 tasks, and WebDev**: the Slop Index recomputed all 70 rows, captured Thu, 26 Nov 2026 01:01:51 GMT, at 2,782 votes. The mechanical file is still full-merged-v6. Inversion is still 100 − the page integer. DeepSeek V4.1 Flash is #1 this capture at source 25.70. Muse Ember, which has no model page, is #2 at source 26.80. The gap is 1.10. Convex was checked against the hash first. It is still 124 tasks, minted 2026-11-18 16:28:13 SGT. With Guidelines has 27 rows and No Guidelines has 28. With Guidelines, Fable is exactly 0.9959677419354839 (display 99.6) and is alone at #1. Argon and Neon, which has no model page, share the exact score and #2, with Argon first. Without guidelines, Neon and GPT-6.1 Sol share the exact score and #3, with Neon first. The 112-task archive was not changed. The WebDev page is still Cloudflare 403, so the 159-row snapshot was not changed.",
    ),
  },
  {
    date: "11-25",
    kind: "board",
    source: "theslopindex.com / arena.ai",
    text: tx(
      "**Slop 与 WebDev**：Slop 70 行重算，捕获时间 Wed, 25 Nov 2026 01:02:16 GMT，2,766 票。机械文件仍是 full-merged-v6。反转仍是 100 − 页面整数。第 1 仍是没有模型页的 Muse Ember，来源 25.29。DeepSeek V4.1 Flash 仍是第 2，来源 26.58。Grok 4.6 落到第 11，来源 33.24，已不在前 10。11 月 24 日 Particle 1 的入库是页面 35、本站 65；说明里的 64 是笔误。这次是页面 34、本站 66。WebDev 公开页返回 Cloudflare 403，没有改 11 月 13 日的 159 行，也没有改 Hydrogen 的 High 标签。",
      "**Slop and WebDev**: the Slop Index recomputed all 70 rows, captured Wed, 25 Nov 2026 01:02:16 GMT, at 2,766 votes. The mechanical file is still full-merged-v6. Inversion is still 100 − the page integer. #1 is still Muse Ember, which has no model page, at source 25.29. DeepSeek V4.1 Flash is still #2 at source 26.58. Grok 4.6 fell to #11 at source 33.24, outside the top 10. The Nov 24 Particle 1 row stored page 35 and site 65; the written 64 was a report typo. This capture is page 34 and site 66. The WebDev page returned Cloudflare 403, so the Nov 13 159-row snapshot and the Hydrogen High label were not changed.",
    ),
  },
  {
    date: "11-24",
    kind: "board",
    source: "surgehq.ai / theslopindex.com",
    text: tx(
      "**sudo L7 与 Slop**：sudo 主榜仍是 25 行。Fable 5.2 仍是 52.2%。Qwen 4 Max 从 15.6% 变为 22.8%，按分数是第 12，不再和 Hy4 并列。Hy4 仍是 15.6%，单独第 18。Qwen 4 Max 没有模型页。Slop 70 行重算，捕获时间 Tue, 24 Nov 2026 01:05:52 GMT，2,746 票。机械文件仍是 full-merged-v6。反转规则没改。前两名只差 0.39：没有模型页的 Muse Ember 来源 25.29，DeepSeek V4.1 Flash 来源 25.68。GPT-6 Sol Pro 落到第 11（33.26）。Particle 1 第 15，没有模型页。Nex N2.6 第 23。",
      "**sudo L7 and Slop**: the sudo main board is still 25 rows. Fable 5.2 is still 52.2%. Qwen 4 Max moved from 15.6% to 22.8% and is #12 by score, no longer tied with Hy4. Hy4 is still 15.6% and is alone at #18. Qwen 4 Max has no model page. The Slop Index recomputed all 70 rows, captured Tue, 24 Nov 2026 01:05:52 GMT, at 2,746 votes. The mechanical file is still full-merged-v6. The inversion rule did not change. The top two differ by 0.39: Muse Ember, which has no model page, is source 25.29, and DeepSeek V4.1 Flash is source 25.68. GPT-6 Sol Pro fell to #11 (33.26). Particle 1 is #15 and has no model page. Nex N2.6 is #23.",
    ),
  },
  {
    date: "11-23",
    kind: "board",
    source: "lmarena.ai / theslopindex.com / convex.dev",
    text: tx(
      "**WebDev、图生网页、Slop 与 Convex 124 题**：WebDev 页日期 Nov 22，1,044,803 票，可读抓取仍只有前 15，159 行全量榜未改。图生网页页日期 Nov 20，218,511 票、页头 70 个模型，可读抓取也只有前 15，66 行全量榜未改。Slop 70 行重算，捕获时间 Mon, 23 Nov 2026 01:07:34 GMT，2,715 票。机械文件仍是 full-merged-v6。反转后 DeepSeek V4.1 Flash 第 1（来源 24.72），Muse Ember 第 2（25.59，没有模型页）。Convex 仍是同一 124 题哈希。有指南 26 行，无指南 27 行。Fable 5.2 与 Argon 有指南精确值都是 0.9919354838709677，并列。112 题归档未改，缺行不是 0 分，也不和 112 题相减。",
      "**WebDev, Image-to-WebDev, Slop, and Convex 124 tasks**: the WebDev page date is Nov 22, with 1,044,803 votes. The readable fetch is still only the top 15, so the 159-row snapshot was not replaced. Image-to-WebDev is dated Nov 20, with 218,511 votes and a 70-model header. That readable fetch is also only the top 15, so the 66-row snapshot was not replaced. The Slop Index recomputed all 70 rows, captured Mon, 23 Nov 2026 01:07:34 GMT, at 2,715 votes. The mechanical file is still full-merged-v6. After inversion DeepSeek V4.1 Flash is #1 (source 24.72) and Muse Ember is #2 (25.59, no model page). Convex is still the same 124-task hash. With Guidelines has 26 rows and No Guidelines has 27. Fable 5.2 and Argon share the exact with-guidelines score 0.9919354838709677. The 112-task archive was not changed. A missing row is not a zero and is not subtracted from the 112-task scores.",
    ),
  },
  {
    date: "11-20",
    kind: "board",
    source: "surgehq.ai / theslopindex.com / convex.dev",
    text: tx(
      "**sudo L7、Slop 与 Convex 124 题**：sudo 主榜 25 行，Fable 5.2 仍是 52.2%。Astra 6.2 与 Neon 都是 38.3%，并列第 4，来源 Astra 在前。Qwen 4 Max 与 Hy4 Preview 都是 15.6%，并列第 17，没有模型页。Muse Spark 1.3 落到第 21（12.8%）。Slop 70 行重算，捕获时间 Fri, 20 Nov 2026 01:04:00 GMT，2,621 票。机械文件仍是 full-merged-v6。反转后 GPT-6 Sol Pro 第 1（来源 26.49，没有模型页），GPT-5.6 Sol 第 2（27.43）。Convex 124 题两列各 10 行。有指南 Fable 5.2 精确值 0.9919354838709677（显示 99.19），无指南 0.9596774193548387（显示 95.97）。112 题归档未改，缺行不是 0 分。",
      "**sudo L7, Slop, and Convex 124 tasks**: the sudo main board has 25 rows. Fable 5.2 is still 52.2%. Astra 6.2 and Neon both score 38.3% and share #4, with Astra first in the source. Qwen 4 Max and Hy4 Preview both score 15.6% and share #17. Qwen 4 Max has no model page. Muse Spark 1.3 falls to #21 (12.8%). The Slop Index recomputed all 70 rows, captured Fri, 20 Nov 2026 01:04:00 GMT, at 2,621 votes. The mechanical file is still full-merged-v6. After inversion GPT-6 Sol Pro is #1 (source 26.49, no model page) and GPT-5.6 Sol is #2 (27.43). Each Convex 124-task column has 10 rows. With guidelines Fable 5.2 is exactly 0.9919354838709677 (display 99.19); without guidelines it is 0.9596774193548387 (display 95.97). The 112-task archive was not changed, and a missing row is not a zero.",
    ),
  },
  {
    date: "11-19",
    kind: "board",
    source: "convex.dev",
    text: tx(
      "**Android、sudo L7 与 Convex 124 题**：Android 2.0 长程 18 行，Fable 5.2 与 Sonnet 5.5 都是 40.0，并列第 1，来源 Fable 在前。1.0 未改。sudo L7 主榜 24 行，Fable 5.2 仍是 52.2%；Neon 与 GPT 6.2 Astra 都是 38.3%，并列第 4。Convex 当前版本是 124 题（哈希 32c305f6…，2026-11-18 16:28 SGT）。有指南 GPT-6.1 Sol 0.9758064516129032、Step 5 Preview 0.7580645161290323；无指南分别是 0.9112903225806451 和 0.5645161290322581。112 题旧榜按原日期保留，不和 124 题相减。WebDev 这次没有拿到完整表，全量榜未改。Slop 未改。",
      "**Android, sudo L7, and Convex 124 tasks**: Android 2.0 long-horizon has 18 rows. Fable 5.2 and Sonnet 5.5 both score 40.0 and share first, with Fable listed first. Version 1.0 was not changed. The sudo L7 main board has 24 rows. Fable 5.2 is still 52.2%. Neon and GPT 6.2 Astra both score 38.3% and share #4. The current Convex version is 124 tasks (hash 32c305f6…, minted 2026-11-18 16:28 SGT). With guidelines, GPT-6.1 Sol is 0.9758064516129032 and Step 5 Preview is 0.7580645161290323. Without guidelines they are 0.9112903225806451 and 0.5645161290322581. The 112-task archive keeps its original dates and is not subtracted from the 124-task scores. The readable WebDev fetch did not include the full table, so that board was left unchanged. Slop was not changed.",
    ),
  },
  {
    date: "11-18",
    kind: "board",
    source: "theslopindex.com",
    text: tx(
      "**Slop Index 与 Convex 有指南**：Slop 70 行重算，捕获时间 Wed, 18 Nov 2026 01:02:49 GMT，2,589 票。机械文件仍是 full-merged-v6（70 个模型、77,943 条生成）。70 行都有人群 Elo，不再有中性 50。反转后 GPT-5.6 Sol 第 1（来源 27.43），DeepSeek V4.1 Flash 第 2（27.49），Haiku 5.5 第 3（28.26）。Convex 有指南 47 行：Fable 5.2 精确值仍是 0.9880952380952381（显示 98.81，3 次），Argon 仍是 0.9866071428571429（显示 98.66，10 次），分差约 0.0015，不是有意义的胜出。Carbon 重跑为 0.9508928571428572（显示 95.09，2 次），与 Grok 4.5 并列第 10。GPT-6.2 Sol 没有模型页，与 Hy4 flash 精确值相同，并列第 18。无指南列仍是 11-12 的快照，并排不是同日对比。",
      "**Slop Index and Convex With Guidelines**: the Slop Index recomputed all 70 rows, captured Wed, 18 Nov 2026 01:02:49 GMT, at 2,589 votes. The mechanical file is still full-merged-v6 (70 models, 77,943 generations). All 70 rows now have crowd Elo, so none use a neutral 50. After inversion GPT-5.6 Sol is #1 (source 27.43), DeepSeek V4.1 Flash is #2 (27.49), and Haiku 5.5 is #3 (28.26). Convex With Guidelines has 47 rows. Fable 5.2 is still exactly 0.9880952380952381 (display 98.81, 3 runs), and Argon is still 0.9866071428571429 (display 98.66, 10 runs). The gap is about 0.0015, not a meaningful win. Carbon reran to 0.9508928571428572 (display 95.09, 2 runs) and ties Grok 4.5 at #10. GPT-6.2 Sol has no model page and shares its exact score with Hy4 flash, so they tie at #18. The No Guidelines column is still the Nov 12 snapshot, so the side-by-side is not a same-day comparison.",
    ),
  },
  {
    date: "11-17",
    kind: "board",
    source: "lmarena.ai",
    text: tx(
      "**WebDev、图生网页、Convex 有指南与 Slop Index**：WebDev 页面日期 11-13，1,007,405 票。159 个模型 = 158 行正式名次 + 1 行 AutoEval。Fable 5.2 xHigh 正式第 1（1826，1,445 票）。Qwen4-Max xHigh 是新的正式初步行第 6（1750），不是 AutoEval，也没有模型页。Ernie 5.5 Flash Preview 1668 仍不进综合分。图生网页 213,813 票、66 行，Opus 5.5 Max 第 1（1756），Qwen4-Max 第 6（1674，初步）。Convex 有指南 46 行：Fable 5.2 精确值 0.9880952380952381（显示 98.81，3 次），Argon 仍是 0.9866071428571429（显示 98.66，10 次）。分差约 0.0015，不是有意义的胜出。无指南列仍是 11-12 的快照，并排不是同日对比。Slop Index 70 行，捕获时间 Tue, 17 Nov 2026 01:02:19 GMT，2,507 票，机械文件是 full-merged-v6。反转后 GPT-5.6 Sol 第 1（来源 27.43）。",
      "**WebDev, Image-to-WebDev, Convex With Guidelines, and the Slop Index**: the WebDev page date is Nov 13, with 1,007,405 votes. 159 models = 158 official ranks plus 1 AutoEval row. Fable 5.2 xHigh is official #1 (1826, 1,445 votes). Qwen4-Max xHigh is a new official preliminary row at #6 (1750). It is not AutoEval and has no model page. Ernie 5.5 Flash Preview at 1668 stays out of the composite. Image-to-WebDev has 213,813 votes and 66 rows. Opus 5.5 Max is #1 (1756), and Qwen4-Max is #6 (1674, preliminary). Convex With Guidelines has 46 rows: Fable 5.2 is exactly 0.9880952380952381 (display 98.81, 3 runs), and Argon is still 0.9866071428571429 (display 98.66, 10 runs). The gap is about 0.0015, not a meaningful win. The No Guidelines column is still the Nov 12 snapshot, so the side-by-side is not a same-day comparison. The Slop Index has 70 rows, captured Tue, 17 Nov 2026 01:02:19 GMT, at 2,507 votes, from mechanical run full-merged-v6. After inversion GPT-5.6 Sol is #1 (source 27.43).",
    ),
  },
  {
    date: "11-16",
    kind: "board",
    source: "convex.dev",
    text: tx(
      "**Convex 有指南与 Slop Index**：有指南列 44 行。Gemini 4 Argon 与 Claude Fable 5.2 都显示 98.66。精确值是 0.9866071428571429 和 0.9866071428571428，页面按返回顺序把 Argon 放在前面。这是展示并列，不是明确胜出。无指南列没有重写，Fable 5.2 仍是 95.54%。Slop Index 58 行按现场投票重算（2,494 票）。反转后 GPT-5.6 Sol 仍是第 1（来源 25.88），Haiku 5.5 第 2（27.73），GLM-5.3 第 11（34.92）。",
      "**Convex With Guidelines and the Slop Index**: With Guidelines has 44 rows. Gemini 4 Argon and Claude Fable 5.2 both display 98.66. The exact values are 0.9866071428571429 and 0.9866071428571428, and the page lists Argon first because that is the response order. That is a displayed tie, not a clear win. The No Guidelines column was not rewritten; Fable 5.2 is still 95.54% there. The Slop Index recomputed all 58 rows from the live vote (2,494 votes). After inversion GPT-5.6 Sol is still #1 (source 25.88), Haiku 5.5 is #2 (27.73), and GLM-5.3 is #11 (34.92).",
    ),
  },
  {
    date: "11-13",
    kind: "board",
    source: "lmarena.ai",
    text: tx(
      "**WebDev、sudo L7 与 Slop Index**：WebDev 页面日期 11-11，997,838 票。159 个模型 = 158 行正式名次 + 1 行 AutoEval。Fable 5.2 xHigh 仍是正式第 1（1838，1,215 票）。新增 Gemini 4 Hydrogen High 第 10（1704，初步）。Ernie 5.5 Flash Preview 1668 仍是 AutoEval，不进综合分。sudo L7 19 行，Fable 5.2 Adaptive/Max 52.2% 第 1，Sonnet 5.5 50.6% 第 2；MiniMax M3.1 Flash 第 7（18.9%）。Slop Index 58 行按现场投票重算，反转后 GPT-5.6 Sol 第 1（来源 slop 25.9），GLM-5.3 第 2（29.0），Sonnet 5.5 第 5（31.3）。",
      "**WebDev, sudo L7, and the Slop Index**: the WebDev page date is Nov 11, with 997,838 votes. 159 models = 158 official ranks plus 1 AutoEval row. Fable 5.2 xHigh is still official #1 (1838, 1,215 votes). Gemini 4 Hydrogen High is new at #10 (1704, preliminary). Ernie 5.5 Flash Preview at 1668 is still AutoEval and stays out of the composite. sudo L7 has 19 rows. Fable 5.2 Adaptive/Max leads at 52.2%, and Sonnet 5.5 is 2nd at 50.6%. MiniMax M3.1 Flash is #7 (18.9%). The Slop Index recomputed all 58 rows from the live vote. After inversion GPT-5.6 Sol is #1 (source slop 25.9), GLM-5.3 is #2 (29.0), and Sonnet 5.5 is #5 (31.3).",
    ),
  },
  {
    date: "11-12",
    kind: "board",
    source: "lmarena.ai",
    text: tx(
      "**WebDev、Android 长程与 Convex**：WebDev 页面日期仍是 11-10，票数 995,980。158 个模型 = 157 行正式名次 + 1 行 AutoEval。Fable 5.2 xHigh 从 AutoEval 转为正式第 1（1836，994 票），旧行已删除。Opus 5.5 Max 第 2（1814）。当前 AutoEval 是 Ernie 5.5 Flash Preview（1668，无名次、无票数），不进综合分。Android Bench 2.0 长程页面日期 11-11，17 行；Carbon High 第 7（23.3），Haiku 5.5 Max 第 10（20.7），Muse Wonder Max 第 12（13.3）。Sonnet 5.5 Max 仍是 40.0。Convex 两列各 44 行，Fable 5.2 仍是 99.11% 与 95.54%；Carbon 有指南第 10（95.54%）、无指南第 6（86.61%）。",
      "**WebDev, Android long-horizon, and Convex**: the WebDev page date is still Nov 10, with 995,980 votes. 158 models = 157 official ranks plus 1 AutoEval row. Fable 5.2 xHigh moved from AutoEval to official #1 (1836, 994 votes), and the old row was removed. Opus 5.5 Max is #2 (1814). The current AutoEval row is Ernie 5.5 Flash Preview (1668, no rank, no votes) and stays out of the composite. Android Bench 2.0 long-horizon is dated Nov 11 and has 17 rows: Carbon High #7 (23.3), Haiku 5.5 Max #10 (20.7), Muse Wonder Max #12 (13.3). Sonnet 5.5 Max is still 40.0. Each Convex column has 44 rows. Fable 5.2 is still 99.11% and 95.54%. Carbon is #10 with guidelines (95.54%) and #6 without (86.61%).",
    ),
  },
  {
    date: "11-11",
    kind: "board",
    source: "lmarena.ai",
    text: tx(
      "**WebDev 与 Image-to-WebDev**：两张榜页面日期都是 11-10。WebDev 994,531 票、157 个模型 = 156 行正式名次 + 1 行 AutoEval。正式第 1 是 Opus 5.5 Max 1813；Sol Max 与 Fable 5.1 Max 都是 1743，名次仍是第 5 和第 6。Fable 5.2 xHigh 1832 仍是 AutoEval，没有名次和票数，不进综合分。Image-to-WebDev 66 行、210,832 票，Opus Max 1752 第 1；DeepSeek-V4.1-Flash-20261017 Max 新进第 13（1609）。",
      "**WebDev and Image-to-WebDev**: both page dates are Nov 10. WebDev has 994,531 votes and 157 models = 156 official ranks plus 1 AutoEval row. Official #1 is Opus 5.5 Max at 1813. Sol Max and Fable 5.1 Max both score 1743 and stay 5th and 6th. Fable 5.2 xHigh at 1832 is still AutoEval, with no rank and no votes, and it stays out of the composite. Image-to-WebDev has 66 rows and 210,832 votes; Opus Max leads at 1752. DeepSeek-V4.1-Flash-20261017 Max is new at #13 (1609).",
    ),
  },
  {
    date: "11-10",
    kind: "board",
    source: "lmarena.ai / convex.dev",
    text: tx(
      "**WebDev 与 Convex**：WebDev 页面日期仍是 11-08（984,664 票）。156 个模型里 155 行有正式名次，Opus 5.5 Max 仍第 1（1818）。Claude Fable 5.2 xHigh 1832 是 AutoEval，没有名次和票数，不进综合分。Convex 无指南 43 行，Fable 5.2 95.54% 第 1，Astra 89.73% 第 2；有指南 42 行，Fable 5.2 99.11% 第 1，Argon 98.75% 第 2。两列分开，仍只在框架页。",
      "**WebDev and Convex**: the WebDev page date is still Nov 8 (984,664 votes). Of 156 models, 155 have official ranks; Opus 5.5 Max is still #1 (1818). Claude Fable 5.2 xHigh at 1832 is AutoEval, with no rank and no votes, and it stays out of the composite. Convex No Guidelines has 43 rows, Fable 5.2 at 95.54% then Astra at 89.73%. With Guidelines has 42 rows, Fable 5.2 at 99.11% then Argon at 98.75%. The columns stay separate and framework-only.",
    ),
  },
  {
    date: "11-09",
    kind: "board",
    source: "lmarena.ai / developer.android.com",
    text: tx(
      "**三榜同步**：LMArena WebDev 至 11-08（985,908 票、154 行），Opus 5.5 Max 第 1（1818），Sonnet 5.5 xHigh 升至第 2（1773），Carbon High 第 3（1768，初步）。Image-to-WebDev 仍 65 行（208,770 票），Fable 5.1 升至第 3（1724），帕累托页改为 6 个模型并改印单任务成本。Android Bench 2.0 长程 14 行（页面日期 11-04）：新增 GPT 6.1 Terra max 第 4（28.7）、Kimi K3.1 Pro max 第 6（24.0）、Deepseek V4.1 Flash 1017 high 第 9（17.3）。Next.js 未改。",
      "**Three-board sync**: LMArena WebDev to Nov 8 (985,908 votes, 154 rows); Opus 5.5 Max #1 (1818); Sonnet 5.5 xHigh rises to #2 (1773); Carbon High #3 (1768, preliminary). Image-to-WebDev stays 65 rows (208,770 votes); Fable 5.1 rises to #3 (1724); the Pareto page now lists six models and prints cost per task. Android Bench 2.0 long-horizon is 14 rows (page date Nov 4): new GPT 6.1 Terra max #4 (28.7), Kimi K3.1 Pro max #6 (24.0), Deepseek V4.1 Flash 1017 high #9 (17.3). Next.js was not changed.",
    ),
  },
  {
    date: "10-29",
    kind: "board",
    source: "lmarena.ai / eqbench.com",
    text: tx(
      "**两榜同步**：LMArena WebDev 至 10-27（952,039 票、153 行），Opus Max 仍第 1（1810）；新增 **Gemini 4 Carbon（high）** 第 4（1768，初步）。EQ Creative Writing 146 行，Astra 仍第 1（Elo 2176.9）；**Kimi K3.1 Pro** 新进第 2（2172.6）。",
      "**Two-board sync**: LMArena WebDev to Oct 27 (952,039 votes, 153 rows); Opus Max still #1 (1810); new **Gemini 4 Carbon (high)** at #4 (1768, preliminary). EQ Creative Writing 146 rows; Astra still #1 (Elo 2176.9); **Kimi K3.1 Pro** enters at #2 (2172.6).",
    ),
  },
  {
    date: "10-28",
    kind: "board",
    source: "surgehq.ai / lmarena.ai / theslopindex.com / developer.android.com / cognition.com / convex.dev",
    text: tx(
      "**六榜同步**：sudo L7 16 行，Sonnet 5.5 `50.6%` 居首；Kimi K3.1 Pro 与 Qwen 并列第 6。WebDev 至 10-27（950,329 票、152 行），Opus Max 仍第 1；新增 **GPT-6.1 Terra** 第 14。Slop 反转后 **Inkling Small** 第 1（76），Haiku 约第 4（旧「Haiku #1」过时）。Android Bench 2.0 11 行，Sonnet max `40.0%` 居首。FrontierCode 升级 **2.0**（102 行／26 模型；完整 JSON 含 Obsidian 3）。Convex No/With Guidelines 刷新，有指南 Argon ~98.7%。",
      "**Six-board sync**: sudo L7 16 rows, Sonnet 5.5 leads at `50.6%`; Kimi K3.1 Pro ties Qwen at #6. WebDev to Oct 27 (950,329 votes, 152 rows); Opus Max still #1; new **GPT-6.1 Terra** at #14. After Slop inversion **Inkling Small** leads (76); Haiku about #4 (old “Haiku #1” stale). Android Bench 2.0 11 rows, Sonnet max `40.0%` leads. FrontierCode upgraded to **2.0** (102 rows / 26 models; complete JSON includes Obsidian 3). Convex No/With Guidelines refreshed; With Guidelines Argon ~98.7%.",
    ),
  },
  {
    date: "10-26",
    kind: "board",
    source: "lmarena.ai / theslopindex.com / eqbench.com / convex.dev",
    text: tx(
      "**四榜同步**：LMArena WebDev 至 2026-10-22（923,854 票、151 行），新增 Moonshot **Kimi K3.1 Pro（max）** 第 8（`1692`，初步）。Slop Index 扩至 58 行（2,091 票），反转后 **Haiku 5.5** 第 1（100−17=83）。EQ Creative Writing 145 行，Meta **muse-wonder** 第 9（Elo `2007.0`）。Convex With Guidelines 刷新，Claude Opus 5 第 9（`94.64%`）。",
      "**Four-board sync**: LMArena WebDev to 2026-10-22 (923,854 votes, 151 rows); new Moonshot **Kimi K3.1 Pro (max)** at #8 (`1692`, preliminary). Slop Index expands to 58 rows (2,091 votes); after inversion **Haiku 5.5** leads (100−17=83). EQ Creative Writing 145 rows; Meta **muse-wonder** at #9 (Elo `2007.0`). Convex With Guidelines refreshed; Claude Opus 5 at #9 (`94.64%`).",
    ),
  },
  {
    date: "10-20",
    kind: "board",
    source: "lmarena.ai / convex.dev",
    text: tx(
      "**四榜同步**：LMArena WebDev 至 2026-10-19（903,893 票、149 行），Opus 5.5（max）`1807` 居首，新增 Muse Wonder Full（max）第 6（`1726`）。Image-to-WebDev 至 2026-10-19（191,568 票、65 行），Opus 5.5（max）`1753` 居首，DeepSeek-V4.1-Flash-20260910（max）第 13（`1606`）。Convex No / With Guidelines 各 38 个模型，新增 GPT-5.5 第 14（`77.68%`）／第 17（`89.29%`）。",
      "**Four-board sync**: LMArena WebDev to 2026-10-19 (903,893 votes, 149 rows); Opus 5.5 (max) leads at `1807`; new Muse Wonder Full (max) at #6 (`1726`). Image-to-WebDev to 2026-10-19 (191,568 votes, 65 rows); Opus 5.5 (max) leads at `1753`; DeepSeek-V4.1-Flash-20260910 (max) at #13 (`1606`). Convex No / With Guidelines have 38 models each; new GPT-5.5 at #14 (`77.68%`) / #17 (`89.29%`).",
    ),
  },
  {
    date: "10-19",
    kind: "board",
    source: "lmarena.ai / reactbench.com / convex.dev",
    text: tx(
      "**三榜同步**：LMArena WebDev 至 2026-10-19（900,155 票、146 行），Opus 5.5（max）`1806` 居首，新增 DeepSeek-V4.1-Flash-20261017（max）第 12（`1670`）。ReactBench v1.2 重同步（85 配置），Opus 5.5（max）`54.4%` 第 1。Convex 补上 With Guidelines，并刷新 No Guidelines / Web。",
      "**Three-board sync**: LMArena WebDev to 2026-10-19 (900,155 votes, 146 rows); Opus 5.5 (max) leads at `1806`; new DeepSeek-V4.1-Flash-20261017 (max) at #12 (`1670`). ReactBench v1.2 resynced (85 configs) with Opus 5.5 (max) `54.4%` at #1. Convex adds With Guidelines and refreshes No Guidelines / Web.",
    ),
  },
  {
    date: "10-18",
    kind: "pick",
    source: "reactbits.dev",
    text: tx(
      "**React Bits**：按官网重写动效分类一句话说明（免费开源动画 React 组件，可复制源码），并补全仓库与 shadcn 安装示例。",
      "**React Bits**: refreshed the Motion one-liner from the site (free open-source animated React components, copyable source), plus repo and a shadcn install example.",
    ),
  },
  {
    date: "10-14",
    kind: "board",
    source: "lmarena.ai",
    text: tx(
      "**LMArena WebDev**：同步至 2026-10-13 榜（878,407 票、143 行）。Claude Opus 5.5（max）`1811` 仍居首；新增 Meta **muse-wonder-max** 第 15（`1651`）。",
      "**LMArena WebDev**: synced to the 2026-10-13 board (878,407 votes, 143 rows). Claude Opus 5.5 (max) still leads at `1811`; new Meta **muse-wonder-max** at #15 (`1651`).",
    ),
  },
  {
    date: "10-13",
    kind: "board",
    source: "cognition.com/frontiercode",
    text: tx(
      "**FrontierCode 1.1**：Main 集 130 行（全部推理档）。Claude Opus 5.5 `54.6%`。通用榜，挂入 Web 前端 / Android / CLI，权重 0.6。",
      "**FrontierCode 1.1**: 130 Main rows (all reasoning levels). Claude Opus 5.5 `54.6%`. General board on Web frontend / Android / CLI at weight 0.6.",
    ),
  },
  {
    date: "10-12",
    kind: "board",
    source: "eqbench.com",
    text: tx(
      "**写文档和文案**：挂入 EQ-Bench Creative Writing v3，140 行 Elo；权重 0.6（Slop Index 仍 1.0）。综合分榜首 GPT-6 Astra。",
      "**Write docs & copy**: adds EQ-Bench Creative Writing v3, 140 Elo rows; weight 0.6 (Slop Index stays 1.0). Composite lead is GPT-6 Astra.",
    ),
  },
  {
    date: "10-12",
    kind: "pick",
    source: "bestfreefonts.com",
    text: tx(
      "**Best Free Fonts**：字体分类新增精选免费字体目录；强调真正免费，收录常见 SIL Open Font License。",
      "**Best Free Fonts**: added to Type—a curated free-font directory focused on truly free faces, commonly SIL Open Font License.",
    ),
  },
  {
    date: "10-11",
    kind: "board",
    source: "deepswe.datacurve.ai",
    text: tx(
      "**DeepSWE v1.1**：28 行 Best 配置。GPT 6 Astra `74.1%`，Gemini 3.8 Flash `73.8%`，Claude Opus 5 `73.6%`。通用榜，挂入 Web 前端 / Android / CLI。",
      "**DeepSWE v1.1**: 28 Best-config rows. GPT 6 Astra `74.1%`, Gemini 3.8 Flash `73.8%`, Claude Opus 5 `73.6%`. General board on Web frontend / Android / CLI.",
    ),
  },
  {
    date: "10-11",
    kind: "board",
    source: "theslopindex.com",
    text: tx(
      "**写文档和文案**：新增场景，挂 The Slop Index 39 行。来源最渣为 #1；本站反转后 GPT-5.6 Luna 居首（100 − Slop = `74`）。",
      "**Write docs & copy**: new scenario on The Slop Index, 39 rows. Source ranks sloppiest first; after inversion GPT-5.6 Luna leads (100 − Slop = `74`).",
    ),
  },
  {
    date: "10-09",
    kind: "board",
    source: "arena.ai",
    text: tx(
      "**LMArena Image-to-WebDev**：64 个模型，Claude Opus 5.5（max）`1749`。图生网页，不是文字需求的 WebDev。",
      "**LMArena Image-to-WebDev**: 64 models. Claude Opus 5.5 (max) scores `1749`. This is image-to-page, not the text-prompt WebDev board.",
    ),
  },
  {
    date: "10-09",
    kind: "board",
    source: "surgehq.ai",
    text: tx(
      "**sudo L7**：Claude Opus 5.5 与 Claude Sonnet 5.5 均为 `45%`，页面先列 Opus。GPT 6 Astra `32.2%`。",
      "**sudo L7**: Claude Opus 5.5 and Claude Sonnet 5.5 both score `45%`, with Opus listed first. GPT 6 Astra scores `32.2%`.",
    ),
  },
  {
    date: "10-08",
    kind: "board",
    source: "lmarena.ai",
    text: tx(
      "**LMArena WebDev**：Claude Opus 5.5（max）以 `1813` 分居首，领先 GPT-6 Astra `27` 分。",
      "**LMArena WebDev**: Claude Opus 5.5 (max) leads at `1813`, 27 points ahead of GPT-6 Astra.",
    ),
  },
  {
    date: "09-29",
    kind: "board",
    source: "tbench.ai",
    text: tx(
      "**Terminal-Bench 4.0**：GPT-6.1 Sol 以 `58.2%` 并列第 3，成本 `$634.24`。",
      "**Terminal-Bench 4.0**: GPT-6.1 Sol ties for 3rd at `58.2%`, at `$634.24`.",
    ),
  },
  {
    date: "09-29",
    kind: "pick",
    source: "编辑",
    text: tx(
      "全栈组合的模型改为 Terminal-Bench 上的 **GPT-6.1 Sol**：综合成本后性价比最高。",
      "The full-stack set uses **GPT-6.1 Sol** from Terminal-Bench: best once cost is included.",
    ),
  },
  {
    date: "09-22",
    kind: "board",
    source: "tbench.ai",
    text: tx(
      "**Terminal-Bench 4.0**：Claude Opus 5.5 以 `64.8%` 登顶。",
      "**Terminal-Bench 4.0**: Claude Opus 5.5 takes first at `64.8%`.",
    ),
  },
  {
    date: "08-11",
    kind: "board",
    source: "android.com",
    text: tx(
      "**Android Bench**：新增 Claude Opus 5、GPT 5.6 Sol / Luna / Terra、Kimi K3、Qwen3.8 Max 等 8 个模型。",
      "**Android Bench**: adds eight models, including Claude Opus 5, GPT 5.6 Sol / Luna / Terra, Kimi K3, and Qwen3.8 Max.",
    ),
  },
  {
    date: "—",
    kind: "method",
    source: "编辑",
    text: tx(
      "SWE-bench Verified 自 2026 年 2 月起未收录新一代模型，暂不作为主要证据。",
      "SWE-bench Verified has not listed a new model generation since February 2026, so it is not primary evidence.",
    ),
  },
];
