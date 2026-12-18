export const CLIENTS_DESKTOP = [
  {
    os: 'windows',
    path: '/clients/windows/',
    badge: 'CLIENT MANUAL // WINDOWS 10 & 11',
    title: 'Windows客户端手册',
    metaTitle: 'Windows 10/11 代理客户端完整教程：Clash Verge Rev/v2rayN 安装、Service Mode TUN、WSL2 与排障 | 机场情报观察站',
    metaDescription: '面向 Windows 10/11 用户的完整客户端实操指南：Clash Verge Rev 与 v2rayN 选型、GitHub 校验安装、Service Mode TUN、UWP 回环与 WSL2、常见报错代码及彻底卸载规范。',
    lead: '针对 Windows 10 与 Windows 11 桌面系统（含 UWP 沙箱及 WSL2 开发子系统），详尽拆解开源客户端选型校验、Service Mode TUN 虚拟网卡提权、VLESS/Reality 协议核对、系统代理残留清理及真实错误代码速查。',
    updatedAt: '2026-12-18',
    readTime: '11 分钟',
    rightRail: {
      systemTutorials: [
        { title: '一级客户端教程中心', path: '/clients/', desc: '查看全平台六端软件内核与模式对照总表' },
        { title: 'macOS客户端手册', path: '/clients/macos/', desc: '苹果桌面端跨平台权限与休眠策略对照' },
        { title: 'Linux客户端手册', path: '/clients/linux/', desc: 'WSL2 内部或原生 Linux 守护进程部署' }
      ],
      recommendedClients: [
        { title: 'Clash Verge Rev（Mihomo 核心）', path: '#win-selection', desc: '现代卡片 UI 与一键 Service Mode，日常与办公首选' },
        { title: 'v2rayN（Xray / sing-box 双核）', path: '#win-selection', desc: '轻量表格界面，适合极客批量测速与底层参数微调' }
      ],
      configGuides: [
        { title: 'Service Mode TUN、UWP 与 WSL2 设置', path: '#win-dns-tun', desc: '打通终端、Microsoft Store 与 Docker/WSL2' },
        { title: 'Fake-IP 解析与 Geosite 分流覆写', path: '#win-dns-tun', desc: '兼顾低延迟与防 DNS 泄漏规范' },
        { title: 'VLESS 与 Reality 参数核验', path: '#win-import-protocol', desc: '确保 23 家服务商协议与流控准确无误' }
      ],
      commonFaults: [
        { title: 'Windows 常见错误代码速查表', path: '#win-error-codes', desc: 'ERR_PROXY_CONNECTION_FAILED 与 10013 端口冲突' },
        { title: '异常退出断网与订阅拉取失败修复', path: '#win-troubleshooting', desc: '手工清代理与内核重启排查流程' },
        { title: '全链路网络故障排查树', path: '/knowledge/troubleshooting/', desc: '隔离本地宽带与远端线路瓶径' }
      ],
      relatedArticles: [
        { title: 'D-15 · Windows TUN、UWP 回环与 WSL2', path: '/dossier/windows-client-tun-and-uwp-loopback/', desc: 'Windows 底层隔离限制与子系统互通深解' },
        { title: 'D-10 · TUN 模式与系统 HTTP 代理对比', path: '/dossier/tun-mode-vs-system-proxy-architecture/', desc: '浏览器通畅但命令行及 IDE 超时的原因' },
        { title: 'D-08 · 订阅链接 Token 安全与防盗刷卫生', path: '/dossier/subscription-link-security-and-hygiene/', desc: '避免订阅 URL 外泄导致流量异常耗尽' }
      ],
      relatedTech: [
        { title: 'VLESS 与 Reality 全平台兼容矩阵', path: '/tech/vless-compatibility/', desc: '告别停更旧版 Clash for Windows 迁移指南' },
        { title: 'DNS 解析与防泄漏完全指南', path: '/tech/dns-diagnostics/', desc: 'Windows 本地 DNS 缓存与浏览器安全 DNS 协同' },
        { title: '故障诊断工具与 curl 实测方法', path: '/tools/fault-diagnosis/', desc: 'PowerShell 下直探本地代理混合端口' }
      ]
    },
    sections: [
      {
        id: 'win-selection',
        heading: '一、Windows 客户端选型标准：弃用停更旧版，选用现代双核心',
        paragraphs: [
          '在 Windows 桌面平台部署观察站收录的 23 家建档服务商之前，第一条安全与兼容铁律是**彻底卸载并远离早已归档停更的老版 Clash for Windows（CFW）**。老旧内核既无法解析现代 VLESS 协议与 XTLS Vision 流控，也不支持 Reality 无自签证书伪装，还可能潜藏未修复的历史安全漏洞。目前 Windows 10/11 环境下最可靠、持续活跃更新的开源客户端主要集中于以下两款：'
        ],
        table: {
          headers: ['对比维度', 'Clash Verge Rev（综合主力推荐）', 'v2rayN（极客调试与双核切换推荐）'],
          rows: [
            ['内核引擎架构', '内置活跃维护的 Mihomo（Clash Meta）内核', '内置前端调度，支持随时切换 Xray-core 与 sing-box 双内核'],
            ['23 家品牌 VLESS 兼容性', '完整覆盖 100% VLESS、TLS/Reality、Vision 与现代订阅转换', '直接读取原始 V2Ray/通用/JSON 订阅并支持逐节点细颗粒修改参数'],
            ['界面体验与扩展机制', '现代化分组卡片 UI，提供 Merge 与 JavaScript 全局脚本覆写', '紧凑列表视图，响应迅速，支持高并发测真连接与批量路由规则导入'],
            ['三层系统接管能力', '内嵌 Service Mode（Windows 系统服务）实现无 UAC 弹窗开关 TUN', '支持启用内置 TUN 模式并集成 UWP 应用回环解除小工具']
          ]
        }
      },
      {
        id: 'win-install-permissions',
        heading: '二、官方渠道校验下载、安装部署与 Windows 系统权限授权',
        paragraphs: [
          'Windows 平台面临最大的安装风险来自国内搜索引擎广告位里伪装成“官方中文绿色站”的捆绑恶意安装包。任何包含广告驱动或要求关闭全部安全软件才能安装的程序均应立即丢弃。遵循以下步骤完成纯净部署与权限授予：'
        ],
        steps: [
          '1. 从开源官方仓库获取原版包：访问软件作者的 GitHub Releases 页面，常规 64 位桌面 PC 选择对应 `x64-setup.exe` 安装包（ARM64 笔记本选 `arm64`），下载后可在 PowerShell 运行 `Get-FileHash <安装包路径> -Algorithm SHA256` 对照发布页校验摘要。',
          '2. 完成目录安装与防火墙放行：双击运行安装程序，尽量安装在标准无中文空格路径；首次启动弹出「Windows Defender 防火墙已阻止部分功能」提示时，务必勾选专用与公用网络权限点击「允许访问」，避免本地监听端口被拦截。',
          '3. 配置 Service Mode 系统权限：如需日后给终端或桌面编程软件开 TUN 网卡，打开 Clash Verge Rev 的「设置（Settings）」找到「服务模式（Service Mode）」右侧安装按钮，在系统弹出的用户账户控制（UAC）确认框中点击「是」授权安装后台服务组件（此后日常开关 TUN 便不再反复弹窗提权）。',
          '4. 校准 Windows 系统时间同步：右键桌面右下角时间日期进入「调整日期和时间」，开启「自动设置时间」与「自动设置时区」并点一次立即同步，防止主板电池老化造成误差影响 TLS 安全握手。'
        ]
      },
      {
        id: 'win-startup-ui',
        heading: '三、Windows 首次启动初始化与主控面板功能分布认识',
        paragraphs: [
          '首次运行客户端后，程序会在桌面右下角系统托盘生成一个驻留图标（若被折叠可点击任务栏向上小箭头拖出固定显示）。以 Clash Verge Rev 为例，左侧导航由上到下明确划分为「代理（Proxies）」「订阅（Profiles）」「连接（Connections）」「规则（Rules）」「日志（Logs）」「测试（Test）」与「设置（Settings）」。',
          '初次打开后建议立刻进入「设置」完成三项基建检查：查看默认混合代理端口（Mixed Port，通常为 `7897`；v2rayN 默认 SOCKS/HTTP 通常分别为 `10808`、`10809`），确认本地无其他旧软件占用；按需勾选「开机自启」与「静默启动」；保持「系统代理」和「TUN 模式」暂处于关闭状态，待正式导入服务商订阅并核对完规则模式后再打开。'
        ]
      },
      {
        id: 'win-import-protocol',
        heading: '四、订阅导入流程、节点延迟筛选与 VLESS / Reality 协议核验',
        paragraphs: [
          '观察站建档的 23 家服务商已全部支持 VLESS 协议传输。导入订阅与挑选节点时应当明确“面板复制适配格式 → 导入激活 → 手动锁组选线 → 核查协议参数”四步逻辑，避免直接把明文带密码 Token 的订阅网址发给不知名的网页转换器：'
        ],
        steps: [
          '1. 在品牌官网面板复制正确订阅格式：登录已在 [品牌档案库](/brands/) 选定的服务商控制面板，选择 **Clash Meta / Mihomo**（适配 Clash Verge Rev）或 **V2Ray / 通用订阅**（适配 v2rayN）一键复制链接。',
          '2. 粘贴导入并检查流量额度回显：切回客户端「订阅（Profiles）」栏粘贴 URL 点击导入，成功后卡片会显示总流量及到期日；单击选中该卡片使其变成高亮激活配置。',
          '3. 选择合适节点与锁定策略：切换到「代理（Proxies）」页，确认顶部出站运行模式设为 **Rule（规则分流）** 而非 Global；展开主力节点组执行延迟探测后，如工作涉及 ChatGPT、Claude 或在线协作，推荐用手动固定挑选单一可用区节点（如日本、新加坡或美国低抖动节点）而非高频自动跳组。',
          '4. 核对 VLESS 与 Reality 协议参数：右键任意主力节点查看详情（或切入文本预览），确认 `type: vless`、`tls: true` 或带有 `reality-opts`（包含 `public-key`、`short-id`）以及浏览器指纹 `client-fingerprint` 均完整解析，无报错提示即可投入使用。'
        ]
      },
      {
        id: 'win-dns-tun',
        heading: '五、Windows DNS 防泄漏、Service Mode TUN 模式与 UWP/WSL2 高阶设置',
        paragraphs: [
          'Windows 用户最常见的困惑是“为什么开了代理 Chrome 能上，PowerShell 里的 `git`/`pip`、Cursor 编辑器或微软商店应用（UWP）却报错连接超时”。根本原因在于 Windows 默认的「系统代理（IE/WinINET HTTP Proxy）」仅仅是一张发给浏览器等传统桌面程序的通知条，而系统底层命令行、微软商店沙箱隔离以及 WSL2 Linux 虚拟机压根不予理会。',
          '针对不同工作流，建议按如下组合规范设置 DNS、TUN 与分流规则：第一，**DNS 与浏览器协同**——保持配置文件中内置 `Fake-IP` 模式与国内直连分流（详见 [DNS诊断指南](/tech/dns-diagnostics/)），并进入 Edge / Chrome「隐私和安全」关闭冲突的“使用安全 DNS”，交由客户端统一精准分流；第二，**按需开启 Service Mode + TUN**——仅刷网页时用「系统代理」即可轻量低耗，只要开始写代码、跑终端包管理器或开原生 AI 客户端，请先关「系统代理」再打开「TUN 模式」，使三层虚拟网卡 Wintun 完整接管全域 TCP/UDP 流量；第三，**UWP 与 WSL2 专向打通**——若只开系统代理而微软应用商店断网，点开客户端内置「UWP 回环解除」勾选放行对应应用；Windows 11 运行 WSL2 建议直接在 `%USERPROFILE%\\.wslconfig` 文件 `[wsl2]` 节下写入 `networkingMode=mirrored` 与 `autoProxy=true`，实现子系统无缝复用宿主机网络通道；第四，**规则优先顺序**——借助「全局扩展覆写」保持私有内网网段（`127.0.0.0/8`、`192.168.0.0/16`）与公司业务域名排在规则顶部直连（DIRECT），其下由 Geosite 负责域名精确识别，底部才轮到 GeoIP `no-resolve` 收尾。'
        ]
      },
      {
        id: 'win-troubleshooting',
        heading: '六、Windows 连接异常定位与订阅更新失败标准排查路径',
        paragraphs: [
          '遇到 Windows 下“突然全网所有网站打不开”或“更新订阅一直失败报错”，切忌胡乱重装系统，按以下分层检查法可在两分钟内锁定根因：'
        ],
        bullets: [
          '症状 1：软件异常闪退或强杀进程后，国内国外网页集体无法连接——这是系统代理开关遗留在注册表中未复位。按下 `Win + I` 打开系统「设置 → 网络和 Internet → 代理」，找到「手动设置代理 → 使用代理服务器」点击关闭即可瞬间恢复本地网络。',
          '症状 2：Windows 大版本推送重启后，TUN 按钮一点就报错或变灰——系统网络驱动签名或服务权限在升级中被重置，进客户端设置点一次卸载 Service Mode，重启软件后重新安装服务组件。',
          '症状 3：点击刷新订阅列表一直报 timeout 或 SSL 连接失败——首先排查是否因为“旧节点已过期却仍开着系统代理去更新自己”造成死锁，**务必先临时关闭「系统代理」和「TUN」再用本地宽带直连点刷新订阅**；若服务商官网主站确受本地解析阻断，切换为手机热点或换一条可用的备用节点开启代理再试刷新。',
          '症状 4：网页通畅但终端工具报超时——打开 PowerShell 用 `curl.exe -v -x http://127.0.0.1:7897 https://www.google.com` 验证隧道自身是否健康，若直探通畅而直接 `curl` 不通，则证实终端未读代理，开启 TUN 或设好 `$env:HTTPS_PROXY` 即可（详见 [D-15 研究档案](/dossier/windows-client-tun-and-uwp-loopback/)）。'
        ]
      },
      {
        id: 'win-error-codes',
        heading: '七、Windows 代理高频真实错误代码与系统日志速查表',
        paragraphs: [
          '排障时直接读取浏览器提示或客户端「日志（Logs）」面板输出的关键字，能省去大量盲目试错时间：'
        ],
        table: {
          headers: ['报错码 / 日志关键字', '真实触发原因定位', '对应解决动作'],
          rows: [
            ['ERR_PROXY_CONNECTION_FAILED (浏览器)', '系统代理仍指向旧端口（如 7897/7890），但代理客户端已被关闭或崩溃退出', '重新启动客户端，或在 Windows 网络代理设置中关闭手动代理开关'],
            ['listen tcp ... bind: An attempt was made ... (WSAEACCES 10013)', '预设本地混合端口与 Hyper-V/WSL 动态保留端口或另一旧进程冲突', '进设置修改混合端口为冷门高位端口（如 17897），或排查 `netstat -ano`'],
            ['start TUN failed / Wintun adapter init error', '未安装或未授权 Service Mode 服务组件，或被第三方杀毒安全管家强行拦截虚拟网卡驱动', '以管理员身份重装 Service Mode 并将软件目录及 wintun.dll 加白放行'],
            ['x509: certificate signed by unknown authority', '公司内网审计防火墙、杀毒软件网页加密扫描或系统根证书异常篡改了 TLS 证书链', '关闭第三方杀软 HTTPS 扫描功能并切离强劫持内网环境再测'],
            ['HTTP 403 / 404 (订阅刷新报错)', '服务商套餐已到期、用户在官网主动重置过订阅 Token 或复制了不完整的链接', '登录服务商控制面板核实套餐到期状态并重新复制最新订阅 URL']
          ]
        }
      },
      {
        id: 'win-update-security',
        heading: '八、软件升级备份、彻底干净卸载与 Windows 端安全注意事项',
        paragraphs: [
          '在日常运维与版本迭代时，Clash Verge Rev 与 v2rayN 均可在界面设置内查看最新内核或客户端发布版本号。建议每 1–2 个月随官方小版本更新同步升级 Mihomo / Xray 内核及 Geosite 规则集，升级或重装 Windows 前记得把个人编写好的全局扩展脚本或自定义域名分流清单单独备份。若日后决定彻底卸载软件，**千万不要在客户端依然开启「系统代理」或「TUN」的状态下直接右键强杀并点击 Uninstall**：标准卸载秩序是先在软件界面先后关闭 TUN 与系统代理、卸载 Service Mode 后台服务组件，最后再通过 Windows「设置 → 应用 → 已安装的应用」正常执行卸载，这样才不会留下断网注册表项。',
          '安全性与长期维护建议最后重申三条底线：第一，严禁下载来历不明的一键整合包或网盘第三方汉化破解版；第二，绝不将含有真实订阅 Token 的 YAML/JSON 配置文件明文分享给他人或上传到开源仓库（防盗刷细节见 [D-08 专题](/dossier/subscription-link-security-and-hygiene/)）；第三，不要在与企业内部 SSL VPN 同时连接期间硬开桌面 TUN 模式，两者抢夺系统路由表极易导致全部内外网瞬间失联。日常检测出口健康可随时打开站内 [BrowserLeaks](/tools/browserleaks/) 与 [DNSLeakTest](/tools/dnsleaktest/) 进行收尾确认。'
        ]
      }
    ],
    faqs: [
      {
        q: 'Windows 上使用 Clash Verge Rev 开启 TUN 模式，每次开机都要点管理员权限弹窗吗？',
        a: '不需要。只要您在初始安装阶段通过「设置 → 服务模式（Service Mode）」成功安装并激活一次后台系统服务组件，日后日常重启电脑以普通权限进入桌面就能随时静默开关 TUN 虚拟网卡，不会每次弹出烦人的 UAC 授权提示。'
      },
      {
        q: '更新订阅总是失败报错，但我不开任何开关也打不开机场官网怎么办？',
        a: '如果服务商官网本身已被当前宽带解析干扰，切记不要一边开着早已失效的旧节点系统代理去点更新（会导致自己锁死自己）。可先在手机打开流量共享热点给电脑，或切换至机场内另一个仍可连通的备用节点开启代理后，再重新点击刷新订阅链接。'
      },
      {
        q: '在连接公司内网专用 SSL VPN 办公期间，能同时开着代理客户端吗？',
        a: '切忌在连着公司 VPN 时同时打开桌面客户端的 **TUN 模式**，因为双方都会往 Windows 系统底层写入默认网段路由规则，直接引发死锁掉线。需要同时查资料时，请关闭 TUN 仅保留轻量系统代理，或者在规则配置顶端把公司内网所有域名与私有 IP 段严格设为直连。'
      },
      {
        q: '卸载了 Windows 代理软件之后突然整个电脑所有网页都打不开了，怎么立刻恢复？',
        a: '这是在退出或卸载前忘了先关闭「系统代理」开关造成的残留。按下 `Win + I` 打开 Windows「设置 → 网络和 Internet → 代理」，把「手动设置代理 → 使用代理服务器」调回关闭并保存，无需重启即可秒级恢复国内全部联网。'
      }
    ]
  },

  {
    os: 'macos',
    path: '/clients/macos/',
    badge: 'CLIENT MANUAL // MACOS (APPLE SILICON & INTEL)',
    title: 'macOS客户端手册',
    metaTitle: 'macOS 代理客户端全攻略（Clash Verge Rev / Stash / Surge）：System Extension、AirDrop 与 zsh 终端 | 机场情报观察站',
    metaDescription: 'MacBook (M1–M4 / Intel) 完整代理实操指南：原生架构软件选型、Gatekeeper 与网络扩展审批、zsh 终端快捷函数、AirDrop 放行、合盖唤醒排障及真实错码对照。',
    lead: '面向 macOS Sonoma / Sequoia 等苹果桌面生态（覆盖 Apple Silicon 与 Intel 芯片），详解芯片版本识别下载、Gatekeeper 与 System Extension 授权、AirDrop 隔离防误杀及合盖唤醒连接恢复实务。',
    updatedAt: '2026-12-18',
    readTime: '11 分钟',
    rightRail: {
      systemTutorials: [
        { title: '一级客户端教程中心', path: '/clients/', desc: '查看全平台六端软件选型与内核支持矩阵' },
        { title: 'iOS客户端手册', path: '/clients/ios/', desc: 'iPhone 与 Mac 同生态 iCloud 订阅规则协同' },
        { title: 'iPadOS客户端手册', path: '/clients/ipados/', desc: 'Mac 随航（Sidecar）与 iPad 分屏连网准则' }
      ],
      recommendedClients: [
        { title: 'Clash Verge Rev / Mihomo Party', path: '#mac-selection', desc: '开源免费且原生适配 M 系列 ARM64 芯片' },
        { title: 'Stash / Surge for Mac', path: '#mac-selection', desc: '纯正 Swift 原生界面与跨苹果设备配置同步' }
      ],
      configGuides: [
        { title: 'System Extension 审批与 AirDrop 防失联', path: '#mac-dns-tun', desc: '保留 *.local 局域网发现防止隔空投送中断' },
        { title: 'zsh 终端环境变量快捷函数设置', path: '#mac-dns-tun', desc: '让 brew、git 与 curl 按需优雅走代理' },
        { title: '23 家 VLESS/Reality 参数检验', path: '#mac-import-protocol', desc: '确认订阅链接及加密指纹完整导入' }
      ],
      commonFaults: [
        { title: 'macOS 常见错误代码速查表', path: '#mac-error-codes', desc: 'EADDRINUSE、Operation not permitted 与 NEVPNError' },
        { title: '合盖休眠断网与更新订阅失败修复', path: '#mac-troubleshooting', desc: 'MacBook 唤醒重连与 Helper 清理步骤' },
        { title: '全链路网络故障排查树', path: '/knowledge/troubleshooting/', desc: '隔离家庭 Wi-Fi 与跨境隧道故障' }
      ],
      relatedArticles: [
        { title: 'D-16 · macOS 网络扩展、终端与长期套餐选择', path: '/dossier/macos-network-extension-and-shell-proxy/', desc: '深入解析 Mac 授权边界与月付季付周期风险' },
        { title: 'D-14 · 远程办公、GitHub 与 SSH 长连接保活', path: '/dossier/remote-work-github-ssh-stability/', desc: 'macOS 开发者终端长期不断连保活秘诀' },
        { title: 'Notion AI 办公协同排障指南', path: '/ai/notion-ai/', desc: '防止桌面办公应用合盖唤醒后卡在离线圈' }
      ],
      relatedTech: [
        { title: 'VLESS 与 Reality 全平台兼容清单', path: '/tech/vless-compatibility/', desc: '从停更旧版 ClashX 迁移至现代 Mihomo 内核' },
        { title: 'DNS 解析与防泄漏指南', path: '/tech/dns-diagnostics/', desc: '配置 fake-ip-filter 保障苹果生态系统发现' },
        { title: 'IPv6-Test 双栈泄漏检测', path: '/tools/ipv6-test/', desc: '排查 Mac IPv6 自动优先通道导致的绕行隐患' }
      ]
    },
    sections: [
      {
        id: 'mac-selection',
        heading: '一、macOS 客户端选型逻辑：告别停更 ClashX，按芯片与生态择优',
        paragraphs: [
          '苹果桌面系统具备极其严格的开发者签名公证机制与内存能效策略。首先必须确认的是，早期流行但核心早已停止迭代的传统 **ClashX** 不再适配当今全部 23 家建档品牌普及的 VLESS 协议及 Reality 指纹规范，继续沿用会导致节点超时或订阅报错。当下 macOS（包括 M1–M4 系列 Apple Silicon 与老款 Intel Mac）主要沿着「开源免费跨端」与「原生苹果商业套件」两条路线择优：'
        ],
        table: {
          headers: ['评估维度', 'Clash Verge Rev / Mihomo Party（开源免费）', 'Stash / Surge for Mac（商业买断/授权）'],
          rows: [
            ['处理器原生适配', '提供 `aarch64` (Apple Silicon) 与 `x64` (Intel) 独立原生 dmg', '纯 Swift/AppKit 原生架构，后台待机能耗控制极佳'],
            ['VLESS 与 Reality 支持', '内置最新 Mihomo 内核，100% 原生支持 23 家 VLESS 参数', '完整覆盖 VLESS、TLS/Reality 与现代精细路由分流语法'],
            ['系统网络接管路径', '通过内置授权 Helper Tool 驱动 TUN，或配置常规系统代理', '深度整合 macOS Network Extension 框架并带实时 HTTP 请求抓包器'],
            ['跨设备生态协同', '依靠手动导出覆写脚本或云端加密目录同步配置', '支持通过同一个 iCloud 账号在 Mac、iPhone 与 iPad 间实时同步配置']
          ]
        }
      },
      {
        id: 'mac-install-permissions',
        heading: '二、区分处理器安装包下载、Gatekeeper 绕行放行与网络扩展授权',
        paragraphs: [
          'macOS 对未缴纳苹果年费签名公证的开源软件会弹出安全阻断提醒，切忌在不明第三方软件站搜索所谓“Mac 破解整合版”。正确下载与系统级权限开启流程如下：'
        ],
        steps: [
          '1. 核对 Mac 芯片架构精准下载：点击桌面左上角苹果图标「关于本机」，查看处理器是 Apple M 系列芯片还是 Intel 处理器；前往开源软件 GitHub Releases 页面，M 系列选择后缀带 **`aarch64.dmg`**（若写 `arm64` 同义）的安装镜像，Intel 老机选 **`x64.dmg`**。拖拽应用图标进入 `Applications`（应用程序）文件夹。',
          '2. 通过 Gatekeeper 安全隐私校验：首次从「启动台」双击打开开源客户端若遇到系统提示“无法打开，因为无法验证开发者”或“已损坏/未验证”，先点「完成/取消」，随即进入「系统设置 → 隐私与安全性」，向下滚动在安全性栏找到刚被拦截的应用名称，点击「仍要打开」并输入 Mac 开机密码或 Touch ID 放行。',
          '3. 批准增强模式（Helper / System Extension）：若需要启用 TUN 增强接管，当在软件设置内首次拨开 TUN/增强开关时，macOS 会弹出安装辅助工具提示；确认输入系统密码后，再次前往「系统设置 → 隐私与安全性」批准对应网络扩展（Network Extension）加载权限。',
          '4. 核对系统「网络 → VPN 与过滤条件」：授权完成后可在系统网络设置面板里看到客户端创建的虚拟过滤接口显示“已连接”，代表底层权限已经就绪。'
        ]
      },
      {
        id: 'mac-startup-ui',
        heading: '三、菜单栏驻留认识、首次启动自检与默认端口协同',
        paragraphs: [
          '启动 macOS 客户端后，除了主控制台界面外，屏幕顶部系统状态栏（Menu Bar，靠近 Wi-Fi 与时间图标）会自动常驻一个简洁托盘图标——在 Mac 上无需频繁切出全屏主窗口，点开顶部小图标即可快速切换「系统代理」「增强模式」、查看当前节点延迟或切换策略组模式。',
          '首次开启后先进入配置界面核对两项细节：第一是混合本地端口（Clash Verge Rev 默认 `7897`，Stash 默认常见 `7890`），如您之前使用过其他工具请确保端口无重叠；第二是切忌盲目把「设置系统代理」设为随系统无条件启动而不加管理，养成从菜单栏确认出站模式为「规则（Rule）」后按需启用代理的习惯。'
        ]
      },
      {
        id: 'mac-import-protocol',
        heading: '四、订阅导入激活、手选高稳地区节点与 VLESS / Reality 参数校验',
        paragraphs: [
          '针对 23 家统一采用 VLESS 协议的建档服务商，macOS 端导入流程简洁明了，但在核对节点特性与地区选择时尤需保持严谨：'
        ],
        steps: [
          '1. 在浏览器登录服务商控制面板，复制与客户端匹配的 **Clash Meta / Mihomo / Stash** 专用订阅链接（避开老旧 SSR 或旧版 Clash 专属参数格式）。',
          '2. 在 Clash Verge Rev「订阅」栏粘贴链接导入（Stash 用户在「配置文件 → 下载配置」导入），点击激活配置并观察右上角是否正常显示剩余 GB 额度与到期日期。',
          '3. 在「代理」分组栏保持全局策略模式为 **Rule（规则分流）**，点一次全组测试延迟后，优先人工固定选定一个低抖动日本、新加坡或美国可用节点（面向 AI 编程或长期研究业务切忌开启高频自动测速乱跳区）。',
          '4. 在节点属性中确认协议显示为 `vless`，带有加密流控及 `reality-opts` 指纹配置的节点能够完整加载，无“Unsupported proxy type”报错红字提醒。'
        ]
      },
      {
        id: 'mac-dns-tun',
        heading: '五、macOS 专属治理：AirDrop 局域网白名单、zsh 终端代理与增强模式取舍',
        paragraphs: [
          '与 Windows 不同，macOS 生态内存在大量依赖多播 DNS（mDNS）与本地接口发现的苹果原生协作功能（隔空投送 AirDrop、随航 Sidecar、通用控制 Universal Control 及 iCloud 设备互传）。如果代理客户端开启了增强模式（Fake-IP + TUN）却未把苹果本地局域网域列入跳过清单，您很快就会发现“iPhone 和 MacBook 明明紧挨着却互相搜不到 AirDrop 联系人”。因此务必检查本地规则或扩展脚本中是否完整保留了 `fake-ip-filter`：至少确保包含 `*.local`、`*.lan`、`localhost.ptlogin2.qq.com` 以及时间同步 `time.apple.com` 与局域网段直接跳过接管。',
          '面向 macOS 开发者终端场景（Terminal、iTerm2、Warp 以及 `brew`、`git`、`curl` 命令），您拥有两种极高效的配置路径：一是直接打开顶部菜单栏的「增强模式（TUN）」由内核透明接管全部底层进程；二是在只需轻量用终端拉几个依赖包的平时，关闭 TUN 并在个人 Shell 配置文件 `~/.zshrc` 中加入轻量级按需切换函数：`alias proxy="export http_proxy=http://127.0.0.1:7897 https_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897"` 与 `alias unproxy="unset http_proxy https_proxy all_proxy"`（记得执行 `source ~/.zshrc` 生效，端口号以您所选客户端实际混合端口为准）。这种做法不仅免去了长期后台虚拟网卡带来的额外电量损耗，也能保证 Docker 和本地微服务的路由极其纯净。'
        ]
      },
      {
        id: 'mac-troubleshooting',
        heading: '六、MacBook 合盖唤醒断网、系统代理僵死与订阅更新异常修复',
        paragraphs: [
          '在移动办公和日常使用中，Mac 端用户遇到的绝大部分问题集中在睡眠唤醒与系统缓存之上：'
        ],
        bullets: [
          '症状 1：MacBook 合盖带到公司/回家重新掀开屏幕后，头一分钟所有国外网站都打不开或客户端界面卡死——休眠期间 Mac 断开了 Wi-Fi 射频模块，唤醒恢复后既有代理底层套接字进入了半开死锁。直接点击顶部菜单栏先切一个节点再切回来，或者将「增强模式 / 系统代理」拨关重开一次立即恢复连接池。',
          '症状 2：微信、钉钉或者国内网盘开启代理后加载极慢或转圈——切回客户端看一眼是不是错点成了「全局（Global）」，调回「规则（Rule）」并定期每周刷新一次最新二进制 Geosite 规则集即可。',
          '症状 3：点开「刷新订阅」弹出超时或证书报错——若是套餐续费后未先关代理导致死循环，先关闭顶部系统代理开关并用本地宽带更新一次订阅链接；若官网本身存在污染，借助 iPhone 个人热点联网刷新或通过备用可用节点更新。',
          '症状 4：Safari 浏览器打不开外网但 Chrome 一切正常——检查 Safari 是否开启了自带的「iCloud 专用代理（Private Relay）」与客户端冲突，或者手动清除 Safari 历史本地缓存并核验 [DNS诊断指南](/tech/dns-diagnostics/)。'
        ]
      },
      {
        id: 'mac-error-codes',
        heading: '七、macOS 系统与开源内核高频报错对照排查表',
        paragraphs: [
          'macOS 控制台与客户端日志文件常见错误信息可直接对照以下表定位：'
        ],
        table: {
          headers: ['报错信息 / 系统日志字段', 'Mac 系统底层原因', '针对性修复动作'],
          rows: [
            ['listen tcp 127.0.0.1:7897: bind: address already in use (EADDRINUSE)', '后台仍驻留未退出彻底的旧版 ClashX 或另一代理程序占用了该端口', '在「活动监视器」搜并强制退出冲突进程，或修改客户端默认混合端口'],
            ['Operation not permitted / Helper install failed', '系统设置「隐私与安全性」未批准应用管理权或被第三方清理工具误删 Helper 权限', '重启软件在隐私面板点击仍要允许，并在终端确认 `/Library/PrivilegedHelperTools/` 权限'],
            ['NEVPNErrorDomain Code=1 / Extension blocked', 'macOS System Extension（系统网络扩展）遭到系统安全机制拦截或尚未授权生效', '进入「系统设置 → 隐私与安全性」允许系统扩展并按提示重启一次电脑'],
            ['TLS handshake timeout / context deadline exceeded', '本机时间错误、远端节点当前负载丢包严重，或本地 Wi-Fi 开启了干扰的私有 IPv6', '校对系统自动时间，更换低丢包专线节点并参考 IPv6 检测关闭冗余旁路']
          ]
        }
      },
      {
        id: 'mac-uninstall-security',
        heading: '八、macOS 客户端更新、彻底卸载残余组件与安全准则',
        paragraphs: [
          '升级 macOS 开源客户端时，直接下载最新版同架构 `.dmg` 镜像拖入 `Applications` 覆盖原文件即可，配置文件通常稳妥保留在用户隐藏目录（如 `~/.config/clash-verge` 或 `~/Library/Application Support/`）中；如需升级重大版本号或彻底卸载软件更换工具，请不要直接把图标拖进废纸篓了事：**必须在卸载前先打开客户端关闭「系统代理」与「增强模式（TUN）」并点击「卸载 Helper/服务组件」，之后前往「系统设置 → 网络 → VPN 与过滤条件」确认无残留虚拟配置，再移至废纸篓并清理 `~/Library/PrivilegedHelperTools/` 对应残余项**。如果不先还原系统代理直接删软件，macOS 会长期卡在无解的断网状态（此时可到「系统设置 → 网络 → 当前 Wi-Fi 详细信息 → 代理」里手动关闭 HTTP/HTTPS/SOCKS 勾选）。',
          '安全性与日常保卫重申三点：严禁在 Mac 上下载任何号称“免付费激活”的 Surge/Stash 篡改破解版，网络工具具备解密与转发所有整机应用明文/密文连接的能力，防木马必须放在首位；不要开启未知来源的自动配置文件同步将带真实密码 Token 的订阅网址存进公共网盘；配合 [D-16 Mac 专题研究](/dossier/macos-network-extension-and-shell-proxy/) 养成按单月验证、选低抖动专线与随时用 [BrowserLeaks](/tools/browserleaks/) 自检出口的良好用网规范。'
        ]
      }
    ],
    faqs: [
      {
        q: 'Apple M 系列（M1/M2/M3/M4）Mac 下载安装包时选 x64 还是 aarch64？选错能运行吗？',
        a: 'Apple Silicon 芯片务必优先选择标明 **`aarch64.dmg`** 或 `arm64` 的原生安装包。虽然通过 macOS 内置的 Rosetta 2 转译也能勉强运行老旧的 `x64` 程序，但转译运行代理内核不仅显著增加 CPU 发热、加快笔记本掉电，在挂载底层 Helper 与网络扩展时也更容易出现莫名异常。'
      },
      {
        q: '开启增强模式（TUN）之后，macOS 隔空投送（AirDrop）突然完全找不到旁边的 iPhone 怎么办？',
        a: '这是开启 Fake-IP 模式后拦截或误代理了苹果本地局域网 mDNS 发现域名（`*.local`）导致。确保您的客户端开启了默认包含 `*.local`、`*.lan` 及常见局域网直连网段的 `fake-ip-filter` 白名单配置；若需紧急大文件互传，可临时暂停一分钟增强模式待传完恢复。'
      },
      {
        q: '为什么我在浏览器打开海外网站都很丝滑，但在 Mac 终端跑 `brew install` 或 `git clone` 依然超时？',
        a: '因为 macOS 命令行终端工具默认完全无视图形界面的「系统网页代理」。您要么点击菜单栏图标开启「增强模式（TUN）」直接从网卡底层接管所有终端流量，要么就在 `~/.zshrc` 里设定一对 `proxy` / `unproxy` 快捷键，需要终端出网时手动敲入 `proxy` 激活。'
      },
      {
        q: '直接把代理软件拖进废纸篓删掉之后，为什么整个 MacBook 所有的网页都打不开了？',
        a: '软件在退出或被删前开启着「系统代理」，离开时未能及时抹掉系统网络面板里的本地转发勾选项。打开「系统设置 → 网络 → 当前连接的 Wi-Fi → 详细信息 → 代理」，把网页代理（HTTP）、安全网页代理（HTTPS）以及 SOCKS 代理全部关掉点好，全机上网瞬间恢复。'
      }
    ]
  },

  {
    os: 'linux',
    path: '/clients/linux/',
    badge: 'CLIENT MANUAL // LINUX DESKTOP & SERVER',
    title: 'Linux客户端手册',
    metaTitle: 'Linux 代理客户端全攻略（mihomo / sing-box / Clash Verge Rev）：setcap权限、systemd与systemd-resolved | 机场情报观察站',
    metaDescription: '面向 Ubuntu / Debian / Arch 等 Linux 桌面与无头服务器：mihomo 与 sing-box 选型、setcap 最小权限 TUN、systemd 托管、resolv.conf 冲突与真实错误码速查。',
    lead: '覆盖 Ubuntu / Debian / Arch Linux 等主流发行版桌面及无界面服务器环境，深入讲解 mihomo / sing-box 最小权限托管、systemd-resolved DNS 冲突治理、apt/Docker 分流与终端自检命令。',
    updatedAt: '2026-12-18',
    readTime: '11 分钟',
    rightRail: {
      systemTutorials: [
        { title: '一级客户端教程中心', path: '/clients/', desc: '查看全平台六端软件内核与部署模式对照' },
        { title: 'Windows客户端手册', path: '/clients/windows/', desc: 'WSL2 与宿主机 Windows 网络协同排查' },
        { title: 'macOS客户端手册', path: '/clients/macos/', desc: '类 Unix 终端 Shell 环境变量设置对照' }
      ],
      recommendedClients: [
        { title: 'sing-box / mihomo 原生守护进程', path: '#linux-selection', desc: '无头服务器与轻量桌面首选，极低内存占用' },
        { title: 'Clash Verge Rev (.deb / AppImage)', path: '#linux-selection', desc: '提供图形化管理界面与系统托盘开关' }
      ],
      configGuides: [
        { title: 'setcap 最小权限 TUN 与 systemd 托管', path: '#linux-install-permissions', desc: '不必全以 root 跑内核即可接管虚拟网卡' },
        { title: 'systemd-resolved 与 /etc/resolv.conf 治理', path: '#linux-dns-tun', desc: '化解 53 端口冲突与容器 Docker 解析失效' },
        { title: 'apt / curl / Docker 代理隔离策略', path: '#linux-dns-tun', desc: '避免包管理器与镜像拉取卡死' }
      ],
      commonFaults: [
        { title: 'Linux 常见错误代码与内核日志表', path: '#linux-error-codes', desc: 'bind: permission denied 与 TUN operation not permitted' },
        { title: '连接排障与订阅脚本更新修复', path: '#linux-troubleshooting', desc: 'journalctl 日志读取与 curl 直探法' },
        { title: '故障诊断工具指南', path: '/tools/fault-diagnosis/', desc: '命令行验证节点连通与端口占用' }
      ],
      relatedArticles: [
        { title: 'D-17 · Linux 透明代理、systemd 与节点排障', path: '/dossier/linux-desktop-and-server-proxy-workflow/', desc: '单步隔离测试手法与服务器代理纪律' },
        { title: 'D-10 · TUN 模式与系统代理底层对比', path: '/dossier/tun-mode-vs-system-proxy-architecture/', desc: '理解 Linux 下 nftables / tun 路由优先级' },
        { title: 'D-14 · 远程办公、GitHub 与 SSH 保活', path: '/dossier/remote-work-github-ssh-stability/', desc: '开发服务器拉取仓库与容器镜像稳定配置' }
      ],
      relatedTech: [
        { title: 'VLESS 与 Reality 全端兼容矩阵', path: '/tech/vless-compatibility/', desc: '核对 Linux mihomo/sing-box 配置文件格式' },
        { title: 'DNS 解析与防泄漏完全指南', path: '/tech/dns-diagnostics/', desc: 'Linux 下防止本地 UDP 53 泄漏的权威方案' },
        { title: 'BGPHE.NET 路由溯源教程', path: '/tools/bgphe/', desc: '结合 mtr/traceroute 检查海外出口自治域路由' }
      ]
    },
    sections: [
      {
        id: 'linux-selection',
        heading: '一、Linux 客户端与核心选型：图形桌面端 vs 纯命令行守护进程',
        paragraphs: [
          'Linux 系统碎片化程度最高（涵盖 GNOME/KDE 图形桌面、纯粹 SSH 管理的开发机与容器宿主机），因此在选型上须区分「桌面图形客户端」和「纯核心二进制 + `systemd` 守护服务」。对于 23 家统一采用 VLESS 协议的建档服务商，切记避开古老废弃的 Clash Premium 闭源遗留二进制，选用当前活跃开源的现代生态工具：'
        ],
        table: {
          headers: ['方案形态', '代表软件与核心', '适用 Linux 场景', '技术优势与取舍'],
          rows: [
            ['图形化桌面客户端', 'Clash Verge Rev (.deb / .rpm / AppImage) / Nekoray', 'Ubuntu / Fedora / Arch GNOME/KDE 日常办公桌面', '自带托盘开关、可视化订阅管理与本地规则编辑，零终端配置负担'],
            ['Web 后台面板方案', 'v2rayA + Xray-core / sing-box', '局域网软路由、NAS 或无桌面 Ubuntu 开发测试机', '通过局域网浏览器即可遥控订阅更新与透明代理模式切换'],
            ['极简原生守护进程', 'mihomo 或 sing-box 二进制 + systemd + 本地面板', '重度工程师环境、Docker 宿主机与低资源服务器', '内存与 CPU 占用极低，彻底可控 TUN / nftables 路由规则']
          ]
        }
      },
      {
        id: 'linux-install-permissions',
        heading: '二、Linux 官方校验下载、目录规范与非 Root 最小权限授予（setcap）',
        paragraphs: [
          '在 Linux 下最常见的安全和权限误区，是为了让代理内核监听低端口或创建 TUN 虚拟网卡而长期直接用最高 `root` 权限运行所有程序。遵循以下最小权限安装步骤，既能稳妥使用 TUN 模式又能严格收敛系统安全面：'
        ],
        steps: [
          '1. 确认 CPU 架构并校验官方 Release：在终端运行 `uname -m`（常见 `x86_64` 对应 amd64，`aarch64` 对应 arm64），前往 GitHub 官方 Release 下载对应桌面 `.deb`/`.rpm` 包或核心二进制压缩包，用 `sha256sum` 校验哈希完整性后解压至 `/usr/local/bin/mihomo` 或 `/usr/local/bin/sing-box`。',
          '2. 验证内核已加载 TUN 设备模块：执行 `ls -l /dev/net/tun` 确保设备节点存在（若在受限容器如 LXC 中缺失，需在宿主机配置权限挂载或回退为常规端口监听模式）。',
          '3. 使用 `setcap` 授予最小网络能力权限：如果不希望主进程以 root 身份跑在系统里，可执行 `sudo setcap cap_net_admin,cap_net_bind_service=+ep /usr/local/bin/mihomo`；这样普通专有服务账号也具备接管虚拟网卡与绑定权限。',
          '4. 配置规范的配置目录归属权：创建专属配置文件夹 `/etc/mihomo/`（桌面图形端则通常保存在 `~/.config/`），确认权限为仅当前服务用户可读，切勿把含明文订阅密钥的文件设成 `777` 全员可读。'
        ]
      },
      {
        id: 'linux-startup-ui',
        heading: '三、首次前台试运行校验与 systemd 守护开机自启编排',
        paragraphs: [
          '无论采用桌面 App 还是无头核心二进制，初次落地千万不要直接塞进后台就不管。桌面用户打开软件先在系统托盘确认图标显示，记录默认混合端口（如 `7897`）；纯命令行环境则强烈推荐先用 `mihomo -d /etc/mihomo -t` 执行一次语法自检测试，确认配置文件（`config.yaml` / `config.json`）无任何结构拼写错误，再用前台运行模式观察三十秒日志，看清所有接口均正常绑定 Listening、无异常报错后再切入 `systemd` 托管。',
          '在 `/etc/systemd/system/mihomo.service` 配置托管服务时，记得设置 `After=network-online.target` 与 `Restart=on-failure`，配合 `sudo systemctl daemon-reload && sudo systemctl enable --now mihomo`，即可确保重启工作站后代理服务比后续业务任务先稳妥上线。'
        ]
      },
      {
        id: 'linux-import-protocol',
        heading: '四、Linux 订阅导入拉取、节点控制及 VLESS / Reality 字段排查',
        paragraphs: [
          'Linux 下部分桌面端操作界面与 Windows 相同，而无桌面核心用户则需通过规范配置导入并结合本地控制器切换节点：'
        ],
        steps: [
          '1. 拉取服务商配置并防暴露历史：在服务商官网面板复制对应的 **Clash Meta / Mihomo** 或 **sing-box** 格式订阅 URL。若在终端用 `curl -fsSL -o /etc/mihomo/config.yaml "你的订阅URL"` 拉取，记得在命令行前加个空格（若 Shell 开启 `ignorespace`）或事后及时清理 `~/.bash_history`，以免明文带 Token 的订阅网址长留历史记录。',
          '2. 配置本地 Web 面板（External Controller）辅助选线：在配置里启用 `external-controller: 127.0.0.1:9090` 并配置本地访问密钥 `secret`，随后即可用本地浏览器或开源面板（如 metacubexd / yacd）可视化测试节点延迟、切换规则模式为 Rule 并手动固定所需地区节点。',
          '3. 核查 VLESS 与 Reality 参数完整保留：不要手动随意用老版订阅转换脚本重新过滤节点，用编辑器检索配置确认 `type: vless`、`flow: xtls-rprx-vision` 与 `reality-opts` 中的 `public-key`、`short-id` 字段完整未丢失。',
          '4. 配置定时安全刷新（Optional）：对无头服务可写一条轻量的 `systemd timer` 或脚本每隔几日定时拉取先存临时文件，校验通过后再替换并热重载（`systemctl reload` 或调用 API 重载）。'
        ]
      },
      {
        id: 'linux-dns-tun',
        heading: '五、Linux 专属硬骨头：systemd-resolved 端口冲突、TUN 透明接管与 apt/Docker 分流',
        paragraphs: [
          'Linux 部署代理最容易踩的大坑几乎全部集中在「DNS 解析冲突」与「容器/包管理器走错路径」。在现代 Ubuntu / Debian 等发行版中，系统自带的 `systemd-resolved` 默认会监听在本地 `127.0.0.53:53`，如果代理核心盲目尝试直接在全局地址强抢 `53` 端口（`0.0.0.0:53`）就会当场崩溃报错；反之若直接暴力删掉 `/etc/resolv.conf` 软链接又容易导致本地服务无法解析内网域名。最稳妥的工程解法有两种：一是让代理内置 DNS 模块改用非特权高位端口（如 `1053`）配合 TUN 虚拟网卡劫持转发 53 流量；二是在 `/etc/systemd/resolved.conf` 设置 `DNSStubListener=no` 后由代理核心专属接管本地解析并配置直连上游。',
          '在开发工作流与系统代理层方面，桌面环境里单纯点击 GNOME 网络设置的系统代理往往只照顾到部分浏览器和 `apt`，而终端工具、Python `pip` 与 Docker 拉取镜像依然各走各的。建议方案为：桌面重度开发直接开启 Clash Verge Rev / mihomo 的 **TUN 模式**（配合内核自带或 `nftables` 自动写路由表），同时检查规则顶端一定要保留 `127.0.0.0/8`、`172.17.0.0/16`（Docker 默认桥接网段）及 `PRIVATE` 直连规则；而对于无界面的纯粹服务器或仅需临时跑一次的命令，只需按需要给 `~/.bashrc` 配置环境变量，或单独在 `/etc/apt/apt.conf.d/proxy.conf` 与 `/etc/systemd/system/docker.service.d/http-proxy.conf` 中精准注入局部 HTTP 代理地址，既可控又不污染全部系统网卡。规则集同样推荐使用 `.mrs`/`.srs` 二进制文件节省资源。'
        ]
      },
      {
        id: 'linux-troubleshooting',
        heading: '六、Linux 连接排障隔离手法与订阅更新失败解决思路',
        paragraphs: [
          '相比闭源黑盒环境，Linux 排查异常最宝贵的是直接读取结构化实时日志并分层隔离测试（详见 [D-17 Linux 研究档案](/dossier/linux-desktop-and-server-proxy-workflow/)）：'
        ],
        bullets: [
          '定位服务是否健康与报错行：无头端第一时间敲 `sudo journalctl -u mihomo -n 80 --no-pager` 读取最近八十行核心日志；桌面端直接切换至面板「Logs（Debug/Info 级别）」。',
          '隔离区分“代理节点通畅”还是“系统路由/DNS 坏了”：先执行 `curl -fsSL -x http://127.0.0.1:7897 https://www.google.com -o /dev/null -w "%{http_code}\n"`。如果指定端口立刻返回 `200` 而直接 `curl https://www.google.com` 卡死，百分百证明节点和核心都好着，问题纯出在本机 TUN 路由未接管或环境变量没生效。',
          '排查 DNS 解析是否污染：用 `dig +short @127.0.0.1 -p 1053 openai.com`（针对内置 DNS 测试端口）与本地 `/etc/resolv.conf` 对比，看域名有没有解析到真实目标 IP 还是错误的私网/保留地址。',
          '订阅自动或手动更新拉取失败：若因现有运行中的无效节点阻断了新配置下载，先在命令行加 `--noproxy "*"` 直连拉取，或暂时停止代理进程使用干净 DNS 获取新订阅包校验后再重拉服务。'
        ]
      },
      {
        id: 'linux-error-codes',
        heading: '七、Linux 代理内核与终端高频真实错误代码对照表',
        paragraphs: [
          '在命令行或 `journalctl` 中读到以下典型错误提示时，可迅速映射至对应系统级解法：'
        ],
        table: {
          headers: ['Linux 错误日志关键字', '底层系统归因', '标准修复指令或调整方向'],
          rows: [
            ['bind: permission denied (监听 53 / 80 / 443 低位端口)', '非 root 用户程序无权限绑定 1024 以下系统特权端口', '对核心可执行文件执行 `setcap cap_net_bind_service=+ep`，或把 DNS/混合端口调至 1053 / 7897'],
            ['create tun failed: operation not permitted', '普通账户缺少 `CAP_NET_ADMIN` 权限或 `/dev/net/tun` 未加载进内核/容器', '运行 `setcap cap_net_admin,cap_net_bind_service=+ep` 授权，并核查 `ls -l /dev/net/tun`'],
            ['dial tcp ...: i/o timeout / context deadline exceeded', '本地路由循环（TUN 把代理核心自己发出的外网包又拦回隧道）或节点超时', 'Linux 透明/TUN 模式下必须在核心配置启用 `auto-route` 标记流量或配置绕过特定用户/UID 路由规则'],
            ['x509: certificate signed by unknown authority (容器或极简镜像)', '极简 Docker / Alpine 系统缺失根证书包 `ca-certificates`，非节点本身错', '在目标环境安装系统包 `apt install ca-certificates` 或 `apk add ca-certificates` 并更新信任库']
          ]
        }
      },
      {
        id: 'linux-upgrade-security',
        heading: '八、内核升级、服务平滑卸载清理与 Linux 安全运维红线',
        paragraphs: [
          '在 Linux 维护升级 mihomo / sing-box 或桌面端非常干净：对于二进制核心部署，建议先将新版本二进制校验替换旧文件后重新运行一遍 `setcap` 授权（覆盖替换二进制会清空原文件的 Capabilities 能力标签，这是很多老手升级后 TUN 突然报错的最隐蔽原因！），再执行 `sudo systemctl restart mihomo` 即可平滑重启生效；若是彻底卸载放弃服务，按「`sudo systemctl disable --now mihomo` → 检查 `/etc/resolv.conf` 还原系统原默认 DNS 链接 → 清空 `http_proxy` 等 Shell 环境变量 → 删除 `/etc/mihomo/` 敏感配置文件与单位脚本」四步收尾。',
          '安全方面强调三条 Linux 工程纪律：第一，**绝对避免在开放公网端口的无保护服务器上将 `allow-lan: true` 且无密码鉴权的 `7890/7897` 代理端口直接暴露在公网防火墙之外**——否则数小时内就会被全网扫描器发现并盗刷光所有套餐流量（如需远程管理控制器仅绑定 `127.0.0.1` 通过 SSH 隧道转发浏览）；第二，不要随意给未经审计来源的第三方闭源 shell 安装脚本提供一键 `curl | bash` 的 root 执行权限；第三，合理将个人订阅配置权限设为 `600` 仅自己可读，随时用 [IPv6-Test](/tools/ipv6-test/) 与 [BGPHE.NET](/tools/bgphe/) 核验出口路由一致性。'
        ]
      }
    ],
    faqs: [
      {
        q: '在 Linux 下开启代理软件的 TUN 模式时，为什么需要设置 `setcap` 权限而不是直接整个软件用 `sudo` 跑？',
        a: '因为长期用最高 `root` 身份运行任何面向公网解析不受信数据包和外部订阅规则的网络程序，一旦遇到潜在软件缺陷风险面会被无限放大。使用 `sudo setcap cap_net_admin,cap_net_bind_service=+ep` 仅授予二进制创建虚拟网卡和绑定端口所需的最小系统权限，既能顺畅开 TUN 又守住了权限隔离底线（注意每次覆盖升级新版二进制后需重设一次 `setcap`）。'
      },
      {
        q: '在 Ubuntu 开启代理内置 DNS 监听 53 端口，结果报错端口已被占用启动不起来怎么办？',
        a: '现代 Ubuntu 默认运行 `systemd-resolved` 占据着 `127.0.0.53:53` 本地解析端口。最简单无需折腾系统文件的解法是在代理配置中将内置 DNS 监听改设到高位端口（例如 `0.0.0.0:1053`），启用客户端 TUN 接管时系统会自动将本机所有 DNS 询问透明重定向至该端口；若不开 TUN，才考虑按规范停用 Stub 监听器。'
      },
      {
        q: '在 Linux 上明明开着代理能上网页，为什么 `sudo apt update` 或者 `docker pull` 却还是超时报错？',
        a: '因为 Linux 的桌面代理变量和 `sudo` 特权环境默认互相隔离：`sudo` 不会透传普通用户的 `http_proxy` 变量，而 Docker 拉取镜像是由后台 `dockerd` 守护进程直接发起，也不理会当前用户的命令行终端环境。要么启用系统级 TUN + `auto-route` 接管全域流量，要么分别为 `apt.conf.d` 与 Docker 的 systemd service drop-in 单独指定代理端口。'
      },
      {
        q: '每次升级替换了 Linux 里的 mihomo 或 sing-box 二进制新版本后，原本好好的 TUN 模式怎么突然报没权限？',
        a: '因为 Linux 的文件扩展属性（Capabilities）是绑定在具体文件 inode 上的，用新下载的二进制文件覆盖替换旧文件后，原有的 `setcap` 授权就会丢失。只需在替换文件并重起服务前，重新执行一次 `sudo setcap cap_net_admin,cap_net_bind_service=+ep <二进制路径>` 即可恢复正常。'
      }
    ]
  }
];
