import { GOVERNANCE_PAGES } from './content/governance-pages.mjs';

export const PAGES = [
  {
    path: '/brands/',
    badge: 'DATABASE // 23 BRANDS',
    title: '机场品牌档案（23家机场大全与规格核查库）',
    metaTitle: '23家机场品牌档案与机场大全（规格、起步价与协议库） | 机场情报观察站',
    metaDescription: '统一数据源驱动的23家机场大全与品牌档案库，覆盖IEPL/IPLC线路、8元至30元起步价格带、VLESS协议支持与优惠码状态筛选，客观标明待核实字段。',
    lead: '全站23家机场代理的统一结构化档案库。所有起步价格、线路标注、VLESS 协议支持及公开优惠码均直接同步自核心受控数据层，缺失信息统一如实标注为「未提供」或「待核实」。',
    widget: 'brand-directory',
    showShandianshuCta: true,
    sections: [
      {
        id: 'catalog-methodology',
        heading: '档案收录、排序稳定性与字段透明度准则',
        paragraphs: [
          '本机场大全与机场导航目录以统一规格卡片呈现23家建档服务商（含闪电鼠、大佬云、环球梯、云界线、榴莲云、神行加速、极连云以及第8至第23位档案条目）。列表保持稳定展示序列，绝不会在每次刷新页面时随机变位或诱导误判。',
          '为避免常见营销宣传误导选型，对于各服务商未在公开摘要披露的具体节点国家总数、晚高峰实测吞吐 Mbps、流量倍率细则及售后退款条约，本站均在详情档案中显式标注为「未验证 / 待核实」，提醒读者在官网完成核查后再按单月周期检验。'
        ]
      }
    ],
    faqs: [
      {
        q: '机场品牌档案列表中的顺序是否代表已经完成全国测速排名？',
        a: '不代表。列表序列是观察站依据合作披露、入门代表性与档案维护状态建立的稳定目录秩序，并非基于跨地区物理跑分得出的性能排名，购前仍建议结合自身宽带运营商条件做单月实测。'
      },
      {
        q: '为什么23家档案中全部都标注了支持 VLESS 协议？',
        a: '在当前建档周期内，所收录的23家服务商已全面支持轻量高效的 VLESS 传输协议，用户只需安装主流开源客户端（如 Clash Verge Rev、v2rayN、sing-box 或 Shadowrocket）即可统一导入切换。'
      },
      {
        q: '遇到详情中标注“未提供优惠码”或“线路未提供”的品牌该如何处理？',
        a: '如实标注说明上游档案源暂未提供该字段（例如边缘节点线路标为未提供，光年梯、光速云等7家未提供优惠码）。建议进入对应品牌详情页查看注意事项，并通过站内服务端直达按钮前往官网套餐页核实实时条款。'
      }
    ],
    relatedDossiers: ['23-brands-price-line-landscape', 'coupon-verification-and-unverified-claims', 'vless-protocol-header-efficiency'],
    relatedTopics: [
      { title: '机场综合排行', path: '/rankings/', desc: '查看透明维度的客观对照榜单' },
      { title: '品牌优惠码整理', path: '/coupons/', desc: '汇总23家公开优惠码与核验方法' },
      { title: '分场景选型指南', path: '/scenarios/', desc: '按办公、AI、流媒体精准选线' }
    ]
  },

  {
    path: '/recommendations/',
    badge: 'RECOMMENDATION HUB',
    title: '机场推荐研究（2026–2027前瞻选型矩阵）',
    metaTitle: '机场推荐与梯子推荐指南（分预算、线路与2027前瞻框架） | 机场情报观察站',
    metaDescription: '围绕机场推荐、靠谱机场与稳定机场选型需求，按8元入门、15–18元中阶与20–30元IPLC专线拆解匹配逻辑，并提供2027机场推荐前瞻核验思路与商业披露。',
    lead: '拒绝脱离自身网络环境与预算的盲目“唯一神机”口号。本专题依据23家统一数据层的起步价格、专线架构与公开优惠码状态，按需求梯度提供可核验的梯子推荐与选型思路。',
    widget: 'recommendation-scenarios',
    showShandianshuCta: true,
    sections: [
      {
        id: 'editorial-criteria',
        heading: '编辑推荐维度、2027前瞻选型参考与商业合作披露',
        paragraphs: [
          '站内的好用的机场与稳定机场推荐框架围绕四项可核查维度展开：第一，**起步试错门槛**（以8元/月为代表降低首次月付风险）；第二，**底层传输架构**（区分 IEPL 以太网专线、复合内网专线与 IPLC 点对点出租电路）；第三，**协议栈通用性**（全库统一 VLESS 保障开源软件适配）；第四，**透明优惠可得性**（16 家品牌提供公开可复制优惠码）。',
          '对于正在规划 **2027机场推荐** 与长期跨境访问预算的读者而言，需谨记未发生的 2027 年实测数据不能当作既成事实，真正可持续的选型方法依然是“先看架构与起步价匹配自身场景，再坚持独立邮箱注册 + 最小月付检验晚高峰”。另外如实披露：部分品牌（包含重点观察样本闪电鼠）带有站内服务端直达合作标识，经由站内按钮购买可支持研究站维护且不增加您的任何支付成本。'
        ]
      }
    ],
    faqs: [
      {
        q: '预算在10元以内想找好用的机场，哪几家可以列入首轮月付测试清单？',
        a: '全库共有6家服务商起步价为8元/月：闪电鼠（sd88）、大佬云（dly88）、环球梯（hq66）、云界线（yjx888）、榴莲云（ll88）与神行加速（sx0077），均标注 IEPL 相关线路且支持 VLESS，适合先选1家做单月低风险验证。'
      },
      {
        q: '为什么不能直接把“2027机场推荐”当成已经测完的年度榜单来看？',
        a: '当前时间为 2026 年底，任何面向 2027 年的选型内容都属于预算与架构前瞻参考框架。节点带宽、政策风控与套餐定价会随时变化，绝不能把尚未发生的未来年度包装成已完成实测的结论。'
      },
      {
        q: '如何挑选既靠谱又不容易遇到流媒体或 AI 断连的稳定机场？',
        a: '稳定连接拆为两段：跨境传输稳定靠 IEPL/IPLC 专线支撑；而 AI/流媒体连通性则依赖境外落地 IP 纯净度（全库暂未验证）。选对预算档位后，务必在客户端固定单一可用区域节点、关闭自动测速跳区并用 [Scamalytics](/tools/scamalytics/) 自检出口质量。'
      }
    ],
    relatedDossiers: ['23-brands-price-line-landscape', 'entry-tier-8-yuan-plans-risk-boundary', 'coupon-verification-and-unverified-claims'],
    relatedTopics: [
      { title: '机场综合排行', path: '/rankings/', desc: '透明维度排行榜与更新时间戳' },
      { title: '分场景选型指南', path: '/scenarios/', desc: '针对AI、开发、家庭办公详细方案' },
      { title: '机场选购指南', path: '/buying-guide/', desc: '下单前七步核查流程' }
    ]
  },

  {
    path: '/rankings/',
    badge: 'TRANSPARENT RANKING // 2026-12-18',
    title: '机场综合排行与机场性价比排行（透明维度对照榜）',
    metaTitle: '机场排行、机场排行榜与机场性价比排行（客观维度版） | 机场情报观察站',
    metaDescription: '遵循客观透明规范的机场排行与机场排名对照专题：明确披露评价维度、统一数据源、2026-12-18 更新时间及商业合作关系，提供2027机场排行规划参考。',
    lead: '机场排行榜不应是掩盖商业合作关系的黑盒榜单。本页明确列出每一项评价权重、数据来源与校订时间，将23家服务商的客观展示序列、起步价阶梯与架构特性摊开对照。',
    widget: 'ranking-table',
    showShandianshuCta: true,
    sections: [
      {
        id: 'ranking-disclosure',
        heading: '榜单评价维度、数据来源与商业披露说明',
        paragraphs: [
          '为彻底杜绝把推广顺序伪装成实验室跑分的行业乱象，本专题严格标明全部排行参考基准：**数据来源**为本站统一受控档案库 `services.json`（覆盖23家服务商结构化参数）；**最近校订时间**为 `2026-12-18`；**核心考察维度**包含五项可复核事实：1）月付起步价格门槛；2）底层专线标识（IEPL / 内网专线 / IPLC）；3）现代开源协议覆盖度（VLESS）；4）公开优惠码可得性；5）待核实边界声明完整性。',
          '商业披露方面，闪电鼠（`AIO-01`）为本站商业合作与重点观察入口，其余建档品牌亦经由站内受控服务端 302 通道提供官方访问支持；下方展示的机场排名与机场性价比排行序列属于结合准入成本、代表性及档案合作状态的编辑结构序列，**并非宣称在全国各地完成了统一速率跑分**。对于计划筹备 **2027机场排行** 选型计划的用户，建议结合下方对照维度自行做单月测试验证。'
        ]
      }
    ],
    faqs: [
      {
        q: '这个机场排行榜里的顺序会每次刷新网页随机变化吗？',
        a: '不会。全站严格保持稳定可复现的编辑目录序列（第1至第23项档案索引），方便用户跨页面核对与书签收藏对照，但每个条目均清楚声明哪些参数属于待核实边界。'
      },
      {
        q: '为什么有的机场排行榜会标出精确到小数点后的下载速度，这里却标“未验证”？',
        a: '因为全国不同省份、电信/联通/移动宽带连接同一家服务商的速度差异极大，跨时间跨地区给出一个固定的“全国通用测速值”极易失真或沦为营销编造。本站坚持实事求是，未经全网统一测试的数据一律标注未验证。'
      },
      {
        q: '看机场性价比排行时，8元档和15元档之间最大的权衡点是什么？',
        a: '8元档以最低月付门槛和 IEPL 专线标识取胜，适合轻度查询和备用；15元档（例如速界、鲲鹏加速、光年梯）则出现了 IPLC 专线入口下探，适合希望以中等支出试测点对点电路特征的办公人群。'
      }
    ],
    relatedDossiers: ['23-brands-price-line-landscape', 'coupon-verification-and-unverified-claims', 'streaming-media-unlock-and-cdn-routing'],
    relatedTopics: [
      { title: '机场综合评测', path: '/reviews/', desc: '查看23家透明度核查账本' },
      { title: '机场推荐研究', path: '/recommendations/', desc: '按具体需求梯队匹配候选' },
      { title: '机场价格观察', path: '/pricing/', desc: '按起步价格从低到高排序' }
    ]
  },

  {
    path: '/reviews/',
    badge: 'AUDIT LEDGER // 2026–2027',
    title: '机场综合评测（23家透明度与实测边界账本）',
    metaTitle: '机场评测与2027机场评测参考框架（23家透明审核账本） | 机场情报观察站',
    metaDescription: '从定价透明度、线路架构披露、协议兼容、优惠码状态与待核实边界五个维度对23家机场服务商进行综合评测，拒绝编造跑分，建立2027机场评测方法论。',
    lead: '剔除无法交叉复现的营销跑分图与虚假用户感言，本综合评测账本直接调用统一数据层，逐一审视23家服务商的已核实规格与未披露空白区。',
    widget: 'review-ledger',
    showShandianshuCta: true,
    sections: [
      {
        id: 'evaluation-dimensions',
        heading: '五维透明审核框架与 2027 评测方法论',
        paragraphs: [
          '传统的机场评测往往热衷于在凌晨跑出一条千兆测速曲线并宣称“全网最快”，却对高峰期丢包、高倍率流量扣减、并发封禁和退款细则一笔带过。本观察站建立的评测标准同样适用于 **2027机场评测** 的持续前瞻校订——在缺少跨省市连续物理采样前，拒绝编造速度数值，仅依据可核查事实评估以下五个维度：'
        ],
        bullets: [
          '准入门槛合理性：起步月费在 8–30 元区间的分布定位，重点考察是否支持灵活单月试错。',
          '底层链路透明度：是否清晰注明 IEPL、IPLC 专线或混合内网专线（未注明者如实记为未提供，如边缘节点）。',
          '开源协议现代化程度：全库 23 家已统一支持 VLESS 协议，免除闭源客户端安全顾虑。',
          '公开优惠可核验性：如实收录16家公开优惠码及7家无已提供优惠码状态，杜绝伪造虚构折扣。',
          '待核实边界完整性：明确提示需前往官网进一步验证的动态项（节点国家分布数、倍率规则、并发设备数与退款策略）。'
        ]
      }
    ],
    faqs: [
      {
        q: '进入某家品牌评测详情页后，能看到哪些具体板块？',
        a: '每家品牌均设有独立深度档案，包含品牌基本资料、起步价格、优惠码核验、线路类型、协议支持、套餐信息边界、适用场景、客户端兼容性、选购注意事项、优势与局限、与同行品牌的横向差异、独立评测正文、常见问题及官方直达与商业披露。'
      },
      {
        q: '为什么评测账本把多家的节点总数和退款政策都标为待核实？',
        a: '因为不同机场经常动态增删落地节点或调整售后退款说明，外部摘要未包含实时完整条款。与其引用可能过时甚至编造的数字误导用户，不如清晰提醒你在下单前直接查看官网最新协议。'
      },
      {
        q: '对于没有时间逐家测试23个品牌的读者，如何利用这份评测账本？',
        a: '建议先用预算过滤器锁定8元、15–18元或20–30元目标档位，再挑选2–3家符合自己线路偏好（IEPL 或 IPLC）的品牌点进详情页，仔细阅读其“优势与局限”及“同行差异”章节后选一家按月付试测。'
      }
    ],
    relatedDossiers: ['coupon-verification-and-unverified-claims', 'iepl-architecture-and-congestion-resilience', 'iplc-dedicated-circuit-cost-structure'],
    relatedTopics: [
      { title: '机场品牌档案', path: '/brands/', desc: '条件筛选全部23家独立品牌卡片' },
      { title: '机场综合排行', path: '/rankings/', desc: '查阅透明维度对照排行' },
      { title: '关于研究站', path: '/about/', desc: '了解编辑原则与数据校订周期' }
    ]
  },

  {
    path: '/pricing/',
    badge: 'PRICE TELEMETRY',
    title: '机场价格观察（8元至30元起步价横向对比）',
    metaTitle: '机场价格与机场价格对比全表（8元—30元23家实录） | 机场情报观察站',
    metaDescription: '实时读取23家服务商统一数据层生成机场价格对比矩阵，呈现8元入门带、15–18元中阶带与20–30元专线带的分布统计、线路绑定及优惠码状态。',
    lead: '所有价格数字直接读取自受控核心数据层。从最低 8元/月 到最高 30元/月，助你在做机场价格对比时迅速看清每一块钱预算对应的传输链路分布。',
    widget: 'price-matrix',
    showShandianshuCta: true,
    sections: [
      {
        id: 'price-structure-notes',
        heading: '23家服务商价格梯队与线路关联深度解析',
        paragraphs: [
          '全库23家建档服务商共分布在8个精确月付起步价位：8元（6家）、15元（3家）、18元（1家）、20元（6家）、22元（1家）、24元（3家）、25元（3家）、30元（1家），整体中位数正好处于 **20元/月**。',
          '把价格和线路对照起来就能看清背后规律：8元入门带全部采用 IEPL 或复合内网专线且全部带有公开优惠码；15元档则是 IPLC 专线与 IEPL 的交汇桥头堡；进入20–30元区间后，点对点属性更强的 IPLC 专线占比大幅跃升至九成左右（共9家）。更详尽的成本结构剖析可配合阅读 [D-01 价格带与线路图谱](/dossier/23-brands-price-line-landscape/)。'
        ]
      }
    ],
    faqs: [
      {
        q: '全库23家品牌里，起步价最低和最高分别是哪几家？',
        a: '起步价最低为 8元/月，共有6家：闪电鼠、大佬云、环球梯、云界线、榴莲云与神行加速；起步价最高为 30元/月，对应 IPLC 专线服务商浪网（优惠码 lw888）。'
      },
      {
        q: '如果预算控制在15元左右，有哪些可选方案？',
        a: '15元价位共有3家可选，且覆盖了两种不同技术线路：光年梯（IEPL，未提供优惠码）、速界（IPLC专线，优惠码 sujie80）与鲲鹏加速（IPLC专线，未提供优惠码）。'
      },
      {
        q: '起步价格低是否代表单位 GB 流量一定最便宜？',
        a: '不一定。起步价只是最低入场消费门槛，单位流量成本还要用“套餐实付金额 ÷ 扣除节点倍率后的实际可用 GB”来计算。不同品牌的基础包容量、倍率与设备限制需进入各自官网核实后再做横向判断。'
      },
      {
        q: '如何避免在对比机场价格时被首单折扣误导，算错后续月均开支？',
        a: '下单结算前需核对官网对 `sd88`、`dly88`、`sujie80` 等公开优惠码的适用条款说明，确认它仅抵扣首次账单还是支持周期续费同折；对未提供公开优惠码的品牌则直接按原价与月付起步价对比核算。'
      }
    ],
    relatedDossiers: ['23-brands-price-line-landscape', 'entry-tier-8-yuan-plans-risk-boundary', 'iplc-dedicated-circuit-cost-structure'],
    relatedTopics: [
      { title: '机场套餐分析', path: '/plans/', desc: '月付季付年付周期风险模型' },
      { title: '品牌优惠码整理', path: '/coupons/', desc: '查看16个核验优惠代码' },
      { title: '网络工具实验室', path: '/lab/network-tools/', desc: '交互模拟折后月均与年均支出' }
    ]
  },

  {
    path: '/plans/',
    badge: 'BILLING & CYCLES',
    title: '机场套餐分析（月付、季付、年付及不限时套餐对比）',
    metaTitle: '机场套餐推荐与周期分析（月付/季付/年付/不限时对比） | 机场情报观察站',
    metaDescription: '深度拆解月付机场、季付机场、年付机场及不限时永久流量套餐的资金沉淀风险与适用场景，教您用真实月均用量挑选最划算套餐规格。',
    lead: '相同的起步价格，选择月付试错、季付稳态还是年付锁价，直接决定了资金风险与遇到线路波动时的腾挪空间。本页提供清晰的套餐周期决策指南。',
    widget: 'price-tiers-summary',
    showShandianshuCta: true,
    sections: [
      {
        id: 'cycle-comparison',
        heading: '四种常见计费周期（含不限时流量包）风险与灵活性对照',
        table: {
          headers: ['计费周期模式', '资金沉没风险', '路线更换灵活度', '推荐适用阶段与注意事项'],
          rows: [
            ['月付机场（Monthly）', '极低（8–30元单月）', '极高，随时无痛撤出', '所有新品牌首次入场测试的必选周期，至少连续试测7天以上'],
            ['季付机场（Quarterly）', '较低（锁定90天）', '中等，适合稳态过渡', '确认主用机场连续1–2个月晚高峰表现平顺后再考虑切换季付'],
            ['年付机场（Annual）', '较高（预付全年）', '极低，多数不支持中途退费', '需充分查明品牌稳定性、条款透明度与自身全年刚需后审慎投入'],
            ['不限时 / 永久流量套餐', '中等（视充值包而定）', '适合低频冷备，不按月清零', '务必核对官网是否设有“长期无消耗账户休眠清理”限制条款']
          ]
        }
      },
      {
        id: 'bandwidth-vs-concurrency',
        heading: '选购任何套餐前必须查清的三项硬性约束字段',
        bullets: [
          '每月可用流量总额与重置周期：明确是按自然月1日重置，还是按付款购买日期每30天顺延重置；经常观看高清视频者需估算 4K 每小时约 7–15GB 的消耗速度。',
          '同时在线设备 / 来源 IP 并发数：手机、笔记本、平板甚至路由器同时挂在后台时，并发校验按设备算还是按来源公网 IP 算差别很大。',
          '高倍率节点扣费明细：若日常主力地区的落地节点标注了 `1.5x` 或 `2x` 倍率，实际可用有效流量会同比打折，做[机场套餐推荐](/recommendations/)比价时务必折算倍率。'
        ]
      }
    ],
    faqs: [
      {
        q: '为什么反复提醒新手首选“月付机场”，不要贪年付折扣？',
        a: '因为每条机场入口在国内电信、联通、移动和高校校园网下的第一跳表现各异，且个人居住网络与目标软件需求也会随时间变动。花8–30元先买一个月验证真实体验，远比一次投入几百元年付结果发现家里宽带绕路卡顿要划算得多。'
      },
      {
        q: '每月大概用多少 GB 流量才算合理，买多大流量包合适？',
        a: '纯网页查阅资料、Git 代码拉取和文字 AI 问答通常每月 15–40GB 足够；日常刷 1080p 视频大约需要 80–150GB；经常加载 4K 流媒体或下载大型开源镜像、AI 视频生成素材则建议 300GB 以上起步。'
      },
      {
        q: '什么是“不限时机场”或“永久流量套餐”，买这种当主力合适吗？',
        a: '不限时流量包不按月清零，适合一个月只用一两次、流量消耗在几 GB 以内的极低频备用或应急场景。如果每天都要联网，按每 GB 成本算往往还是标准月重置基础套餐更实惠。'
      }
    ],
    relatedDossiers: ['23-brands-price-line-landscape', 'entry-tier-8-yuan-plans-risk-boundary', 'macos-network-extension-and-shell-proxy'],
    relatedTopics: [
      { title: '机场价格观察', path: '/pricing/', desc: '查看23家精确起步价梯队' },
      { title: '便宜机场与低价专题', path: '/budget-free/', desc: '深入阅读四类低价文章' },
      { title: '分场景选型指南', path: '/scenarios/', desc: '不同人群的套餐配额建议' }
    ]
  },

  {
    path: '/budget-free/',
    badge: 'BUDGET & FREE RESEARCH',
    title: '免费与低价机场专题（免费/一元/一分/便宜机场八篇深度研究）',
    metaTitle: '免费机场、一元机场、一分机场与便宜机场深度研究 | 机场情报观察站',
    metaDescription: '系统拆解免费梯子限制与隐私风险、一元机场计费与期限陷阱、一分活动核验以及便宜机场8元起步档位对比，附8篇完整独立深度研究文章与23家入门品牌清单。',
    lead: '低预算选型的核心不是寻找不切实际的“永久免费无限高速神话”，而是在安全隔离底线之上，用透明的微额试错成本换取可靠服务。本专题汇总8篇独立深度研究及6家8元档实录。',
    widget: 'budget-hub',
    showShandianshuCta: true,
    sections: [
      {
        id: 'free-vs-entry',
        heading: '四类低预算渠道风险与可行性全景对照',
        table: {
          headers: ['渠道类别', '成本逻辑与门槛', '常见风险或限制', '观察站客观建议'],
          rows: [
            ['免费机场 / 免费梯子', '无收入支撑，靠广告/引流或共享边缘主机', '万人共享高危 IP 污染、极易断流、恶意客户端风险', '严禁登录主力银行/工作/AI账号，不作日常主力'],
            ['一元机场', '微额防刷试用包、极简流量或首月引流钩子', '有效期短（如数天）、暗藏高倍率或次月高价续费', '仅作短期技术验线，购前核对正价续费档位'],
            ['一分机场', '限时 0.01 元拉新体验或特定支付校验活动', '限首单、限极短天数，甚至夹带钓鱼采集或代扣陷阱', '不盲信二手海报，严守隔离密码与一次性支付检查'],
            ['合规 8元档便宜机场', '轻流量基础包 + IEPL 弹性统计复用架构', '起步包流总量及并发数一般较克制（待官网核实）', '支持 VLESS 与公开优惠码，适合首月低风险试错及冷备']
          ]
        }
      }
    ],
    faqs: [
      {
        q: '站内收录的6家8元起步品牌和站外所谓“一元/一分/免费机场”最大区别是什么？',
        a: '全库6家8元/月起步服务商均明确标注 IEPL 或 IEPL+内网专线架构，100% 兼容开源标准的 VLESS 协议，不绑定可疑闭源客户端，且具备清晰稳定可核验的定价结构与公开优惠码，彻底省去反复追逐失效免费链接或防备续费跳档的精力消耗。'
      },
      {
        q: '如果一定要试一下站外的一元体验套餐，最不能漏查哪两条？',
        a: '第一查套餐卡片写的“有效天数”和“正式月付续费标准价”；第二查结账确认界面是否默认勾选了自动免密续费协议。'
      },
      {
        q: '为什么说免费节点很容易导致 ChatGPT 或 Claude 账号异常封禁？',
        a: '因为免费节点完全没有准入门槛，大量自动化爬虫与批量注册机挤在少数几个出口 IP 上并发滥用，目标网站反欺诈引擎会把这些 IP 列入极高危黑名单，普通用户连上去登录也会遭连带拦截。'
      }
    ],
    relatedDossiers: ['free-and-ultra-low-price-airport-risks', 'entry-tier-8-yuan-plans-risk-boundary', 'subscription-link-security-and-hygiene'],
    relatedTopics: [
      { title: '品牌优惠码整理', path: '/coupons/', desc: '复制8元档等16家公开优惠码' },
      { title: '机场价格观察', path: '/pricing/', desc: '查看8元到30元全库价位表' },
      { title: '网络工具实验室', path: '/lab/network-tools/', desc: '用 Scamalytics 检测出口风险' }
    ]
  },

  {
    path: '/coupons/',
    badge: 'COUPON REGISTRY // 23 BRANDS',
    title: '品牌优惠码整理与折扣核验规范',
    metaTitle: '机场优惠码整理与23家折扣状态核验指南 | 机场情报观察站',
    metaDescription: '直接同步核心数据层展示23家服务商全部16个公开核验优惠码及7家无已提供优惠码状态，详细讲解首单折扣与循环续费折扣辨别及结算防坑操作。',
    lead: '本页直接调用统一数据层呈现23家建档机场的真实优惠码状态：16家提供公开可复制优惠代码，7家如实标注为未提供或无已提供优惠码，绝不自行编造虚假折扣码。',
    widget: 'coupon-directory',
    showShandianshuCta: true,
    sections: [
      {
        id: 'coupon-rules-notes',
        heading: '使用机场优惠码前必看的三项结算核验细节',
        bullets: [
          '区分“首单一次性减免”与“循环续费折扣”：同一串优惠码在不同品牌后台配置可能截然不同——有的仅首张账单减免，次月续费恢复原价；有的则绑定周期循环生效。观察站未对未知循环条款做代为担保，务必以官网结账页实时显示为准。',
          '检查最低购买周期限制：个别优惠码可能设定仅限季付、半年付或满特定消费门槛才允许触发抵扣；新手首购月付测试时若提示未达门槛，可核查是否可更换其他适用周期或直接按基础月付体验。',
          '警惕仿冒网站收集邮箱：务必点击下方或档案页受控服务端跳转按钮进入官方域名结算框输入优惠码，切勿在搜索引擎竞价弹出站随意填写账户信息。'
        ]
      }
    ],
    faqs: [
      {
        q: '为什么光年梯、光速云、鲲鹏加速、星岛梦、二猫云、瞬云和云图这7家没有优惠码？',
        a: '因为上游建档数据源中这7家目前未提供（或标注无已提供）外部优惠码。观察站严格遵守不编造虚假营销代码的规则，保持原样标注，买前以官网实时公示价格为准。'
      },
      {
        q: '点击下方按钮复制优惠码之后，需要手动加什么前缀或特殊符号吗？',
        a: '不需要。按钮一键复制的即为完整纯正的优惠码字符串（例如闪电鼠的 `sd88`、大佬云的 `dly88`、速界的 `sujie80` 等），在服务商官网确认订单界面的优惠码输入框原样粘贴即可。'
      },
      {
        q: '优惠码提示失效或已达使用次数上限怎么处理？',
        a: '部分服务商促销代码存在官方阶段性调整。如在结算页提示不可用，可先核查是否因套餐周期不符或空格误输入所致；若确已变更，可对比官网标准月付价格或浏览[价格观察页](/pricing/)挑选其他带有效代码选项。'
      }
    ],
    relatedDossiers: ['coupon-verification-and-unverified-claims', 'entry-tier-8-yuan-plans-risk-boundary', '23-brands-price-line-landscape'],
    relatedTopics: [
      { title: '机场品牌档案', path: '/brands/', desc: '按是否有优惠码过滤23家品牌' },
      { title: '网络工具实验室', path: '/lab/network-tools/', desc: '输入模拟折扣折算实际月费' },
      { title: '机场选购指南', path: '/buying-guide/', desc: '下单前七步核查流程' }
    ]
  },

  {
    path: '/scenarios/',
    badge: 'WORKLOAD MATCHING',
    title: '不同使用场景的机场选择指南（办公 / AI / 流媒体 / 开发 / 备用）',
    metaTitle: '不同使用场景的机场选择指南（AI/开发/办公/流媒体） | 机场情报观察站',
    metaDescription: '把抽象的专线参数翻译为可执行的使用场景匹配方案：涵盖轻度学术检索、生成式AI工作流、高清流媒体、远程SSH开发与多端家庭冗余选型建议。',
    lead: '没有哪一套配置能以最低成本满足所有极端诉求。对照你最核心的日常使用场景，找到在预算、线路稳定性与端侧配置之间最精准的平衡点。',
    showShandianshuCta: true,
    sections: [
      {
        id: 'six-scenarios-matrix',
        heading: '一、六大高频跨境应用场景的架构与预算匹配表',
        table: {
          headers: ['核心日常场景', '对网络最敏感指标', '推荐预算与线路倾斜', '客户端核心调优动作'],
          rows: [
            ['1. 学术文献与轻量网页浏览', '基础连通性与低试错门槛', '8元入门 IEPL 梯队（6家）', '保持规则分流（Rule 模式），国内直连省流量'],
            ['2. ChatGPT / Claude / Gemini 交互', '出口 IP 纯净度与地区固定不跳区', '8–24元专线，首选固定可用区', '锁定单一节点关闭自动切线，排查 WebRTC 与 IPv6'],
            ['3. GitHub / Cursor / SSH 开发运维', '低丢包方差与长会话不断流', '15–30元 IPLC / 高稳 IEPL', '开启桌面端 TUN 模式，配置 SSH KeepAlive 心跳'],
            ['4. 高清 1080p / 4K 流媒体点播', '单线程持续吞吐与月流量包充足度', '先核实官网大流量包及节点倍率', '确保客户端 CDN 域名分流准确，防止流量提前跑空'],
            ['5. 跨国团队会议与远程桌面（RDP）', '双向低抖动（Jitter）与端口稳定', '20–30元 IPLC 点对点专线区', '优先使用有线千兆网直连，避免室内 Wi-Fi 空气丢包'],
            ['6. 多机场防断网容灾冷备份', '跨入口运营商隔离与极低年化备灾成本', '主力专线 + 1家 8元月付 IEPL 冷备', '利用全库 VLESS 统一生态同客户端多订阅一键切换']
          ]
        }
      },
      {
        id: 'scenario-tradeoffs',
        heading: '二、避开“全能幻想”：不同场景下的现实取舍法则',
        paragraphs: [
          '很多使用者容易陷入一种不切实际的期待——希望花着入门级的基础月费，同时要求百兆独享 4K 秒拖、全部 AI 零验证码且支持十台设备一起挂载。理解每一种场景的核心瓶颈，能帮你立刻做出明智取舍：纯文字研发和查文献人群完全没必要为用不上的几百 GB 视频流量买单；相反，重度影音创作者与 AI 视频工作流用户（如 [Runway](/ai/runway/)、[Midjourney](/ai/midjourney/)），如果一味省钱去挤最小起步流量包，每月光来回补加流量重置包的开销反而更高。',
          '同时，不管选择哪一类场景方案，全站23家服务商的节点数量、实测速率及流媒体/AI实时解锁状态目前均属未验证动态变量。购买任何方案前，务必前往对应[品牌档案详情](/brands/)看清“待核实清单”，并用单月周期在自己实际使用的设备上跑通关键业务。'
        ]
      },
      {
        id: 'client-pairing',
        heading: '三、场景与客户端配置协同：让好线路不被本地设置拖垮',
        paragraphs: [
          '选对了场景对应的专线价格带，最后临门一脚靠的是客户端端侧配合。开发者与远程办公场景一定要在 [Windows](/clients/windows/) 或 [macOS](/clients/macos/) 上学会用好 TUN 模式，否则浏览器通了、终端 `git` 和 AI IDE 依然报错超时；移动轻办公场景则重点参考 [iOS](/clients/ios/) 规则瘦身与 [Android](/clients/android/) 分应用绕过国内银行与音视频软件，实现既省电又顺畅的长周期体验。'
        ]
      }
    ],
    faqs: [
      {
        q: '平时主要用 Cursor 写代码、用 ChatGPT 问问题，一个月大概要多少流量？',
        a: '纯文本代码补全与对话交互的数据包非常小，哪怕每天高强度使用数小时，一个月实际消耗一般也仅在 5GB 至 20GB 左右；对这类人群而言，“连接不断流”与“IP 干净不跳区弹验证码”的重要性远高于超大流量数字。'
      },
      {
        q: '家里宽带是移动网络，哪类场景选型时最需要注意入口问题？',
        a: '无论哪种场景，移动宽带用户在晚上高峰跨网连接某些单线南方电信入口时容易出现第一跳延迟抬升。选型时可优先考察标注有内网互联调度或支持多线入口的专线品牌（如闪电鼠、环球梯等复合架构或高阶多线服务商），并用单月实测验证移动网直连效果。'
      },
      {
        q: '为什么看流媒体和用 AI 工具最好不要用同一个“自动测速”分组？',
        a: '流媒体对延迟不敏感但需要大带宽，有时自动切去冷门低负载节点反而更流畅；而 AI 工具极度厌恶短时间内从日本跳到美国再跳到新加坡的 IP 跳跃，极易招致账号安全风控。强烈建议把两者在客户端策略组里分开固定锁定。'
      }
    ],
    relatedDossiers: ['ai-services-ip-purity-and-region-unlock', 'remote-work-github-ssh-stability', 'streaming-media-unlock-and-cdn-routing'],
    relatedTopics: [
      { title: '机场推荐研究', path: '/recommendations/', desc: '查看对应场景候选服务商卡片' },
      { title: 'AI工具观察', path: '/lab/ai-tools/', desc: '8大分类12款主流AI平台网络配置详解' },
      { title: '机场综合排行', path: '/rankings/', desc: '对照全库透明维度指标' }
    ]
  },

  {
    path: '/buying-guide/',
    badge: 'PROCUREMENT PLAYBOOK',
    title: '机场选购指南（机场指南与防踩坑七步流程）',
    metaTitle: '2026–2027机场购买指南与购前七步核查流程 | 机场情报观察站',
    metaDescription: '面向新手与进阶用户的完整机场指南与购买实操流程：界定场景、排查本地宽带、挑选兼容客户端、核对未披露条款、优惠码验真及安全导入订阅。',
    lead: '把模糊的“听别人说某家不错”转化为标准化的七步工程检查流程。按步骤逐一核验，能够避开九成以上的购前认知误区与无效试错。',
    showShandianshuCta: true,
    sections: [
      {
        id: 'seven-steps',
        heading: '一、七步标准机场选购与安全验收流程',
        bullets: [
          '第一步｜界定真实流量与连贯性需求：明确自己属于轻度浏览/AI文字交互、4K高码率流媒体还是 SSH/IDE 长期稳定连接，参考[分场景选型指南](/scenarios/)锁定合理价格区间，避免过度消费或低配不够用。',
          '第二步｜确认本地宽带运营商属性：清楚家里主要使用的是电信、联通、移动还是校园网，跨网用户优先通过单月试测检验到境内入口第一跳的稳定性。',
          '第三步｜先装好标准 VLESS 开源客户端：23家建档机场全员支持 VLESS，提前从 GitHub 官方或外区 App Store 安装好 Clash Verge Rev、v2rayN、Shadowrocket 或 sing-box，坚决远离停更旧版与来历不明专属端。',
          '第四步｜比对价格带与线路标识：入门测试看8元/月 IEPL 梯队；均衡过渡看15–18元档；长连接刚需关注20–30元 IPLC/高阶专线档，具体可先去[网络工具实验室](/lab/network-tools/)核算预算。',
          '第五步｜进官网核查“待核实”条款与优惠码：通过站内受控直达通道访问品牌官网，亲自读清月流量上限、节点倍率、设备并发数及退款条件，结账框填入公开优惠码（如适用）核验实时实付金额。',
          '第六步｜坚持账号隔离与首单月付：用专用别名邮箱加高强度随机密码注册，第一单无论多诱人只选最小月付周期。',
          '第七步｜七天晚高峰连续验收与防泄漏体检：导入原生订阅后（切勿传给陌生在线转换站），连续一周在晚间 20:30–22:30 检验实际业务，并用 [DNSLeakTest](/tools/dnsleaktest/) 与 [BrowserLeaks](/tools/browserleaks/) 确认零泄漏。'
        ]
      }
    ],
    faqs: [
      {
        q: '新手购买前最容易看漏哪两项官网条款？',
        a: '一是节点流量倍率（如热门地区标注 2x 或 3x 扣流），二是同时在线设备/IP数量限制。比如表面买100GB，如果常用节点都是2倍扣费，实际可用就减半为50GB；而多台设备同时在不同网络挂起则可能触发并发限制。'
      },
      {
        q: '我有 Windows 电脑、Mac 和 iPhone 三台设备，需要买三份账号吗？',
        a: '一般不需要。绝大多数建档服务商允许单个账号在有限数量的多台终端上共用同一条订阅。只要在官网方案里确认允许的同时在线设备数满足3台及以上，即可共享流量池。'
      },
      {
        q: '为什么有的官网注册页强制要求输入邀请码才能注册？',
        a: '部分服务商为了限制恶意批量机刷并区分合作渠道来源，会配置邀请码注册门槛。通过本站牌档案详情页或列表中的官方直达入口跳转过去时，服务端已自动安全附加原始完整渠道参数，直接注册即可。'
      }
    ],
    relatedDossiers: ['coupon-verification-and-unverified-claims', 'subscription-link-security-and-hygiene', '23-brands-price-line-landscape'],
    relatedTopics: [
      { title: '品牌优惠码整理', path: '/coupons/', desc: '查看16家公开优惠代码' },
      { title: 'Windows客户端手册', path: '/clients/windows/', desc: '购后第一时间导入订阅' },
      { title: '机场综合评测', path: '/reviews/', desc: '查看23家透明度核对全表' }
    ]
  },

  {
    path: '/tech/vless-reality/',
    badge: 'PROTOCOL HUB // VLESS & REALITY',
    title: 'VLESS与Reality技术专题总览',
    metaTitle: 'VLESS与Reality协议技术专题（原理、指纹与兼容矩阵） | 机场情报观察站',
    metaDescription: '汇总 VLESS 轻量化协议原理、Reality TLS 指纹借用防探测技术以及全平台六大系统开源客户端兼容矩阵，彻底解决旧内核导入报错难题。',
    lead: '机场情报观察站收录的23家建档服务商已实现 100% 支持 VLESS 协议。本枢纽串联起协议原理、Reality 防探测机制与全端兼容性实务三篇核心技术文章。',
    widget: 'vless-hub',
    showShandianshuCta: false,
    sections: [
      {
        id: 'architecture-stack',
        heading: '分层协议栈：VLESS 负责轻量化鉴权，TLS/Reality 负责传输隐身',
        paragraphs: [
          '现代代理架构早已摆脱“单靠协议自身反复加密载荷”的臃肿设计。VLESS 将协议头精简为版本、UUID 与轻量指令，取消了对系统时钟的苛刻 90 秒强校验，并借由 `xtls-rprx-vision` 流控消除内层 HTTPS 流量外层二次加密的计算冗余；而 Reality 则进一步免除了服务端自购域名与 SSL 证书的管理维护负担，借助 `uTLS` 模拟主流浏览器指纹直接向真实合规大站回落。'
        ]
      },
      {
        id: 'supported-cores',
        heading: '现代客户端内核支持矩阵',
        table: {
          headers: ['客户端内核', '代表桌面/移动软件', 'VLESS 支持', 'Reality / Vision 支持'],
          rows: [
            ['Mihomo (Clash Meta)', 'Clash Verge Rev / FlClash / CMFA / Stash', '完整支持', '完整支持（保持近两年版本）'],
            ['sing-box', 'sing-box 官方端 / NekoBox / Hiddify', '完整支持', '完整支持'],
            ['Xray-core', 'v2rayN / v2rayNG / Shadowrocket', '完整支持', '完整支持'],
            ['原版 Clash (已归档)', '旧版 Clash for Windows / ClashX', '不支持或残缺', '不支持，建议立刻迁移升级']
          ]
        }
      }
    ],
    faqs: [
      {
        q: '为什么旧版 Clash for Windows 导入 23 家服务商订阅时会报错？',
        a: '因为原版 Clash 核心多年前即已停更归档，代码里压根没有 VLESS 和 Reality 字段解析器，强行解析会直接报协议类型不受支持。更换为基于 Mihomo 内核的 Clash Verge Rev 或基于 Xray/sing-box 的 v2rayN 最新维护版本即可完美导入。'
      },
      {
        q: '使用服务商原生的 Clash Meta 订阅链接还需要经由在线转换网站处理吗？',
        a: '不要随便经手陌生在线转换站。很多过时转换后端会把 Reality 所需的 `public-key`、`short-id` 和 `client-fingerprint` 静默丢失，直接导入原生链接或在客户端本地使用配置覆写（Override）最安全。'
      },
      {
        q: 'VLESS 协议配合 Reality 时，对手机和电脑的系统时间误差还有严格限制吗？',
        a: '相比传统 VMess 协议超过 90 秒时间偏差即直接拒收认证，VLESS 本身使用 UUID 鉴权大幅放宽了时钟容差；不过其外层承载的 TLS/Reality 握手依然建议在操作系统开启自动网络时间同步，以防极端时区错乱触发安全检验拦截。'
      }
    ],
    relatedDossiers: ['vless-protocol-header-efficiency', 'reality-fingerprint-and-sni-camouflage', 'windows-client-tun-and-uwp-loopback'],
    relatedTopics: [
      { title: 'VLESS协议深度解析', path: '/tech/vless-protocol/', desc: '无状态头部与Vision流控原理' },
      { title: 'Reality协议深度剖析', path: '/tech/reality-protocol/', desc: '免自签证书与SNI回落防探测' },
      { title: 'VLESS全平台兼容性清单', path: '/tech/vless-compatibility/', desc: '六端软件版本与避坑检查' }
    ]
  },

  {
    path: '/lab/network-tools/',
    badge: 'NETWORK TOOLS LAB',
    title: '网络工具实验室（11款检测工具教程与预算模拟器）',
    metaTitle: '网络工具大全与实验室（IP/DNS/WebRTC/延迟路由教程） | 机场情报观察站',
    metaDescription: '汇集 IPinfo.io、Scamalytics、BGPHE.NET、Ping0.cc、BrowserLeaks、DNSLeakTest、IPv6-Test 及站内延迟/路由追踪/吞吐/排障四大实战工具教程，提供站内深度指南与预算计算器。',
    lead: '不仅有本地浏览器脱敏运算的预算折算与线路筛选器，本实验室还为 7 款权威外部诊断网站与 4 套端侧实操排障工具编写了独立完整的原理步骤与结果解码文章。',
    widget: 'lab-tools',
    showShandianshuCta: false,
    sections: [
      {
        id: 'lab-usage',
        heading: '工具分类与科学排障使用顺序',
        paragraphs: [
          '点击任意工具卡片上的「查看详细教程」均可进入本站独立编写的原理、操作步骤、结果表格解读与限制说明文章；若需直接使用外部在线检测网站，也可通过卡片附带的官方网站入口直达。建议日常诊断顺序为：**先查本地延迟与路由（排除家里第一跳问题）→ 再验 DNS 与 WebRTC/IPv6（封堵旁路泄漏）→ 最后核查出口 IP 归属与风险评分**。'
        ]
      }
    ],
    faqs: [
      {
        q: '为什么点击卡片上的「查看详细教程」进入的是观察站自己的文章页？',
        a: '因为外部专业英文工具站（如 BGPHE.NET、BrowserLeaks、DNSLeakTest）界面充斥着大量网络工程缩写，直接跳转过去极易看不懂指标含义甚至误信某些高危提示。先读完本站的中文原理步骤与结果对照表再去实操，准确率高得多。'
      },
      {
        q: '预算模拟计算器会联网保存或上传我的过滤选择吗？',
        a: '不会。模拟计算器完全基于页面内置的脱敏公开规格数据在你的浏览器本地内存运算，不采集、不发送也不留存任何个人选择记录或订阅凭证，关闭或刷新标签页即恢复默认初始状态，完全保障日常选型隐私。'
      },
      {
        q: '如果只想做购后防泄漏验收，哪三个网络诊断工具最有必要优先跑一遍？',
        a: '最实用组合为：[IPinfo.io](/tools/ipinfo/) 核对出口归属地区与 ASN 类型、[DNSLeakTest](/tools/dnsleaktest/) 执行扩展探测确认无境内运营商 DNS 泄漏，以及 [BrowserLeaks](/tools/browserleaks/) 检查 WebRTC 是否透传真实家庭公网 IP。'
      }
    ],
    relatedDossiers: ['dns-leak-and-fakeip-routing-guide', 'ai-services-ip-purity-and-region-unlock', 'remote-work-github-ssh-stability'],
    relatedTopics: [
      { title: 'DNS与网络诊断', path: '/tech/dns-diagnostics/', desc: 'Fake-IP与Redir-Host底层原理' },
      { title: 'WebRTC防泄漏指南', path: '/tech/webrtc-detection/', desc: '排查系统代理下UDP直出露真IP' },
      { title: '延迟丢包与路由分析', path: '/tech/latency-packet-loss-routing/', desc: '读懂RTT方差与BGP非对称路由' }
    ]
  },

  {
    path: '/lab/ai-tools/',
    badge: 'AI TOOLS NAVIGATION // 8 CATEGORIES · 12 GUIDES',
    title: 'AI工具观察（8大分类导航与12款海外 AI 工具深度联网教程）',
    metaTitle: 'AI工具导航中心：8大分类与12款核心 AI 工具深度使用及联网配置 | 机场情报观察站',
    metaDescription: '涵盖 AI对话助手、AI编程、搜索研究、办公效率、图片生成、视频生成、知识管理与自动化 8 大分类及 ChatGPT、Claude、Gemini、Cursor、Copilot、Perplexity、NotebookLM、Midjourney、Runway、Notion AI、Obsidian AI、Zapier 深度长文指南。',
    lead: '面向海外 AI 生产力工具构建的独立研究与联网指南中心：下设 8 大场景分类专页与 12 篇 1500+ 汉字独立实操文章，全面拆解工具功能、注册上手、收费边界、跨端兼容与代理防风控配置。',
    widget: 'ai-tools-hub',
    showShandianshuCta: false,
    sections: [
      {
        id: 'ai-connectivity-rules',
        heading: '一、保障海外 AI 平台长期稳定且减少账号风控的核心原则',
        paragraphs: [
          '海外人工智能平台普遍结合「账户归属司法辖区」「实时出口 IP 信誉分（如 Cloudflare Turnstile / WAF 网关）」「浏览器/客户端双栈一致性」以及「长流式传输稳定性（SSE / WebSocket）」四重检查机制，这决定了它们比普通内容站点更加敏感。',
          '为确保 ChatGPT、Claude、Cursor、NotebookLM 或 Midjourney 等主力工具长期顺畅运转，切勿使用高污染万人共享免费节点池，更不应开启客户端低阈值自动测速频繁跳区；最可靠的习惯是根据工具类别划出独立策略组并匹配对应传输方案。'
        ],
        bullets: [
          '1. 手动锁定固定可用地区节点（如美国、日本或新加坡），坚决禁用 `url-test` 短时跨洲乱跳。',
          '2. 核查并封堵 IPv6 与 WebRTC 旁路泄漏，尤其 Google Gemini 与 NotebookLM 对双栈地区一致性审查极为严格。',
          '3. 桌面编辑器与知识库（Cursor / Copilot / Notion / Obsidian AI）务必开启客户端 TUN 模式接管后台进程。',
          '4. 图像与视频创作（Midjourney / Runway）须先确认最新规则集覆盖全部媒体 CDN 与对象存储上传域，并留足 1x 倍率套餐流量配额。'
        ]
      }
    ],
    faqs: [
      {
        q: '为什么明明用的是同一条机场节点，网页版能聊 AI 但 Cursor、Copilot 或 Obsidian 插件却总报超时？',
        a: '因为桌面软件（Electron / JVM / 语言服务器 LSP）发起的底层网络请求往往不会读取仅针对浏览器生效的系统 HTTP 代理。按照 [一级客户端教程中心](/clients/) 开启桌面客户端 **TUN 虚拟网卡模式**（针对 Cursor 必要时关闭 HTTP/2）即可统一接管。'
      },
      {
        q: '使用 Midjourney 或 Runway 这类生图、视频生成工具，8 元入门小流量基础包够用吗？',
        a: '文字对话（ChatGPT/Claude/Perplexity）和本地知识插件每月消耗通常只有数 GB；但生成高清预览大图与传输上百兆原始参考视频素材会消耗大量上下行额度。高频视觉/视频创作者建议前往 [机场价格对比](/airport-price-comparison/) 仔细核对品牌官网的月流量上限及节点扣费倍率。'
      },
      {
        q: '这 12 篇 AI 工具独立文章会按各自最新版本编造未公开的价格数字吗？',
        a: '不会。所有文章严格坚持事实边界，仅描述已核实的免费层级与付费层级结构性功能区别（例如 Fast Requests、Stealth Mode、Credits 点数制、Tasks 配额与 API 按量计费机制），具体实时月费金额与最新动态限额统一注明以各平台官方 Pricing 页即时公示为准。'
      }
    ],
    relatedDossiers: ['ai-services-ip-purity-and-region-unlock', 'dns-leak-and-fakeip-routing-guide', 'free-and-ultra-low-price-airport-risks'],
    relatedTopics: [
      { title: 'AI对话助手专栏', path: '/ai/category/chat/', desc: 'ChatGPT / Claude / Gemini 专页' },
      { title: 'AI编程工具专栏', path: '/ai/category/coding/', desc: 'Cursor / GitHub Copilot 专页' },
      { title: '一级客户端教程中心', path: '/clients/', desc: '六端安装、TUN 接管与防泄漏配置' }
    ]
  },

  {
    path: '/clients/',
    badge: 'CLIENT TUTORIAL HUB // ALL 6 PLATFORMS',
    title: '一级客户端教程中心：六大操作系统代理安装、配置与排障总览',
    metaTitle: '一级客户端教程中心（Windows / macOS / Linux / Android / iOS / iPadOS） | 机场情报观察站',
    metaDescription: '机场情报观察站六大平台客户端教程总入口：涵盖 Windows、macOS、Linux、Android、iOS 与 iPadOS 软件选型、安全下载、VLESS 订阅导入、DNS/TUN 设置及错误码修复。',
    lead: '面向全库 23 家服务商统一支持的 VLESS 与 Reality 协议生态，为六大桌面及移动操作系统分别撰写独立实操手册——从官方校验安装、系统提权与分流治理到真实报错代码速查一应俱全。',
    widget: 'clients-hub',
    showShandianshuCta: false,
    sections: [
      {
        id: 'clients-unified-architecture',
        heading: '一、跨平台内核收敛现状：为什么全站彻底淘汰原版旧 Clash 客户端？',
        paragraphs: [
          '随着全部 23 家建档服务商全面收敛至轻量化 **VLESS** 协议以及 **XTLS Vision / Reality** 抗探测特性，过去长期流行但早已停止维护的原版 Clash（包括原版 Clash for Windows、ClashX、Clash for Android）不仅在协议层面彻底掉队（无法识别新版订阅参数导致节点全超时），还伴随未知的历史软件供应链安全风险。',
          '因此，观察站六大平台手册全面基于仍在积极维护的现代开源内核（**Mihomo / Xray-core / sing-box**）与苹果生态正版商业应用（**Shadowrocket / Stash / Surge**）构建，且坚持按照每一个操作系统的权限机制、网络沙箱与独有故障撰写完全差异化的操作指引。'
        ]
      },
      {
        id: 'clients-core-principles',
        heading: '二、配置全平台代理通用的三项核心安全与防漏原则',
        bullets: [
          '1. 认准 GitHub 官方 Releases（含 SHA256 哈希核验）或海外区官方应用商店正版，绝不使用国内搜索广告捆绑安装包或未知签名整合包；iOS/iPadOS 严禁在手机顶部系统 iCloud 登录他人共享账号。',
          '2. 日常默认启用「规则分流（Rule）」配合定期更新的 `.mrs` / `.srs` 二进制规则集，避免误开全局模式让国内音视频或网银应用绕远并白耗流量；多终端共用同一张订阅前先在品牌官网核清允许并发设备数。',
          '3. 严密保管含账户 Token 的原始订阅链接，切忌将其明文发给陌生在线订阅转换工具或上传公共代码仓库；配置完成后搭配 [DNSLeakTest](/tools/dnsleaktest/) 与 [BrowserLeaks](/tools/browserleaks/) 做一次防泄漏核验。'
        ]
      }
    ],
    faqs: [
      {
        q: 'Windows 和 macOS 客户端教程的操作步骤为什么不能直接相互套用？',
        a: '两者的底层系统网络权限模型完全不同：Windows 依赖 Service Mode（Windows 服务）驱动 Wintun 虚拟网卡，并且常要应对 UWP 应用回环限制与 WSL2 镜像网络配置；而 macOS 依赖 Gatekeeper 签名放行、System Extension 网络扩展审批、`~/.zshrc` 终端函数及 `fake-ip-filter` 保护 AirDrop 隔空投送不被阻断。'
      },
      {
        q: 'iPhone（iOS）和 iPad（iPadOS）都是苹果系统，客户端教程重点有哪些差异？',
        a: '虽然两者均受限于约 50MB 的 `NEPacketTunnelProvider` 网络扩展内存红线，但 iOS 侧重蜂窝 5G 与 Wi-Fi 切换下的「按需连接（On Demand）」自动化和单手轻量规则；而 iPadOS 更聚焦横屏多栏客户端体验、台前调度/分屏多应用同时联网、iCloud 跨 Mac 同步及无线随航（Sidecar）局域网兼容。'
      },
      {
        q: '如何在电脑、手机与平板多台设备上共用同一家机场套餐，会触发并发封号吗？',
        a: '因为全库 23 家服务商均统一支持 VLESS 通用订阅架构，技术上可以在多台设备各自安装对应客户端同时导入使用；但能否长期稳妥同时在线，取决于该服务商在官网设定的「同时在线设备数 / 最大并发 IP 上限」规则（一般多台同宽带共用同一公网出口较宽松，跨地区多拨需核实详情）。'
      }
    ],
    relatedDossiers: ['windows-client-tun-and-uwp-loopback', 'macos-network-extension-and-shell-proxy', 'ios-ipados-vpn-profile-and-battery', 'android-per-app-proxy-and-private-dns'],
    relatedTopics: [
      { title: 'VLESS与Reality兼容清单', path: '/tech/vless-compatibility/', desc: '查看核心版本与迁移避坑对照' },
      { title: '网络知识与故障排查树', path: '/knowledge/troubleshooting/', desc: '五步定位订阅失败与断网问题' },
      { title: 'AI工具观察（12款指南）', path: '/lab/ai-tools/', desc: 'AI 软件与编程 IDE 联网接管指南' }
    ]
  },

  {
    path: '/knowledge/troubleshooting/',
    badge: 'DIAGNOSTIC TREE',
    title: '网络知识与故障排查（全端五步定位树）',
    metaTitle: '网络知识与故障排查指南（断流/订阅失败/延迟波动五步法） | 机场情报观察站',
    metaDescription: '系统梳理代理使用中的常见疑难故障：订阅更新超时、节点绿字却打不开网页、浏览器能开终端不通、关闭软件后断网与切网掉线，提供五步隔离定位树。',
    lead: '遇到断网或速度骤降先别急着重装软件或反复退款。按照“物理链路 → 系统代理残余 → 内核与DNS → 订阅状态 → 远端节点”五层由近及远逐项排查，一分钟即可准确定位病灶。',
    showShandianshuCta: false,
    sections: [
      {
        id: 'five-step-tree',
        heading: '五步标准故障定位决策树',
        table: {
          headers: ['典型故障现象', '高频底层根因', '可立即验证的修复操作'],
          rows: [
            ['导入或刷新订阅提示超时 / 失败', '旧订阅域名干扰、陷入失效代理死锁或 UA 错位', '切换“直连/代理更新”方式，或登录官网获取最新备用域名（详见 [D-08](/dossier/subscription-link-security-and-hygiene/)）'],
            ['全部节点测速均呈现 Timeout', '本地物理断网、系统时间偏差大或客户端内核版本过老', '核对系统自动校时、升级至新版 Mihomo/sing-box，并查套餐是否超额'],
            ['延迟测试绿字正常却打不开网页', '本地 DNS 污染泄露、Fake-IP 冲突或模式误选直连', '确认运行在 Rule 模式，关闭系统私人 DNS 与浏览器内置安全 DNS 并清缓存'],
            ['浏览器通畅但终端 / Cursor 超时', '命令行与 IDE 未读取系统 HTTP 代理', '安装服务模式并开启客户端 TUN 虚拟网卡模式（详见 [D-10](/dossier/tun-mode-vs-system-proxy-architecture/)）'],
            ['退出软件后整个电脑突然断网', '异常退出未清除系统代理端口设置', '前往系统网络设置 → 代理，手动关闭“使用代理服务器”开关']
          ]
        }
      }
    ],
    faqs: [
      {
        q: '为什么刚在官网续费充值完毕，客户端里的节点还是连不上？',
        a: '部分服务商在账户超流停用或续费变更套餐后，除了后端自动恢复外，还需要你在代理客户端里手动点击一次「更新订阅（Update Profile）」以刷新最新下发状态；若仍不行可切换另一个区域节点测试。'
      },
      {
        q: '如何把问题清晰反馈给服务商工单客服？',
        a: '提供具体有用的线索：说明自己所处运营商网络（电信/联通/移动）、使用的开源客户端名称及内核版本、对比手机 5G 热点的测试结果，以及截取脱敏后的客户端 Logs 报错行（严禁包含完整订阅 URL 与个人 Token）。'
      },
      {
        q: '本地电脑和手机切换不同 Wi-Fi 或移动网络时总出现间歇断网，优先调整哪项设置？',
        a: '首先检查客户端是否开启了系统代理后未自动关闭或遗留了旧代理端口，其次排查桌面端是否因开启睡眠休眠切断网卡导致 TUN 服务进程挂起，参考对应操作系统手册重启核心或切换到更稳定的规则分流配置通常即可解决。'
      }
    ],
    relatedDossiers: ['subscription-link-security-and-hygiene', 'dns-leak-and-fakeip-routing-guide', 'linux-desktop-and-server-proxy-workflow'],
    relatedTopics: [
      { title: '网络稳定性排查全流程', path: '/tech/network-stability-troubleshooting/', desc: '深入阅读系统排障技术专题' },
      { title: '故障诊断工具指南', path: '/tools/fault-diagnosis/', desc: '使用 curl -x 命令行直探隧道' },
      { title: 'Windows客户端手册', path: '/clients/windows/', desc: 'Windows系统残留与服务模式修复' }
    ]
  },

  {
    path: '/articles/',
    badge: 'RESEARCH INDEX // ALL DOSSIERS',
    title: '情报研究更新（20篇核心研究问题 + 全站深度专题索引）',
    metaTitle: '情报研究更新：20篇核心研究档案与全站深度文章总览 | 机场情报观察站',
    metaDescription: '汇总机场情报观察站全部20篇独立原创核心研究档案（D-01至D-20）、8篇免费与低价专题研究、11篇技术专题以及工具/AI/客户端全站深度教程索引。',
    lead: '机场情报观察站全站深度内容中枢。除了首页显式展示的20个核心研究问题完整档案外，您还可以从这里直达四类低价研究、技术架构专题与全部诊断工具文章。',
    widget: 'articles-index',
    showShandianshuCta: false,
    sections: [
      {
        id: 'research-scope',
        heading: '内容创作、去重校订与真实性维护标准',
        paragraphs: [
          '全站每一篇研究文章均围绕独立的搜索意图与实际知识价值独立撰稿，拥有三个不同切入角度的实质性小节与多条深度问答 FAQ。观察站坚持不通过机械替换品牌名拼凑文章，也不编造不存在的 2027 实测跑分或虚构优惠条款；每当新增专题前均先对既有索引库做意图与段落查重。'
        ]
      }
    ],
    faqs: [
      {
        q: '面对这么多研究档案，新手应该优先读哪几篇？',
        a: '推荐入门三部曲：先看 [D-01 价格带分层图谱](/dossier/23-brands-price-line-landscape/) 建立预算坐标，再看 [D-06 8元低价试错与倍率检查](/dossier/entry-tier-8-yuan-plans-risk-boundary/) 与 [D-20 优惠码核验与六步标准](/dossier/coupon-verification-and-unverified-claims/)，随后按手中设备型号跳到对应系统客户端手册配置即可。'
      },
      {
        q: '全站新增了 12 个核心专题页面后，原来的 20 篇核心研报 URL 会变吗？',
        a: '不会。既有全部 20 篇研究档案、23 家品牌独立详情页与全平台客户端手册均完整保留原有语义路径，新增的推荐、2027前瞻、排行榜与低价四大专题均以独立互链形式与之协同，不改动任何已收录历史路径。'
      },
      {
        q: '如何在不堆砌重复内容的前提下区分这么多不同主题的文章？',
        a: '观察站对每类内容建立了严格意图边界与全站自动化查重校检机制：核心研报侧重单一技术/决策深度剖析，大词专题侧重跨品牌对比表与场景选择流程，工具与系统手册侧重可执行的步骤命令与排障表格，全库长段落 0 重复。'
      }
    ],
    relatedDossiers: ['23-brands-price-line-landscape', 'iepl-architecture-and-congestion-resilience', 'coupon-verification-and-unverified-claims'],
    relatedTopics: [
      { title: '免费与低价专题（8篇）', path: '/budget-free/', desc: '免费/一元/一分/便宜机场深度解析' },
      { title: '网络工具实验室（11篇）', path: '/lab/network-tools/', desc: 'IP/DNS/WebRTC/延迟路由教程' },
      { title: 'AI工具观察（12篇）', path: '/lab/ai-tools/', desc: '8大分类及12款主流 AI 连接与配置指南' },
      { title: '一级客户端教程中心（6端）', path: '/clients/', desc: '全平台安装、订阅导入、TUN与排障手册' }
    ]
  },

  {
    path: '/about/',
    badge: 'OBSERVATORY CHARTER',
    title: '关于研究站（编辑准则、数据边界与商业合作披露）',
    metaTitle: '关于机场情报观察站：建站定位、数据原则与商业披露 | 机场情报观察站',
    metaDescription: '了解机场情报观察站（jichangqingbao.click）的独立观察架构、23家服务商统一受控数据源原则、未验证边界标注准则、隐私安全承诺与联系邮箱。',
    lead: '机场情报观察站（AIRPORT INTELLIGENCE OBSERVATORY）是一家专注于跨境网络传输技术拆解、客户端工程手册与服务商参数透明档案构建的独立信息站点。',
    showShandianshuCta: false,
    sections: [
      {
        id: 'mission-and-rules',
        heading: '一、编辑独立性与数据真实性三条底线',
        bullets: [
          '受控统一数据源驱动：全站所有列表、排行、价格对比、优惠码展示与品牌详情均读取自唯一受控文件 `services.json`，彻底杜绝同一站点内前后价格或入口链接自相矛盾。',
          '严守“未验证”与“待核实”披露纪律：观察站拒绝迎合市场制造虚高测速神话——所有未经全网统一测试的速率、延迟、节点地区总数、流媒体解锁结果与官网动态退款条款均如实标注待核实。',
          '服务端 302 受控保护直达：全部购买按钮通过站内服务端 HTTP 302 接口转发，静态页面、公开 JSON 与站点地图绝不泄露任何原始推广地址或邀请参数，且不设置二次确认弹窗阻拦。'
        ]
      },
      {
        id: 'commercial-disclosure',
        heading: '二、商业合作披露与展示序列说明',
        paragraphs: [
          '本站展示的23家机场品牌直达入口包含合作推介链接（其中闪电鼠为站内重点商业观察合作样本）。当读者通过站内按钮访问目标品牌官网并发生订阅行为时，观察站可能获得合作方支付的渠道维护佣金，用于维持站点基础设施及内容研发成本。',
          '这种商业合作关系不会增加读者在品牌官网的任何购买开支（配合公开核验的优惠码反而能协助节省首购支出），也不会改变本站对“无优惠码”“线路未提供（如边缘节点）”及各类未验证边界的如实标注原则。'
        ]
      },
      {
        id: 'privacy-and-contact',
        heading: '三、访客隐私保护承诺与联系通道',
        paragraphs: [
          '本站采用全静态页面生成架构，不设用户账户系统，不追踪访客个人代理订阅链接，实验室交互预算工具完全在本地浏览器端离线运行。如您在核查中发现任何建档品牌的价格调整、优惠码失效或技术教程疏漏，欢迎致信：`editorial@jichangqingbao.click`。'
        ]
      }
    ],
    faqs: [
      {
        q: '通过机场情报观察站的官方购买按钮进入品牌官网，会泄露我的个人配置吗？',
        a: '绝对不会。点击直达入口时服务端仅返回一个 `Referrer-Policy: no-referrer` 的 HTTP 302 跳转指令，你的账号注册、密码、支付结算与未来生成的节点订阅均仅发生在对应服务商官方站点内，本站完全接触不到。'
      },
      {
        q: '如果某个品牌停运或变更了起步价，研究站会同步更新吗？',
        a: '会的。观察站采用单一受控文件 `services.json` 驱动全站渲染，核心数据层每次核实价格调整、优惠码变动或新增研究档案并重新构建后，全站所有列表页、品牌详情页、价格观察表、优惠码整理表与排行榜都会在同批次内自动同步刷新最新标注。'
      },
      {
        q: '如何查看观察站具体的评测指标口径、隐私零追踪说明与反馈纠错渠道？',
        a: '所有站务规范页面均已独立建档公开：可在页脚「规范与声明」栏或站内直链随时查阅 [评测标准](/evaluation-standards/)、[商业合作声明](/commercial-disclosure/)、[隐私政策](/privacy-policy/)、[免责声明](/disclaimer/) 与 [联系方式](/contact/)。'
      }
    ],
    relatedDossiers: ['coupon-verification-and-unverified-claims', '23-brands-price-line-landscape', 'subscription-link-security-and-hygiene'],
    relatedTopics: [
      { title: '评测标准', path: '/evaluation-standards/', desc: '查阅五维透明观察框架' },
      { title: '商业合作声明', path: '/commercial-disclosure/', desc: '查看展示序列与推介披露' },
      { title: '隐私政策与联系方式', path: '/privacy-policy/', desc: '零追踪承诺与纠错通道' }
    ]
  },
  ...GOVERNANCE_PAGES
];
