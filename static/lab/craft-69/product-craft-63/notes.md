# 63 个让产品更好用的词汇（@chenchengpro × @poteto 完整学习笔记）

> 来源：[chenchengpro 原推](https://x.com/chenchengpro/status/2128692083011789077)（引述 [lauren @poteto](https://x.com/poteto/status/2128224903812006072)）
> 交互动画版请直接打开 [index.html](./index.html)（支持 `⌘K` 全局中英文搜索 63 词，共拆为 8 个独立章节页）。

---

## 01 · 响应速度与感知快感（Responsiveness and perceived speed）
对应交互页：[01-responsiveness.html](./01-responsiveness.html)

1. **perceived latency（感知延迟）**：用户主观感受的快慢，而非绝对 RT；靠即时按压反馈、骨架屏、流式渲染与预取大幅压缩等待焦虑。
2. **response time limits（响应时间三阈值）**：Nielsen 三红线——≤0.1s 瞬时操纵感、≤1.0s 不打断思维、>10s 失焦必须给确定进度条与取消。
3. **Doherty threshold（多尔蒂阈值）**：系统响应 < 400ms 时人机进入心流共振，生产率跃升。
4. **optimistic UI（乐观 UI）**：0ms 立刻更新界面，后台异步同步，仅在极少数失败时精准回滚并提示。
5. **skeleton screen（骨架屏）**：与真实内容 1:1 尺寸匹配的占位轮廓，降焦虑且防 CLS 跳动。
6. **stale-while-revalidate（SWR 过期先用・后台刷新）**：0ms 渲染上次缓存，后台静默拉新后平滑合并。
7. **prefetch on intent（意图预取）**：利用 hover / pointerdown / 进入视口到真正点击前的 150–400ms 空档提前拉取数据与代码包。
8. **animate the result, not the wait（动画化结果而非等待）**：克制加载转圈，把动效预算花在结果到达后的轻盈入场。

---

## 02 · 动效与物理手感（Motion）
对应交互页：[02-motion.html](./02-motion.html)

9. **frequency-gated motion（频次门控动效）**：动效时长与操作频率成反比——低频里程碑可以优雅，高频切换必须近乎零耗时。
10. **ease-out vs ease-in（缓出 vs 缓入）**：入场一律用 `ease-out`（快起慢停显跟手），退场用更短的 `ease-in`。
11. **interruptible animation（可打断动画）**：用弹簧物理保留速度，动画播一半时用户反手操作立刻平滑折返，绝不锁死输入。
12. **spatial continuity / transform-origin（空间连续性与变换原点）**：弹窗/菜单从触发按钮位置生长并缩回原点，维持大脑空间坐标。
13. **rubber-banding（橡皮筋阻尼回弹）**：滚动/拖拽越界时施加非线性递增阻力，松手弹回，温柔传达边界。
14. **reduced motion（减少动态效果）**：遵守 `prefers-reduced-motion: reduce`，把大位移/缩放替换为原地轻柔淡入淡出。
15. **hitstop / juice（顿帧与交互果汁感）**：在关键里程碑动作叠加按压微顿、弹簧回弹、触觉震动与轻量粒子反馈。

---

## 03 · 信息架构与导航（Information and navigation）
对应交互页：[03-information-nav.html](./03-information-nav.html)

16. **progressive disclosure（渐进式披露）**：首屏只展示 80% 场景必需的 20% 选项，低频参数按需展开。
17. **information scent（信息气味）**：用清晰关键词、面包屑与副标题让用户点击前就准确预判去处。
18. **affordance / signifier（可供性与意符）**：能做什么（可供性）必须配有肉眼可见的视觉线索（意符，如抓手点 `⋮⋮`、按钮轮廓）。
19. **recognition over recall（识别优于回忆）**：尽量让用户从可见选项/最近记录/预览中认出来，别逼用户背代码或参数名。
20. **Hick's law（希克定律）**：决策耗时随选项数对数增长——分组、精选默认项、分步引导。
21. **Fitts's law（菲茨定律）**：指向耗时与距离成正比、与尺寸成反比——高频动作做大放近（拇指区/屏幕边角），危险动作放远。
22. **Jakob's law（雅各布定律）**：用户把 99% 时间花在别的产品上，基础布局与快捷键应顺应通用惯例。
23. **mental model（心智模型）**：界面概念应贴合用户脑中的真实世界模型，而非直接翻译后端数据库表结构。
24. **empty state（空状态设计）**：0 数据页不是“暂无数据”，而是解释价值、提供主创建 CTA 与示例模板的黄金启动位。
25. **keyboard-first / command palette（键盘优先与命令面板）**：让高手双手不离键盘，`⌘K` 一键模糊直达任意功能。

---

## 04 · 容错性与用户信任（Error tolerance and trust）
对应交互页：[04-error-trust.html](./04-error-trust.html)

26. **undo over confirm（撤销优于确认弹窗）**：常规操作直接生效 + 醒目 Undo 撤销条，比人人盲点的确认框更快更安全。
27. **poka-yoke（防呆设计）**：从结构上杜绝低级误操作（日期互斥约束、手输仓库名解锁删库）。
28. **error prevention / recovery（防错与优雅恢复）**：绝不清空已填表单，说清错因并提供一键修正/重试出口。
29. **complete state coverage（全状态覆盖）**：每个组件必须覆盖 Ideal / Empty / Loading / Partial / Error / Overflow 六态。
30. **graceful degradation（优雅降级）**：边缘模块出错套独立错误边界与缓存兜底，死保核心链路。
31. **idempotency（幂等性）**：写请求携带 `Idempotency-Key`，让弱网自动重试与手抖连点绝不产生重复副作用。
32. **autosave / no lost work（自动保存与永不丢稿）**：长表单/编辑器防抖落本地草稿，崩溃刷新后 100% 恢复。
33. **local-first（本地优先架构）**：本地库为主、云端后台同步，离线照样 0ms 流畅工作。

---

## 05 · 视觉一致性与稳定性（Visual consistency and stability）
对应交互页：[05-visual-stability.html](./05-visual-stability.html)

34. **layout shift (CLS)（布局偏移）**：异步图片/横幅提前预留 `aspect-ratio` 或最小高度，防止点击瞬间按钮移位酿成误触。
35. **stable identity（稳定标识 Key）**：动态列表绑定唯一业务 ID 而非数组下标，防状态串行与动效错乱。
36. **visual hierarchy（视觉层级）**：通过字号、字重、灰度对比和留白建立清晰的「1→2→3」扫读顺序。
37. **design tokens（设计令牌）**：用语义变量（而非散落色值）统一管理颜色、圆角、间距与多端主题。
38. **optical alignment（视觉对齐）**：对三角形播放键等不对称图形按视觉重心微调 1–4px，胜过纯几何居中。
39. **concentric radius（同心圆角）**：嵌套圆角严格遵守 `内圆角 = 外圆角 - 内边距`，角落缝隙处处等宽。
40. **tabular numerals（等宽数字）**：计时器/指标/价格表格必加 `tabular-nums` / `.monospacedDigit()`，消灭左右抖动。
41. **information density（信息密度）**：按产品定位调校密度——专业高频工作台需要克制、整齐、高信噪比的高密度。

---

## 06 · 界面文案与微文案（Copy）
对应交互页：[06-copy.html](./06-copy.html)

42. **microcopy（微文案）**：按钮下方 5–12 字精准拆掉用户对扣费、隐私和不可逆性的心理顾虑。
43. **verb-first labels（动词前置标签）**：弹窗按钮写「丢弃草稿」「继续编辑」，永远消灭模棱两可的「确定 / 取消」。
44. **one verb per action（一动一词）**：全产品统一动词字典，绝不混用“移除 / 删除 / 清理”。
45. **let the layout explain（用布局自解释）**：能用缩略图、空间分组和实时预览说清的，绝不写三行帮助文字。
46. **front-loading（核心信息前置）**：顺应 F 型扫读，把状态与动作关键词顶到最左边 3–4 个字。

---

## 07 · 产品判断与打磨（Product judgment）
对应交互页：[07-product-judgment.html](./07-product-judgment.html)

47. **job to be done（待办任务 JTBD）**：卖的不是 6mm 电钻参数，而是帮用户把画稳稳挂上墙的结果。
48. **time to value / aha moment（首次价值时间与顿悟时刻）**：极力压缩从打开到第一次感受到核心魔法的时间，延后注册墙。
49. **pit of success（成功之坑）**：让最省力、最直觉的默认用法自然落入正确且安全的结果。
50. **sensible defaults（明智默认值）**：90% 用户不改默认设置，能自动探测与预填最佳实践的绝不拷问用户。
51. **escape hatch（逃生舱 / 专家出口）**：高封装体验旁留一个直通底层的 Raw SQL / JSON / CLI 出口。
52. **low floor, high ceiling（低门槛，高上限）**：新手 5 分钟出成果，专家 5 年挖不穿上限。
53. **paper cuts（微小割手体验）**：单看 P3、叠加致命的细小毛刺，定期专场成批消灭。
54. **friction log（摩擦日志）**：以新人视角走完整流程，实时记下每一次愣住、皱眉与多余点击。
55. **Kano model (delighter)（卡诺模型与惊喜点）**：守住必备型、打磨期望型、点缀惊喜型，并意识到惊喜会随时间沉降为必备。
56. **peak-end rule（峰终定律）**：用户记忆由最强情绪峰值与结尾体验决定，重点打磨任务收尾一刻。
57. **dogfooding（吃自己的狗粮）**：团队每天用自己产品干真实工作，把痛点闭环从 30 天缩成 2 小时。

---

## 08 · Bonus：渗透进 UI 的系统底层词汇（System words that leak into the UI）
对应交互页：[08-system-ui.html](./08-system-ui.html)

58. **race condition / last-write-wins（竞态与最后写入胜出）**：慢请求后到反覆盖快请求，用 `AbortController` 或递增请求序号防护。
59. **debounce / throttle（防抖与节流）**：搜索/自动保存用防抖（停手发最后一次），滚动/缩放用节流（固定间隔稳态放行）。
60. **tail latency (p99)（尾延迟 P99）**：单页并发 $N$ 个接口时踩中 P99 的概率是 $1 - 0.99^N$，拆分瀑布与局部渲染防单慢接口拖死整屏。
61. **cold start（冷启动）**：首次启动/容器拉起的慢热冲击恰是第一印象，靠瘦身、懒加载与热池预热化解。
62. **backpressure（背压）**：高速流（如 WebSocket 日志）涌入时必须限流、有界缓冲与按帧（rAF）合批，防队列爆内存与主线程卡死。
63. **eventual consistency（最终一致性）**：主从复制延迟会让用户改完刷新看到旧值，需在 UI 层叠加 Read-Your-Writes 或本地乐观缓存兜底。
