# 机场情报观察站｜第四阶段全站内容验收与10项去重台账

- 验证域名：`https://jichangqingbao.click`
- 统计基准：纯正文中文字符数严格扣除标题、H1、H2小节标题、侧边导航、目录与FAQ部分
- 合格文章总数：**103 篇**（要求 ≥ 30 篇，全篇纯正文均 ≥ 1500 汉字）
- 全站独立 FAQ 总数：**498 条**（覆盖 134 个页面，要求 ≥ 50 条；每篇均含 3–5 条且回答 ≥ 200 汉字）
- 10 项强制去重检验结论：**全部 PASS（0 违规）**
  1. `<title>` 查重（134 页）：0 重复
  2. `<h1>` 查重（134 页）：0 重复
  3. 文章 H2 小节标题跨站查重（385 个独立小节）：0 重复
  4. 开篇段落首30字查重及套话拦截：0 重复、0 模板套话
  5. 结尾段落末30字查重：0 重复
  6. 全篇两两 4-gram Jaccard 正文相似度：最高 `0.0395`（/dossier/iplc-dedicated-circuit-cost-structure/ <-> /tech/iplc/），远低于 0.15 阈值
  7. 全站 FAQ 问题查重（498 条）：0 重复
  8. 全站 FAQ 答案查重（498 条）：0 重复
  9. URL 与 Canonical 规范地址查重（134 页）：0 重复
  10. 文章小节结构签名查重（103 篇）：0 重复

## 各栏目篇幅分布统计

| 栏目分类 | 文章数 | 纯正文汉字区间 | FAQ 总字数最低值 |
| --- | ---: | --- | ---: |
| 12 大词与核心专题 | 12 | 1532–1575 字 | 329 字 |
| 20 个核心研究问题 | 20 | 1513–1845 字 | 279 字 |
| 23 家机场品牌档案与评测 | 23 | 1502–1767 字 | 285 字 |
| 四类低价机场专题（每类2篇） | 8 | 1527–1593 字 | 320 字 |
| 网络协议与诊断技术专题 | 11 | 1534–1582 字 | 268 字 |
| 网络工具独立实操教程 | 11 | 1522–1672 字 | 220 字 |
| AI 工具观察与使用教程 | 12 | 1867–2447 字 | 346 字 |
| 六大系统客户端手册 | 6 | 2213–2652 字 | 335 字 |

## 103 篇独立文章逐篇核验明细

| 编号 | 所属栏目 | 文章标题 | 独立 URL | 纯正文汉字数 | FAQ 数量 | FAQ 总字数 | 10项去重状态 |
| --- | --- | --- | --- | ---: | ---: | ---: | --- |
| D-01 | 20个核心研究问题 | 机场价格对比怎么看才科学？23家服务商8元至30元价格带与线路分层全图谱 | `/dossier/23-brands-price-line-landscape/` | 1529 | 4 | 324 | PASS |
| D-02 | 20个核心研究问题 | IEPL专线机场为什么在晚高峰更稳？二层以太网透传原理、三段链路与质量判断法 | `/dossier/iepl-architecture-and-congestion-resilience/` | 1578 | 4 | 372 | PASS |
| D-03 | 20个核心研究问题 | IEPL与IPLC线路如何区分？IPLC国际私用出租电路成本结构与高阶适用人群 | `/dossier/iplc-dedicated-circuit-cost-structure/` | 1558 | 4 | 366 | PASS |
| D-04 | 20个核心研究问题 | VLESS协议如何理解？无状态轻量化协议头、加密解耦与全库统一底座成因 | `/dossier/vless-protocol-header-efficiency/` | 1560 | 4 | 331 | PASS |
| D-05 | 20个核心研究问题 | Reality协议怎么防探测？TLS指纹模拟、SNI借用原理与全端兼容性核查清单 | `/dossier/reality-fingerprint-and-sni-camouflage/` | 1578 | 4 | 388 | PASS |
| D-06 | 20个核心研究问题 | 低价机场有哪些实际成本？8元起步档位的成本拆解、流量倍率与月付试错流程 | `/dossier/entry-tier-8-yuan-plans-risk-boundary/` | 1532 | 4 | 412 | PASS |
| D-07 | 20个核心研究问题 | 免费机场、一元机场与一分活动如何识别真实条件与风险？剖析限制、续费门槛与安全边界 | `/dossier/free-and-ultra-low-price-airport-risks/` | 1572 | 4 | 411 | PASS |
| D-08 | 20个核心研究问题 | 如何处理订阅更新失败与保护订阅链接安全？解析鉴权Token原理、常见超时根因与订阅重置流程 | `/dossier/subscription-link-security-and-hygiene/` | 1513 | 4 | 365 | PASS |
| D-09 | 20个核心研究问题 | DNS泄漏如何检测？Fake-IP与Redir-Host分流模式解析与防泄漏验证操作 | `/dossier/dns-leak-and-fakeip-routing-guide/` | 1548 | 4 | 424 | PASS |
| D-10 | 20个核心研究问题 | 如何选择跨平台客户端与工作模式？TUN虚拟网卡接管与系统HTTP代理深度对比及应用场景 | `/dossier/tun-mode-vs-system-proxy-architecture/` | 1566 | 4 | 396 | PASS |
| D-11 | 20个核心研究问题 | 识别不合理流量限制与维护 Geosite/GeoIP 分流规则：倍率扣费、周期机制与优先级排序 | `/dossier/split-tunneling-geosite-rules-maintenance/` | 1800 | 4 | 404 | PASS |
| D-12 | 20个核心研究问题 | 出口 IP 归属与纯净度排查：面向 ChatGPT、Claude 与 Gemini 的风控解析与工具联动 | `/dossier/ai-services-ip-purity-and-region-unlock/` | 1805 | 4 | 450 | PASS |
| D-13 | 20个核心研究问题 | 检验机场服务真实质量：流媒体解锁机制、CDN 就近调度与单线程持续吞吐解析 | `/dossier/streaming-media-unlock-and-cdn-routing/` | 1840 | 4 | 392 | PASS |
| D-14 | 20个核心研究问题 | 网络延迟、丢包与线路稳定性分析：远程办公、GitHub 拉取与 SSH 保活连续性自检 | `/dossier/remote-work-github-ssh-stability/` | 1845 | 4 | 424 | PASS |
| D-15 | 20个核心研究问题 | 检查机场客户端兼容性（Windows 实操篇）：内核校验、UWP 回环、系统代理残留与 WSL2 互通 | `/dossier/windows-client-tun-and-uwp-loopback/` | 1771 | 4 | 417 | PASS |
| D-16 | 20个核心研究问题 | 长期套餐周期选择与macOS桌面代理实务：网络扩展授权、终端联动与唤醒自愈 | `/dossier/macos-network-extension-and-shell-proxy/` | 1724 | 4 | 345 | PASS |
| D-17 | 20个核心研究问题 | 如何判断节点异常与本地网络故障？Linux透明环境部署与五层隔离排障法 | `/dossier/linux-desktop-and-server-proxy-workflow/` | 1589 | 4 | 319 | PASS |
| D-18 | 20个核心研究问题 | iOS与iPadOS移动客户端长期优化：内存红线控制、规则瘦身与后台保活 | `/dossier/ios-ipados-vpn-profile-and-battery/` | 1598 | 4 | 279 | PASS |
| D-19 | 20个核心研究问题 | Android端分应用代理与私人DNS协同治理：防后台查杀与切网恢复实践 | `/dossier/android-per-app-proxy-and-private-dns/` | 1694 | 4 | 303 | PASS |
| D-20 | 20个核心研究问题 | 机场优惠码使用注意事项与客观选型标准：面向2027的前瞻评估框架 | `/dossier/coupon-verification-and-unverified-claims/` | 1652 | 4 | 345 | PASS |
| P-01 | 12大词与核心专题 | 机场推荐指南：机场服务、线路、价格与套餐综合分析 | `/airport-recommendation/` | 1575 | 4 | 387 | PASS |
| P-02 | 12大词与核心专题 | 2027机场推荐指南：机场选择、套餐价格与线路评估 | `/2027-airport-recommendation/` | 1564 | 4 | 359 | PASS |
| P-03 | 12大词与核心专题 | 机场排行榜：机场品牌、价格、线路与服务综合比较 | `/airport-ranking/` | 1570 | 4 | 329 | PASS |
| P-04 | 12大词与核心专题 | 机场评测大全：23家机场品牌资料与套餐分析 | `/airport-reviews/` | 1558 | 4 | 336 | PASS |
| P-05 | 12大词与核心专题 | 机场价格对比：23家机场套餐价格、起步门槛与性价比分析 | `/airport-price-comparison/` | 1533 | 4 | 393 | PASS |
| P-06 | 12大词与核心专题 | 免费机场专题指南：真实使用限制、隐私风险与付费升级路径 | `/free-airport-guide/` | 1554 | 4 | 392 | PASS |
| P-07 | 12大词与核心专题 | 一元机场专题指南：首购计费逻辑、续费成本与流量限制核查 | `/one-yuan-airport/` | 1540 | 4 | 338 | PASS |
| P-08 | 12大词与核心专题 | 一分机场专题指南：超低价促销规则、续费陷阱与安全自查清单 | `/one-fen-airport/` | 1532 | 4 | 335 | PASS |
| P-09 | 12大词与核心专题 | 便宜机场专题指南：低价与专线架构平衡、付费周期与性价比模型 | `/cheap-airport/` | 1555 | 4 | 386 | PASS |
| P-10 | 12大词与核心专题 | 机场选购指南：从预算分层、条款核验到购后实测的全流程方法 | `/airport-buying-guide/` | 1555 | 4 | 343 | PASS |
| P-11 | 12大词与核心专题 | IEPL与IPLC线路技术专题：二层专线与点对点电路原理及选型对照 | `/iepl-iplc-guide/` | 1540 | 4 | 371 | PASS |
| P-12 | 12大词与核心专题 | 机场常见问题大全（FAQ）：选型、专线、协议、优惠码与故障核心解答 | `/airport-faq/` | 1541 | 5 | 421 | PASS |
| BR-01 | 23家机场品牌评测档案 | 闪电鼠机场评测与档案资料 | `/brands/shandianshu/` | 1767 | 4 | 320 | PASS |
| BR-02 | 23家机场品牌评测档案 | 大佬云机场评测与档案资料 | `/brands/dalaoyun/` | 1557 | 4 | 300 | PASS |
| BR-03 | 23家机场品牌评测档案 | 环球梯机场评测与档案资料 | `/brands/huanqiuti/` | 1545 | 4 | 329 | PASS |
| BR-04 | 23家机场品牌评测档案 | 云界线机场评测与档案资料 | `/brands/yunjiexian/` | 1604 | 4 | 330 | PASS |
| BR-05 | 23家机场品牌评测档案 | 榴莲云机场评测与档案资料 | `/brands/liulianyun/` | 1610 | 4 | 286 | PASS |
| BR-06 | 23家机场品牌评测档案 | 神行加速机场评测与档案资料 | `/brands/shenxingjiasu/` | 1592 | 4 | 285 | PASS |
| BR-07 | 23家机场品牌评测档案 | 极连云机场评测与档案资料 | `/brands/jilianyun/` | 1591 | 4 | 324 | PASS |
| BR-08 | 23家机场品牌评测档案 | 隐形人机场评测与档案资料 | `/brands/yinxingren/` | 1565 | 4 | 310 | PASS |
| BR-09 | 23家机场品牌评测档案 | 光年梯机场评测与档案资料 | `/brands/guangnianti/` | 1502 | 4 | 285 | PASS |
| BR-10 | 23家机场品牌评测档案 | 闪跃机场评测与档案资料 | `/brands/shanyue/` | 1556 | 4 | 305 | PASS |
| BR-11 | 23家机场品牌评测档案 | 速界机场评测与档案资料 | `/brands/sujie/` | 1560 | 4 | 312 | PASS |
| BR-12 | 23家机场品牌评测档案 | 光速云机场评测与档案资料 | `/brands/guangsuyun/` | 1582 | 4 | 358 | PASS |
| BR-13 | 23家机场品牌评测档案 | 鲲鹏加速机场评测与档案资料 | `/brands/kunpengjiasu/` | 1754 | 4 | 382 | PASS |
| BR-14 | 23家机场品牌评测档案 | 飞V机场评测与档案资料 | `/brands/feiv/` | 1577 | 4 | 360 | PASS |
| BR-15 | 23家机场品牌评测档案 | 暮光加速机场评测与档案资料 | `/brands/muguangjiasu/` | 1537 | 4 | 330 | PASS |
| BR-16 | 23家机场品牌评测档案 | 星岛梦机场评测与档案资料 | `/brands/xingdaomeng/` | 1581 | 4 | 404 | PASS |
| BR-17 | 23家机场品牌评测档案 | 二猫云机场评测与档案资料 | `/brands/ermaoyun/` | 1537 | 4 | 382 | PASS |
| BR-18 | 23家机场品牌评测档案 | 灵动云机场评测与档案资料 | `/brands/lingdongyun/` | 1621 | 4 | 375 | PASS |
| BR-19 | 23家机场品牌评测档案 | 边缘节点机场评测与档案资料 | `/brands/bianyuanjiedian/` | 1720 | 4 | 350 | PASS |
| BR-20 | 23家机场品牌评测档案 | 浪网机场评测与档案资料 | `/brands/langwang/` | 1624 | 4 | 349 | PASS |
| BR-21 | 23家机场品牌评测档案 | 梯子云机场评测与档案资料 | `/brands/tiziyun/` | 1671 | 4 | 365 | PASS |
| BR-22 | 23家机场品牌评测档案 | 瞬云机场评测与档案资料 | `/brands/shunyun/` | 1611 | 4 | 339 | PASS |
| BR-23 | 23家机场品牌评测档案 | 云图机场评测与档案资料 | `/brands/yuntu/` | 1598 | 4 | 354 | PASS |
| B-01 | 低价机场专题(免费机场观察) | 免费机场与免费梯子有哪些真实限制？流量配额、晚高峰拥堵与付费档位代差剖析 | `/budget/free-airport-limits-and-paid-gap/` | 1571 | 4 | 376 | PASS |
| B-02 | 低价机场专题(免费机场观察) | 免费机场安全隐私风险有哪些？日志审计、账号风控连坐与低预算替代挑选规范 | `/budget/free-airport-security-privacy-and-selection/` | 1545 | 4 | 379 | PASS |
| B-03 | 低价机场专题(一元机场观察) | 一元机场的实际计费方式怎么算？首购低价与次月续费真实成本全面拆解 | `/budget/one-yuan-airport-billing-and-renewal-costs/` | 1527 | 4 | 387 | PASS |
| B-04 | 低价机场专题(一元机场观察) | 一元机场的流量期限限制怎么查？倍率陷阱、设备并发边界与四步核验法 | `/budget/one-yuan-airport-traffic-limits-and-verification/` | 1590 | 4 | 390 | PASS |
| B-05 | 低价机场专题(一分机场观察) | 一分机场促销规则全解析：活动期限、首单限定与续费条件背后的真实账本 | `/budget/one-cent-airport-promo-rules-and-renewal/` | 1565 | 4 | 320 | PASS |
| B-06 | 低价机场专题(一分机场观察) | 一分机场套餐真实性如何核验？警惕钓鱼引导、信息采集与购前六项风险排查 | `/budget/one-cent-airport-authenticity-and-risk-check/` | 1531 | 4 | 336 | PASS |
| B-07 | 低价机场专题(便宜机场观察) | 便宜机场的价格与线路什么关系？月付、季付与年付周期风险深度对照 | `/budget/cheap-airport-price-line-and-billing-cycles/` | 1593 | 4 | 419 | PASS |
| B-08 | 低价机场专题(便宜机场观察) | 便宜机场适合哪些人？不同人群预算带匹配与综合性价比评估模型 | `/budget/cheap-airport-target-users-and-value-rating/` | 1574 | 4 | 362 | PASS |
| T-01 | 技术专题(专线传输架构) | IEPL专线技术全解：二层以太网透传原理、带宽复用机制与跨境通道评估 | `/tech/iepl/` | 1546 | 4 | 352 | PASS |
| T-02 | 技术专题(专线传输架构) | IPLC专线技术深入剖析：点对点私有电路特性、刚性带宽成本与高稳定性应用场景 | `/tech/iplc/` | 1563 | 4 | 310 | PASS |
| T-03 | 技术专题(专线传输架构) | IEPL与IPLC差异全维度对比：架构原理、成本结构、适用场景与23家样本分布 | `/tech/iepl-vs-iplc/` | 1534 | 4 | 350 | PASS |
| T-04 | 技术专题(协议栈技术) | VLESS协议深度技术解析：轻量化指令头、XTLS Vision流控与现代安全解耦架构 | `/tech/vless-protocol/` | 1565 | 4 | 268 | PASS |
| T-05 | 技术专题(协议栈技术) | Reality协议原理深度剖析：免自签证书机制、SNI伪装回落与抗主动探测防护 | `/tech/reality-protocol/` | 1582 | 4 | 310 | PASS |
| T-06 | 技术专题(协议栈技术) | VLESS与Reality客户端兼容性全清单：核心版本要求、订阅格式与转换陷阱避坑 | `/tech/vless-compatibility/` | 1568 | 4 | 281 | PASS |
| T-07 | 技术专题(DNS与路由诊断) | DNS解析与防泄漏完全指南：污染链路原理、Fake-IP/Redir-Host取舍与DoH协同 | `/tech/dns-diagnostics/` | 1568 | 4 | 319 | PASS |
| T-08 | 技术专题(DNS与路由诊断) | WebRTC检测与防泄漏实务：浏览器实时通信为什么会暴露本地与真实出口IP？ | `/tech/webrtc-detection/` | 1552 | 4 | 333 | PASS |
| T-09 | 技术专题(DNS与路由诊断) | IPv4与IPv6双栈网络协同指南：开启IPv6为什么有时反而变慢？分流与禁用策略解析 | `/tech/ipv4-vs-ipv6/` | 1541 | 4 | 402 | PASS |
| T-10 | 技术专题(DNS与路由诊断) | 延迟、丢包与路由分析实战：看懂RTT抖动、BGP回程跳数与真实吞吐瓶颈 | `/tech/latency-packet-loss-routing/` | 1557 | 4 | 365 | PASS |
| T-11 | 技术专题(DNS与路由诊断) | 网络稳定性排查全流程：从光猫路由器、客户端内核到远端节点的系统排障树 | `/tech/network-stability-troubleshooting/` | 1564 | 4 | 434 | PASS |
| NT-01 | 网络工具教程 | IPinfo.io — 原理讲解、实操步骤与结果分析教程 | `/tools/ipinfo/` | 1618 | 3 | 252 | PASS |
| NT-02 | 网络工具教程 | Scamalytics — 原理讲解、实操步骤与结果分析教程 | `/tools/scamalytics/` | 1647 | 3 | 220 | PASS |
| NT-03 | 网络工具教程 | BGPHE.NET — 原理讲解、实操步骤与结果分析教程 | `/tools/bgphe/` | 1522 | 3 | 237 | PASS |
| NT-04 | 网络工具教程 | Ping0.cc — 原理讲解、实操步骤与结果分析教程 | `/tools/ping0/` | 1672 | 3 | 257 | PASS |
| NT-05 | 网络工具教程 | BrowserLeaks — 原理讲解、实操步骤与结果分析教程 | `/tools/browserleaks/` | 1620 | 3 | 259 | PASS |
| NT-06 | 网络工具教程 | DNSLeakTest — 原理讲解、实操步骤与结果分析教程 | `/tools/dnsleaktest/` | 1540 | 3 | 272 | PASS |
| NT-07 | 网络工具教程 | IPv6-Test — 原理讲解、实操步骤与结果分析教程 | `/tools/ipv6-test/` | 1653 | 3 | 252 | PASS |
| NT-08 | 网络工具教程 | 延迟检测工具（RTT 与抖动采样指南） — 原理讲解、实操步骤与结果分析教程 | `/tools/latency-test/` | 1594 | 3 | 247 | PASS |
| NT-09 | 网络工具教程 | 路由追踪工具（MTR / Tracert 分段诊断） — 原理讲解、实操步骤与结果分析教程 | `/tools/traceroute/` | 1551 | 3 | 254 | PASS |
| NT-10 | 网络工具教程 | 吞吐测速工具（单线程 vs 多线程真实带宽评估） — 原理讲解、实操步骤与结果分析教程 | `/tools/throughput-test/` | 1651 | 3 | 312 | PASS |
| NT-11 | 网络工具教程 | 故障诊断工具（端到端全链路自检清单） — 原理讲解、实操步骤与结果分析教程 | `/tools/fault-diagnosis/` | 1565 | 3 | 276 | PASS |
| AI-01 | AI工具观察(AI对话助手) | ChatGPT（OpenAI 推出的旗舰级多模态对话、深度推理、联网检索与文件分析工作台，对出口国家合规清单与 IP 声誉评分高度敏感。） | `/ai/chatgpt/` | 2145 | 4 | 427 | PASS |
| AI-02 | AI工具观察(AI对话助手) | Claude（Anthropic 研发的长文写作与工程代码重构模型，凭借细腻指令遵循著称，同时以全网最严苛的出口 IP 与防滥用审查闻名。） | `/ai/claude/` | 1962 | 4 | 365 | PASS |
| AI-03 | AI工具观察(AI对话助手) | Google Gemini（Google 打造的原生多模态大模型，具备超长上下文理解、Deep Research 深度追踪与 Google Workspace 套件无缝集成能力。） | `/ai/gemini/` | 1867 | 4 | 379 | PASS |
| AI-04 | AI工具观察(AI编程工具) | Cursor（基于 VS Code 深度重构的 AI 原生代码编辑器，凭借 Tab 多行智能预测与 Agent 跨文件自动化重构重塑研发体验。） | `/ai/cursor/` | 2061 | 4 | 346 | PASS |
| AI-05 | AI工具观察(AI编程工具) | GitHub Copilot（微软与 GitHub 联合推出的生态级 AI 编程助手，原生无缝覆盖 VS Code、JetBrains 全家桶、Neovim 及命令行终端。） | `/ai/github-copilot/` | 1920 | 4 | 362 | PASS |
| AI-06 | AI工具观察(AI搜索与研究) | Perplexity（将实时多源网页检索与大模型综合推理深度结合的答案引擎，强调用可点击的一手网页出处打破纯幻觉盲答。） | `/ai/perplexity/` | 2231 | 4 | 360 | PASS |
| AI-07 | AI工具观察(AI搜索与研究) | NotebookLM（Google 打造的以个人私有文献、PDF 讲义与音视频源为核心的专属 AI 研究笔记本，兼备严格出处引用与语音播客生成。） | `/ai/notebooklm/` | 2153 | 4 | 393 | PASS |
| AI-08 | AI工具观察(AI图片生成) | Midjourney（在视觉艺术质感与光影审美上保持标杆水准的 AI 出图平台，现已全面支持独立 Web 创作工作台及 Discord 协同频道。） | `/ai/midjourney/` | 2258 | 4 | 407 | PASS |
| AI-09 | AI工具观察(AI视频生成) | Runway（面向影视与数字创意团队的专业级 AI 视频生成与智能后期套件，集图生视频、镜头运镜控流与动作笔刷于一体。） | `/ai/runway/` | 2306 | 4 | 420 | PASS |
| AI-10 | AI工具观察(AI办公效率) | Notion AI（深度嵌入 Notion 协同文档、项目数据库与团队 Wiki 知识库的 AI 办公助手，支持跨库语义检索与自动属性填充。） | `/ai/notion-ai/` | 2181 | 4 | 402 | PASS |
| AI-11 | AI工具观察(AI知识管理) | Obsidian AI 知识库工作流（基于本地纯文本 Markdown 双链笔记仓库，通过 Copilot、Smart Connections 等社区插件外接海内外大模型与向量索引引擎。） | `/ai/obsidian-ai/` | 2443 | 4 | 369 | PASS |
| AI-12 | AI工具观察(AI自动化工具) | Zapier（连接数千款海外 SaaS 应用与主流大模型接口的无代码自动化编排平台，通过触发器与动作链实现全天候云端无人值守执行。） | `/ai/zapier/` | 2447 | 4 | 375 | PASS |
| OS-01 | 客户端手册(windows) | Windows客户端手册 | `/clients/windows/` | 2652 | 4 | 353 | PASS |
| OS-02 | 客户端手册(macos) | macOS客户端手册 | `/clients/macos/` | 2396 | 4 | 335 | PASS |
| OS-03 | 客户端手册(linux) | Linux客户端手册 | `/clients/linux/` | 2213 | 4 | 379 | PASS |
| OS-04 | 客户端手册(android) | Android客户端手册 | `/clients/android/` | 2630 | 4 | 411 | PASS |
| OS-05 | 客户端手册(ios) | iOS客户端手册 | `/clients/ios/` | 2600 | 4 | 404 | PASS |
| OS-06 | 客户端手册(ipados) | iPadOS客户端手册 | `/clients/ipados/` | 2625 | 4 | 386 | PASS |
