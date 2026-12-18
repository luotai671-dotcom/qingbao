export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderGroupIcon(icon) {
  switch (icon) {
    case 'radar':
      return `<svg class="nav-group-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 12l6-6"/></svg>`;
    case 'ledger':
      return `<svg class="nav-group-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`;
    case 'circuit':
      return `<svg class="nav-group-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 6H15.5M6 8.5V16a2 2 0 0 0 2 2h7.5"/></svg>`;
    case 'terminal':
      return `<svg class="nav-group-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/></svg>`;
    default:
      return `<svg class="nav-group-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h6l2 2h8v12H4z"/></svg>`;
  }
}

function isNavItemActive(itemPath, currentPath) {
  if (itemPath === '/') return currentPath === '/';
  if (currentPath === itemPath) return true;
  if (itemPath === '/brands/' && currentPath.startsWith('/brands/')) return true;
  if (itemPath === '/recommendations/' && currentPath === '/airport-recommendation/') return true;
  if (itemPath === '/rankings/' && currentPath === '/airport-ranking/') return true;
  if (itemPath === '/reviews/' && currentPath === '/airport-reviews/') return true;
  if (itemPath === '/pricing/' && currentPath === '/airport-price-comparison/') return true;
  if (itemPath === '/buying-guide/' && currentPath === '/airport-buying-guide/') return true;
  if (itemPath === '/articles/' && currentPath.startsWith('/dossier/')) return true;
  if (
    itemPath === '/budget-free/' &&
    (currentPath.startsWith('/budget/') ||
      ['/free-airport-guide/', '/one-yuan-airport/', '/one-fen-airport/', '/cheap-airport/'].includes(currentPath))
  ) {
    return true;
  }
  if (itemPath === '/lab/network-tools/' && currentPath.startsWith('/tools/')) return true;
  if (itemPath === '/lab/ai-tools/' && currentPath.startsWith('/ai/')) return true;
  if (itemPath === '/tech/iepl/' && ['/tech/iepl-vs-iplc/', '/iepl-iplc-guide/'].includes(currentPath)) return true;
  if (
    itemPath === '/tech/vless-reality/' &&
    ['/tech/vless-protocol/', '/tech/reality-protocol/', '/tech/vless-compatibility/'].includes(currentPath)
  ) {
    return true;
  }
  if (
    itemPath === '/tech/dns-diagnostics/' &&
    [
      '/tech/webrtc-detection/',
      '/tech/ipv4-vs-ipv6/',
      '/tech/latency-packet-loss-routing/',
      '/tech/network-stability-troubleshooting/'
    ].includes(currentPath)
  ) {
    return true;
  }
  if (
    itemPath === '/about/' &&
    ['/evaluation-standards/', '/commercial-disclosure/', '/privacy-policy/', '/disclaimer/', '/contact/'].includes(currentPath)
  ) {
    return true;
  }
  return false;
}

export function renderPage({
  site,
  navigation,
  currentPath,
  metaTitle,
  metaDescription,
  ogType = 'website',
  noindex = false,
  breadcrumbs = [],
  mainHtml,
  rightRailHtml,
  jsonLdList = [],
  inlineScript = ''
}) {
  const canonicalUrl = `${site.domain}${currentPath}`;
  const gscMeta = site.verification?.googleSiteVerification
    ? `<meta name="google-site-verification" content="${esc(site.verification.googleSiteVerification)}">`
    : '';
  const bingMeta = site.verification?.bingMsValidate
    ? `<meta name="msvalidate.01" content="${esc(site.verification.bingMsValidate)}">`
    : '';
  const robotsMeta = noindex
    ? '<meta name="robots" content="noindex, follow">'
    : '<meta name="robots" content="index, follow, max-image-preview:large">';

  const navHtml = navigation
    .map((group) => {
      const hasActive = group.items.some((item) => isNavItemActive(item.path, currentPath));
      const isCollapsed = false; // 默认展开全部5组以保证高可发现性，用户可随时点击折叠
      const itemsHtml = group.items
        .map((item) => {
          const isActive = isNavItemActive(item.path, currentPath);
          return `<li>
            <a class="nav-link${isActive ? ' is-active' : ''}" href="${esc(item.path)}"${isActive ? ' aria-current="page"' : ''}>
              <span>${esc(item.title)}</span>
            </a>
          </li>`;
        })
        .join('');

      return `<section class="nav-group${isCollapsed ? ' is-collapsed' : ''}" data-group="${esc(group.groupId)}" data-has-active="${hasActive ? '1' : '0'}">
        <button type="button" class="nav-group-header" data-nav-toggle aria-expanded="${isCollapsed ? 'false' : 'true'}">
          <span class="nav-group-title-wrap">
            ${renderGroupIcon(group.icon)}
            <span>${esc(group.groupTitle)}</span>
          </span>
          <svg class="nav-group-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <ul class="nav-group-list">${itemsHtml}</ul>
      </section>`;
    })
    .join('');

  const breadcrumbHtml =
    breadcrumbs.length > 0
      ? `<nav class="breadcrumbs" aria-label="面包屑导航">
          ${breadcrumbs
            .map((b, idx) =>
              idx < breadcrumbs.length - 1
                ? `<a href="${esc(b.path)}">${esc(b.label)}</a><span class="sep" aria-hidden="true">/</span>`
                : `<span aria-current="page">${esc(b.label)}</span>`
            )
            .join('')}
        </nav>`
      : '';

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.brandZh,
    alternateName: site.brandEn,
    url: `${site.domain}/`,
    logo: `${site.domain}/assets/logo.svg`,
    email: site.contactEmail,
    description: site.description
  };
  const finalJsonLdList = noindex ? jsonLdList : [orgJsonLd, ...jsonLdList];

  const structuredDataTags = finalJsonLdList
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(metaTitle)}</title>
  <meta name="description" content="${esc(metaDescription)}">
  ${robotsMeta}
  ${gscMeta}
  ${bingMeta}
  <link rel="canonical" href="${esc(canonicalUrl)}">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:locale" content="zh_CN">
  <meta property="og:site_name" content="${esc(site.brandZh)}">
  <meta property="og:title" content="${esc(metaTitle)}">
  <meta property="og:description" content="${esc(metaDescription)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:image" content="${esc(site.domain)}/assets/og-cover.svg">
  <meta property="og:image:alt" content="${esc(site.brandZh)} — ${esc(metaTitle)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(metaTitle)}">
  <meta name="twitter:description" content="${esc(metaDescription)}">
  <meta name="twitter:image" content="${esc(site.domain)}/assets/og-cover.svg">
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
  <link rel="manifest" href="/assets/manifest.webmanifest">
  <meta name="theme-color" content="#1F2124">
  <link rel="stylesheet" href="/assets/styles.css">
  ${structuredDataTags}
</head>
<body>
  <header class="mobile-topbar">
    <a class="mobile-brand" href="/">
      <img src="/assets/favicon.svg" alt="机场情报观察站图标" width="28" height="28">
      <span>${esc(site.brandZh)}</span>
    </a>
    <button type="button" class="mobile-menu-btn" data-drawer-open aria-controls="left-nav-drawer" aria-expanded="false">
      <span>导航栏目</span>
    </button>
  </header>
  <div id="nav-backdrop" class="nav-backdrop" aria-hidden="true"></div>

  <div class="shell-grid">
    <aside id="left-nav-drawer" class="left-rail" aria-label="全站导航栏">
      <div class="left-brand-box">
        <a class="left-brand-link" href="/" aria-label="返回机场情报观察站首页">
          <img src="/assets/logo.svg" alt="机场情报观察站 Logo" width="214" height="38">
        </a>
        <button type="button" class="drawer-close-btn" data-drawer-close>关闭</button>
      </div>

      <div class="left-status-strip">
        <span class="status-dot">ARCHIVE LIVE</span>
        <span>23家 · 20研报</span>
      </div>

      <nav class="nav-groups" aria-label="主分类导航">
        ${navHtml}
      </nav>

      <div class="left-rail-foot">
        <strong>编辑与披露说明</strong><br>
        全库采用统一规格建档，直达入口经受控服务端分发，缺失参数均如实标注待核实。
      </div>
    </aside>

    <main class="center-main" id="main-content">
      ${breadcrumbHtml}
      ${mainHtml}
    </main>

    <aside class="right-rail" aria-label="右侧关联情报与专题">
      ${rightRailHtml}
    </aside>
  </div>

  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand-bar">
        <a class="footer-logo-link" href="/" aria-label="返回机场情报观察站首页">
          <img src="/assets/logo-dark.svg" alt="机场情报观察站 AIRPORT INTELLIGENCE OBSERVATORY Logo" width="224" height="40">
        </a>
        <p class="footer-text">${esc(site.disclosure)}</p>
      </div>
      <div class="footer-columns">
        <div>
          <div class="footer-col-title">情报观察</div>
          <ul class="footer-col-list">
            <li><a href="/about/">关于观察站</a></li>
            <li><a href="/brands/">机场品牌档案</a></li>
            <li><a href="/recommendations/">机场推荐研究</a></li>
            <li><a href="/reviews/">机场评测资料</a></li>
            <li><a href="/articles/">最新研究文章</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-col-title">线路与技术</div>
          <ul class="footer-col-list">
            <li><a href="/tech/iepl/">IEPL线路</a></li>
            <li><a href="/tech/iplc/">IPLC线路</a></li>
            <li><a href="/tech/vless-reality/">VLESS与Reality</a></li>
            <li><a href="/tech/dns-diagnostics/">DNS与网络诊断</a></li>
            <li><a href="/lab/network-tools/">网络工具大全</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-col-title">客户端与应用</div>
          <ul class="footer-col-list">
            <li><a href="/clients/">客户端教程中心</a></li>
            <li><a href="/clients/windows/">Windows教程</a></li>
            <li><a href="/clients/macos/">macOS教程</a></li>
            <li><a href="/clients/linux/">Linux教程</a></li>
            <li><a href="/clients/android/">Android教程</a></li>
            <li><a href="/clients/ios/">iOS</a> 与 <a href="/clients/ipados/">iPadOS</a></li>
            <li><a href="/lab/ai-tools/">AI工具观察</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-col-title">规范与声明</div>
          <ul class="footer-col-list">
            <li><a href="/evaluation-standards/">评测标准</a></li>
            <li><a href="/commercial-disclosure/">商业合作声明</a></li>
            <li><a href="/privacy-policy/">隐私政策</a></li>
            <li><a href="/disclaimer/">免责声明</a></li>
            <li><a href="/contact/">联系方式</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom-meta">
        <span>${esc(site.brandZh)} · ${esc(site.brandEn)}</span>
        <span>站点域名：${esc(site.domain)} · 校订更新：${esc(site.updatedAt)} · 联络：${esc(site.contactEmail)}</span>
      </div>
    </div>
  </footer>

  ${inlineScript ? `<script>${inlineScript}</script>` : ''}
  <script src="/assets/app.js" defer></script>
</body>
</html>`;
}
