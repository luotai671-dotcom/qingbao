export const AI_TOOLS_01_05 = [
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    categorySlug: 'chat',
    categoryName: 'AI对话助手',
    officialUrl: 'https://chatgpt.com/',
    tagline: 'OpenAI 推出的旗舰级多模态对话、深度推理、联网检索与文件分析工作台，对出口国家合规清单与 IP 声誉评分高度敏感。',
    metaTitle: 'ChatGPT 深度使用与联网配置指南：功能对比、风控排查与客户端协同 | 机场情报观察站',
    metaDescription: '全面详解 ChatGPT 的核心功能场景、账户注册初始化流程、免费与付费层级边界、多端系统兼容性、Cloudflare 拦截与断流排查及同类模型选型对比。',
    updatedAt: '2026-12-18',
    readTime: '9 分钟',
    relatedArticles: [
      { title: 'D-12 · 出口 IP 归属与纯净度联合排查', path: '/dossier/ai-services-ip-purity-and-region-unlock/', desc: '联用 IPinfo、Scamalytics 与 Ping0 定位验证码循环' },
      { title: 'Claude 深度联网与防风控指南', path: '/ai/claude/', desc: '对比 Anthropic 在代码与长文本场景下的风控特征' },
      { title: 'AI对话助手分类观察', path: '/ai/category/chat/', desc: '查看对话式大模型共通锁区与分流规范' },
      { title: 'Windows客户端手册', path: '/clients/windows/', desc: '开启 TUN 模式解决桌面原生 App 连不上问题' }
    ],
    sections: [
      {
        id: 'chatgpt-positioning-scenarios',
        heading: '一、ChatGPT 产品定位、能力版图与典型使用场景',
        paragraphs: [
          '作为率先普及生成式对话交互的通用人工智能平台，ChatGPT 已从早期的纯文本聊天窗口演进为集复杂逻辑推理、实时联网检索、内置 Python 数据分析沙箱、多模态图像识别生成以及低延迟语音交流于一体的综合工作台。无论用户需要快速理解陌生领域的专业概念，还是处理需要多轮上下文迭代的复杂方案，它都能提供结构化的分步辅助。',
          '在具体业务与学习场景中，ChatGPT 尤其擅长四类高频任务：第一是学术与行业调研辅助，包括外文文献提炼、多语言技术术语对照翻译及对比结构拆解；第二是办公文档草拟与结构优化，如起草结构严谨的邮件、会议纪要梳理和周报归纳；第三是研发原型设计，能够根据描述编写测试脚本、校验 SQL 查询逻辑并解释报错堆栈；第四是通过上传电子表格或文本资料直接完成清洗统计与图表原型输出。'
        ],
        bullets: [
          '多模态文档解析：支持直接拖拽 PDF、CSV、截图与长文本代码片段发起跨文件归纳问答。',
          'Canvas 与联网检索协同：针对写作与编程场景提供侧边独立编辑画布，并在开启搜索后展示参考网页出处。',
          '定制指令与记忆管理：支持在设置中配置长期背景偏好，减少每次新建对话重复说明身份与格式要求的繁琐步骤。'
        ]
      },
      {
        id: 'chatgpt-onboarding-ui-steps',
        heading: '二、ChatGPT 账户注册、工作台界面剖析与标准上手操作步骤',
        paragraphs: [
          '启用 ChatGPT 前，首先需要一个稳定的个人邮箱用于注册与二次验证（支持独立海外邮箱账号或主流第三方快捷授权登录），部分地区或风控场景在首次使用高级语音与账号安全验证时仍可能要求绑定受支持地区的短信验证通道。进入官网后，整个操作界面布局十分克制：左侧边栏集中管理历史会话搜索、自定义应用（GPTs）入口与个人账号菜单；中央为对话主舞台与输入区，支持附件上传、开启联网检索与切换不同推理模式；右上角则包含临时聊天开关与共享操作。',
          '为降低首次初始化或日常登录触发不必要安全验证的概率，建议严格按照以下标准顺序完成网络核验与工作区启用：'
        ],
        steps: [
          '1. 预先核查节点区域：打开客户端选定日本、新加坡或美国等处于官方开放许可列表的单一节点（切忌挂自动测速切换），并通过 [IPinfo.io 教程](/tools/ipinfo/) 与 [Ping0.cc 检测](/tools/ping0/) 确认归属国与标称一致。',
          '2. 隔离浏览器指纹隐患：先运行 [DNSLeakTest](/tools/dnsleaktest/) 确保海外解析走远端代理，并检查浏览器未向页面泄漏国内真实本地时区或 WebRTC 地址。',
          '3. 完成账号登录与基础偏好设置：访问官网点击注册或登录，进入左下角账号「Settings」面板，根据个人需要设置默认回复语言偏好，并评估是否关闭「Improve the model for everyone」以保护敏感工作资料隐私。',
          '4. 配置分流专属策略组：在代理客户端规则中将 `geosite:openai` 指向手动锁定的高信誉节点组，在电脑桌面端同时使用官方客户端时务必参照 [Windows客户端手册](/clients/windows/) 开启 TUN 接管全局进程。'
        ]
      },
      {
        id: 'chatgpt-tiers-and-compatibility',
        heading: '三、OpenAI 免费与付费功能边界及多终端系统兼容性对照',
        paragraphs: [
          'OpenAI 采用分层订阅模式满足从轻度查询到重度工程研发的差异化需要。免费账户通常可以使用基础模型与部分联网检索功能，但在高峰时段面临单日推理额度上限、高级多模态分析次数限制及文件上传容量约束；升级个人付费计划（Plus / Pro 等）或团队协作版后，通常可获得显著更高的消息配额、优先访问强推理型号、完整画布与自定义工具创建权以及更高的语音与图像生成并发额度。具体月费定价、各等级实时调用限额与最新模型开放权益以官网结算页实时公示为准，切勿轻信非官方渠道的低价共享合租号。',
          '在多终端兼容性方面，ChatGPT 官方已覆盖网页端及四大桌面/移动系统，但不同平台的底层代理读取机制存在明显差异：'
        ],
        table: {
          headers: ['终端平台', '官方入口 / 客户端形态', '代理接管要求与兼容性重点', '典型故障预防建议'],
          rows: [
            ['Web 网页端 (全系统)', '现代浏览器直接访问', '支持常规系统代理或浏览器代理；最容易受残留 Cookie 与扩展拦截影响', '遇到验证死循环先清理站点 Cookie 并切至无痕窗口测试'],
            ['Windows 桌面客户端', 'Microsoft Store / 官方安装包', '桌面原生与微软商店应用常跳过浏览器扩展，必须安装 Service Mode 并开 TUN', '若商店安装受限可改用网页版 PWA，开启 TUN 确保主进程连通'],
            ['macOS 桌面客户端', 'Apple Silicon 官方 dmg 应用', '依赖系统 Network Extension 或本地代理接管，休眠唤醒后需防连接池半开失效', '参考 macOS 手册批准网络扩展权限，唤醒异常时切节点刷新'],
            ['iOS / Android App', '海外区官方商店正版应用', '需全程关闭国内私人 DNS，确认 `oaiusercontent.com` 等资产域命中分流', '切勿在同一部手机频繁切换多国免费节点登录付费账号']
          ]
        }
      },
      {
        id: 'chatgpt-network-limits-troubleshooting',
        heading: '四、常见网络连接异常、风控限制红线与稳定路由调优',
        paragraphs: [
          '围绕 ChatGPT 的日常报错绝大多数并非服务器宕机，而是出口合规性与传输连续性问题。最常见的拦截提示「Access Denied」或所在国家不可用，通常发生在误用了香港节点、小众未更新地理库广播 IP 或触发了本地 [IPv6双栈泄漏](/tech/ipv4-vs-ipv6/) 暴露了真实接入网关的情况下；另一类高频困扰则是「Cloudflare 无限循环人机验证」，背后主因往往是共用了 [Scamalytics](/tools/scamalytics/) 欺诈分值偏高的免费机场节点或同出口下存在大量爬虫脚本并发。',
          '此外，在生成超长代码或深度综述时页面忽然中断并抛出「Network error」，多半归因于客户端开启了低阈值自动测速切线（导致 SSE 长连接中途换 IP）或普通线路晚高峰出现连续数秒丢包。使用边界方面，严禁利用同一付费账号在十几分钟内横跨多个大洲机房测试，也不应将未脱敏的公司财务账簿或核心密钥直接输入未关闭训练共享开关的公有会话。长期工作流推荐搭配稳定的 [IEPL专线](/tech/iepl/) 或 [IPLC专线](/tech/iplc/)，并遵循「规则分流 + 手动固定单一国家节点 + 定期更新二进制规则集」三项准则。'
        ],
        bullets: [
          '手机 App 能进历史列表却发不出新消息：检查客户端分流规则是否漏掉了附件上传与静态资源域 `oaiusercontent.com`、`oaistatic.com`。',
          '网页始终白屏或输入框无响应：排查浏览器隐私屏蔽插件是否拦截了校验脚本，或在 [DNS与网络诊断](/tech/dns-diagnostics/) 指引下纠正 Fake-IP 冲突。',
          '声音对话功能一直处于连接中：语音实时流依赖 UDP 或特定长连接通道，确认所选节点与客户端均支持完整的长连接与 UDP 转发。'
        ]
      },
      {
        id: 'chatgpt-peer-comparison',
        heading: '五、主流 AI 对话助手横向对照与多模型搭配选型策略',
        paragraphs: [
          '没有哪款通用大模型能够在所有任务上同时做到绝对第一，结合各平台特点与自身网络条件进行互补配置，往往比单押单一会员更具性价比。下方对比表基于公开产品定位与网络风控特征梳理三大主流对话平台核心差异：'
        ],
        table: {
          headers: ['评估维度', 'ChatGPT (OpenAI)', 'Claude (Anthropic)', 'Google Gemini'],
          rows: [
            ['核心交互强项', '通用全能、语音/图像/Python 沙箱生态均衡', '超长代码重构、架构文本质感细腻、Artifacts 预览', '超长上下文吞吐、原生多模态及 Google 套件协同'],
            ['出口 IP 审查敏感度', '高（严格排除香港及高欺诈共享机房段）', '极高（重度防范高风险共享 IP 与频繁跳区注册）', '中偏高（同时校验出口国家与 Google 账号关联地区）'],
            ['典型适用推荐', '日常全方位生产力主力、多端语音及综合研究', '全栈开发重构、长篇专业写作与精准规范执行', '超长 PDF/视频摘要及 Gmail/Docs 生态用户']
          ]
        }
      }
    ],
    faqs: [
      {
        q: '为什么部分机场宣传香港节点也能打开 ChatGPT，而自己直连却被拒绝？',
        a: 'OpenAI 官方服务条款并不直接支持传统香港 IP。少数机场的香港节点之所以看似可用，是因为服务商在后端配置了隐性二次落地分流或流媒体/AI 转发代理，把相关域名流量偷偷转送到了美国或新加坡落地。此类配置在全库 23 家服务商中属于未验证的动态变化能力，稳妥起见仍建议手动选用明确标注的日本、新加坡或美国节点。'
      },
      {
        q: '频繁切换不同的机场节点，真的会导致 ChatGPT 账号被降级甚至封停吗？',
        a: '如果短时间内跨越多个不同国家的大洲出口频繁刷新页面并发起高密度对话，叠加使用了被大量滥用的共享低质量 IP，确实很容易触发安全网关的风控拦截，表现为反复弹窗校验、功能受限或临时退出登录。锁定单一可靠区域的稳定节点长期使用，是最直接有效的保护办法。'
      },
      {
        q: '浏览器里聊得很顺畅，为什么 Windows 或 macOS 官方桌面客户端一直转圈报错？',
        a: '因为官方桌面客户端属于独立可执行程序，不像 Chrome 扩展那样总是严格遵循浏览器代理插件配置。在 Windows 上需按照手册安装服务模式并开启 TUN 虚拟网卡接管；macOS 上除开启增强模式外，还需注意笔记本合盖唤醒后刷新一次节点连接池。'
      },
      {
        q: '使用 8 元起步的入门机场访问 ChatGPT 够用吗？',
        a: '纯文本对话本身消耗的流量非常温和，8 元起步档完全能覆盖日常文字提问与轻量研究；但前提是所选节点的出口 IP 声誉尚可且不经常丢包。建议先以单月付费试错，并通过站内 IP 纯净度检测工具核验该节点的可用性与稳定度。'
      }
    ]
  },

  {
    slug: 'claude',
    name: 'Claude',
    categorySlug: 'chat',
    categoryName: 'AI对话助手',
    officialUrl: 'https://claude.ai/',
    tagline: 'Anthropic 研发的长文写作与工程代码重构模型，凭借细腻指令遵循著称，同时以全网最严苛的出口 IP 与防滥用审查闻名。',
    metaTitle: 'Claude 深度联网配置与防封号排查指南：风控原理、操作流程与对比 | 机场情报观察站',
    metaDescription: '深入解读 Claude.ai 的账户注册门槛、Artifacts 工作区实操、付费层级差异、全端网络配置、极端严苛 IP 风控红线及同类模型对比策略。',
    updatedAt: '2026-12-18',
    readTime: '9 分钟',
    relatedArticles: [
      { title: 'ChatGPT 深度联网与配置指南', path: '/ai/chatgpt/', desc: '对照 OpenAI 区域规则与多端接管方式' },
      { title: 'Cursor AI 编程配置指南', path: '/ai/cursor/', desc: '了解如何在 IDE 中稳定调用 Claude 编程能力' },
      { title: 'Scamalytics IP 风险检测教程', path: '/tools/scamalytics/', desc: '上号前必做的出口地址欺诈分值体检' },
      { title: 'BrowserLeaks 隐私防泄漏检测', path: '/tools/browserleaks/', desc: '排查 WebRTC 与时区不一致导致的静默风控' }
    ],
    sections: [
      {
        id: 'claude-core-capabilities',
        heading: '一、Claude 核心技术定位、代码专长与主要应用场景',
        paragraphs: [
          '由 Anthropic 打造的 Claude 系列模型在当前主流大语言模型中形成了鲜明的差异化口碑：它格外重视长文档逻辑连贯性、代码工程全局重构能力以及对复杂约束条件的精准遵循，文字输出风格通常更少出现僵硬的机器模板感。对于软件工程师、技术架构师与长文深度写作者而言，Claude 是极具竞争力的核心生产工具。',
          '配套的 Artifacts 交互侧边栏进一步拓宽了实际工作场景：当要求模型生成前端页面原型、SVG 架构图、React 组件或结构化分析报告时，右侧画布会即时渲染可交互预览效果，无需频繁复制代码到本地环境即可完成多轮微调。同时，Projects 项目空间支持将多份设计规范、接口文档或品牌写作风格指南固定为长期背景上下文，特别适合中大型持续性项目协作。'
        ],
        bullets: [
          '工程重构与排错：支持一次性输入多个关联源码文件与测试报错日志，分析模块间隐性依赖并提出安全修改建议。',
          '严谨文本与审校：适用于技术白皮书、合约审读要点梳理、长篇学术文献逻辑归纳以及多语言本地化润色。',
          '低幻觉指令遵循：当明确划定输出格式、禁用词红线与参考资料边界时，能够较好守住内容规范。'
        ]
      },
      {
        id: 'claude-account-workspace-steps',
        heading: '二、Claude 账号安全注册、工作区功能面板与实操接入流程',
        paragraphs: [
          '与其他对话平台相比，Claude 在账户创建初期就会启用更严格的身份与地区校验。用户需要准备干净稳定的邮箱或 Google 账号，并在系统要求时通过受支持国家/地区的短信验证码核验。进入 `claude.ai` 控制台后，主页面保持极简风格：中央对话框下方提供附件上传按钮、模型与深度思考模式切换以及项目空间（Projects）关联选择器；开启 Artifacts 后屏幕将自动左右分栏，实现代码与实时效果并行审视。',
          '因为 Anthropic 对异常注册环境的排查极为敏锐，建立新工作环境时务必遵循以下四步规范，最大限度降低刚登录即被风控的风险：'
        ],
        steps: [
          '1. 预先体检出口 IP 声誉：在打开官网之前，先切换到稳定美国、日本或英国等受支持地区的低复用专线节点，使用 [Scamalytics 教程](/tools/scamalytics/) 与 [BrowserLeaks 检测](/tools/browserleaks/) 确认欺诈分值较低且 WebRTC/IPv6 未泄露真实归属。',
          '2. 保持浏览器环境纯净一致：清理目标站点旧版遗留 Cookie，确保浏览器系统语言、时区与所选可用地区不存在极端冲突，切勿在公开共享的多人免费代理节点下点击注册。',
          '3. 完成邮箱与地区手机号核验：按网页引导填入邮箱验证码及有效支持区域的手机号码完成激活；成功后不要立刻连续大跨度更换十几个国家的 IP 刷页面。',
          '4. 配置独立分流锁区策略：在本地客户端把 `anthropic.com`、`claude.ai` 与 `*.anthropic.com` 划入同一手动选定分组，禁用高频自动测速跳线；使用编辑器扩展调用时开启桌面客户端 TUN 模式。'
        ]
      },
      {
        id: 'claude-tiers-compatibility',
        heading: '三、Claude 免费版与付费版能力分化及全平台终端兼容性',
        paragraphs: [
          'Claude 免费层级即允许用户按动态配额体验主力模型与 Artifacts 预览，但当单次对话附带较多源码文件或进入全网高峰时段时，消息重置窗口与高频对话上限会很快触发冷却提示。升级至个人 Pro、Max 或团队 Team 计划后，核心差异体现在显著扩充的 5 小时滚动配额、高阶推理模型调用优先级、Projects 知识库容量扩容以及更稳定的并发配额保障。具体各等级实时月费标准与动态额度政策请以 Anthropic 官方订阅页面公示为准，切勿通过非正规代充渠道共享账号，以免连带触发风控清退。',
          '全平台设备兼容性与各终端下的网络接入注意事项整理如下表：'
        ],
        table: {
          headers: ['客户端形态', '适用系统平台', '协议与代理兼容要点', '日常运维风险提醒'],
          rows: [
            ['Web 浏览器版', 'Windows / macOS / Linux', '最通用稳定的首选入口，仅需浏览器代理即可完整加载 Artifacts 沙箱', '避免在开启多个强隐私指纹伪装插件时导致 Turnstile 验证无限刷新'],
            ['Claude Desktop 原生端', 'Windows / macOS', '支持 MCP 本地工具连接协议，桌面进程易跳过常规网页代理', '必须依托桌面端 TUN 模式或显式代理，详见 macOS 客户端手册'],
            ['移动端官方 App', 'iOS / Android', '商店下载对苹果/谷歌账号区划有要求，支持语音及相机识图输入', '移动网络 5G 与 Wi-Fi 切换期间若节点掉线切忌连续强行刷新登录']
          ]
        }
      },
      {
        id: 'claude-risk-and-network-rules',
        heading: '四、破解“秒封”谜团：Claude 常见连接障碍与严格防风控守则',
        paragraphs: [
          '在所有海外 AI 工具中，Claude 出现「Your account has been disabled」或登录瞬间直接被风控清退的概率最高。工程经验表明，这往往是三重叠加因素共振的结果：首先是节点出口位于被大量脚本、自动化注册机长期轰炸过的廉价机房网段；其次是用户习惯在未关闭自动切线的机场里同时开着网页聊天和后台插件调用，致使同一个 Session 短时间内先后从新加坡、美国、德国等不同国家访问；第三则是本地存在 [DNS 泄漏](/tech/dns-diagnostics/) 或残留不良本地缓存。',
          '除了防风控红线外，上传十几份源码文件时偶发卡顿或提示上传超时，常源自上传接口域名被漏分流或者上行链路上存在连续丢包。若你以日常代码工程或学术长文研读为主力负载，切记在[机场选购指南](/airport-buying-guide/)指导下挑选信誉表现稳定、具备独立低抖动 [IPLC专线](/tech/iplc/) 的正规服务商，并与同机场的免费试用流或高倍率下载节点做好策略组隔离。一旦确认某一地区节点稳定可用，便长期固定锁定不再轻易挪动。'
        ],
        bullets: [
          '反复弹出 Cloudflare 安全核验框无法通过：该节点极可能已进入高风险名单，请勿硬刷几十次，先在客户端换用同属干净区域的低并发节点再清缓存测试。',
          '桌面应用报错与网页端行为不一致：对照 [Linux客户端手册](/clients/linux/) 或 [Windows客户端手册](/clients/windows/) 核查本地全局代理变量与虚拟网卡路由表。',
          '严禁共享账号或频繁切换大洲：同一账号由多名不同地区的用户交叉使用几乎必然触发异常会话封禁机制。'
        ]
      },
      {
        id: 'claude-peer-selection',
        heading: '五、Claude 与同类研发及对话模型定位对比与选用建议',
        paragraphs: [
          '在实际技术团队与个人工作流中，很多重度用户会结合各自网络环境表现将 Claude 与 Cursor、ChatGPT 等产品组合配置。下表从核心场景、直接联网门槛与风控宽容度角度给出清晰比照：'
        ],
        table: {
          headers: ['对比指标', 'Claude Web / Desktop', 'ChatGPT (OpenAI)', 'Cursor (内置多模型聚合 IDE)'],
          rows: [
            ['最突出优势', '长上下文代码重构、自然中文表达与 Artifacts 预览', '全场景均衡、联网实时检索及 Python 分析沙箱', '深度接入本地全仓库索引、支持直接应用跨文件改动'],
            ['网络风控宽容度', '最严格，极度忌讳高污染共享机房 IP 与跳区', '严格，屏蔽香港及特定地区并监控高频跨区切换', '相对友好，但底层仍需保持稳定低延迟及 TUN 接管'],
            ['推荐网络准备', '锁定单一纯净节点 + 零 WebRTC/IPv6 泄漏检查', '常规支持地区固定节点 + 媒体下载域名完整分流', '低丢包稳定专线 + 完整接管 IDE 后台语言进程']
          ]
        }
      }
    ],
    faqs: [
      {
        q: '为什么大家常说 Claude 比其他 AI 更容易封号？真的是节点问题吗？',
        a: '账号注册手机号归属、支付银行卡地区与网络出口 IP 共同组成了 Anthropic 的风控评分体系。其中普通用户最常见且可控的诱因就是使用了万人共用的廉价污染 IP 池，或在自动测速模式下短时跨越多国节点访问。改用纯净度较高且长期固定单一可用国家的节点，能避开绝大多数无谓误封。'
      },
      {
        q: '如果在某个低质量节点上刚被限制过账号，更换正规机场后还能继续用同一浏览器重开吗？',
        a: '切忌直接原封不动重登。建议彻底清除浏览器内针对 `claude.ai` 与 `anthropic.com` 的所有 Cookie 与本地站点存储（Local Storage），在确认新节点的 [Scamalytics](/tools/scamalytics/) 风险状态正常、无 WebRTC 泄漏且地区受支持后，再通过全新独立资料谨慎评估。'
      },
      {
        q: '用桌面编辑器插件调用官方 API 接口和打开网页版聊天可以走不同节点吗？',
        a: '强烈不建议让同一套账户体系同时从不同国家 IP 发出请求。一旦网页端挂日本节点而本地编辑器因未启用 TUN 走了另一条线路甚至直连，极易被安全系统识别为凭证异地盗用。桌面端应开启 TUN 保证所有本地进程出口完全统一。'
      },
      {
        q: '使用 Claude 遇到上传代码压缩包提示失败或慢，该检查机场的什么指标？',
        a: '上传大文档考验的不是网页测速里的峰值下行，而是链路持续上行稳定度以及节点所在机房与 AWS 相关对象存储服务之间的连通性。优先选用晚高峰丢包极低的专线通道，并确定规则集中没有误把存储上传子域放进直连。'
      }
    ]
  },

  {
    slug: 'gemini',
    name: 'Google Gemini',
    categorySlug: 'chat',
    categoryName: 'AI对话助手',
    officialUrl: 'https://gemini.google.com/',
    tagline: 'Google 打造的原生多模态大模型，具备超长上下文理解、Deep Research 深度追踪与 Google Workspace 套件无缝集成能力。',
    metaTitle: 'Google Gemini 深度联网与地区排查指南：功能边界、IPv6治理与对比 | 机场情报观察站',
    metaDescription: '详尽介绍 Google Gemini 的多模态功能场景、账号地区归属冲突排查、免费与高级计划区别、IPv6 泄漏修复步骤及同类模型对比建议。',
    updatedAt: '2026-12-18',
    readTime: '9 分钟',
    relatedArticles: [
      { title: 'T-09 · IPv4 与 IPv6 双栈协同与泄漏治理', path: '/tech/ipv4-vs-ipv6/', desc: '彻底解决为何节点在美国却仍报地区不支持' },
      { title: 'Google NotebookLM 连接与大文件指南', path: '/ai/notebooklm/', desc: '同属 Google 生态的私有资料研究工作台设置' },
      { title: 'IPv6-Test 双栈泄漏自测教程', path: '/tools/ipv6-test/', desc: '一键排查本机 IPv6 是否绕过代理暴露国内网关' },
      { title: 'AI办公效率分类观察', path: '/ai/category/office/', desc: '了解 Gemini 在 Google 办公生态中的网络要求' }
    ],
    sections: [
      {
        id: 'gemini-overview-scenarios',
        heading: '一、Google Gemini 核心架构特性与多模态办公研究场景',
        paragraphs: [
          '与其他先构建文本底座再外挂多模态插件的路线不同，Google Gemini 从底层设计之初即围绕原生多模态理解与超长上下文处理窗口展开。它不仅能同时吸收长篇技术手册、完整项目源码库、高清长视频画面以及多段音频素材进行整体交叉分析，还天然打通了 Google 搜索实时信息索引。',
          '在实际工作与科研应用中，Gemini 展现出三项鲜明优势：一是 Deep Research 自动多轮研究报告生成，模型可自行拆解检索关键词、浏览数十个公开网页来源并汇总出结构化报告，直接导出至 Google Docs；二是与 Gmail、Google Drive、Sheets 的深度协同，协助一键起草长邮件、从云盘资料里提取关键条款或生成表格公式；三是对非结构化长视频与扫描教材的整体跨页理解能力。'
        ],
        bullets: [
          '百万级长上下文消化：适合一次性喂入数百页产品说明书、全套开源代码结构或整段外语长讲座视频做精准定位。',
          'Google Workspace 生态内嵌：支持在文档与邮件界面右侧直接调用侧边栏，根据已有云盘历史文档上下文自动续写。',
          'Google AI Studio 并行生态：开发者还可在控制台直接调试 API 提示词与超长上下文缓存，适合原型快速验证。'
        ]
      },
      {
        id: 'gemini-setup-and-steps',
        heading: '二、账号地区关联检查、操作界面布局及标准访问配置步骤',
        paragraphs: [
          '使用 Gemini 仅需一个正常可用的 Google 账号，不需要像部分独立平台那样单独验证复杂的海外手机号码，但它会同时核验「当前出口 IP 归属国」与「Google 账号历史关联的国家/地区档案」。打开官网后，页面左侧提供历史会话与 Gems 自定义助手入口，中央输入框支持直接从 Google Drive 导入或本地上传大体积文档，顶部则可切换不同推理版本或启用 Deep Research 任务。',
          '大量用户反馈“明明同台电脑上 Google 搜索与 YouTube 都能正常播放，唯独打开 Gemini 提示目前所在地区暂不支持”，这一经典困局通常与双栈 IPv6 旁路泄漏或 Google 账号关联地区被锁定在受限辖区有关，按以下四步可系统排查并顺畅访问：'
        ],
        steps: [
          '1. 检测本机 IPv6 是否旁路直连：先访问 [IPv6-Test 教程](/tools/ipv6-test/)，确认不存在海外网站能看到的国内运营商 IPv6 地址；若存在，请在客户端设置中关闭 IPv6 或开启系统代理全栈接管。',
          '2. 确认出口节点位于受支持地区：在代理客户端选取美国、日本、新加坡或欧洲主流开放地区节点，避免使用香港节点或尚未更新地区映射的小众落地 IP。',
          '3. 核对 Google 账号关联地区：若切换合规干净节点后依然被拒，可前往 Google 账号与隐私中心核查关联的国家/地区及过往付款资料是否停留在不支持区域，按官方规则调整并重新登录刷新会话 Cookie。',
          '4. 补全生态全域名代理分流：在客户端确认 `gemini.google.com`、`aistudio.google.com`、`*.googleusercontent.com` 与 `*.googleapis.com` 均走同一地区策略组，防止文件上传与文档导出卡死。'
        ]
      },
      {
        id: 'gemini-tiers-and-device-support',
        heading: '三、Gemini 基础版与 Google One AI 高级层级对比及设备兼容矩阵',
        paragraphs: [
          'Google 为普通登录用户免费开放基础 Gemini 网页与移动端对话体验，包含常规文件上传与日常检索问答能力；若需要更庞大的超长上下文配额、最高阶推理型号持续调用、在 Gmail/Docs 内直接启用原生辅助插件以及获赠大容量 Google One 云端存储空间，则需订阅对应个人或 Workspace 企业高级计划。具体各区域定价、实时赠予云存储规格及每日请求阈值以 Google 官方订阅页为准，请务必核实账单地区后再行升级。',
          '在跨端使用与系统整合方面，不同操作系统的具体网络衔接表现如下：'
        ],
        table: {
          headers: ['运行环境', '接入形态', '网络分流与生态集成要点', '常见环境注意事项'],
          rows: [
            ['桌面浏览器', 'gemini.google.com', '必须保证 Google 主域名与 `googleusercontent.com` 同走同一国家节点', '关闭浏览器内置加密 DNS，避免绕过客户端规则产生地区矛盾'],
            ['Android 生态', '系统助理替换 / Gemini App', '易与 Google Play 服务、FCM 推送与系统私人 DNS 产生耦合，建议配合原生分应用代理', '在 Android 端开启客户端时需确保 Google 应用与服务均纳入代理池'],
            ['iOS / iPadOS', 'Gemini 独立 App / Google App', '苹果端需切至海外区 App Store 下载正版客户端，依赖稳定的按需连接保持会话', '注意不要把客户端规则写得过于冗长导致超过系统扩展内存限制']
          ]
        }
      },
      {
        id: 'gemini-limits-ip-leaks-solutions',
        heading: '四、常见地区拒绝报错排查、使用限制与双栈合规建议',
        paragraphs: [
          'Google 基础设施在全球广泛部署了双栈网络与 QUIC（HTTP/3）加速协议，这反而成为不少用户在未规范配置客户端时频频踩坑的原因。一方面，如果家庭宽带光猫默认开启了运营商 IPv6 分配，而本地代理客户端只接管了 IPv4 流量，浏览器就会顺着本地 IPv6 通道直连海外节点或暴露真实来源，直接导致 Gemini 判定地理位置冲突；另一方面，某些节点仅在部分数据库显示为新加坡，但实际 Google 自研位置库仍将其识别为香港或未知地区，此时只有换用经过长期校正的节点方能解决。',
          '使用边界方面，上传至普通免费个人版的资料或受制于隐私与数据留存条款（企业与付费工作区通常具有更严格的数据隔离承诺），因此在将企业核心账目上传分析前应核实当前账号许可。日常建议参照 [DNS与网络诊断](/tech/dns-diagnostics/) 与 [AI工具观察](/lab/ai-tools/) 检查解析是否纯净，并定期用 [IPinfo.io](/tools/ipinfo/) 核实节点双栈一致性。'
        ],
        bullets: [
          'YouTube 正常但 Gemini 报错区域受限：Google 对旗下视频娱乐与生成式 AI 的合规审查力度完全不在同一级别，切不可拿视频是否能播来反推 Gemini 可用性。',
          'Deep Research 跑了几分钟后提示网络中断：后台长时间深度检索要求前端保持活跃会话监听，尽量不要挂在低稳定中转上并关闭自动测速频繁跳线。',
          '手机端点击导出至 Google Docs 没反应：排查是否将 `docs.google.com` 或登录认证域名误放在了直连或冲突分支中。'
        ]
      },
      {
        id: 'gemini-comparison-matrix',
        heading: '五、Google Gemini 与研究型/对话型竞品选型对照表',
        paragraphs: [
          '对比当前主流对话及知识库平台，Gemini 凭借长上下文与文档办公集成展现出极高的实用粘性。下表帮助您理清自身场景究竟应侧重 Gemini、NotebookLM 还是其他工具：'
        ],
        table: {
          headers: ['对比维度', 'Google Gemini', 'Google NotebookLM', 'Perplexity'],
          rows: [
            ['核心强项', '通用多模态对话、超长视频/代码解析、办公套件联动', '严格忠于个人上传私有文献库问答与双人语音播客生成', '高准确度实时全网检索，句句附带原始权威网页出处'],
            ['幻觉控制倾向', '较高创造力兼顾实时检索验证', '极度克制，严格限定在用户提供的原始资料范围内回答', '强引用溯源机制，适合快速核查外部实时事实与出处'],
            ['网络准备共性', '严格校验出口国与 IPv6 一致性及 Google 账号地区', '与 Gemini 同等级别区域限制，且需大文件上传稳定性', '区域限制相对宽松，但前端 Cloudflare 对黑名单 IP 严厉']
          ]
        }
      }
    ],
    faqs: [
      {
        q: '为什么同一台电脑上 Gmail 和 Google 搜索一切正常，唯独打不开 Gemini？',
        a: '因为传统搜索与邮箱并未针对所有区域实施像生成式 AI 那样严苛的地区白名单与双栈地理位置复核。最常见的原因是您选用了香港节点、节点广播定位冲突，或者电脑开启了本地 IPv6 却没在代理软件里完整接管 IPv6 流量。按教程检查 IPv6 泄漏并切换至美国或日本干净节点即可。'
      },
      {
        q: '我的 Google 账号注册很久了，换到美国节点后还是提示不受支持怎么办？',
        a: '除了当前出口 IP，Google 还会参考账号本身关联的服务地区归属（如过去绑定过的付款档案或长期登录地归档）。建议在确保网络出口干净且零 IPv6 泄漏的前提下，检查账号安全与地区关联设置，或先在无痕模式下测试新干净节点是否能够直接加载页面。'
      },
      {
        q: 'Gemini 传大体积 PDF 或视频素材会消耗很多机场流量吗？',
        a: '会的。每次您从本地上传几十兆乃至上百兆的视频、PDF 教材文件时，完整的文件体积都会通过您的代理节点上行传输至海外服务器，直接计入当月套餐用量。在操作大文件分析前应留意套餐剩余流量及该节点的计费倍率。'
      },
      {
        q: 'Deep Research 功能运行比较耗时，中间电脑锁屏或者切线路会有影响吗？',
        a: '后台研究运算虽在 Google 云端进行，但中途频繁切换节点改变出口地区仍可能导致前端回传鉴权失效或触发安全重新校验。开启研究任务后建议保持稳定单一节点并待报告生成导出完成后再切换。'
      }
    ]
  },

  {
    slug: 'cursor',
    name: 'Cursor',
    categorySlug: 'coding',
    categoryName: 'AI编程工具',
    officialUrl: 'https://www.cursor.com/',
    tagline: '基于 VS Code 深度重构的 AI 原生代码编辑器，凭借 Tab 多行智能预测与 Agent 跨文件自动化重构重塑研发体验。',
    metaTitle: 'Cursor AI 编程编辑器深度联网与排障指南：TUN设置、HTTP/2与选型 | 机场情报观察站',
    metaDescription: '详细讲解 Cursor 的全仓库索引与 Agent 功能、账号注册及模型切换、免费与付费配额机制、TUN 模式解决客户端不走代理及与 GitHub Copilot 对比。',
    updatedAt: '2026-12-18',
    readTime: '9 分钟',
    relatedArticles: [
      { title: 'AI编程工具分类观察', path: '/ai/category/coding/', desc: '了解桌面编辑器与语言服务器的联网共通规范' },
      { title: 'GitHub Copilot 联网排障指南', path: '/ai/github-copilot/', desc: '对比内置 IDE 插件与独立 AI 原生编辑器差异' },
      { title: 'D-10 · TUN 虚拟网卡与系统代理深度对比', path: '/dossier/tun-mode-vs-system-proxy-architecture/', desc: '解决浏览器通畅但桌面 IDE 报错超时的根因' },
      { title: 'D-14 · 远程办公、GitHub 与 SSH 长连接保活', path: '/dossier/remote-work-github-ssh-stability/', desc: '降低开发工具在晚高峰连续掉线与丢包的调优方案' }
    ],
    sections: [
      {
        id: 'cursor-positioning-workflow',
        heading: '一、Cursor 编辑器产品定位、核心功能与全栈开发场景',
        paragraphs: [
          'Cursor 并非普通的插件扩展，而是直接基于开源 Visual Studio Code 内核进行底层改造的 AI 原生集成开发环境（IDE）。它保留了绝大多数开发者熟悉的快捷键、主题与原有扩展生态兼容，同时将大模型推理深度揉入编辑器核心链路之中，打破了“一边在浏览器窗口复制粘贴代码、一边切回本地编辑器人工定位”的传统割裂模式。',
          '在实际研发周期里，Cursor 的生产力集中于三大核心场景：首先是智能 Tab 多行预测与跨行光标跳转，可根据刚改完的一个变量名自动顺推下一处需要同步调整的接口定义；其次是行内局部精准改写与跨文件 Agent 代理重构，能够自动检索全项目代码库索引（Codebase Indexing），理解上下游引用关系后跨多个文件同步完成功能迭代与单元测试编写；第三是内置终端报错一键分析，运行命令行报错后可直接在原地发起原因定位与补丁修复。'
        ],
        bullets: [
          '全库向量语义索引：自动对当前打开的项目文件夹生成加密哈希向量索引，提问时无需手动一个个 `@` 引用全部依赖文件。',
          '多主流大模型自由调度：可在工作区根据任务复杂度在多款顶尖编程推理模型之间灵活切换。',
          '本地隐私模式（Privacy Mode）：支持在后台设置开关，确保工程核心业务代码不被留存用于云端模型再训练。'
        ]
      },
      {
        id: 'cursor-onboarding-ide-steps',
        heading: '二、Cursor 账户初始化、工作区界面构成及联网接管实操步骤',
        paragraphs: [
          '下载官方对应操作系统安装包后，首次打开会提供从现有 VS Code 一键迁移全部扩展、字体与快捷键布局的向导。操作界面核心分为左侧文件树与代码搜索区、中央多页签代码编辑区（选中代码块即可按组合键唤起局部生成）、右侧对话/Agent 侧边面板以及底部内置终端。由于 Cursor 后台同时包含本地 Electron 主框架、Node 辅助子进程与语言服务器（LSP）高频通信，很多开发新手最常遇到的障碍就是网页一切正常但编辑器死活连不上模型接口。',
          '为确保索引同步、Tab 补全与终端指令一次到位稳定连通，建议按照以下四步部署本地网络环境：'
        ],
        steps: [
          '1. 完成账户登录与隐私模式配置：前往官网注册并登录账户，随后在编辑器右上角齿轮设置中进入「General → Privacy Mode」按实际安全需求确认启用隐私保护，并核对当前工作区索引排除列表（`.cursorignore`）避免上传冗余构建产物目录。',
          '2. 在代理客户端开启 TUN 虚拟网卡模式：由于桌面 IDE 后台语言进程普遍不读取系统 HTTP 网页代理开关，请参照 [Windows客户端手册](/clients/windows/)（需先装 Service Mode）或 [macOS客户端手册](/clients/macos/)（批准 System Extension）开启三层 TUN 接管。',
          '3. 补全编辑器显式代理与连接测试：若暂时不便全局开 TUN，可在 Cursor 设置页搜索 `http.proxy`，填入本地客户端混合监听地址（例如 `http://127.0.0.1:7897`），并在编辑器内点击「Cursor Settings → Network → Run Diagnostics」测试 HTTP/2 与流式连接健康度。',
          '4. 校验局域网开发服务不受影响：确保代理规则前端保留 `127.0.0.0/8`、`192.168.0.0/16` 与 `localhost` 直连白名单，使本地数据库、Docker 容器及前后端热重载服务继续高速直连。'
        ]
      },
      {
        id: 'cursor-tiers-os-compatibility',
        heading: '三、Cursor 免费与付费计划边界及四大桌面系统运行兼容对比',
        paragraphs: [
          'Cursor 对新注册账户通常会提供一段限额体验期，之后基础免费层级依然保留基础补全与有限次数常规问答，但重度模型调用配额与索引并发优先级均会受到显著限制；升级至个人 Pro 或企业 Business 计划后，核心权益集中体现在高额度快速响应配额（Fast Requests）、无限制基础智能 Tab 补全以及团队集中隐私保护管控政策。各等级实时美元定价、快慢请求配额数及当期模型支持矩阵请以官方定价页面即时公示为准。',
          '不同桌面平台与远程开发架构下，Cursor 的联网表现各有侧重：'
        ],
        table: {
          headers: ['系统与运行架构', '桌面代理兼容特征', '高频网络排障重点', '推荐配套配置'],
          rows: [
            ['Windows 10/11', '默认跳过普通系统代理较普遍，强依赖 TUN 或内置 `http.proxy`', '排查 Windows Defender / 公司防火墙阻拦与残留无效环境变量', '启用 Clash Verge Rev Service Mode + TUN 并保留局域网跳过'],
            ['macOS (Apple Silicon)', '自带原生 ARM64 包性能优异，易遇合盖休眠后长连接失效', '注意与 `~/.zshrc` 代理环境变量及公司内网路由冲突', '开启增强模式 TUN 并在规则组中将 `cursor.sh` / `cursor.com` 固定锁区'],
            ['Linux / AppImage', '依赖内核配置 `TUN` 权限或全局环境变量透传', '若在无 root 桌面运行需检查 `/dev/net/tun` 与 `setcap` 权限', '参照 Linux 客户端手册配合 mihomo / sing-box 透明代理运行'],
            ['WSL2 / Remote SSH 远程开发', '远程扩展宿主机在 Linux 容器或远端服务器上执行网络通信', '弄清请求究竟从本地 PC 发出还是从远端服务器直接发出', 'Windows 11 WSL2 可开启 `networkingMode=mirrored` 共享宿主机 TUN']
          ]
        }
      },
      {
        id: 'cursor-network-limits-http2',
        heading: '四、破解 HTTP/2 报错与连接超时：网络限制、使用注意事项与专线建议',
        paragraphs: [
          '使用 Cursor 期间最具代表性的故障莫过于右下角突然弹出「Connection failed」或「Error: ConnectError / HTTP/2 protocol error」。这背后通常有两重技术成因：其一是部分老旧代理中转链路或早期协议栈对多路复用 HTTP/2 长连接兼容性不佳，甚至客户端内部开启了不稳定的连接池复用；此时可先尝试在 Cursor 设置中搜索 `cursor.general.disableHttp2`，勾选回退到 HTTP/1.1 往往能迅速缓解超时；其二是使用了高丢包的廉价普通线路，导致每几百毫秒触发一次的代码联想请求和几十兆的代码库索引上传频频卡死。',
          '在项目数据安全与合规注意事项方面，千万不要为了图省事将带有公司敏感凭证（`.env`、私钥证书）的文件留在未配置 `.cursorignore` 忽略名单的目录中同步索引；同时避免在免费未知节点池里频繁登录切换大洲区域，以免引发账户异常状态拦截。针对重度编码工作流，建议结合 [IEPL与IPLC对比研究](/tech/iepl-vs-iplc/) 选用晚高峰丢包极低、连续性稳定的专线节点，保障全天编写思路不被断线打断。'
        ],
        bullets: [
          '编辑器内能对话但索引（Codebase Indexing）一直卡在 0%：检查是否误屏蔽了大体积上传域名或上行链路存在严重丢包；大型仓储请先排除 `node_modules`、`dist` 等构建目录。',
          '网络诊断工具中 DNS 或 Ping 全红：检查是否未关闭旧版终端环境变量 `HTTPS_PROXY` 指向了一个已经退出的旧端口（如旧配置 `7890`）。',
          '同时使用本地大模型插件或内网 Git：在代理分流策略顶部明确把公司内部 Git 域名和内网私有网段设为 DIRECT。'
        ]
      },
      {
        id: 'cursor-vs-copilot',
        heading: '五、AI 编程工具横向比较：Cursor 与 GitHub Copilot 选型决策',
        paragraphs: [
          '许多开发者在选型时会在重构生态独立的 Cursor 与依托微软 GitHub 原生体系的 GitHub Copilot 之间权衡。下表从编辑器侵入度、多模型选择、网络接管要求与工程协作特征四个维度梳理二者核心区别：'
        ],
        table: {
          headers: ['对比维度', 'Cursor', 'GitHub Copilot', '其他 IDE 内置插件方案'],
          rows: [
            ['架构形态', '独立改造的完整 AI 原生桌面编辑器', '扩展插件形态，原生嵌入 VS Code / JetBrains / Xcode 等', '插件嵌入原有 IDE，依赖个人自有 API Key'],
            ['跨文件重构深度', '深度融合全库向量索引与多文件 Agent 自动化联动', '依托 GitHub 生态深度补全并持续拓展多文件 Agent 编辑', '通常受限于插件公开接口与上下文装配粒度'],
            ['网络配置难点', '易遭遇 HTTP/2 协议回落兼容问题及整库索引上行传输', '高度绑定 `github.com` 与微软认证，受企业/个人 IDE 代理透传影响大', '需同时调通插件请求与第三方大模型 API 端点可达性'],
            ['理想适用人群', '能适应 VS Code 操作体系、追求极致全库 AI 编程效率的个人与团队', '重度依赖 JetBrains（IDEA/PyCharm）等特定原生 IDE 且深度绑定 GitHub 的研发人员', '需要精细自定义私有模型接口或严格合规隔离的团队']
          ]
        }
      }
    ],
    faqs: [
      {
        q: '浏览器能丝滑打开 GitHub 和官网，为什么 Cursor 里的对话与 Tab 补全一直报 Connection Failed？',
        a: '因为 Cursor 底层的对话、索引上传与模型请求主要由内部后台独立进程发起，它们并不总是自动遵守仅对浏览器生效的系统代理开关。解决最彻底的办法是在桌面端代理软件中开启 TUN 模式接管全局网卡流量，或在 Cursor 内部设置 `http.proxy` 并关闭 HTTP/2 回退测试。'
      },
      {
        q: 'Cursor 里内置的 Network Diagnostics 检测工具提示 HTTP/2 失败怎么办？',
        a: '先确认所选机场节点的延迟稳定度正常，随后打开 Cursor 设置搜索 `disableHttp2` 并勾选启用「Disable HTTP/2」，强制让客户端回退使用兼容性更广泛的 HTTP/1.1 通信。这项调整对绝大多数因为中间链路或协议头处理引发的偶发卡死非常有效。'
      },
      {
        q: '开启 TUN 模式让 Cursor 全程走代理，会不会导致我本地调试的 127.0.0.1 服务打不开？',
        a: '只要您使用的客户端配置了正常的标准分流规则（默认把 `127.0.0.0/8`、`::1` 及局域网私网段排在最顶端直连），所有本地调试端口、数据库和 Docker 容器都会直接本地走回环而不经代理，完全不影响全栈本地开发。'
      },
      {
        q: '我在 WSL2 或者用 Cursor Remote-SSH 连着远程 Linux 服务器写代码，代理要配在哪里？',
        a: '这取决于请求是由谁发出的。如果使用的是位于远端 Linux 机器上的语言扩展及代码索引上传，当远端服务器自身无法直连海外 AI 接口时，需要给远程服务器终端也配置合规代理转发，或对本地 Windows 11 的 WSL2 启用镜像网络模式自动共享宿主 TUN。'
      }
    ]
  },

  {
    slug: 'github-copilot',
    name: 'GitHub Copilot',
    categorySlug: 'coding',
    categoryName: 'AI编程工具',
    officialUrl: 'https://github.com/features/copilot',
    tagline: '微软与 GitHub 联合推出的生态级 AI 编程助手，原生无缝覆盖 VS Code、JetBrains 全家桶、Neovim 及命令行终端。',
    metaTitle: 'GitHub Copilot 深度联网与配置指南：多IDE插件、证书修复与对比 | 机场情报观察站',
    metaDescription: '详解 GitHub Copilot 在 VS Code 与 JetBrains IDE 中的核心功能、账户激活步骤、分层权益对比、SSL 证书与代理透传排障及竞品比较。',
    updatedAt: '2026-12-18',
    readTime: '9 分钟',
    relatedArticles: [
      { title: 'Cursor AI 编程配置指南', path: '/ai/cursor/', desc: '对比原生独立 AI IDE 与多 IDE 插件方案' },
      { title: 'D-14 · 远程办公、GitHub 与 SSH 长连接保活', path: '/dossier/remote-work-github-ssh-stability/', desc: '保障 Git 推拉与 Copilot 长期不丢包的线路指南' },
      { title: 'Windows客户端手册', path: '/clients/windows/', desc: '解决 Electron / JetBrains 插件宿主机不读系统代理' },
      { title: 'Linux客户端手册', path: '/clients/linux/', desc: '配置终端 Copilot CLI 与远程开发代理环境变量' }
    ],
    sections: [
      {
        id: 'copilot-features-scenarios',
        heading: '一、GitHub Copilot 生态定位、原生集成特性与核心开发场景',
        paragraphs: [
          '与要求开发者更换整套编辑器的独立产品不同，GitHub Copilot 选择了以原生插件深度嵌入全球主流开发环境（包括 VS Code、JetBrains 系列 IntelliJ IDEA / PyCharm / GoLand、Visual Studio、Xcode 乃至命令行终端 Neovim）。对于习惯重度使用特定语言专业 IDE 的后端工程师、安卓/苹果原生开发者以及大型企业工程团队而言，无需打乱原本的编译构建与调试工作流即可直接获得完整 AI 辅助。',
          '围绕 GitHub 托管仓库的原生生态优势，Copilot 已发展出多维应用场景：日常编写代码时提供流畅的上下文行内补全与多文件编辑辅助；代码审查阶段自动总结 Pull Request 变更意图并提出潜在缺陷预警；在 CLI 终端忘掉复杂命令参数时，直接用自然语言唤起命令推荐与解释；针对特定开源项目还能结合仓库历史 Issue 与代码规范直接答疑。'
        ],
        bullets: [
          '跨 IDE 统一体验：同一份授权即可在个人笔记本、企业工位与多种编程工具间无缝漫游登录。',
          'GitHub 原生协作闭环：深度打通 Git 提交信息生成、PR 变更摘要与仓库级代码安全漏洞修复建议。',
          '企业策略合规支持：支持配置禁止匹配公开开源相似代码片段过滤机制，符合严苛企业知识产权规范。'
        ]
      },
      {
        id: 'copilot-activation-ide-steps',
        heading: '二、GitHub 账号授权激活、插件界面构成与标准联网配置步骤',
        paragraphs: [
          '启用 Copilot 只需拥有常规 GitHub 账号，在个人账户设置或学生开发者认证包中激活对应权限即可。进入 IDE 后，主界面交互极为轻量：状态栏右下角会显示清晰的 Copilot 图标用于一键观察连接是否就绪及临时暂停/切换策略；代码编辑区域通过半透明灰色提示即时预览补全，侧边栏面板则承接多轮工程对话与文件上下文关联。',
          '因为各家 IDE 运行在独立的 Java JVM（JetBrains）或 Node/Electron 沙箱环境之上，系统网页通畅不代表插件就能自动连线。按照以下四步操作可一次理顺全部代理通路：'
        ],
        steps: [
          '1. 在 GitHub 官网核验激活授权状态：使用浏览器访问个人账号「Settings → Copilot」，确认订阅授权或免费配额已处于生效激活状态，并合理配置公开代码过滤选项。',
          '2. 在目标 IDE 中从官方市场安装扩展：VS Code 用户安装官方认证的 `GitHub Copilot` 与 `GitHub Copilot Chat`；JetBrains 用户通过内置 `Plugins` 市场安装同名官方插件并重启编辑器。',
          '3. 配置 IDE 底层网络代理接管：最省心的做法是在代理客户端开启 **TUN 模式**（详见 [Linux客户端手册](/clients/linux/) 或对应桌面手册）；若使用常规系统 HTTP 代理，JetBrains 用户必须额外进入「Settings → Appearance & Behavior → System Settings → HTTP Proxy」手动选中「Manual proxy configuration」并填写本地混合端口（如 `127.0.0.1:7897`）。',
          '4. 完成 OAuth 授权登录并验证状态栏：点击编辑器右下角登录弹窗跳转浏览器完成设备验证码授权，返回 IDE 确认 Copilot 图标呈常态激活无红色报错感叹号后即可输入测试注释验证补全速度。'
        ]
      },
      {
        id: 'copilot-plans-ide-matrix',
        heading: '三、免费与付费订阅层级边界及跨主流 IDE 兼容性对照',
        paragraphs: [
          'GitHub Copilot 目前已推出面向个人用户的入门免费层级（包含一定月度上限的代码补全与对话调用配额），而经验证的在校学生与特定流行开源项目维护者仍可依据官方资格政策申请免费授权；对于日常全天候高频开发与大型代码库工作流，升级个人付费 Pro 计划、团队 Business 或大型 Enterprise 版本可解锁更高的月度高频调用配额、完整多模型切换选择及企业级策略控制。最新层级月费价格、高阶推理额度及符合条件的免费认证细则请以 GitHub 官方页面实时公布为准。',
          '不同开发环境下 Copilot 对网络与证书环境的适配重点如下：'
        ],
        table: {
          headers: ['开发环境 / IDE', '底层代理读取机制', '典型连接难点', '核心解决路径'],
          rows: [
            ['Visual Studio Code', '跟随系统/Electron 设置与 `http.proxy` 参数', '部分系统证书链校验失败导致 `SELF_SIGNED_CERT_IN_CHAIN`', '开启客户端 TUN 模式并排查系统代理抓包工具残留根证书'],
            ['JetBrains 全家桶 (IDEA / PyCharm)', '运行于 JVM 之上，常完全忽略系统的简单网页代理设置', '浏览器全通但 JetBrains 内点击 Test Connection 报错超时', '在 IDE 内显式设置 HTTP Proxy 或直接使用代理客户端 TUN 接管'],
            ['Neovim / CLI 终端', '依赖本地 Shell 环境变量（`HTTPS_PROXY`）与 Node 运行时', '在纯命令行终端登录鉴权及请求时提示 Network unreachable', '配置 `~/.zshrc` 代理函数或配合透明网关/TUN 模式运行'],
            ['Remote SSH / Codespaces', '扩展主进程通常运行在远端宿主机上，直连远端出口', '本地电脑挂了代理但远端开发机本身无法出网访问 API', '在 VS Code 配置项调整扩展本地执行位置或为远端配置合规出口']
          ]
        }
      },
      {
        id: 'copilot-faults-ssl-network',
        heading: '四、破解认证失败与 SSL 证书错误：常见网络故障与安全注意事项',
        paragraphs: [
          '开发者在使用 GitHub Copilot 时最常遇到的三类网络异常分别是「OAuth 登录回调卡死」「补全频繁中断报 `ETIMEDOUT`」以及「Node TLS/SSL 证书链报错」。前两者大多源于遗漏了 `copilot-proxy.githubusercontent.com`、`api.github.com` 或微软登录域名分流，或者线路在晚高峰出现了跨洋链路高丢包；而证书链报错则往往是因为本机曾运行过某些调试抓包软件、杀毒软件 HTTPS 扫描或部分企业内网防火墙注入了自签名中间人证书，被 Copilot 严格的 TLS 校验直接拒绝。',
          '使用习惯与安全边界上，如果公司内部明确禁止将专有闭源业务源码送往外部公有模型接口，切勿私自在工作机使用个人免费授权登录处理内网敏感仓库；且在进行 Git 命令行推拉大仓库与 Copilot 在线交互时，注意与[DNS与网络诊断](/tech/dns-diagnostics/)配合确保 `github.com` 解析不被本地 ISP 污染。选择线路方面，由于 GitHub 认证对地区宽容度相对高于消费级对话模型但极度重视连接连续不中断，配合低抖动 [IEPL专线](/tech/iepl/) 或 [IPLC专线](/tech/iplc/) 即可保持全天丝滑补全。'
        ],
        bullets: [
          '图标一直旋转并提示 `unable to verify the first certificate`：在 VS Code 设置里检查 `http.proxyStrictSSL` 或排查本机 HTTPS 拦截软件，勿盲目关闭全部证书校验而应在正规客户端下保持干净直通 TLS 链路。',
          '企业代理环境下插件报 `407 Proxy Authentication Required`：说明内网出口要求额外账号密码认证，请在 IDE Proxy 设置补齐对应内网凭据或切换合法允许的个人工作网络。',
          '拉取 Git 正常但 Copilot 提示无法连接 API：确认最新 `geosite` 规则已覆盖 `githubcopilot.com` 与微软相关后端鉴权域名。'
        ]
      },
      {
        id: 'copilot-peer-comparison',
        heading: '五、主流 AI 编程工具对照：GitHub Copilot 在多方案中的定位',
        paragraphs: [
          '与重度重构整个编辑器体验的新锐工具相比，Copilot 胜在零迁移成本与企业级稳健生态；下表从日常开发场景实际决策角度横向对比三类常见编程助手：'
        ],
        table: {
          headers: ['比较维度', 'GitHub Copilot', 'Cursor', '浏览器端通用对话大模型 (ChatGPT/Claude)'],
          rows: [
            ['生态兼容与迁移成本', '极低，继续沿用原有 IDEA / VS Code / Xcode 等熟悉环境', '中等，需将主力研发窗口切换至 Cursor 客户端', '零环境耦合，但需要人工在窗口间来回复制上下文与报错'],
            ['网络接管门槛', '需要特别留心 JVM（JetBrains）等原生 IDE 自身代理配置', '主要解决 Electron HTTP/2 兼容性与全库索引上行传输', '仅需保障浏览器代理及出口 IP 地区与纯净度即可'],
            ['最佳适用定位', '多 IDE 专业开发者、重度 GitHub 协作及企业规范团队', '追求整库自动重构、Agent 多文件自动化编写效率的研发者', '前期架构方案论证、算法思路拆解与独立碎片化排错']
          ]
        }
      }
    ],
    faqs: [
      {
        q: '在 IntelliJ IDEA 或 PyCharm 已经装好 Copilot 插件，为什么怎么点登录都超时转圈？',
        a: '因为 JetBrains 系列编辑器基于 JVM 运行，很多时候并不会自动继承系统的常规全局网页代理开关。除了在桌面代理软件开启 TUN 虚拟网卡模式外，还可以打开 JetBrains 设置中的 `HTTP Proxy` 面板，手动填入 `127.0.0.1` 和代理客户端对应的本地混合端口后再点击 Check Connection 测试。'
      },
      {
        q: 'GitHub 官网已经靠改本地 Hosts 或加速能打开了，Copilot 还能正常使用吗？',
        a: '通常不稳定甚至不可用。GitHub Copilot 的流式推理接口与认证令牌网关分布在独立域名（如 `api.githubcopilot.com` 与微软相关鉴权服务）且处于动态 CDN 调度中，靠静态 Hosts 很难长期覆盖。在代理客户端以规则模式完整代理 GitHub 与 Copilot 相关域名才是一劳永逸的做法。'
      },
      {
        q: '为什么登录 Copilot 时提示自签名证书错误（SELF_SIGNED_CERT_IN_CHAIN）？',
        a: '这通常表明请求在抵达服务器之前，在本机被某些调试抓包工具、杀毒软件的网页加密扫描功能或公司内网监控代理替换了加密证书。关闭多余的第三方抓包/扫描代理，并使用合规支持 VLESS/Reality 直通端到端 TLS 的代理工具即可恢复。'
      },
      {
        q: '日常写代码用 GitHub Copilot 对机场套餐的流量消耗大吗？',
        a: '代码补全与对话全部属于纯文本字符交互，即便是每天全职高强度编程，一个月累计消耗的总流量通常也只有几百兆到 1GB 上下，非常节省流量；选型重点不在于买多大的几百 GB 流量包，而在于节点晚高峰千万不能经常卡顿或丢包掉线。'
      }
    ]
  }
];
