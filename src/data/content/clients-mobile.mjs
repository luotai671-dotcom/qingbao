export const CLIENTS_MOBILE = [
  {
    os: 'android',
    path: '/clients/android/',
    badge: 'CLIENT MANUAL // ANDROID',
    title: 'Android客户端手册',
    metaTitle: 'Android 代理客户端全教程（FlClash / CMFA / v2rayNG）：VpnService、分应用与私人DNS | 机场情报观察站',
    metaDescription: 'Android 手机端完整实操指南：FlClash 与 Clash Meta for Android 选型、官方 APK 校验、VpnService 与国产 ROM 防杀后台、分应用代理、私人 DNS 协调及常见报错表。',
    lead: '面向原生 Android 及主流国产定制 ROM（HyperOS / ColorOS / OriginOS / HarmonyOS 兼容环境），拆解 VpnService 原生分应用代理、私人 DNS 冲突治理、5G/Wi-Fi 切换防断流与后台保活设置。',
    updatedAt: '2026-12-18',
    readTime: '10 分钟',
    rightRail: {
      systemTutorials: [
        { title: '一级客户端教程中心', path: '/clients/', desc: '查看全平台六端软件选型与内核支持总览' },
        { title: 'iOS客户端手册', path: '/clients/ios/', desc: '对比苹果移动端 50MB 内存墙与按需连接' },
        { title: 'iPadOS客户端手册', path: '/clients/ipados/', desc: '平板大屏分屏办公连接规范' }
      ],
      recommendedClients: [
        { title: 'FlClash / Clash Meta for Android', path: '#android-selection', desc: '基于 Mihomo 核心，完整适配 23 家 VLESS 与规则分流' },
        { title: 'v2rayNG（Xray 核心轻量首选）', path: '#android-selection', desc: '极简省电，原生支持单节点与 VLESS 参数编辑' }
      ],
      configGuides: [
        { title: 'VpnService 权限与国产 ROM 后台锁活', path: '#android-install-permissions', desc: '电池无限制、自启动与近期任务加锁设置' },
        { title: '分应用代理与系统私人 DNS 协同', path: '#android-dns-vpnservice', desc: '将国内支付/银行 App 严密隔离直连' },
        { title: 'VLESS/Reality 订阅导入与选线', path: '#android-import-protocol', desc: '手机扫码/剪切板一键导入与协议确认' }
      ],
      commonFaults: [
        { title: 'Android 常见报错与断流速查表', path: '#android-error-codes', desc: 'EOF、VPN 抢占冲突与 SSLHandshakeException' },
        { title: '5G 切换卡死与订阅拉取失败排障', path: '#android-troubleshooting', desc: '关闭私人 DNS 与关闭旧开关更新方法' },
        { title: '全链路网络故障排查树', path: '/knowledge/troubleshooting/', desc: '区分运营商基站波动与线路质量' }
      ],
      relatedArticles: [
        { title: 'D-19 · Android 分应用代理与私人 DNS 协同', path: '/dossier/android-per-app-proxy-and-private-dns/', desc: '深入解析 Android 定制系统防查杀与支付直连策略' },
        { title: 'D-11 · 倍率识别与二进制规则集维护', path: '/dossier/split-tunneling-geosite-rules-maintenance/', desc: '启用 .mrs 二进制规则大幅降低手机内存发热' },
        { title: 'D-08 · 订阅链接安全性与防泄漏日常规范', path: '/dossier/subscription-link-security-and-hygiene/', desc: '避免移动剪切板泄露带 Token 的订阅网址' }
      ],
      relatedTech: [
        { title: 'VLESS 与 Reality 全端兼容矩阵', path: '/tech/vless-compatibility/', desc: '淘汰停更旧版 Clash for Android 迁移指南' },
        { title: 'DNS 解析与防泄漏完全指南', path: '/tech/dns-diagnostics/', desc: '理解 Android DoT 与客户端内置解析顺序' },
        { title: 'WebRTC 与移动浏览器泄漏检测', path: '/tools/browserleaks/', desc: '排查手机浏览器定位或 IPv6 异常露真地址' }
      ]
    },
    sections: [
      {
        id: 'android-selection',
        heading: '一、Android 代理工具选型：告别早已停更的原版 Clash for Android',
        paragraphs: [
          'Android 系统凭借开放的 `VpnService` 系统接口，允许客户端以应用包名为颗粒度实现精准「分应用代理」，这是手机端兼顾国内生活服务与海外研究需求的最大先天优势。然而同样需要注意：**原版 Clash for Android（CFA）早已停更归档，无法处理全部 23 家服务商通用的 VLESS / Reality 协议**。当前 Android 平台应当从以下两类活跃开源工具中挑选：'
        ],
        table: {
          headers: ['对比指标', 'FlClash / Clash Meta for Android (CMFA)', 'v2rayNG（Xray 核心主力）'],
          rows: [
            ['内核与架构', '内置 Mihomo（Clash Meta）核心，支持多端统一规则配置', '内置原生 Xray-core，安装包轻量，长期维持极高更新频率'],
            ['VLESS / Reality 兼容', '完整兼容 23 家品牌 VLESS、XTLS Vision 与 Reality 参数', '原生第一时间跟进 Xray 新特性，对单节点解析极为稳定'],
            ['资源消耗与规则集', '支持 `.mrs` 二进制规则集，内存远低于老版文本正则解析', '默认轻量路由模板即可流畅跑在老旧或中端安卓机型上'],
            ['适用偏好人群', '希望与电脑共用同一套精细 Geosite 分流逻辑的用户', '追求极简开机即连、低耗电以及直接导入通用订阅的用户']
          ]
        }
      },
      {
        id: 'android-install-permissions',
        heading: '二、正版 APK 获取校验与国产定制 ROM 权限保活全流程',
        paragraphs: [
          '切勿在第三方搜索引擎或不明微信公众号回复下载所谓“安卓加速破解包”，带有来历不明加壳签名的客户端存在窃取密码甚至劫持移动支付的风险。官方获取及手机系统保活权限必须一步到位设置完整：'
        ],
        steps: [
          '1. 认准 GitHub / F-Droid 渠道安装：前往官方开源项目 GitHub Releases 页面，主流近五年手机选择 `arm64-v8a.apk` 安装包（或者通用 `universal` 包）；若在部分国内定制系统安装时触发“风险应用拦截提示”，先核对官方 SHA256 校验码无误后再按系统引导完成安装验证。',
          '2. 授予原生 `VpnService` 网络建立权限：首次拨开连接总开关时，Android 系统会弹出「网络连接请求」提示框，确认授权建立虚拟专网接口（顶部状态栏随后会出现一把小钥匙或 VPN 标志）。',
          '3. 配置国产 ROM 电池无限制与后台加锁：打开手机「系统设置 → 应用管理 → 找到对应客户端」，在「省电策略 / 耗电管理」中务必切换为 **无限制（允许后台高耗电/完全后台行为）**，并开启「允许自启动/关联启动」；随后回到手机多任务后台界面（上滑悬停），下拉客户端卡片或点三点菜单选择 **锁定（加锁）**，防止息屏十分钟后被内存清理杀掉。',
          '4. 开启通知权限展示实时状态栏：允许软件发送常驻通知栏信息，既能降低安卓系统优先回收后台进程的概率，也能随时下拉快捷断开重连。'
        ]
      },
      {
        id: 'android-startup-ui',
        heading: '三、Android 首次启动初始化界面认知与核心开关布局',
        paragraphs: [
          '以 FlClash 与 Clash Meta for Android 为例，首次打开主界面时底部或顶部由四个主栏目构成：「仪表盘（Dashboard，控制开关总闸与查看当前流量速度）」「配置（Profiles，管理各家机场订阅链接）」「代理（Proxies，浏览及切换落地地区节点）」与「设置（Settings，管控网络模式、覆写与分应用白名单）」。',
          '在首次配置尚未导入订阅前，不要先拨开连接按钮。建议先顺手进入「设置 → 网络/路由」查看基础参数：确认开启「绕过局域网地址（Bypass Private Network）」，把「系统接管模式」维持默认 `VpnService`，并记下若需临时开启局域网共享给其他设备时开关所在的位置。'
        ]
      },
      {
        id: 'android-import-protocol',
        heading: '四、手机端订阅导入、节点测速筛选与 VLESS 参数检查步骤',
        paragraphs: [
          '手机屏幕空间紧凑，不适合手动敲一长串复杂网址。推荐通过品牌官网控制面板自带的一键跳转或复制功能安全导入订阅：'
        ],
        steps: [
          '1. 在手机浏览器登录服务商控制面板：找到订阅中心，点击 **Clash Meta / Mihomo** 一键导入按钮（若无法直接唤起客户端则点「复制订阅链接」；用 v2rayNG 则点复制 V2Ray/通用订阅）。',
          '2. 在客户端「配置（Profiles）」栏添加订阅：点右上角 `+` 号选择「URL 导入」，粘贴链接并命名（例如 `主用观察`），设定自动更新周期建议为 24–72 小时（不要设每几分钟更新以免耗电或触发面板频率限制），保存下载成功后点击选中该配置使其变成活跃配置。',
          '3. 选择合适节点与锁定策略：回到首页点开连接总开关后切至「代理」栏，确认运行模式设为 **规则（Rule）**，点击右下角闪电测试按钮观察延迟，随后手动选定单一稳健区域节点（尽量避开低阈值自动跳组，防止使用 ChatGPT/Claude 手机 App 时因跳线风控）。',
          '4. 确认 VLESS 与 Reality 协议生效：打开软件「日志」或在节点卡片详情上确认显示 `VLESS` 且能够正常输出连接日志并打开目标页面；若发现大量节点显示超时（Timeout），检查手机本地时间是否启用了网络自动校时。'
        ]
      },
      {
        id: 'android-dns-vpnservice',
        heading: '五、Android 高阶协同：系统「私人 DNS（DoT）」治理与分应用隔离策略',
        paragraphs: [
          'Android 用户最容易忽视却杀伤力极强的一个隐患，是系统自带的「私人 DNS（Private DNS / DNS-over-TLS）」设置。如果用户以前为了屏蔽广告在手机「设置 → 更多连接设置 → 私人 DNS」填过某家公共加密 DNS（例如各类第三方 DoT 服务器），而同时又开启了代理客户端，Android 系统网络栈会把域名解析绕过或抢在客户端分流规则前送去外部 DoT，轻则导致所有海外站点解析变慢甚至无法加载，重则直接造成 [DNS 泄漏](/tech/dns-diagnostics/) 让 AI 工具判定位置异常。因此在正常使用代理期间，强烈推荐将系统设置里的「私人 DNS」调回 **关闭** 或由客户端本身统一调度解析。',
          '另一个不可替代的 Android 神器是客户端内的「访问控制 / 分应用代理（Access Control）」：前往「设置 → 网络 → 访问控制」，切换至 **黑名单模式（仅排除已勾选应用 / 绕过列表直连）**，顺手把国内手机银行（工行/建行/招行等）、支付宝、云闪付、微信、高德地图、外卖软件及本地运营商营业厅 App 全部打勾绕过。这样不仅大幅降低手机发热与耗电量，更重要的是彻底消除了金融支付 App 误以为您在境外异地操作而弹出安全冻结提示的风险！分流配置内部同时建议保持轻量二进制 `.mrs`/`.srs` 规则集维持流畅体验。'
        ]
      },
      {
        id: 'android-troubleshooting',
        heading: '六、Wi-Fi 与 5G 切换断流排障及手机端订阅更新失败处理',
        paragraphs: [
          '在移动通勤过程中，手机网络经常要在公司 Wi-Fi、电梯弱信号与室外 5G 之间来回切换，如果出现以下异常可以快速自救：'
        ],
        bullets: [
          '现象 1：走出电梯从 4G/5G 切进家里 Wi-Fi 后，状态栏 VPN 钥匙还在，但网页突然全部转圈打不开——移动底层物理网卡地址发生了变更，客户端原有旧连接池失效。点开通知栏或主开关断开重新点连一次即可刷新接口绑定。',
          '现象 2：点击「更新订阅」报错超时或无法连接——切记不要在旧节点已经全部失效断网的状态下开着 VPN 开关去点击更新订阅！先手动关闭主连接开关回到纯本地 5G/Wi-Fi 网络点更新；如品牌主面板域名遭本地宽带解析拦截，切换为手机移动流量再试，或先改用另一条尚可连通的备用节点再更新。',
          '现象 3：某个海外 App 始终无法联网但浏览器里同一网站正常——进入客户端「分应用代理」检查是否误把该海外 App 塞进了绕过直连清单，或者打开客户端全局连接记录查看该 App 请求的域名是否漏出分流规则。',
          '现象 4：手机开启热点共享网络给旁边平板或笔记本时，连接热点的设备走不上代理——Android 系统原生出于安全限制默认不让热点下游客户端经过本机 `VpnService`，需确认双方在同一路由器或各自独立安装客户端（高阶共享需求须额外借助局域网 HTTP 代理端口配置）。'
        ]
      },
      {
        id: 'android-error-codes',
        heading: '七、Android 代理客户端高频报错与系统状态对照表',
        paragraphs: [
          '排查客户端自带运行日志或系统弹框提示时，可对照下表定位处理：'
        ],
        table: {
          headers: ['报错提示 / 日志特征', 'Android 底层成因', '解决步骤'],
          rows: [
            ['VPN 被系统抢占 / 钥匙图标自动消失', '同时启动了另一款加速器、手机安全管家或系统后台强杀回收内存', '彻底卸载或关闭冲突类软件；将主客户端电池优化设为“无限制”并加锁'],
            ['EOF / i/o timeout (连接日志高频刷红)', '本机时间不准、当前节点服务器过载掉线或处于电梯弱网切换间隙', '校准手机系统自动时间与时区；切换回同一服务商下的其余备用节点'],
            ['SSLHandshakeException / 证书校验失败 (更新订阅)', '服务商面板域名正遭遇中间 DNS 劫持或当前手机系统时间偏差巨大', '先关掉失效 VPN 尝试 5G 流量刷新订阅，并校对手机当前日期年份无误'],
            ['DNS lookup failed / 网页提示找不到 IP', '系统内置「私人 DNS」同客户端内置 Fake-IP/Redir-Host 机制打架', '进入手机系统网络设置把“私人 DNS”设为关闭，重新开关一次客户端']
          ]
        }
      },
      {
        id: 'android-update-security',
        heading: '八、APK 升级维护、完整卸载与移动安全隐私守则',
        paragraphs: [
          '升级 Android 客户端同样建议从开源项目官方发布页下载新版对应架构 APK 直接覆盖安装（保留已有订阅配置）；切勿开启非官方渠道第三方软件商店里的“自动替换未知签名更新”，防止被恶意替换掉原版安装包。如要彻底更换客户端准备卸载，先在软件内部关闭总开关停止 `VpnService` 占用，清理缓存后再于系统应用管理界面卸载，并在系统「设置 → VPN」确认无残留常驻配置项。',
          '移动端的隐私保护与日常使用特别提醒三项核心底线（详参 [D-19 Android 专项指南](/dossier/android-per-app-proxy-and-private-dns/)）：第一，**严禁在任何未知的网页或国内输入法云联想环境下长期把含 Token 的明文订阅网址留存在手机系统剪切板**，粘贴导入完成后及时清除剪切板历史；第二，把所有金融、银行、医保政务软件严格留在分应用直连排除名单中；第三，定期在手机浏览器通过 [BrowserLeaks](/tools/browserleaks/) 与 [IPinfo.io](/tools/ipinfo/) 核对移动出口一致性，防范高风险污染免费节点暴露设备真实信息。'
        ]
      }
    ],
    faqs: [
      {
        q: '安卓手机总是熄屏半小时之后代理自己就断开了，顶部钥匙图标也消失了怎么彻底解决？',
        a: '这是国产定制 Android 系统（如澎湃、ColorOS、OriginOS）激进的省电查杀机制在作祟。请务必完成三步固定动作：一、在应用详情把电池省电策略改成「无限制/允许完全后台行为」；二、开启该客户端的「自启动」权限；三、在多任务最近应用视图卡片上锁定（加锁）该应用，即可极大提升后台存活率。'
      },
      {
        q: '分应用代理（访问控制）是选择“仅代理已选应用”好，还是“仅绕过排除已选应用”好？',
        a: '绝大多数日常玩家推荐使用 **黑名单绕过模式（让全部应用默认经过客户端核心分流，只将国产手机银行、支付宝、微信、高德、美团等高频国内敏感应用勾选绕过直连）**。这样一方面以后新装海外工具与游戏无需每次手动再去勾一遍，另一方面也让核心金融软件完全绕开虚拟网卡环境最省心安全。'
      },
      {
        q: '为什么把系统设置里的“私人 DNS”打开填了公共地址之后，开启代理反而海外网站全都打不开了？',
        a: '因为 Android 系统的原生 Private DNS（DoT）运行优先级往往绕过常规客户端内置的 Fake-IP 解析或规则分流拦截器，导致系统自己先拿着海外受限解析器发包失败，或者与客户端内部 DNS 产生环路死锁。正常使用代理工具时，把手机系统“私人 DNS”设回关闭是最稳妥的做法。'
      },
      {
        q: '用手机热点把网络分享给笔记本电脑时，电脑端能直接享受到手机开着的代理通道吗？',
        a: '默认情况下不行。由于 Android 系统的底层网络安全架构隔离，手机通过热点分享出去的局域网流量不会自动进入手机本机运行着的 `VpnService` 隧道。建议电脑上直接独立安装对应桌面端客户端，才能获得稳定清晰的全局规则控制体验。'
      }
    ]
  },

  {
    os: 'ios',
    path: '/clients/ios/',
    badge: 'CLIENT MANUAL // IOS (IPHONE)',
    title: 'iOS客户端手册',
    metaTitle: 'iOS (iPhone) 代理客户端教程（Shadowrocket / Stash）：外区ID安全、50MB内存限制与按需连接 | 机场情报观察站',
    metaDescription: 'iPhone 完整科学联网实操手册：Shadowrocket 与 Stash 选型、非国区 Apple ID 安全隔离、NEPacketTunnelProvider 50MB 内存墙治理、按需连接与错码表。',
    lead: '针对 iPhone 与 iOS 闭源沙箱环境，详述正版海外区软件合规获取（严防系统 iCloud 锁机风险）、NEPacketTunnelProvider 内存墙瘦身、按需连接自动化与断流修复。',
    updatedAt: '2026-12-18',
    readTime: '10 分钟',
    rightRail: {
      systemTutorials: [
        { title: '一级客户端教程中心', path: '/clients/', desc: '查看全平台六端软件选型与协议兼容矩阵' },
        { title: 'iPadOS客户端手册', path: '/clients/ipados/', desc: 'iPad 分屏办公、外接键鼠与随航协同教程' },
        { title: 'macOS客户端手册', path: '/clients/macos/', desc: 'Apple 生态全线 iCloud 规则同步对照' }
      ],
      recommendedClients: [
        { title: 'Shadowrocket（轻量高稳经典优选）', path: '#ios-selection', desc: '内存占用克制，完美适配 iOS 扩展严格内存上限' },
        { title: 'Stash / Quantumult X / Loon', path: '#ios-selection', desc: '原生兼容 Mihomo 配置与现代复写/脚本生态' }
      ],
      configGuides: [
        { title: '绕开 iOS 50MB 网络扩展内存崩溃红线', path: '#ios-dns-ondemand', desc: '精简规则列表避免微信与后台切出闪断' },
        { title: '按需连接（On Demand）与 Fake-IP', path: '#ios-dns-ondemand', desc: '实现 Wi-Fi 与蜂窝流量切换无感自动接管' },
        { title: 'Apple ID 仅限 App Store 安全隔离规范', path: '#ios-install-permissions', desc: '绝对不可在手机设置主 iCloud 登录他人共享号' }
      ],
      commonFaults: [
        { title: 'iOS 高频系统错误与闪断速查表', path: '#ios-error-codes', desc: '内存超限重启、TLS 超时与 HTTP 403 订阅失效' },
        { title: 'iPhone 断流与订阅拉取失败修复', path: '#ios-troubleshooting', desc: 'iCloud 专用代理冲突排查与重置 VPN 描述文件' },
        { title: '全链路网络故障排查树', path: '/knowledge/troubleshooting/', desc: '排查移动蜂窝基站与落地节点故障' }
      ],
      relatedArticles: [
        { title: 'D-18 · iOS/iPadOS 扩展内存墙与省电保活', path: '/dossier/ios-ipados-vpn-profile-and-battery/', desc: '深度拆解 NEPacketTunnelProvider 内存限制机理' },
        { title: 'D-11 · 二进制规则集瘦身与分流优先级', path: '/dossier/split-tunneling-geosite-rules-maintenance/', desc: '为何过万行规则文本会让 iPhone 频繁闪断' },
        { title: 'D-08 · 订阅链接安全与防泄漏守则', path: '/dossier/subscription-link-security-and-hygiene/', desc: '防止在公共扫码工具暴露付费订阅 URL' }
      ],
      relatedTech: [
        { title: 'VLESS 与 Reality 全端兼容矩阵', path: '/tech/vless-compatibility/', desc: '确认 Shadowrocket 与 Stash 支持 XTLS Vision' },
        { title: 'DNS 解析与防泄漏完全指南', path: '/tech/dns-diagnostics/', desc: 'iOS 下 DoH / Fake-IP 与系统原生网络协同' },
        { title: 'DNSLeakTest 手机浏览器自检教程', path: '/tools/dnsleaktest/', desc: '在 Safari 验证 iPhone 是否存在运营商解析泄漏' }
      ]
    },
    sections: [
      {
        id: 'ios-selection',
        heading: '一、iOS 客户端选型：严格匹配苹果沙箱与全库 VLESS 生态',
        paragraphs: [
          '苹果移动操作系统禁止未经 App Store 签名的第三方开源侧载包长期稳定运行网络扩展，因此 iPhone 用户必须依赖海外区 App Store 正式上架的商业买断制工具。面向 23 家服务商全员支持的 VLESS 与 Reality 协议，iOS 平台最主流可靠的选择集中在以下软件之间：'
        ],
        table: {
          headers: ['客户端名称', '规则与订阅兼容特征', '内存开销与界面特性', '最适合人群'],
          rows: [
            ['Shadowrocket（俗称小火箭）', '支持通用订阅/V2Ray/Base64/VLESS/Reality 直入，配置最省心', '纯轻量化内核，日常驻留极省电且极少触碰 iOS 扩展内存崩溃红线', '绝大多数追求开箱即用、低故障率及老款 iPhone 稳定体验的用户'],
            ['Stash', '直接使用与电脑桌面端同源的 Clash Meta (Mihomo) YAML 配置', '现代 iOS 原生极简 UI，支持与 Mac/iPad 通过 iCloud 无缝同步配置', '电脑已在用 Clash Verge Rev 希望一套配置吃遍全家的用户'],
            ['Quantumult X / Loon', '拥有强大的重写脚本与自定义分流策略系统，支持 VLESS 现代协议', '功能深度丰富，需要匹配专门规则片段或服务商提供的对应订阅格式', '擅长细粒度自定义网络规则和模块化的进阶玩家']
          ]
        }
      },
      {
        id: 'ios-install-permissions',
        heading: '二、合规商店安装步骤、VPN 配置授权与 Apple ID 安全隔离红线',
        paragraphs: [
          '在 iPhone 获取与安装客户端，安全底线高于一切——历史上无数新手因为错误登录陌生人提供的共享苹果账号而惨遭远程锁机变砖！务必严格按以下步骤安装并授予系统授权：'
        ],
        steps: [
          '1. 在仅限 App Store 内部切换自建海外区 Apple ID：**绝对禁止在手机桌面「设置（Settings）」顶部的系统 iCloud 主位置退出自己的账号去登录来历不明的共享 Apple ID（否则极易被恶意开启“查找我的 iPhone”远程锁定整部手机！）**。最安全的做法是自己注册一个独立外区账号，并在打开蓝色的「App Store」图标后，仅点击右上角头像在商店页面底部注销再登录外区号购买正版软件（下载完毕随时可切回原国区商店账号，完全不影响已装 App 正常运转）。',
          '2. 核对应用开发者名称谨防高仿山寨软件：在海外商店搜索下载 Shadowrocket 或 Stash 时，务必核验英文拼写、官方开发者署名（如 Shadow Launch Technology Limited）与真实评价数，切忌下载国内应用市场大量出现的同名高仿广告垃圾工具。',
          '3. 授权系统建立 VPN 网络描述文件：首次打开软件并尝试开启顶部连接开关时，iOS 系统会弹出「“xxx”想要添加 VPN 配置」警告，点击「允许」并验证面容 ID（Face ID）或锁屏密码。',
          '4. 核验「设置 → 通用 → VPN 与设备管理」：授权成功后在该系统菜单中能看到对应的描述文件项；如在开启时无反应，切到系统设置确认无其余已开启且互相冲突的第三方安全/加速 VPN 描述文件。'
        ]
      },
      {
        id: 'ios-startup-ui',
        heading: '三、iPhone 首次启动基础认识、连通性测试与默认设置检查',
        paragraphs: [
          '以经典轻便的 Shadowrocket 为例，首次打开主界面底部排列为「首页（连接主开关、全局路由选择与节点清单）」「数据（实时速率曲线与流量统计）」「配置（管理 `.conf` 分流策略文件）」「设置（订阅自动更新、按需连接与杂项）」。',
          '在还没有导入机场订阅之前，建议先点开底部「首页 → 全局路由（Global Routing）」，确认其默认为 **配置（Config）** 而非“代理（Proxy）”或“直连（Direct）”——选择“配置”即代表按规则智能分流，避免微信图片加载绕路也避免海外 App 被直连拦截；接着顺手进入底部「设置 → 订阅」，开启「打开时更新（Update on Open）」即可在每次进入软件时顺畅同步最新可用节点状态。'
        ]
      },
      {
        id: 'ios-import-protocol',
        heading: '四、iPhone 订阅扫码/一键导入、选线技巧与 VLESS 参数核验',
        paragraphs: [
          '苹果移动生态的订阅导入体验非常顺滑，但选线和协议检查仍不能省步骤：'
        ],
        steps: [
          '1. 在 Safari 登录服务商官网控制面板：找到订阅栏，如面板提供专门的「一键导入 Shadowrocket / Stash」按钮可直接点击唤起软件；或者复制 **通用/V2Ray 订阅链接**（Stash 选 **Clash Meta**），也可在电脑屏幕打开服务商面板并用客户端左上角扫一扫二维码直接读取。',
          '2. 在客户端核对导入的节点与订阅信息：导入后首页顶部应能清晰看到机场名称、剩余可用流量以及订阅有效期；点一次「连通性测试（Connectivity Test）」，等待各地区节点右侧显示真实毫秒级绿色数值（而非简单的不可靠 ICMP Ping）。',
          '3. 选择恰当地区节点并禁用乱跳：点击选定单一延迟表现稳定且与您业务匹配的节点（例如日常访问 ChatGPT/Claude App 建议固定选定美国、日本或新加坡可用节点）。',
          '4. 点开节点右侧感叹号 `i` 检查协议细节：确认节点类型显示 `VLESS`，且 `TLS`、端口、`XTLS / Vision` 流控或 `Reality` 公钥/ShortID 参数均自动填入完整（若有缺失往往是误复制了老旧协议格式订阅所致，返回面板重新复制新版通用/Meta 链接即可）。'
        ]
      },
      {
        id: 'ios-dns-ondemand',
        heading: '五、iOS 专属调优：50MB 扩展内存墙治理、按需连接（On Demand）与 DNS 设置',
        paragraphs: [
          'iOS 客户端与其他桌面系统的最大架构分水岭在于苹果系统极其苛刻的 **Network Extension（网络扩展 `NEPacketTunnelProvider`）硬性内存上限——通常仅约 50MB 左右**。一旦你在客户端里塞入了包含数万行正则表达式或几十个超长第三方远程广告过滤文本列表的豪华配置，iPhone 在后台连续刷高并发网页或看高清视频时，系统底层扩展进程就会因为一瞬间冲破内存红线而被强制重启杀死，表现为顶部 VPN 图标忽然闪烁一下、所有正在发送的微信语音或网页突然卡死几秒！因此 iOS 分流必须坚持「极简主义」（详参 [D-18 专题研究](/dossier/ios-ipados-vpn-profile-and-battery/)）：在 Shadowrocket 使用轻量内置默认规则，在 Stash 则尽量采用 `.mrs` 二进制规则集而非海量纯文本域名表，更不要开启不必要的全天候冗余 HTTP 解密抓包（MITM）脚本挂在后台耗电。',
          '在「DNS 设置」与「按需连接（On Demand）」方面：首先，在客户端内置 DNS 设置中保留合规加密上游及 Fake-IP/智能分流策略，并确保打开手机「设置 → Safari 浏览器」或关闭不必要的系统层级竞争特性（如关闭与节点冲突的「iCloud 专用代理 Private Relay」，以免苹果自有双跳加速与代理隧道抢占导致转圈）；其次，进入客户端「设置 → 按需连接（On Demand）」，开启后可配置“连接任何网络均自动启动”或设定在家庭特定安全 Wi-Fi 之外的蜂窝移动网络下自动挂起隧道，彻底告别出门切 5G 还要重新解锁亮屏去点开关的繁琐流程。'
        ]
      },
      {
        id: 'ios-troubleshooting',
        heading: '六、iPhone 闪断掉线、蜂窝 5G 异常及订阅更新失败排障方法',
        paragraphs: [
          '日常用 iPhone 遇到掉线或刷不出新节点时，遵循以下精简动作迅速排障：'
        ],
        bullets: [
          '故障 1：明明顶部状态栏显示 VPN 已开启，但微信加载转圈且海外软件全部打不开——打开客户端查看「全局路由」是否错设为直连，或测试节点是否全部超时；若启用了苹果「iCloud 专用代理」，请在系统设置「个人头像 → iCloud → 专用代理」中将其关闭测试。',
          '故障 2：后台看视频或切换回软件时频繁重连闪断——百分百是配置规则过于臃肿触发了 50MB 系统扩展内存杀手，或是开启了多套复杂去广告复写脚本。先换回软件自带标准轻量化规则配置测试半小时即可立马印证。',
          '故障 3：向左滑或点刷新按钮更新订阅提示网络失败——先关闭顶部连接总开关，利用手机纯净蜂窝 5G 数据刷新一次；若主域名已遭解析干扰，切换到另一个还通畅的备用节点再点更新订阅。',
          '故障 4：连接后电池掉电发烫明显——关闭全天候不间断后台延迟测速检查、削减冗余规则条数、尽量避开需要高频重连的高丢包垃圾线路。'
        ]
      },
      {
        id: 'ios-error-codes',
        heading: '七、iOS 客户端高频报错与系统现象对照速查表',
        paragraphs: [
          '针对苹果移动系统内最常见提示与日志异常，可对照下表第一时间精准修复：'
        ],
        table: {
          headers: ['报错提示 / 异常表征', 'iOS 系统底层原因', '针对性解决操作'],
          rows: [
            ['顶部 VPN 图标隔几分钟自己消失再重新出现', '`NEPacketTunnelProvider` 网络扩展突破约 50MB 内存配额遭 iOS 强杀重启', '替换掉臃肿超长的去广告/分流规则，关闭长期后台开启的 MITM 抓包脚本'],
            ['TLS Handshake Timeout / EOF', '节点线路晚高峰严重拥塞丢包，或 iPhone 系统时间手动被误调偏', '校对「设置 → 通用 → 日期与时间」自动设置；切换更稳健地区专线节点'],
            ['更新订阅报 HTTP 403 / 404 / Invalid URL', '订阅套餐已到期失效、官网更换了安全密钥 Token 或链接尾端漏复制字符', '登录机场网页控制面板查看套餐状态并重新复制完整最新订阅地址'],
            ['Connection Refused / 无法添加 VPN 配置', '手机存在其余未删除的冲突 VPN 描述文件，或开启了 iOS 内容与隐私访问限制', '进「设置 → 通用 → VPN 与设备管理」清理多余旧 VPN 档案，并关闭屏幕使用时间拦截']
          ]
        }
      },
      {
        id: 'ios-update-security',
        heading: '八、App Store 更新、描述文件彻底清理与 iPhone 账号安全注意事项',
        paragraphs: [
          '更新 Shadowrocket / Stash 时，在 App Store 切换至当初购买该 App 的同一个海外区苹果账号即可直接点击更新，无需卸载重装，原本保存在手机里的订阅节点与配置会完整继承保留；若某天不再使用需要彻底清理，只需先在软件内部把顶部连接开关设为关闭，随后长按卸载该 App，系统会自动同步撤除对应的 VPN 描述文件（也可再进「设置 → 通用 → VPN 与设备管理」手动复查删除残留档案）。',
          '最后务必牢记三条 iPhone 安全准则：第一，**绝不要出于省几十元购买软件的侥幸心理，在手机系统顶部的「设置 → Apple ID / iCloud」栏位输入网上搜来的免费共享账号密码**——永远只在「App Store 商店」局部登录自己注册或完全可控的独立 ID；第二，切勿安装来历不明的“企业签名版”或所谓免外区 ID 的“TestFlight 破解安装包”，个人网银与相册隐私远比应用买断费珍贵得多；第三，使用完后及时用 Safari 访问 [DNSLeakTest](/tools/dnsleaktest/) 与 [IPinfo.io](/tools/ipinfo/) 检查手机端是否存在解析泄露。'
        ]
      }
    ],
    faqs: [
      {
        q: '为了下载 Shadowrocket 或 Stash，我可以用网上找来的共享苹果账号登录手机设置里的 iCloud 吗？',
        a: '千万不要！在系统「设置」顶栏登录别人控制的 iCloud 账号，对方可以直接通过苹果官网远程开启“丢失模式”一键锁死您的整台 iPhone 手机进而敲诈勒索。哪怕需要借用或切换外区账号购买正版工具，也必须**仅在蓝色「App Store」应用商店右上角内部登录**，下载完成后立刻切回自己的国区商店账号即可。'
      },
      {
        q: '为什么 iPhone 挂着小火箭在后台开着开着，顶部 VPN 图标就会自己消失闪烁一下造成微信语音中断？',
        a: '这是因为苹果系统规定所有第三方网络扩展进程（`NEPacketTunnelProvider`）硬性最多只能使用大约 50MB 内存，超过一丁点立刻被系统强制重启。排查重点是清理掉那些包含几万条广告拦截正则表达式或几十个超长外部脚本的“豪华懒人配置”，恢复软件自带轻量化精简规则就能稳如磐石。'
      },
      {
        q: '如何在 iPhone 上实现打开外网软件时自动打开代理，或切出家庭 Wi-Fi 时自动接管？',
        a: '只需进入客户端设置里的「按需连接（On Demand）」功能启用对应规则即可（也可进一步利用 iOS 原生「快捷指令 App → 自动化」设置当打开特定海外应用时自动触发客户端连接，退出时按需调整），既省电又免去了频繁手动切屏点开关的麻烦。'
      },
      {
        q: '以前在电脑或者网页订阅里用过的机场套餐链接，能直接拿来导入到 iPhone 客户端上吗？',
        a: '全站 23 家机场统一支持 VLESS 协议与标准订阅协议，且购买后通常支持多终端同时使用（具体允许的同时在线并发设备数量与 IP 数上限需在服务商官网详情页核实）。在手机 Safari 登录同一个服务商官网复制对应格式的订阅链接即可导入 iPhone 协同使用。'
      }
    ]
  },

  {
    os: 'ipados',
    path: '/clients/ipados/',
    badge: 'CLIENT MANUAL // IPADOS (IPAD PRO / AIR / MINI)',
    title: 'iPadOS客户端手册',
    metaTitle: 'iPadOS 代理客户端完全教程（Stash / Shadowrocket）：台前调度分屏、iCloud同步与随航保护 | 机场情报观察站',
    metaDescription: '面向 iPad Pro / Air / Mini 移动办公场景：横屏多栏客户端选型、台前调度与分屏多任务流量接管、iCloud 规则跨 Mac 同步、随航与隔空投送白名单及错码排查。',
    lead: '面向 iPad Pro / iPad Air 等平板轻办公场景，围绕台前调度（Stage Manager）、Split View 分屏多应用并行连网、Mac 随航（Sidecar）保护与 iCloud 跨端规则同步给出专项规范。',
    updatedAt: '2026-12-18',
    readTime: '10 分钟',
    rightRail: {
      systemTutorials: [
        { title: '一级客户端教程中心', path: '/clients/', desc: '查看全平台六端软件选型与内核支持总览' },
        { title: 'iOS客户端手册', path: '/clients/ios/', desc: '同源外区 App Store 安全规范与内存边界对照' },
        { title: 'macOS客户端手册', path: '/clients/macos/', desc: 'Mac 电脑与 iPad 随航及 iCloud 配置双向同步' }
      ],
      recommendedClients: [
        { title: 'Stash for iPadOS（大屏横屏 & iCloud 同步）', path: '#ipad-selection', desc: '原生横屏双栏界面，与 Mac/iPhone 共用 Mihomo YAML 配置' },
        { title: 'Shadowrocket / Loon', path: '#ipad-selection', desc: '极低内存与电量开销，适合移动阅读与分屏辅助查阅' }
      ],
      configGuides: [
        { title: '台前调度 / 分屏多应用并发流量接管', path: '#ipad-dns-multitasking', desc: '保证左屏视频流与右屏 AI/文献库互不挤占掉线' },
        { title: 'iCloud 规则同步与随航/隔空投送白名单', path: '#ipad-dns-multitasking', desc: '保障 Mac 连接 iPad 当副屏时局域网发现不失联' },
        { title: '外区商城获取与后台刷新权限', path: '#ipad-install-permissions', desc: '防止分屏切换切回后台被暂停连接' }
      ],
      commonFaults: [
        { title: 'iPadOS 高频连接报错与现象速查表', path: '#ipad-error-codes', desc: 'DNS Timeout、Socket Closed 与锁屏半开断连' },
        { title: '熄屏待机唤醒断线与订阅刷新修复', path: '#ipad-troubleshooting', desc: '妙控键盘办公休眠恢复与设备并发数超限排查' },
        { title: '全链路网络故障排查树', path: '/knowledge/troubleshooting/', desc: '隔离平板无线芯片波动与节点质量问题' }
      ],
      relatedArticles: [
        { title: 'D-18 · iOS 与 iPadOS 扩展内存限制及办公准则', path: '/dossier/ios-ipados-vpn-profile-and-battery/', desc: '平板长时间开启多任务办公下的内核内存与耗电平衡' },
        { title: 'NotebookLM 学术研究平板实战指南', path: '/ai/notebooklm/', desc: '在 iPad 一边看 GoodNotes 文献一边问知识库的网络保障' },
        { title: 'D-06 · 入门套餐设备并发上限与流量倍率核查', path: '/dossier/entry-tier-8-yuan-plans-risk-boundary/', desc: '多端同时在线前务必核对官方设备 IP 限制' }
      ],
      relatedTech: [
        { title: 'VLESS 与 Reality 全平台兼容矩阵', path: '/tech/vless-compatibility/', desc: '确保 iPadOS 端核心完整解析 VLESS 加密参数' },
        { title: 'DNS 解析与防泄漏完全指南', path: '/tech/dns-diagnostics/', desc: '保持台前调度多窗口统一精准防泄漏 DNS 解析' },
        { title: 'IPinfo.io 归属地与出口校验教程', path: '/tools/ipinfo/', desc: '在 iPad Safari 快速核查当前节点实际出口归属' }
      ]
    },
    sections: [
      {
        id: 'ipad-selection',
        heading: '一、iPadOS 轻办公客户端选型：聚焦横屏大屏适配与苹果跨端协同',
        paragraphs: [
          '虽然 iPadOS 与 iOS 共享底层沙箱与网络扩展 API，但平板电脑的使用姿势截然不同——用户往往横屏挂载妙控键盘、借助 Split View 分屏或者台前调度（Stage Manager）同时运行三四个生产力窗口，或者直接让 iPad 与桌面 Mac 通过 iCloud 共享同一批规则集。因此在平板端的选型优先级上，横屏布局体验与跨设备规则同步权重明显更高：'
        ],
        table: {
          headers: ['客户端方案', 'iPadOS 横屏与大屏界面表现', '跨端配置协同能力', '推荐平板场景'],
          rows: [
            ['Stash（原生多端同步优选）', '原生适配 iPad 大屏双栏/多栏横屏视图，实时图表展示直观清晰', '支持原生通过 iCloud 自动同步全部配置文件、策略选择与插件至 iPhone 和 Mac', '同时拥有 MacBook 与 iPad、希望三端维持同一套 Mihomo 规则的用户'],
            ['Shadowrocket', '界面布局简洁直接，横屏操作无任何冗余动画卡顿', '支持导出通用配置并通过 iCloud Drive / 隔空投送手动传递同步', 'iPad 仅用来看网课视频、配合 GoodNotes 查外文论文且重视极致省电者'],
            ['Loon / Quantumult X', '具备精细的规则模块与网络调试查看界面，横屏支持成熟', '支持跨设备 iCloud 配置文件及自定义脚本规则同步', '习惯为特定海外学习平台与媒体资源编写精细流媒体/分流策略的进阶用户']
          ]
        }
      },
      {
        id: 'ipad-install-permissions',
        heading: '二、iPad 端 App Store 正版获取、VPN 授权与多任务后台刷新配置',
        paragraphs: [
          '同样严格遵守“绝不在系统主设置 iCloud 登录他人共享号”的铁律外，iPad 作为长期待机连网的办公平板，在安装与后台权限放行上需额外关注多任务持久化设置：'
        ],
        steps: [
          '1. 在蓝色 App Store 商店局部切换自建或独立可控的外区 Apple ID（注意千万别退出系统顶层「设置 → Apple ID」里的主个人 iCloud），下载安装 Stash 或 Shadowrocket 正版客户端并校验开发者归属正确无误。',
          '2. 首次启动授权 VPN 描述文件：开启代理开关时在 iPadOS 弹出框点「允许」，通过 Touch ID、面容 ID 或锁屏密码写入系统网络扩展描述文件，随后到「设置 → 通用 → VPN 与设备管理」确认记录已生成。',
          '3. 启用后台 App 刷新避免多任务挂起：进入 iPadOS 「设置 → 通用 → 后台 App 刷新」，确保代理客户端保持打开（至少在 Wi-Fi 下允许），减少切换到全屏阅读应用时主界面数据统计延迟。',
          '4. 关闭冲突性网络特性：检查系统「设置 → Apple ID → iCloud → 专用代理（Private Relay）」，若与当前开启的客户端发生跳转转圈冲突，请先关闭系统内置专用代理将控制权全部交给专业客户端。'
        ]
      },
      {
        id: 'ipad-startup-ui',
        heading: '三、iPad 横屏首次启动配置与快捷键配合操作指南',
        paragraphs: [
          '在 iPadOS 横屏接入妙控键盘或蓝牙键盘状态下首次打开客户端，界面布局会舒展得多——以 Stash 为例，左侧宽大侧栏常驻配置文件切换与路由模式选择器（确认默认设为「规则模式 Rule」），右侧主画布直接一览实时连接并发数、已用流量曲线以及全节点延迟卡片阵列，无需像小屏手机那样频繁退回多层菜单。',
          '对于喜欢在 iPadOS 分屏做研究的用户，还可以通过底部 Dock 栏直接把客户端拖入桌面「侧拉（Slide Over）」浮窗隐藏在右侧边缘：写论文或看网页遇到个别地区风控时，指尖从屏幕右侧边缘轻轻往左一划即可唤出浮窗切换节点或查看实时规则命中，调完往右一推立即收起，丝毫不打断当前阅读心流。'
        ]
      },
      {
        id: 'ipad-import-protocol',
        heading: '四、平板端订阅导入、iCloud 跨端复用与 VLESS 参数核查流程',
        paragraphs: [
          '因为平板多数时候在桌面电脑旁协同使用，导入订阅既有直接网页操作方式，也鼓励充分利用苹果生态优势进行无缝同步：'
        ],
        steps: [
          '1. 在 iPad Safari 登录机场服务商官网面板：复制对应的 **Clash Meta / Mihomo**（适配 Stash）或 **通用/V2Ray**（适配 Shadowrocket）订阅 URL；若已把电脑和 iPad 绑在同一 iCloud 主账号下且使用 Stash，甚至直接在 Mac 添加好配置即可于 iPad 端勾选 iCloud 同步直接拉取配置（仍需留意不要把含密码的配置文件误开公开分享）。',
          '2. 核对面板显示的剩余套餐配额与节点列表：激活后执行节点测真连接延迟，挑选与平板常用场景匹配的低抖动地区（例如使用 NotebookLM 或 Google Docs 分屏研究时固定美/日/新可用节点）。',
          '3. 确认 VLESS 与 Reality 协议完整运行：查看节点参数详情确保 `vless`、`XTLS` 或 `Reality` 公钥及伪装域名（SNI）全部正确匹配解析；若显示某些节点协议不支持，往往是老版本软件或错复制了过时格式订阅链接所致。',
          '4. 核对多设备同时在线并发限制：**这一点平板用户极易疏忽！** 当您习惯把手机、笔记本和 iPad 三台设备同时开着同一张机场订阅工作时，必须提前通过服务商官网确认该套餐是否限制最大同时在线设备数或并发 IP 数（详见 [D-06 研究档案](/dossier/entry-tier-8-yuan-plans-risk-boundary/)），避免超限触发临时封禁。'
        ]
      },
      {
        id: 'ipad-dns-multitasking',
        heading: '五、iPadOS 专属实战：台前调度分屏并发接管、随航保护与规则瘦身',
        paragraphs: [
          '平板办公的真正威力在于多任务并行：比如在台前调度（Stage Manager）或左右分屏（Split View）下，左侧全屏用 GoodNotes / MarginNote 阅读大型外文原版教材 PDF、中间用 NotebookLM 或 ChatGPT 网页核查名词术语、右侧甚至挂着 Safari 播放海外学术讲座公开课。此时整个 iPad 的网络扩展进程需要同时处理多条并发请求流与媒体分片下载，而 **iPadOS 与 iOS 同样受限于系统给予 `NEPacketTunnelProvider` 网络扩展的严格内存红线与后台能效限制**！如果直接套用桌面端动辄数万行的全量正则是非常危险的——看视频分流到一半后台扩展就会因内存溢出崩溃断线。务必坚持使用轻量规则配置（Stash 优先启用 `.mrs` 二进制规则集）且不在平板上挂重度全文去广告抓包脚本。',
          '另一项苹果桌面平板双修用户的核心痛点在于「Mac 随航（Sidecar）」「隔空投送（AirDrop）」与「通用控制（一套键鼠同时跨 Mac 与 iPad 屏幕移动）」。这些功能底层全部依赖局域网段广播与 `*.local` 本地 mDNS 域名解析！如果在 iPad 客户端里启用了 Fake-IP DNS 模式，务必要核对配置文件里的 `fake-ip-filter` 跳过列表已经囊括 `*.local`、`*.lan`、局域网网段与苹果内网发现标识，并结合 [DNS与网络诊断](/tech/dns-diagnostics/) 确认境外解析与局域网广播互不侵犯。如此一来，哪怕 iPad 正通过机场专线访问海外文献库，用旁边的 MacBook 拖放文件或开启无线随航充当副屏也依旧丝滑不断联。'
        ]
      },
      {
        id: 'ipad-troubleshooting',
        heading: '六、iPad 熄屏待机唤醒断线、跨设备抢并发与订阅更新失败解决',
        paragraphs: [
          '遇到平板端偶尔抽风或切出休眠无法继续连网时，按以下四个高频对策排查：'
        ],
        bullets: [
          '症状 1：iPad 合上保护盖休息半天后再打开妙控键盘唤醒，浏览器或科研软件报“连接已中断 / 超时”——休眠时 iPadOS 为省电中断了底层 Wi-Fi 射频唤醒心跳，原有的 TLS 长连接已半开失效。调出右侧 Dock/侧拉栏里的客户端，把开关关掉再开一次或者刷新换个节点即刻秒愈。',
          '症状 2：平板跟手机连在同一个家庭 Wi-Fi 下却忽然同时报错连接拒绝——极有可能触及了某些低价套餐严格的并发限制（如限定同时仅许 1–2 个客户端或存在后台多开测速并发），立刻检查并按官网实际规定合理安排多设备使用节奏。',
          '症状 3：在 iPad 点刷新订阅一直报错超时——先关掉软件顶部开关回到直连网络刷新；若服务商官网域名解析遭干扰，试着用手机开热点给平板连上再刷订阅，或者先切换到机场内依然能通的一个备用地区节点后点刷新。',
          '症状 4：无线随航连不上 MacBook——先临时确认 iPad 与 Mac 的局域网私有段及 `*.local` 均已纳入 `fake-ip-filter` 直连绕过，两台设备且连接在同一 5GHz 路由器局域网之内。'
        ]
      },
      {
        id: 'ipad-error-codes',
        heading: '七、iPadOS 客户端高频报错与网络连接现象对照表',
        paragraphs: [
          '根据平板办公环境常见系统提示与扩展日志整理对策表如下：'
        ],
        table: {
          headers: ['报错关键字 / 现象', 'iPadOS 系统及工作流成因', '精准解决步骤'],
          rows: [
            ['DNS Timeout / Safari 反复提示找不到服务器', 'Fake-IP 与本地局域网 Wi-Fi 冲突，或分流规则损坏导致海外域名解析卡死', '恢复规范轻量配置文件并重开总开关，配合 [DNSLeakTest](/tools/dnsleaktest/) 检查解析回显'],
            ['Socket Closed / 连接池半开重置', 'iPadOS 息屏低功耗断网唤醒后连接未重建，或单节点超出同时连接负载', '重连客户端开关或切换稳健节点；分屏高并发看视频时勿挂过弱免费节点'],
            ['App Store 更新提示“您的账户不能在此店购买”', '当前 App Store 右上角停留在国区账号而非当初下载客户端的外区号', '仅在 App Store 内部切回对应外区 Apple ID 点击更新后再切回日常商店号'],
            ['订阅刷新返回 403 / 无法解析配置文件', '订阅已过期或误复制了仅供其他协议专用的老版本配置格式', '登录机场官网确认有效期并重新复制 Clash Meta / 通用标准链接导入']
          ]
        }
      },
      {
        id: 'ipad-cleanup-security',
        heading: '八、平板软件升级清理与多端共享并发安全注意事项',
        paragraphs: [
          '与 iPhone 相同，更新 iPadOS 客户端只需在蓝色 App Store 切回原购入外区号直接升级即可安全保留配置。若日后换新 iPad 或闲置转让旧平板前需要彻底清除数据，务必不仅卸载软件本体：**先在客户端内部清除已有订阅档案、关闭顶部连接，去系统「设置 → 通用 → VPN 与设备管理」手动删除对应的描述文件，并在清理出让前彻底退出并还原所有本机应用与 iCloud 同步数据**，杜绝带有效订阅链接或个人浏览规则的残留配置文件落入他人之手。',
          '最后再次提示三项平板安全与稳定规范：切勿贪图免费而在平板使用来历不明的三方企业证书签发程序；多台设备（手机+平板+电脑）并行使用同一个账号订阅时，提前了解品牌在并发数与倍率上的规则红线（对照 [品牌档案库](/brands/) 选型）；开启阶段可用 iPad Safari 打开 [IPinfo.io](/tools/ipinfo/) 与 [Scamalytics](/tools/scamalytics/) 检查出口归属与纯净度，确保学术阅读与 AI 协同研究全天安心稳定。'
        ]
      }
    ],
    faqs: [
      {
        q: 'iPad 和 iPhone 买同一款软件（比如 Shadowrocket 或 Stash）需要付两次钱吗？',
        a: '不需要。只要您在 iPad 和 iPhone 的蓝色「App Store」内部登录同一个当初完成正版购买的外区 Apple ID（同样严记切勿在顶部系统 iCloud 误登他人共享号），即可直接在已购项目列表里免费再次下载同一款通用适配的苹果软件，无需重复付费。'
      },
      {
        q: '我在 iPad 上同时开启台前调度、分屏看文献视频和用 AI 工具，用什么规则才不会闪断？',
        a: 'iPadOS 与 iOS 分享同一套严格限制网络扩展进程内存上限的沙箱机理。多窗口并发极其考验扩展稳定性，切忌塞入几万条臃肿纯文本广告拦截正则是根本原则！Stash 用户强烈推荐直接使用二进制 `.mrs` 规则集，Shadowrocket 用户维持默认精简规则即可兼顾全屏流畅与绝少内存崩断。'
      },
      {
        q: '为什么 iPad 一连接上代理软件，旁边 MacBook 的无线随航（Sidecar）或者隔空投送就频繁连接失败？',
        a: '因为无线随航和 AirDrop 必须借助同一路由器下的本地 `*.local` 多播发现域名与私网段建立直连高速信道。在 iPad 客户端（以及 Mac 端）确认规则开启了对局域网私网 IP 的直连绕过，且在 `fake-ip-filter` 中完整保留 `*.local`、`*.lan` 等苹果发现域放行，即可解决冲突。'
      },
      {
        q: '把我的电脑、iPhone 和 iPad 都导入了同一条机场订阅同时连着网，会被封号吗？',
        a: '这取决于您购买的具体机场服务商在官网明示的「最大同时在线设备数（或同时 IP 数）」限制。一般正规月付订阅多允许 3–5 台及以上设备同时在线，但极少数超低价体验套餐可能仅允许 1–2 台设备。接入前务必通过官方入口进入品牌面板确认明确条款，防止被误判为多人合租转卖而临时封锁。'
      }
    ]
  }
];
