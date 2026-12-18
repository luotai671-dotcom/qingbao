export const AI_CATEGORIES = [
  {
    slug: 'chat',
    name: 'AI对话助手',
    badge: 'AI CATEGORY // CONVERSATIONAL ASSISTANTS',
    tagline: '涵盖 ChatGPT、Claude 与 Google Gemini，聚焦通用问答、多模态理解、长上下文写作与区域风控下的高纯净度连接配置。',
    metaTitle: 'AI对话助手分类导航（ChatGPT/Claude/Gemini连接指南） | 机场情报观察站',
    metaDescription: '系统梳理 ChatGPT、Claude 与 Google Gemini 三大 AI 对话助手的注册门槛、IP 纯净度审查、Cloudflare 验证与 SSE 长文本防断流网络配置。',
    toolSlugs: ['chatgpt', 'claude', 'gemini'],
    overview: [
      'AI 对话助手是跨境使用频率最高的生产力入口。与常规浏览网页不同，现代对话式大模型在鉴权与推理阶段同时部署了「账户注册司法辖区审查、Cloudflare/自研反滥用网关实时评估、以及基于 Server-Sent Events（SSE）的流式长连接传输」三重防线。',
      '在实际排障中，影响对话助手稳定性的关键往往不是单节点峰值下载速度，而是客户端是否开启了低阈值自动测速频繁换区，以及出口地址段是否被大量自动化脚本或免费机场共用池污染。短时间内跨大洲跳区登录极易触发会话重置乃至账户风控锁定。',
      '因此，本分类建议在客户端内为对话助手域名单独设立策略分组，手动锁定美、日、新等官方可用地区的单一低复用节点，并在开启对话前先使用 [Scamalytics](/tools/scamalytics/) 与 [BrowserLeaks](/tools/browserleaks/) 核验欺诈分值与 WebRTC/IPv6 防泄漏状态。'
    ],
    faqs: [
      {
        q: '为什么用某条机场节点明明能打开普通海外网站，访问 ChatGPT 或 Claude 却总是弹出地区不支持或无限人机验证？',
        a: '主流对话模型对出口所在国家合规清单与 IP 声誉库极为敏感。若使用了未列入支持的出口地、广播定位错乱的数据中心 IP，或者本地存在 IPv6/WebRTC 泄漏，均会触发拦截。锁定受支持区域的固定节点并核验 [IPinfo.io](/tools/ipinfo/) 归属可显著改善。'
      },
      {
        q: '长对话生成大段文本或代码写到一半突然报 Network Error 中断，重点查哪两项？',
        a: '首要排查客户端是否开启了自动测速切组（导致回复中途切线改变出口地址），其次排查本地网络或中转链路在晚高峰是否存在数秒连续微丢包。改用手动锁线并选用稳定 [IEPL](/tech/iepl/) 或 [IPLC](/tech/iplc/) 专线通常能明显减少中途断流。'
      },
      {
        q: '把 ChatGPT、Claude 和 Gemini 放进同一个分流策略组里使用安全吗？',
        a: '若所选地区（如美国、日本或新加坡）同时位于三家官方支持清单内，可以归入同一个高纯净度专用策略组；但需注意不同平台对香港等个别区域的限制策略差异明显，混用前应逐一确认各自官方支持区域范围。'
      }
    ]
  },
  {
    slug: 'coding',
    name: 'AI编程工具',
    badge: 'AI CATEGORY // AI CODING & IDE',
    tagline: '涵盖 Cursor 与 GitHub Copilot，重点解析桌面编辑器不读取系统 HTTP 代理、后台补全超时以及 TUN 模式工程配置规范。',
    metaTitle: 'AI编程工具分类导航（Cursor/GitHub Copilot配置与排障） | 机场情报观察站',
    metaDescription: '面向开发者深度讲解 Cursor 与 GitHub Copilot 在代码补全、代码库索引同步与命令行终端调用时的 TUN 接管、低延迟线路选择及证书排障。',
    toolSlugs: ['cursor', 'github-copilot'],
    overview: [
      'AI 编程工具已经从单行补全演进为跨文件重构、代码库语义索引（Codebase Indexing）以及集成终端命令执行的复合开发工作流。在高频 Tab 触发代码联想时，本地编辑器每隔数百毫秒就会向云端推理网关发起轻量请求，对首包往返延迟与连接稳定性极其敏感。',
      '此类工具最典型的网络痛点并非大文件带宽不足，而是大量桌面 IDE 宿主进程与语言服务器（LSP）忽略系统的常规 HTTP 网页代理开关，或者出现浏览器能打开 GitHub 官网但编辑器内依然报错连接超时、TLS 握手失败的割裂状态。',
      '面向软件工程师的标准化解决路径，是在桌面代理客户端中启用三层网络接管的 TUN 模式，并结合「[Windows客户端手册](/clients/windows/)」与「[macOS客户端手册](/clients/macos/)」保留本地 `localhost` 与内网容器网段直连白名单，使 IDE、终端命令行与网页保持统一干净的出口链路。'
    ],
    faqs: [
      {
        q: '为什么浏览器能够顺利登录 GitHub，回到 Cursor 或 VS Code 里的 Copilot 却始终报错连接超时？',
        a: '多数基于 Electron 框架与独立语言服务器（LSP）的桌面编辑器进程默认不读取仅面向浏览器生效的系统 HTTP 代理变量。启用客户端 **TUN 虚拟网卡模式** 或在编辑器设置里显式指定本地混合代理端口，即可让底层进程统一进入专线通道。'
      },
      {
        q: '开启编码助手时应该重点关注机场的峰值测速还是延迟抖动？',
        a: '建议把重点放在首包响应稳定性与低连续丢包上。单行与多行代码补全的数据包体积不大但交互极频繁，相比高抖动的普通公网节点，选择路由稳定的 [IPLC专线](/tech/iplc/) 或低拥塞 [IEPL专线](/tech/iepl/) 能明显减少 Tab 提示卡死或补全打断。'
      },
      {
        q: '开启桌面客户端 TUN 模式后，会影响本机调试 Docker 容器或 localhost 后端服务吗？',
        a: '只要使用主流维护中的客户端（如 Clash Verge Rev、v2rayN）并保持常规局域网直连网段规则（`127.0.0.0/8`、`192.168.0.0/16` 与 `PRIVATE` 规则前置），本地回环调试接口与开发容器均会直连绕过代理，不会产生冲突。'
      }
    ]
  },
  {
    slug: 'research',
    name: 'AI搜索与研究',
    badge: 'AI CATEGORY // RESEARCH & RAG',
    tagline: '涵盖 Perplexity 与 Google NotebookLM，讲解多源实时网页溯源、大型 PDF 资料上传与 Google 生态区域一致性的连接实务。',
    metaTitle: 'AI搜索与研究分类导航（Perplexity/NotebookLM联网教程） | 机场情报观察站',
    metaDescription: '解析 Perplexity AI 实时搜索与 Google NotebookLM 在学术文献溯源、大体积 PDF/音频上传及 Audio Overview 加载下的跨境分流与防泄漏配置。',
    toolSlugs: ['perplexity', 'notebooklm'],
    overview: [
      'AI 搜索与知识库研究工具兼具「实时跨源网络聚合检索」与「云端私有文档空间解析（RAG）」两大特性。与通用聊天软件不同，用户在查看 Perplexity 生成的引用角标或向 NotebookLM 导入数十兆学术 PDF、网页链接与音视频材料时，对双向链路稳定性要求更高。',
      '在实际部署中，研究型应用常因分流规则不完整而出现局部故障：例如主域已进入代理，但文件上传专用的 Google Cloud Storage 子域或点击跳转的原始外文文献期刊网站却漏在直连规则里，进而导致上传进度卡死在尾段或外部文献打开失败。',
      '建议研究型用户定期在客户端更新最新版 `geosite` 与 `geoip` 二进制规则集，保证配套资源子域完整覆盖；同时借用 [DNSLeakTest](/tools/dnsleaktest/) 与 [IPv6检测](/tools/ipv6-test/) 确认不存在本地解析泄漏，以免触发 Google 系研究产品的区域拒绝提示。'
    ],
    faqs: [
      {
        q: '向 NotebookLM 上传大型扫描版 PDF 文献时进度条卡在最后报错，主要是什么问题？',
        a: '一方面要排查所连机场节点的上行带宽在晚高峰是否严重丢包，另一方面须检查分流规则是否完整涵盖了 `googleusercontent.com` 与 Google Drive 上传接口子域；缺失配套资源子域分流极易在提交文件阶段触发连接重置。'
      },
      {
        q: '在 Perplexity 里能看懂生成的综述答案，点开角标里的学术引用网站却打不开？',
        a: '因为综述是由 Perplexity 服务端后台抓取后汇总展示给你，而点击角标是由你本地浏览器直接请求第三方原始文献站点。确保客户端处于规则分流（Rule）模式并保持最新境外网站规则集，就能同时顺畅访问原始出处。'
      },
      {
        q: '科研文献检索与综述整理场景适合哪一预算档位的机场套餐？',
        a: '常规搜索与图文问答流量消耗适中但忌讳半途掉线。入门体验可先通过 [便宜机场专题](/cheap-airport/) 对比全库 8元月付入门档；若频繁上传大容量论文与长期稳定阅读外文期刊，可对照 [机场价格对比](/airport-price-comparison/) 评估 15–30元专线梯度。'
      }
    ]
  },
  {
    slug: 'office',
    name: 'AI办公效率',
    badge: 'AI CATEGORY // WORKSPACE & PRODUCTIVITY',
    tagline: '聚焦 Notion AI 与 Google Gemini 等云端协作文档与办公套件集成场景，探讨长协作同步稳定性与多端配置规则。',
    metaTitle: 'AI办公效率分类导航（Notion AI与云端协作办公指南） | 机场情报观察站',
    metaDescription: '介绍 Notion AI 与云端办公助手在多人协同编辑、数据库智能摘要、跨区域团队权限维护及桌面客户端长连接保活上的稳定接入方案。',
    toolSlugs: ['notion-ai', 'gemini'],
    overview: [
      'AI 办公效率工具的核心价值在于将大模型嵌入高频日常工作流——包括会议纪要结构化整理、团队知识库数据库字段自动填充、跨文档行动项提取以及邮件与表格协同撰写，其运行前提是云端文档工作区自身能够保持毫秒级实时增量同步。',
      '与一次性网页问答相比，以 Notion 为代表的协作空间和以 Gemini 为代表的办公套件集成在桌面端长时间挂机运行时，一旦代理网络出现短暂抖动或 IP 剧烈切换，就容易引发文档状态冲突、图片附件同步延迟或桌面端离线缓存回退。',
      '针对远程协作与企业/个人多终端办公场景，观察站建议参考 [远程办公与GitHub/SSH稳定性研究](/dossier/remote-work-github-ssh-stability/) 优先关注连续可达率而非峰值测速，并在所有日常主力工作设备上维持统一的规则集与地区选择策略。'
    ],
    faqs: [
      {
        q: '日常使用 Notion AI 撰写与整理大型项目数据库，必须全天挂着全局代理吗？',
        a: '不需要开启全局代理。将工作区相关域名（如 `notion.so`、`notion.site`、`amazonaws.com` 相关附件 CDN）及 Google Workspace 域名纳入常规规则模式（Rule）即可，这样既能保证微信、钉钉或飞书等国内办公软件保持最低本地延迟，又能维持海外文档毫秒级增量同步。'
      },
      {
        q: 'Notion 桌面端经常在电脑休眠唤醒后卡在加载圈，如何快速恢复连接？',
        a: '桌面端基于跨平台 Web 容器，系统睡眠后底层 WebSocket 同步通道容易进入半开失效状态。macOS 或 Windows 唤醒后可在代理客户端切换一次节点刷新连接池，或给办公软件配置稳定高可用线路；若桌面端不吃系统代理则应开启 TUN 模式。'
      },
      {
        q: '同一套团队办公账号由不同地区的同事交叉登录会触发额外风控吗？',
        a: '办公协作平台通常比面向消费端的对话大模型对异地协作更包容，但短时间内在极高风险数据中心 IP 之间高频跳动仍可能引发安全邮箱验证提醒。建议团队各自使用相对稳定的正规机场节点登录个人账号。'
      }
    ]
  },
  {
    slug: 'creative',
    name: 'AI图片生成',
    badge: 'AI CATEGORY // IMAGE GENERATION',
    tagline: '聚焦 Midjourney 等视觉艺术与商业出图平台，解析网页工作台、Discord 网关长连接与高清参考图及成品图 CDN 加载配置。',
    metaTitle: 'AI图片生成分类导航（Midjourney出图、CDN与网络指南） | 机场情报观察站',
    metaDescription: '解析 Midjourney 网页端工作台及 Discord 渠道在高清垫图上传、四宫格大图并发预览与 WebSocket 长连接保活时的跨境分流要点。',
    toolSlugs: ['midjourney'],
    overview: [
      'AI 图片生成工具对网络链路的考验集中体现在「高频状态实时推流」与「高分辨率静态图片并发吞吐」两个层面。创作者提交提示词与风格参考垫图后，前端需要持续通过 WebSocket 接收渲染进度百分比，并在完成后拉取多张高体积原图预览。',
      '很多设计师在实际使用时会遭遇“明明对话频道文字发送正常，但生成出来的结果图始终裂开转圈”或“上传垫图反复超时”的困局，根本原因大多是图片分发 CDN 域名与主控域名分离，旧版规则集漏掉了媒体 CDN 域名，或者浏览器未正确走入高速代理策略组。',
      '在选线与套餐规划上，高画质视觉工作流往往伴随着可观的上下行流量消耗（尤其是连续多轮抽卡放大与批量导出原图）。建议创作者务必在客户端更新完整媒体分流规则，并对比 [机场价格观察](/pricing/) 评估各品牌的基础流量配额与倍率口径。'
    ],
    faqs: [
      {
        q: '为什么 Midjourney 能发出 `/imagine` 指令却看不到生成的预览图片（一直裂图或灰色占位）？',
        a: '文本命令通道与图片 CDN 服务器（如 `cdn.discordapp.com`、`media.discordapp.net` 以及 `midjourney.com` 静态资源域）采用分离域名部署。请检查客户端规则集是否已经把媒体与静态资源域名全部划入代理组，切忌遗漏 CDN 域或误走本地直连。'
      },
      {
        q: '用 8 元/月起步的低价套餐能长期用于高频商业 AI 绘画出图吗？',
        a: '单次出图流量虽然远小于视频生成，但长期批量抽卡与高清原图放大仍会累积数 GB 至数十 GB 流量。8 元档适合轻度体验与备用，若属于每日高频出图的设计师，建议前往服务商官网核实清晰的总流量配额和节点扣费倍率后再决定档位。'
      },
      {
        q: '使用独立 Web 创作工作台与传统 Discord 客户端在网络要求上有区别吗？',
        a: '网页工作台只需浏览器代理或系统代理接管即可正常运行；若在 Windows/macOS 使用桌面版 Discord App 交互，部分原生客户端对普通系统 HTTP 代理兼容性一般，遇到始终卡在 Connecting 或 Update Failed 时开启客户端 TUN 模式最为省心。'
      }
    ]
  },
  {
    slug: 'video',
    name: 'AI视频生成',
    badge: 'AI CATEGORY // VIDEO GENERATION',
    tagline: '聚焦 Runway 等文生视频、图生视频与影视级智能剪辑平台，拆解高带宽视频渲染推流、素材上传与大流量配额评估规范。',
    metaTitle: 'AI视频生成分类导航（Runway网络配置与大流量套餐指南） | 机场情报观察站',
    metaDescription: '解决 Runway 等 AI 视频生成平台在原始视频素材上传、高清成片在线预览与批量导出下载过程中的断流、缓冲缓慢与套餐流量消耗问题。',
    toolSlugs: ['runway'],
    overview: [
      'AI 视频生成是目前各类生成式应用中最考验单线程吞吐能力与机场套餐流量容量的领域。在执行图生视频、镜头运动控制（Camera Control）或视频重绘时，用户需要先将几十至上百兆的高清原片或参考帧上传至海外云端存储，并在生成后在线实时预览与下载高码率 MP4 成片。',
      '普通公网直连中转节点在晚高峰时段极易出现单线程速度跌破数 Mbps、上传进度条在最后阶段超时断开或视频时间轴拖动缓冲卡死的问题；与此同时，若使用了高倍率节点而不自知，密集的视频上传下载会在几天内迅速耗光月度基础流量包。',
      '因此，视频创作者在选型时应重点参考 [流媒体与高吞吐 CDN 调优研究](/dossier/streaming-media-unlock-and-cdn-routing/)，筛选具备稳定单线程持续吞吐表现的专线通道，并在购前务必通过品牌官方入口核对大流量套餐单价及节点实际计费倍率。'
    ],
    faqs: [
      {
        q: '在 Runway 网页版上传几分钟的视频素材准备重绘时频繁中断报错，怎么处理？',
        a: '大体积文件连续上传对链路上行丢包率非常敏感。首先应避开夜间拥堵节点并切换到高稳定专线（如 [IPLC](/tech/iplc/)），其次检查客户端规则确保 AWS S3 或视频云存储上传接口域名未错走直连，必要时改用压缩后的清晰参考素材后再行精调。'
      },
      {
        q: '高频使用 AI 视频生成平台，挑选机场套餐最容易忽略哪一个隐患？',
        a: '最易忽略的是「节点流量倍率」与「单月流量总上限」。视频素材和成片动辄数百兆至数 GB 往返传输，如果误将高倍率节点设为默认且基础套餐总量较小，极易在月中流量提前归零。下单前务必核对官网标注的基础 GB 配额与 1x 倍率可用节点比例。'
      },
      {
        q: '视频还在后台渲染排队期间如果断开了代理连接，任务会作废吗？',
        a: '不会作废。核心 AI 视频推理全部在云端 GPU 集群执行，断网仅影响前端浏览器实时进度显示；待重新连接稳定网络后刷新项目工作台即可取回成品，但重新加载成品播放依然需要代理通畅。'
      }
    ]
  },
  {
    slug: 'knowledge',
    name: 'AI知识管理',
    badge: 'AI CATEGORY // PERSONAL KNOWLEDGE MANAGEMENT',
    tagline: '涵盖 Obsidian AI 知识库插件工作流与 NotebookLM，深入讲解本地 Markdown 库对接海外模型 API、私有端点代理与同步排障。',
    metaTitle: 'AI知识管理分类导航（Obsidian AI插件与NotebookLM连接指南） | 机场情报观察站',
    metaDescription: '解析个人知识管理（PKM）场景下 Obsidian AI 插件（Copilot/Smart Connections）调用海外 API、本地向量检索与云端知识库跨区同步的代理配置方案。',
    toolSlugs: ['obsidian-ai', 'notebooklm'],
    overview: [
      'AI 知识管理将个人长期沉淀的本地 Markdown 笔记、文献摘录与双向链接图谱（如 Obsidian）同云端知识推理引擎（如 NotebookLM）结合起来，形成「隐私可控的个人第二大脑」。该工作流的核心网络特征在于「本地桌面软件进程直接向外发送自定义 HTTPS API 请求与嵌入向量（Embedding）批量请求」。',
      '在实际部署 Obsidian AI 类社区插件或同步扩展时，新手极易陷入“网页端能问 ChatGPT，但在笔记软件内部点击测试 AI 接口却一直报超时或 `fetch failed`”的困境。这是因为桌面知识管理应用及其插件沙箱往往忽略浏览器代理规则，在嵌入整库数百篇笔记生成向量索引时还要求持续稳定的小包并发吞吐。',
      '通过结合本观察站的「[TUN 虚拟网卡与系统代理深度对比](/dossier/tun-mode-vs-system-proxy-architecture/)」与六端客户端手册，用户只需让系统代理层完整托管桌面应用进程并保护好第三方 API Key 不被明文外传，即可在兼顾数据隐私的前提下获得流畅的个人知识问答与总结体验。'
    ],
    faqs: [
      {
        q: '为什么我把 OpenAI 或 Anthropic 的 API Key 填进了 Obsidian AI 插件里，发消息却一直报连接超时？',
        a: 'Obsidian 桌面端基于 Electron 框架，其插件发出的接口请求经常不会自动读取仅针对部分浏览器生效的规则。请直接在 Clash Verge Rev 或 v2rayN 中启用 **TUN 虚拟网卡模式**，或确保系统全局/混合端口代理被正确继承即可恢复接口连通。'
      },
      {
        q: '把几百篇本地 Markdown 笔记拿去生成向量索引（Embedding）会消耗很多机场流量吗？',
        a: '纯文本笔记的体积非常轻量，几百篇纯文本通常仅有几兆字节，转换成 API JSON 请求后消耗的跨境传输流量微乎其微（但请务必在插件设置里控制仅同步所需目录，以免误传超大二进制附件）；重点反而是注意请求并发频率不要触发 API 服务商风控。'
      },
      {
        q: '本地知识管理插件与云端 NotebookLM 应该怎样搭配使用最合理？',
        a: '涉及强隐私的个人日记、未公开企业内部架构笔记建议保留在本地 Obsidian 配合最小授权接口分析；需要快速消化公开的大型英文 PDF 手册、学术论文集并生成语音讨论播客时，则适合交由 Google NotebookLM 处理。'
      }
    ]
  },
  {
    slug: 'automation',
    name: 'AI自动化工具',
    badge: 'AI CATEGORY // WORKFLOW AUTOMATION',
    tagline: '聚焦 Zapier 等跨平台自动化编排引擎与 AI Agent 连接器，梳理 Webhook 回调校验、OAuth 授权通道与长期托管排障。',
    metaTitle: 'AI自动化工具分类导航（Zapier接入、OAuth与Webhook排障） | 机场情报观察站',
    metaDescription: '解析 Zapier 等 AI 自动化工作流平台在控制台配置、跨应用 OAuth2 弹窗授权回调、Webhook 接口调试与多节点任务排查中的网络接入要领。',
    toolSlugs: ['zapier'],
    overview: [
      'AI 自动化工具把原本孤立的海外 SaaS 应用（表单收集、邮件收发、Notion/Slack、云端表格与大模型接口）串联为自动执行的条件流水线（Trigger → AI Processing → Action）。一旦编排发布完成，流水线实际在云端 24 小时自动运行，并不依赖你的个人电脑长期挂机。',
      '然而在前期工作流搭建、可视化调试与第三方账号 OAuth 授权绑定阶段，前端浏览器会频繁在主控制台域名与数十个外部 SaaS 授权回调地址之间来回跳转，并可能借助命令行或本地调试入口发送测试 Webhook 数据。只要其中某个授权回调域未命中代理分流或发生 DNS 污染，整个连接授权就会在弹窗阶段卡死。',
      '因此，配置 AI 自动化工作流时应事先确保浏览器核心、密码管理器扩展与代理客户端之间不存在 WebRTC 冲突与漏分流盲区，并熟练利用 [故障诊断工具指南](/tools/fault-diagnosis/) 排查本机测试脚本与云端 Webhook 之间的链路连通问题。'
    ],
    faqs: [
      {
        q: '在 Zapier 网页里点击连接 Google Sheets 或 Notion 授权登录时，弹窗一直加载失败怎么办？',
        a: 'OAuth 授权弹窗会在 Zapier、Google Accounts 与目标 SaaS 域名之间执行多次重定向校验。请确认浏览器没有阻断第三方重定向 Cookie，并把客户端设为常规规则模式（Rule）确保所有主流海外办公域名走同一国家出口，不要在授权过程中切换节点。'
      },
      {
        q: '工作流上线运行之后，如果我的电脑关机或者断开了机场代理，自动化还会继续执行吗？',
        a: '只要你的 Trigger 源和 Action 目标全部属于云端 SaaS 服务（如收到邮件 → 调用模型总结 → 写入 Notion），整个任务就在 Zapier 云端服务器执行，与你本地电脑是否开机或是否开着机场完全无关。仅当你调用自己内网本地 Webhook 时才涉及穿透可达性。'
      },
      {
        q: '用本机脚本向云端自动化接口推送测试 JSON 却总是超时，如何定位？',
        a: '这是典型的命令行进程未走代理。可在终端按 [Linux客户端手册](/clients/linux/) 或对应系统手册显式导出 `https_proxy` 环境变量后再运行测试请求，或直接启用客户端 TUN 模式。'
      }
    ]
  }
];
