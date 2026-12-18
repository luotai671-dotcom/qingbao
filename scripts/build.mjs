import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPage, esc } from '../src/templates/layout.mjs';
import { PAGES } from '../src/data/pages.mjs';
import { DOSSIERS_PART_1 } from '../src/data/dossiers-part1.mjs';
import { DOSSIERS_PART_2 } from '../src/data/dossiers-part2.mjs';
import { BRAND_REVIEWS_01_06 } from '../src/data/content/brands-01-06.mjs';
import { BRAND_REVIEWS_07_12 } from '../src/data/content/brands-07-12.mjs';
import { BRAND_REVIEWS_13_18 } from '../src/data/content/brands-13-18.mjs';
import { BRAND_REVIEWS_19_23 } from '../src/data/content/brands-19-23.mjs';
import { BUDGET_ARTICLES } from '../src/data/content/budget-articles.mjs';
import { TECH_01_06 } from '../src/data/content/tech-01-06.mjs';
import { TECH_07_11 } from '../src/data/content/tech-07-11.mjs';
import { TOOLS_01_06 } from '../src/data/content/tools-01-06.mjs';
import { TOOLS_07_11 } from '../src/data/content/tools-07-11.mjs';
import { AI_CATEGORIES } from '../src/data/content/ai-categories.mjs';
import { AI_TOOLS_01_05 } from '../src/data/content/ai-tools-01-05.mjs';
import { AI_TOOLS_06_09 } from '../src/data/content/ai-tools-06-09.mjs';
import { AI_TOOLS_10_12 } from '../src/data/content/ai-tools-10-12.mjs';
import { CLIENT_MANUALS } from '../src/data/content/client-manuals.mjs';
import { PILLAR_TOPICS_01_04 } from '../src/data/content/pillar-topics-01-04.mjs';
import { PILLAR_TOPICS_05_08 } from '../src/data/content/pillar-topics-05-08.mjs';
import { PILLAR_TOPICS_09_12 } from '../src/data/content/pillar-topics-09-12.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const ASSETS_SRC = path.join(ROOT, 'src', 'assets');
const ASSETS_DIST = path.join(DIST, 'assets');
const VERIFICATION_SRC = path.join(ROOT, 'src', 'static', 'verification');

function renderRichText(str) {
  let out = esc(str);
  // 安全解析内部站内链接 [label](/path/) 或 [label](#anchor)
  out = out.replace(/\[([^\]]+)\]\(((\/|#)[^)\s]*)\)/g, (_, label, href) => {
    return `<a href="${href}">${label}</a>`;
  });
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return out;
}

function stripRichText(str) {
  return String(str ?? '')
    .replace(/\[([^\]]+)\]\(((\/|#)[^)\s]*)\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .trim();
}

function buildPublisher(site) {
  return {
    '@type': 'Organization',
    name: site.brandZh,
    url: `${site.domain}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${site.domain}/assets/logo.svg`
    }
  };
}

function buildFaqSchema(faqs = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: String(f.q ?? '').trim(),
      acceptedAnswer: {
        '@type': 'Answer',
        text: stripRichText(f.a)
      }
    }))
  };
}

function sanitizeService(s) {
  return {
    id: s.id,
    rank: s.rank,
    code_tag: s.code_tag,
    name: s.name,
    coupon: s.coupon,
    coupon_note: s.coupon_note,
    starting_price: s.starting_price,
    starting_price_num: s.starting_price_num,
    line_type: s.line_type,
    line_category: s.line_category,
    protocol: s.protocol,
    is_featured: Boolean(s.is_featured),
    price_band: s.price_band,
    scenarios: s.scenarios || [],
    highlights: s.highlights || [],
    watchouts: s.watchouts || [],
    unverified_fields: s.unverified_fields || [],
    summary: s.summary
  };
}

function lineChipClass(lineCategory) {
  if (lineCategory === 'iepl') return 'is-iepl';
  if (lineCategory === 'iplc') return 'is-iplc';
  return '';
}

function renderBrandCard(s, index) {
  const mistClass = index % 2 === 1 ? ' is-mist' : '';
  const couponBlock = s.coupon
    ? `<span>优惠码核验</span><button type="button" class="btn btn-coupon" data-copy-coupon="${esc(s.coupon)}">复制 ${esc(s.coupon)}</button>`
    : `<span>优惠码状态</span><span>${esc(s.coupon_note || '未提供')}</span>`;

  return `<article class="brand-card${mistClass}" data-brand-item data-name="${esc(s.name)}" data-line="${esc(s.line_category)}" data-price="${esc(s.starting_price_num)}" data-has-coupon="${s.coupon ? '1' : '0'}">
    <div>
      <div class="brand-card-top">
        <div>
          <span class="brand-code">${esc(s.code_tag)}</span>
          <h3 class="brand-name"><a href="/brands/${esc(s.id)}/">${esc(s.name)}</a></h3>
        </div>
        <span class="brand-price-tag">${esc(s.starting_price)}</span>
      </div>
      <div class="brand-badges">
        <span class="badge-chip ${lineChipClass(s.line_category)}">${esc(s.line_type)}</span>
        <span class="badge-chip">${esc(s.protocol)}</span>
        ${s.is_featured ? '<span class="badge-chip is-featured">重点观察样本</span>' : ''}
      </div>
      <p class="brand-summary">${esc(s.summary)}</p>
    </div>
    <div>
      <div class="brand-coupon-row">${couponBlock}</div>
      <div class="brand-actions">
        <a class="btn btn-sm btn-primary" href="/go/${esc(s.id)}">官方购买</a>
        <a class="btn btn-sm btn-outline" href="/brands/${esc(s.id)}/">了解品牌详情</a>
      </div>
    </div>
  </article>`;
}

function renderBrandFilterToolbar(services) {
  return `<div class="filter-toolbar">
    <input type="search" class="filter-input" data-filter-search placeholder="检索品牌名称（如 闪电鼠、大佬云、IPLC...）" aria-label="检索品牌名称">
    <select class="filter-select" data-filter-line aria-label="按线路架构筛选">
      <option value="all">全部线路架构（23家）</option>
      <option value="iepl">IEPL / 内网专线（11家）</option>
      <option value="iplc">IPLC 专线（11家）</option>
      <option value="unverified">线路未提供（1家）</option>
    </select>
    <select class="filter-select" data-filter-price aria-label="按起步价格带筛选">
      <option value="all">全部起步价格带</option>
      <option value="entry">8元 入门观察带（6家）</option>
      <option value="mid">15–18元 中阶均衡带（4家）</option>
      <option value="high">20–30元 专线高阶带（13家）</option>
    </select>
    <label class="filter-check">
      <input type="checkbox" data-filter-coupon>
      <span>仅看含优惠码</span>
    </label>
  </div>
  <div class="filter-status">当前展示 <strong data-filter-count>${services.length}</strong> / ${services.length} 家建档服务商 · 保持稳定编辑序列</div>`;
}

function renderShandianshuCta(shandianshu) {
  if (!shandianshu) return '';
  return `<aside class="cta-callout" aria-label="入门参考方案入口">
    <div class="cta-callout-copy">
      <h3>入门对比参考：${esc(shandianshu.name)}（${esc(shandianshu.starting_price)} · ${esc(shandianshu.line_type)}）</h3>
      <p>支持 ${esc(shandianshu.protocol)} 协议，提供公开优惠码 <code>${esc(shandianshu.coupon)}</code>（具体月流量配额与并发上限以官网实时条款为准）。本站含合作披露直达入口，不额外增加购买费用。</p>
    </div>
    <div class="cta-callout-actions">
      <a class="btn btn-sm btn-outline" href="/brands/${esc(shandianshu.id)}/">查看套餐</a>
      <a class="btn btn-sm btn-primary" href="/go/${esc(shandianshu.id)}">官方购买</a>
      <a class="btn btn-sm btn-dark" href="/go/${esc(shandianshu.id)}">访问品牌官网</a>
    </div>
  </aside>`;
}

function renderSectionList(sections = []) {
  return sections
    .map((sec) => {
      const pHtml = (sec.paragraphs || []).map((p) => `<p>${renderRichText(p)}</p>`).join('');
      const bHtml = sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${renderRichText(b)}</li>`).join('')}</ul>` : '';
      const sHtml = sec.steps ? `<ol class="step-list">${sec.steps.map((st) => `<li>${renderRichText(st)}</li>`).join('')}</ol>` : '';
      const tHtml = sec.table
        ? `<div class="table-wrap"><table class="data-table"><thead><tr>${sec.table.headers
            .map((h) => `<th>${esc(h)}</th>`)
            .join('')}</tr></thead><tbody>${sec.table.rows
            .map((r) => `<tr>${r.map((c) => `<td>${renderRichText(c)}</td>`).join('')}</tr>`)
            .join('')}</tbody></table></div>`
        : '';
      const cHtml = sec.callout ? `<div class="callout-box">${renderRichText(sec.callout)}</div>` : '';
      return `<section class="section-block article-prose" id="${esc(sec.id)}">
        <div class="section-head"><h2>${esc(sec.heading)}</h2></div>
        ${pHtml}
        ${bHtml}
        ${sHtml}
        ${tHtml}
        ${cHtml}
      </section>`;
    })
    .join('');
}

function renderFaqSection(faqs = []) {
  if (!faqs || faqs.length === 0) return '';
  return `<section class="section-block" id="faq-section">
    <div class="section-head">
      <h2>常见问题与边界说明</h2>
      <span class="section-sub">FAQ // ${faqs.length} ITEMS</span>
    </div>
    <div class="faq-list">
      ${faqs
        .map(
          (f) => `<article class="faq-item">
            <h3>${esc(f.q)}</h3>
            <p>${renderRichText(f.a)}</p>
          </article>`
        )
        .join('')}
    </div>
  </section>`;
}

function renderWidget(widgetName, ctx) {
  const { services, dossiers, budgetArticles, techArticles, tools, aiCategories, aiTools, clientManuals = [] } = ctx;
  if (!widgetName) return '';

  if (widgetName === 'brand-directory') {
    return `<section class="section-block" id="brand-directory-grid" data-brand-filter-root>
      <div class="section-head">
        <h2>23家机场服务商统一规格矩阵</h2>
        <span class="section-sub">UNIFIED ARCHIVE // 23 PROVIDERS</span>
      </div>
      ${renderBrandFilterToolbar(services)}
      <div class="brands-grid">
        ${services.map((s, idx) => renderBrandCard(s, idx)).join('')}
      </div>
      <div class="empty-state" data-filter-empty hidden>没有找到匹配该筛选条件的服务商，请调整关键词或价位筛选。</div>
    </section>`;
  }

  if (widgetName === 'ranking-table') {
    return `<section class="section-block" id="transparent-ranking-ledger">
      <div class="section-head">
        <h2>23家机场透明维度对照总表</h2>
        <span class="section-sub">UPDATED: 2026-12-18</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>档案序位</th><th>服务商名称</th><th>起步价</th><th>线路架构</th><th>协议</th><th>公开优惠码</th><th>未验证边界</th><th>直达入口</th></tr>
          </thead>
          <tbody>
            ${services
              .map(
                (s) => `<tr>
                  <td><code>${esc(s.code_tag)}</code></td>
                  <td><a href="/brands/${esc(s.id)}/"><strong>${esc(s.name)}</strong></a>${s.is_featured ? ' <span class="badge-chip is-featured">重点观察</span>' : ''}</td>
                  <td><strong>${esc(s.starting_price)}</strong></td>
                  <td>${esc(s.line_type)}</td>
                  <td>${esc(s.protocol)}</td>
                  <td>${s.coupon ? `<button type="button" class="btn btn-coupon" data-copy-coupon="${esc(s.coupon)}">${esc(s.coupon)}</button>` : esc(s.coupon_note || '未提供')}</td>
                  <td>节点数 / 速率 / 退款待核实</td>
                  <td><a class="btn btn-sm btn-primary" href="/go/${esc(s.id)}">查看套餐</a></td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>`;
  }

  if (widgetName === 'coupon-directory') {
    const withCoupon = services.filter((s) => Boolean(s.coupon));
    const withoutCoupon = services.filter((s) => !s.coupon);
    return `<section class="section-block" id="coupon-verified-list">
      <div class="section-head">
        <h2>含公开优惠码品牌汇总（${withCoupon.length} 家）</h2>
        <span class="section-sub">COUPONS AVAILABLE</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>档案号</th><th>品牌名称</th><th>起步价</th><th>线路标注</th><th>优惠码（点击复制）</th><th>操作</th></tr>
          </thead>
          <tbody>
            ${withCoupon
              .map(
                (s) => `<tr>
                  <td><code>${esc(s.code_tag)}</code></td>
                  <td><a href="/brands/${esc(s.id)}/"><strong>${esc(s.name)}</strong></a></td>
                  <td>${esc(s.starting_price)}</td>
                  <td>${esc(s.line_type)}</td>
                  <td><button type="button" class="btn btn-coupon" data-copy-coupon="${esc(s.coupon)}">复制 ${esc(s.coupon)}</button></td>
                  <td><a class="btn btn-sm btn-primary" href="/go/${esc(s.id)}">官方购买</a></td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>
    <section class="section-block is-mist" id="coupon-unprovided-list">
      <div class="section-head">
        <h2>当前未提供外部优惠码品牌（${withoutCoupon.length} 家）</h2>
        <span class="section-sub">STANDARD LIST PRICING</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>档案号</th><th>品牌名称</th><th>起步价</th><th>线路标注</th><th>优惠状态标注</th><th>直达</th></tr>
          </thead>
          <tbody>
            ${withoutCoupon
              .map(
                (s) => `<tr>
                  <td><code>${esc(s.code_tag)}</code></td>
                  <td><a href="/brands/${esc(s.id)}/"><strong>${esc(s.name)}</strong></a></td>
                  <td>${esc(s.starting_price)}</td>
                  <td>${esc(s.line_type)}</td>
                  <td><span class="unverified-badge">${esc(s.coupon_note || '未提供优惠码')}</span></td>
                  <td><a class="btn btn-sm btn-outline" href="/go/${esc(s.id)}">访问品牌官网</a></td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>`;
  }

  if (widgetName === 'price-matrix' || widgetName === 'price-tiers-summary') {
    const sorted = [...services].sort((a, b) => a.starting_price_num - b.starting_price_num || a.rank - b.rank);
    const tiers = [
      { label: '8元/月 档', count: services.filter((s) => s.starting_price_num === 8).length },
      { label: '15–18元 档', count: services.filter((s) => s.starting_price_num >= 15 && s.starting_price_num <= 18).length },
      { label: '20–22元 档', count: services.filter((s) => s.starting_price_num >= 20 && s.starting_price_num <= 22).length },
      { label: '24–30元 档', count: services.filter((s) => s.starting_price_num >= 24).length }
    ];
    return `<section class="section-block" id="price-distribution">
      <div class="section-head">
        <h2>起步价格梯队分布（8元—30元/月）</h2>
        <span class="section-sub">PRICE DISTRIBUTION</span>
      </div>
      <div class="price-bars">
        ${tiers
          .map((t) => {
            const pct = Math.round((t.count / services.length) * 100);
            return `<div class="price-bar-row">
              <strong>${esc(t.label)}</strong>
              <div class="price-bar-track"><div class="price-bar-fill" style="width:${pct}%"></div></div>
              <span>${t.count} 家 (${pct}%)</span>
            </div>`;
          })
          .join('')}
      </div>
    </section>
    <section class="section-block" id="price-ledger">
      <div class="section-head">
        <h2>23家起步价格实时对照表（按低到高排列）</h2>
        <span class="section-sub">SORTED BY ENTRY PRICE</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>档案号</th><th>品牌名称</th><th>起步价</th><th>底层线路</th><th>协议</th><th>优惠码</th><th>官方直达</th></tr>
          </thead>
          <tbody>
            ${sorted
              .map(
                (s) => `<tr>
                  <td><code>${esc(s.code_tag)}</code></td>
                  <td><a href="/brands/${esc(s.id)}/"><strong>${esc(s.name)}</strong></a></td>
                  <td><strong>${esc(s.starting_price)}</strong></td>
                  <td>${esc(s.line_type)}</td>
                  <td>${esc(s.protocol)}</td>
                  <td>${
                    s.coupon
                      ? `<button type="button" class="btn btn-coupon" data-copy-coupon="${esc(s.coupon)}">${esc(s.coupon)}</button>`
                      : esc(s.coupon_note || '未提供')
                  }</td>
                  <td><a class="btn btn-sm btn-primary" href="/go/${esc(s.id)}">查看套餐</a></td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>`;
  }

  if (widgetName === 'recommendation-scenarios') {
    const groups = [
      {
        id: 'scene-entry',
        title: '梯队一：8元/月 低预算入门试错与备用冗余（6家）',
        desc: '均标注 IEPL 或 IEPL+内网专线，支持 VLESS 协议与公开优惠码，适合首月低沉没成本检验本地宽带适配度。',
        list: services.filter((s) => s.starting_price_num === 8)
      },
      {
        id: 'scene-mid',
        title: '梯队二：15–18元/月 中阶均衡办公与开发检索（4家）',
        desc: '兼具 IEPL（光年梯、极连云）与 15元起 IPLC 入口（速界、鲲鹏加速），平衡预算与线路选择空间。',
        list: services.filter((s) => s.starting_price_num >= 15 && s.starting_price_num <= 18)
      },
      {
        id: 'scene-iplc',
        title: '梯队三：20–30元/月 高阶 IPLC 专线与高稳长连接场景（9家）',
        desc: '面向重度远程开发、SSH长连接与多端协作需求，提供点对点 IPLC 专线标识。',
        list: services.filter((s) => s.line_category === 'iplc' && s.starting_price_num >= 20)
      }
    ];
    return groups
      .map(
        (g) => `<section class="section-block" id="${esc(g.id)}">
          <div class="section-head">
            <h2>${esc(g.title)}</h2>
          </div>
          <p>${esc(g.desc)}</p>
          <div class="brands-grid">
            ${g.list.map((s, idx) => renderBrandCard(s, idx)).join('')}
          </div>
        </section>`
      )
      .join('');
  }

  if (widgetName === 'review-ledger') {
    return `<section class="section-block" id="full-audit-ledger">
      <div class="section-head">
        <h2>23家服务商透明度与参数对照全表</h2>
        <span class="section-sub">TRANSPARENCY AUDIT</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>档案号</th><th>服务商</th><th>起步价</th><th>线路披露</th><th>协议</th><th>优惠核验</th><th>待核实字段</th><th>入口</th></tr>
          </thead>
          <tbody>
            ${services
              .map(
                (s) => `<tr>
                  <td><code>${esc(s.code_tag)}</code></td>
                  <td><a href="/brands/${esc(s.id)}/"><strong>${esc(s.name)}</strong></a></td>
                  <td>${esc(s.starting_price)}</td>
                  <td>${esc(s.line_type)}</td>
                  <td>${esc(s.protocol)}</td>
                  <td>${s.coupon ? `<code>${esc(s.coupon)}</code>` : esc(s.coupon_note || '未提供')}</td>
                  <td>节点数 / 速率 / 退款未验证</td>
                  <td><a class="btn btn-sm btn-primary" href="/go/${esc(s.id)}">官方购买</a></td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>`;
  }

  if (widgetName === 'budget-hub') {
    const entryList = services.filter((s) => s.starting_price_num <= 10);
    return `<section class="section-block" id="budget-8-articles">
      <div class="section-head">
        <h2>免费、一元、一分与便宜机场深度研究（共 8 篇）</h2>
        <span class="section-sub">8 INDEPENDENT ARTICLES</span>
      </div>
      <div class="dossiers-grid">
        ${budgetArticles
          .map(
            (b) => `<article class="dossier-card">
              <div>
                <div class="dossier-meta"><span>${esc(b.id)} · ${esc(b.category)}</span><span>${esc(b.readTime)}</span></div>
                <h3 class="dossier-title"><a href="/budget/${esc(b.slug)}/">${esc(b.title)}</a></h3>
              </div>
              <p class="dossier-summary">${esc(b.summary)}</p>
            </article>`
          )
          .join('')}
      </div>
    </section>
    <section class="section-block" id="entry-brands">
      <div class="section-head">
        <h2>8元/月 起步入门观察梯队（${entryList.length} 家）</h2>
        <span class="section-sub">8 YUAN ENTRY TIER</span>
      </div>
      <div class="brands-grid">
        ${entryList.map((s, idx) => renderBrandCard(s, idx)).join('')}
      </div>
    </section>`;
  }

  if (widgetName === 'vless-hub') {
    const vlessRelated = techArticles.filter((t) => ['vless-protocol', 'reality-protocol', 'vless-compatibility'].includes(t.slug));
    return `<section class="section-block" id="vless-deep-articles">
      <div class="section-head">
        <h2>VLESS 与 Reality 三篇独立深度技术专题</h2>
        <span class="section-sub">PROTOCOL SERIES</span>
      </div>
      <div class="dossiers-grid">
        ${vlessRelated
          .map(
            (t) => `<article class="dossier-card">
              <div>
                <div class="dossier-meta"><span>${esc(t.id)} · ${esc(t.category)}</span><span>${esc(t.readTime)}</span></div>
                <h3 class="dossier-title"><a href="/tech/${esc(t.slug)}/">${esc(t.title)}</a></h3>
              </div>
              <p class="dossier-summary">${esc(t.summary)}</p>
            </article>`
          )
          .join('')}
      </div>
    </section>`;
  }

  if (widgetName === 'lab-tools') {
    return `<section class="section-block" id="budget-simulator" data-lab-root>
      <div class="section-head">
        <h2>交互式预算折算与线路匹配器</h2>
        <span class="section-sub">CLIENT-SIDE SIMULATOR</span>
      </div>
      <div class="lab-controls">
        <div class="lab-field">
          <label for="lab-budget">月起步预算上限：<span data-lab-budget-val>30 元/月</span></label>
          <input id="lab-budget" type="range" min="8" max="30" step="1" value="30" data-lab-budget style="width:100%">
        </div>
        <div class="lab-field">
          <label for="lab-line">目标线路架构</label>
          <select id="lab-line" class="filter-select" data-lab-line>
            <option value="all">不限线路（全部23家）</option>
            <option value="iepl">仅筛选 IEPL / 内网专线（11家）</option>
            <option value="iplc">仅筛选 IPLC 专线（11家）</option>
          </select>
        </div>
        <div class="lab-field">
          <label for="lab-discount">自定义优惠码模拟折扣（% 减免，0–50）</label>
          <input id="lab-discount" type="number" min="0" max="50" value="10" class="filter-input" data-lab-discount>
        </div>
        <div class="lab-field">
          <label for="lab-cycle">拟定评估购买周期</label>
          <select id="lab-cycle" class="filter-select" data-lab-cycle>
            <option value="1">月付验证（1个月）</option>
            <option value="3">季付周期（3个月）</option>
            <option value="12">年付周期（12个月）</option>
          </select>
        </div>
      </div>
      <p data-lab-summary></p>
      <div class="lab-results" data-lab-results></div>
    </section>
    <section class="section-block" id="network-tools-directory">
      <div class="section-head">
        <h2>11款网络检测与端侧诊断工具全集</h2>
        <span class="section-sub">INTERNAL GUIDES + OFFICIAL LINKS</span>
      </div>
      <div class="tool-card-grid">
        ${tools
          .map(
            (t, idx) => `<article class="tool-card${idx % 2 === 1 ? ' is-mist' : ''}">
              <div>
                <div class="tool-card-meta">
                  <span class="badge-chip">${esc(t.category)}</span>
                  <span class="brand-code">${t.isExternal ? '外部权威站' : '端侧诊断指南'}</span>
                </div>
                <h3 class="tool-card-title"><a href="/tools/${esc(t.slug)}/">${esc(t.name)}</a></h3>
                <p class="tool-card-desc">${esc(t.tagline)}</p>
              </div>
              <div class="tool-card-actions">
                <a class="btn btn-sm btn-primary" href="/tools/${esc(t.slug)}/">查看详细教程</a>
                ${
                  t.isExternal
                    ? `<a class="btn btn-sm btn-outline" href="${esc(t.officialUrl)}" target="_blank" rel="noopener noreferrer">官方网站</a>`
                    : `<a class="btn btn-sm btn-outline" href="#budget-simulator">预算模拟</a>`
                }
              </div>
            </article>`
          )
          .join('')}
      </div>
    </section>`;
  }

  if (widgetName === 'ai-tools-hub') {
    return `<section class="section-block" id="ai-categories-nav">
      <div class="section-head">
        <h2>AI 工具八大分类导航专栏</h2>
        <span class="section-sub">8 AI CATEGORIES</span>
      </div>
      <p>覆盖 AI对话助手、AI编程工具、AI搜索与研究、AI办公效率、AI图片生成、AI视频生成、AI知识管理与 AI自动化工具八大独立场景分类，点击即可浏览分类网络特征与归属工具列表。</p>
      <div class="category-pills">
        ${aiCategories
          .map((c) => `<a class="category-pill" href="/ai/category/${esc(c.slug)}/">${esc(c.name)}（${c.toolSlugs.length}款）</a>`)
          .join('')}
      </div>
      <div class="hub-grid">
        ${aiCategories
          .map(
            (c) => `<a class="hub-card" href="/ai/category/${esc(c.slug)}/">
              <strong>${esc(c.name)}</strong>
              <span>${esc(c.tagline)}</span>
            </a>`
          )
          .join('')}
      </div>
    </section>
    <section class="section-block" id="ai-tools-directory">
      <div class="section-head">
        <h2>12款主流 AI 工具独立深度攻略（均达 1500+ 汉字）</h2>
        <span class="section-sub">12 IN-DEPTH AI GUIDES</span>
      </div>
      <p>每篇指南均涵盖工具定位、主要场景、账户设置、界面与实操步骤、免费与付费层级界限、跨系统兼容性、常见连接排障与同类竞品横向对比。</p>
      <div class="tool-card-grid">
        ${aiTools
          .map(
            (a, idx) => `<article class="tool-card${idx % 2 === 1 ? ' is-mist' : ''}">
              <div>
                <div class="tool-card-meta">
                  <span class="badge-chip is-iplc">${esc(a.categoryName)}</span>
                </div>
                <h3 class="tool-card-title"><a href="/ai/${esc(a.slug)}/">${esc(a.name)}</a></h3>
                <p class="tool-card-desc">${esc(a.tagline)}</p>
              </div>
              <div class="tool-card-actions">
                <a class="btn btn-sm btn-primary" href="/ai/${esc(a.slug)}/">阅读深度教程</a>
                <a class="btn btn-sm btn-outline" href="${esc(a.officialUrl)}" target="_blank" rel="noopener noreferrer">官方平台</a>
              </div>
            </article>`
          )
          .join('')}
      </div>
    </section>
    <section class="section-block is-mist" id="ai-category-network-matrix">
      <div class="section-head">
        <h2>八大 AI 分类对跨境线路核心要求对照表</h2>
        <span class="section-sub">CONNECTIVITY MATRIX // 8 CATEGORIES</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>AI 场景分类</th><th>代表工具</th><th>对线路最敏感因素</th><th>客户端关键调优动作</th></tr>
          </thead>
          <tbody>
            <tr><td><a href="/ai/category/chat/">AI对话助手</a></td><td>ChatGPT / Claude / Gemini</td><td>出口地区合规清单、IP 纯净度、IPv6 一致性</td><td>手动锁区禁用自动测速跳组，核验 Scamalytics 与防泄漏</td></tr>
            <tr><td><a href="/ai/category/coding/">AI编程工具</a></td><td>Cursor / GitHub Copilot</td><td>低延迟抖动与桌面 IDE 进程代理透传</td><td>开启客户端 TUN 模式（Cursor 必要时勾选禁用 HTTP/2）</td></tr>
            <tr><td><a href="/ai/category/research/">AI搜索与研究</a></td><td>Perplexity / NotebookLM</td><td>Cloudflare WAF 声誉、大文件上行与引文分流</td><td>更新最新全网规则集，排查 IPv6 并保证上传子域完整分流</td></tr>
            <tr><td><a href="/ai/category/office/">AI办公效率</a></td><td>Notion AI / Gemini</td><td>后台协同长连接保活与多媒体附件 CDN 覆盖</td><td>休眠唤醒刷新节点，确认云存储附件域走统一代理组</td></tr>
            <tr><td><a href="/ai/category/creative/">AI图片生成</a></td><td>Midjourney</td><td>媒体 CDN 完整代理与四宫格预览并发吞吐</td><td>检查图片 CDN 域分流防止裂图，Discord 端配合 TUN 模式</td></tr>
            <tr><td><a href="/ai/category/video/">AI视频生成</a></td><td>Runway</td><td>高单线程上行/下行吞吐及 1x 倍率充裕流量包</td><td>精选低晚高峰丢包专线，核实机场基础套餐 GB 上限</td></tr>
            <tr><td><a href="/ai/category/knowledge/">AI知识管理</a></td><td>Obsidian AI / NotebookLM</td><td>桌面 Electron 插件 HTTPS 代理穿透与密钥隔离</td><td>桌面端开启 TUN 模式使插件直通外部 API，严防仓库泄密</td></tr>
            <tr><td><a href="/ai/category/automation/">AI自动化工具</a></td><td>Zapier</td><td>多 SaaS 跨域 OAuth2 授权跳转与终端测试发包</td><td>授权时不切线、放行授权 Cookie，命令行调试指定代理端口</td></tr>
          </tbody>
        </table>
      </div>
    </section>`;
  }

  if (widgetName === 'clients-hub') {
    return `<section class="section-block" id="clients-six-os-grid">
      <div class="section-head">
        <h2>六大操作系统独立客户端完整手册</h2>
        <span class="section-sub">6 OS TUTORIALS // ALL VLESS READY</span>
      </div>
      <p>点击进入对应操作系统的专属教程页（每篇均包含官方校验安装、系统权限授予、订阅导入、VLESS 核查、DNS/TUN 设置、真实错码表与安全卸载等全部 16 项完整实操规范）：</p>
      <div class="hub-grid">
        ${clientManuals
          .map(
            (m) => `<a class="hub-card" href="${esc(m.path)}">
              <strong>${esc(m.title)}</strong>
              <span>${esc(m.lead.slice(0, 62))}…</span>
            </a>`
          )
          .join('')}
      </div>
    </section>
    <section class="section-block" id="clients-platform-matrix">
      <div class="section-head">
        <h2>全平台推荐客户端内核与系统接管机制总览表</h2>
        <span class="section-sub">KERNEL &amp; TUN ARCHITECTURE</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>操作系统</th><th>主力推荐现代客户端</th><th>底层接管与权限机制</th><th>系统专属核心避坑重点</th></tr>
          </thead>
          <tbody>
            <tr><td><a href="/clients/windows/">Windows</a></td><td>Clash Verge Rev / v2rayN</td><td>Service Mode 服务驱动 Wintun 虚拟网卡</td><td>清理强退后的系统代理残留；开启 TUN 解决 UWP 与 WSL2 超时</td></tr>
            <tr><td><a href="/clients/macos/">macOS</a></td><td>Clash Verge Rev / Stash / Surge</td><td>Gatekeeper + Helper / System Extension</td><td>区分 aarch64 与 x64；保留 <code>*.local</code> 放行保护 AirDrop 隔空投送</td></tr>
            <tr><td><a href="/clients/linux/">Linux</a></td><td>sing-box / mihomo / Clash Verge Rev</td><td><code>setcap cap_net_admin</code> + systemd / nftables</td><td>化解 <code>systemd-resolved</code> 53 端口冲突与 Docker/apt 分流隔离</td></tr>
            <tr><td><a href="/clients/android/">Android</a></td><td>FlClash / CMFA / v2rayNG</td><td>Android 原生 <code>VpnService</code> + 分应用代理</td><td>关闭系统「私人 DNS」，在国产 ROM 锁定后台与电池无限制</td></tr>
            <tr><td><a href="/clients/ios/">iOS</a></td><td>Shadowrocket / Stash / Quantumult X</td><td><code>NEPacketTunnelProvider</code> 约 50MB 扩展内存墙</td><td>切勿在主设置登录共享 iCloud；精简规则防闪断并配按需连接</td></tr>
            <tr><td><a href="/clients/ipados/">iPadOS</a></td><td>Stash / Shadowrocket / Loon</td><td>大屏横屏多任务网络扩展 + iCloud 规则同步</td><td>台前调度多窗口并发兼顾轻量化规则，保护无线随航发现域</td></tr>
          </tbody>
        </table>
      </div>
    </section>
    <section class="section-block is-mist" id="clients-fault-shortcuts">
      <div class="section-head">
        <h2>购后配置验收、防泄漏检查与多系统排障快捷通道</h2>
        <span class="section-sub">POST-SETUP VERIFICATION</span>
      </div>
      <div class="portal-links-row">
        <a class="btn btn-sm btn-primary" href="/knowledge/troubleshooting/">五步网络故障排查决策树</a>
        <a class="btn btn-sm btn-dark" href="/tools/dnsleaktest/">DNSLeakTest 防泄漏检测</a>
        <a class="btn btn-sm btn-outline" href="/tools/browserleaks/">BrowserLeaks WebRTC 自检</a>
        <a class="btn btn-sm btn-outline" href="/tools/fault-diagnosis/">命令行 curl 隧道诊断</a>
        <a class="btn btn-sm btn-outline" href="/brands/">回到 23 家机场品牌档案</a>
      </div>
    </section>`;
  }

  if (widgetName === 'articles-index') {
    return `<section class="section-block" id="all-20-dossiers">
      <div class="section-head">
        <h2>全部 20 篇核心研究问题档案（D-01 至 D-20）</h2>
        <span class="section-sub">20 CORE DOSSIERS</span>
      </div>
      <div class="dossiers-grid">
        ${dossiers
          .map(
            (d) => `<article class="dossier-card">
              <div>
                <div class="dossier-meta"><span>${esc(d.id)} · ${esc(d.category)}</span><span>${esc(d.readTime)}</span></div>
                <h3 class="dossier-title"><a href="/dossier/${esc(d.slug)}/">${esc(d.title)}</a></h3>
              </div>
              <p class="dossier-summary">${esc(d.summary)}</p>
            </article>`
          )
          .join('')}
      </div>
    </section>
    <section class="section-block is-mist" id="budget-and-tech-index">
      <div class="section-head">
        <h2>低价专题（8篇）与专线技术专题（11篇）索引</h2>
        <span class="section-sub">BUDGET &amp; SIGNAL TECH</span>
      </div>
      <div class="dossiers-grid">
        ${budgetArticles
          .map(
            (b) => `<article class="dossier-card">
              <div>
                <div class="dossier-meta"><span>${esc(b.id)} · ${esc(b.category)}</span><span>${esc(b.readTime)}</span></div>
                <h3 class="dossier-title"><a href="/budget/${esc(b.slug)}/">${esc(b.title)}</a></h3>
              </div>
              <p class="dossier-summary">${esc(b.summary)}</p>
            </article>`
          )
          .join('')}
        ${techArticles
          .map(
            (t) => `<article class="dossier-card">
              <div>
                <div class="dossier-meta"><span>${esc(t.id)} · ${esc(t.category)}</span><span>${esc(t.readTime)}</span></div>
                <h3 class="dossier-title"><a href="/tech/${esc(t.slug)}/">${esc(t.title)}</a></h3>
              </div>
              <p class="dossier-summary">${esc(t.summary)}</p>
            </article>`
          )
          .join('')}
      </div>
    </section>`;
  }

  if (widgetName === 'iepl-iplc-compare') {
    const ieplList = services.filter((s) => s.line_category === 'iepl');
    const iplcList = services.filter((s) => s.line_category === 'iplc');
    const unknownList = services.filter((s) => s.line_category === 'unknown');
    return `<section class="section-block" id="iepl-iplc-live-matrix">
      <div class="section-head">
        <h2>全库23家传输线路实时对照分布（IEPL ${ieplList.length}家 / IPLC ${iplcList.length}家 / 未提供 ${unknownList.length}家）</h2>
        <span class="section-sub">TRANSPORT INVENTORY</span>
      </div>
      <div class="portal-split-grid">
        <div class="portal-pane">
          <h3>IEPL / IEPL+内网专线阵营（${ieplList.length} 家）</h3>
          <p>分布于 8元至 25元/月区间，通过二层以太网复用机制兼顾抗晚高峰拥塞与入门灵活性：</p>
          <ul class="mini-article-list">
            ${ieplList.map((s) => `<li><a href="/brands/${esc(s.id)}/">${esc(s.name)}</a>（${esc(s.starting_price)} · ${esc(s.line_type)}${s.coupon ? ` · 码 ${esc(s.coupon)}` : ''}）</li>`).join('')}
          </ul>
        </div>
        <div class="portal-pane">
          <h3>IPLC 国际私用出租电路阵营（${iplcList.length} 家）</h3>
          <p>分布于 15元至 30元/月区间，点对点电路路由跳变极小、长期微抖动控制稳定：</p>
          <ul class="mini-article-list">
            ${iplcList.map((s) => `<li><a href="/brands/${esc(s.id)}/">${esc(s.name)}</a>（${esc(s.starting_price)} · ${esc(s.line_type)}${s.coupon ? ` · 码 ${esc(s.coupon)}` : ''}）</li>`).join('')}
          </ul>
          ${unknownList.length > 0 ? `<p style="margin-top:10px;">另：${unknownList.map((u) => `<a href="/brands/${esc(u.id)}/">${esc(u.name)}</a>（${esc(u.starting_price)} · 线路未提供）`).join('、')}，建议进官网核实。</p>` : ''}
        </div>
      </div>
    </section>`;
  }

  if (
    widgetName === 'budget-free-links' ||
    widgetName === 'budget-one-yuan-links' ||
    widgetName === 'budget-one-cent-links' ||
    widgetName === 'budget-cheap-links'
  ) {
    const prefixMap = {
      'budget-free-links': 'free-airport',
      'budget-one-yuan-links': 'one-yuan',
      'budget-one-cent-links': 'one-cent',
      'budget-cheap-links': 'cheap-airport'
    };
    const matchedBudget = budgetArticles.filter((b) => b.slug.startsWith(prefixMap[widgetName]));
    const entryBrands = widgetName === 'budget-cheap-links' ? services.filter((s) => s.starting_price_num <= 10) : [];
    return `<section class="section-block" id="pillar-budget-articles">
      <div class="section-head">
        <h2>本专题配套独立深度文章（${matchedBudget.length} 篇）</h2>
        <span class="section-sub">RELATED STUDIES</span>
      </div>
      <div class="dossiers-grid">
        ${matchedBudget
          .map(
            (b) => `<article class="dossier-card">
              <div>
                <div class="dossier-meta"><span>${esc(b.id)} · ${esc(b.category)}</span><span>${esc(b.readTime)}</span></div>
                <h3 class="dossier-title"><a href="/budget/${esc(b.slug)}/">${esc(b.title)}</a></h3>
              </div>
              <p class="dossier-summary">${esc(b.summary)}</p>
            </article>`
          )
          .join('')}
      </div>
    </section>
    ${
      entryBrands.length > 0
        ? `<section class="section-block" id="pillar-entry-brands">
            <div class="section-head">
              <h2>8元/月 入门观察梯队服务商对照（${entryBrands.length} 家）</h2>
              <span class="section-sub">ENTRY OBSERVATION TIER</span>
            </div>
            <div class="brands-grid">
              ${entryBrands.map((s, idx) => renderBrandCard(s, idx)).join('')}
            </div>
          </section>`
        : ''
    }`;
  }

  return '';
}

function buildRightRail({
  site,
  services,
  tocItems = [],
  relatedDossiers = [],
  relatedTopics = [],
  osRelatedLinks = null,
  tutorialSidebar = null,
  featuredPeers = []
}) {
  const blocks = [];

  if (tocItems.length > 0) {
    blocks.push(`<section class="rail-card">
      <h2 class="rail-title">本页章节目录</h2>
      <ul class="toc-list">
        ${tocItems.map((t) => `<li><a class="toc-link" href="#${esc(t.id)}">${esc(t.label)}</a></li>`).join('')}
      </ul>
    </section>`);
  }

  if (tutorialSidebar) {
    const groups = [
      { key: 'systemTutorials', title: '当前系统相关教程', sand: true },
      { key: 'recommendedClients', title: '本系统推荐客户端', sand: false },
      { key: 'configGuides', title: '关键配置与协议说明', sand: false },
      { key: 'commonFaults', title: '常见故障与错码速查', sand: true },
      { key: 'relatedArticles', title: '关联深度研究文章', sand: false },
      { key: 'relatedTech', title: '关联网络技术专题', sand: false }
    ];
    for (const g of groups) {
      const list = tutorialSidebar[g.key] || [];
      if (list.length === 0) continue;
      blocks.push(`<section class="rail-card${g.sand ? ' is-sand' : ''}">
        <h2 class="rail-title">${esc(g.title)}</h2>
        <ul class="rail-links">
          ${list
            .map((item) => `<li class="rail-link-item"><a href="${esc(item.path)}">${esc(item.title)}</a><span>${esc(item.desc)}</span></li>`)
            .join('')}
        </ul>
      </section>`);
    }
  }

  if (osRelatedLinks && osRelatedLinks.length > 0) {
    blocks.push(`<section class="rail-card is-sand">
      <h2 class="rail-title">本系统关联专题与真实文章</h2>
      <ul class="rail-links">
        ${osRelatedLinks
          .map((c) => `<li class="rail-link-item"><a href="${esc(c.path)}">${esc(c.title)}</a><span>${esc(c.desc)}</span></li>`)
          .join('')}
      </ul>
    </section>`);
  }

  if (relatedDossiers.length > 0) {
    blocks.push(`<section class="rail-card">
      <h2 class="rail-title">关联深度研究档案</h2>
      <ul class="rail-links">
        ${relatedDossiers
          .map((d) => {
            const href = d.href || `/dossier/${d.slug}/`;
            return `<li class="rail-link-item"><a href="${esc(href)}">${esc(d.id ? `${d.id} · ` : '')}${esc(d.title)}</a><span>${esc(d.category)}${d.readTime ? ` · ${esc(d.readTime)}` : ''}</span></li>`;
          })
          .join('')}
      </ul>
    </section>`);
  }

  if (relatedTopics.length > 0) {
    blocks.push(`<section class="rail-card">
      <h2 class="rail-title">相关频道与专题</h2>
      <ul class="rail-links">
        ${relatedTopics
          .map((t) => `<li class="rail-link-item"><a href="${esc(t.path)}">${esc(t.title)}</a><span>${esc(t.desc)}</span></li>`)
          .join('')}
      </ul>
    </section>`);
  }

  const peersToShow = featuredPeers.length > 0 ? featuredPeers : services.slice(0, 5);
  blocks.push(`<section class="rail-card is-sand">
    <h2 class="rail-title">建档品牌直达速览</h2>
    ${peersToShow
      .map(
        (s) => `<div class="rail-brand-row">
          <div class="rail-brand-info">
            <strong><a href="/brands/${esc(s.id)}/">${esc(s.name)}</a></strong>
            <span>${esc(s.starting_price)} · ${esc(s.line_type)}</span>
          </div>
          <a class="btn btn-sm btn-primary" href="/go/${esc(s.id)}">查看套餐</a>
        </div>`
      )
      .join('')}
  </section>`);

  blocks.push(`<section class="rail-card">
    <h2 class="rail-title">编辑准则与披露</h2>
    <p style="font-size:12px;color:var(--ink-secondary);margin:0;">${esc(site.disclosure)}</p>
  </section>`);

  return blocks.join('');
}

async function copyDir(src, dest, { skipNames = [] } = {}) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    if (skipNames.includes(entry.name) || (skipNames.includes('*.md') && entry.name.endsWith('.md'))) {
      continue;
    }
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath, { skipNames });
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

async function writeRouteHtml(routePath, html) {
  const rel = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const targetDir = rel ? path.join(DIST, rel) : DIST;
  await fs.mkdir(targetDir, { recursive: true });
  await fs.writeFile(path.join(targetDir, 'index.html'), html, 'utf8');
}

async function main() {
  const site = JSON.parse(await fs.readFile(path.join(ROOT, 'src', 'data', 'site.json'), 'utf8'));
  const navigation = JSON.parse(await fs.readFile(path.join(ROOT, 'src', 'data', 'navigation.json'), 'utf8'));
  const rawServices = JSON.parse(await fs.readFile(path.join(ROOT, 'src', 'data', 'services.json'), 'utf8'));
  const services = rawServices.map(sanitizeService);
  const shandianshu = services.find((s) => s.id === 'shandianshu');

  const dossiers = [...DOSSIERS_PART_1, ...DOSSIERS_PART_2];
  const dossierMap = new Map(dossiers.map((d) => [d.slug, d]));

  const brandReviewsMap = {
    ...BRAND_REVIEWS_01_06,
    ...BRAND_REVIEWS_07_12,
    ...BRAND_REVIEWS_13_18,
    ...BRAND_REVIEWS_19_23
  };

  const budgetArticles = BUDGET_ARTICLES;
  const budgetMap = new Map(budgetArticles.map((b) => [b.slug, b]));

  const techArticles = [...TECH_01_06, ...TECH_07_11];
  const techMap = new Map(techArticles.map((t) => [t.slug, t]));

  const tools = [...TOOLS_01_06, ...TOOLS_07_11];
  const aiCategories = AI_CATEGORIES;
  const aiTools = [...AI_TOOLS_01_05, ...AI_TOOLS_06_09, ...AI_TOOLS_10_12];
  const aiToolMap = new Map(aiTools.map((a) => [a.slug, a]));

  const widgetCtx = { services, dossiers, budgetArticles, techArticles, tools, aiCategories, aiTools, clientManuals: CLIENT_MANUALS };

  await fs.rm(DIST, { recursive: true, force: true });
  await fs.mkdir(DIST, { recursive: true });
  await copyDir(ASSETS_SRC, ASSETS_DIST);

  try {
    const stat = await fs.stat(VERIFICATION_SRC);
    if (stat.isDirectory()) {
      await copyDir(VERIFICATION_SRC, DIST, { skipNames: ['.gitkeep', '*.md'] });
    }
  } catch {
    // 无额外验证文件时跳过
  }

  const canonicalUrls = [];

  // 1. 首页 /（20 模块机场研究与推荐内容门户）
  {
    const ieplCount = services.filter((s) => s.line_category === 'iepl').length;
    const iplcCount = services.filter((s) => s.line_category === 'iplc').length;
    const couponCount = services.filter((s) => Boolean(s.coupon)).length;
    const pillarTopics = [...PILLAR_TOPICS_01_04, ...PILLAR_TOPICS_05_08, ...PILLAR_TOPICS_09_12];

    const homeFaqs = [
      {
        q: '第一次访问机场情报观察站，应该按什么顺序挑选适合自己的机场服务？',
        a: '建议遵循“三步缩圈法”：先阅读机场推荐指南与机场价格对比确定月度预算档位（轻度检索或备用选 8元 IEPL 观察带，高频开发与远程运维侧重 15–30元 IPLC 专线）；随后点进对应品牌详情页核查未验证边界并通过官方购买按钮前往官网核实基础流量与倍率；最后严格坚持单月付费并用本地宽带与 5G 热点各验证三天晚高峰表现。'
      },
      {
        q: '为什么 2027 机场推荐专题里没有列出所谓“2027 年全网实测速度排名”？',
        a: '因为尚未进入的未来年份并不存在真实发生的实测跑分。观察站坚持把截至 2026-12-18 的当前可核实价格与线路数据、过去几年协议向 VLESS/Reality 收敛的历史规律、以及面向 2027 年的动态评估方法严格分开，不把营销预测伪装成实测结果。'
      },
      {
        q: '全库 23 家服务商排行榜顺序是如何排定的，有没有经过全国跑分测试？',
        a: '排行榜依据受控数据源 services.json 中的编辑档案序位稳定展示（第 1 名闪电鼠至第 23 名云图），同时披露商业合作推介属性，并非基于全国全网跑分生成的客观排行榜。所有节点数量、实时速率、倍率与退款条款均标注未验证或待核实。'
      },
      {
        q: '免费机场、一元机场与一分机场专题为什么都提醒尽量不要当作长期主力？',
        a: '跨境专线与海外独立机房均存在刚性带宽成本。公开免费梯子极易因滥用导致 IP 污染与隐私暴露；一元或一分促销多属限制新客首次激活的短周期防刷体验，用完次月常恢复高价或设严格并发限制。长期日常用网推荐对比 8–30元透明月付档位。'
      },
      {
        q: '全站 23 家机场都支持 VLESS 协议后，Windows、macOS 和手机端用什么软件最省心？',
        a: '电脑端推荐基于 Mihomo 内核的 Clash Verge Rev 或支持多核心的最新版 v2rayN、sing-box；Android 端可用 Clash Meta for Android 或 FlClash；iOS 与 iPadOS 可用 Shadowrocket 或 Stash。请务必弃用早已停更的原版 Clash，并从六端手册对照配置规则分流与 DNS 防泄漏。'
      }
    ];

    const clientHubs = CLIENT_MANUALS.map((m) => ({
      title: m.title,
      path: m.path,
      desc: m.lead.slice(0, 42) + '…'
    }));

    const extNetworkTools = tools.slice(0, 7);
    const labDiagnosticTools = tools.slice(7);

    const mainHtml = `
      <section class="hero-grid" id="observatory-briefing">
        <div>
          <span class="hero-kicker">OBSERVATORY BRIEFING // ${esc(site.updatedAt)}</span>
          <h1 class="hero-title">${esc(site.brandZh)} — 机场推荐、23家品牌档案与跨境技术观察门户</h1>
          <p class="hero-sub">${esc(site.tagline)}。全站由统一受控数据层驱动，覆盖8元至30元起步价、IEPL/IPLC专线与全库100% VLESS支持，坚持明确区分已核实资料与待核实边界。</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/airport-recommendation/">机场推荐主专题</a>
            <a class="btn btn-dark" href="/2027-airport-recommendation/">2027机场推荐指南</a>
            <a class="btn btn-outline" href="/airport-ranking/">机场排行榜</a>
            <a class="btn btn-outline" href="/airport-price-comparison/">机场价格对比</a>
          </div>
        </div>
        <div class="telemetry-panel">
          <div class="telemetry-head">
            <span>ARCHIVE TELEMETRY</span>
            <span>JICHANGQINGBAO.CLICK</span>
          </div>
          <div class="telemetry-metrics">
            <div class="telemetry-stat">
              <span class="telemetry-num">${services.length} 家</span>
              <span class="telemetry-label">统一建档机场大全</span>
            </div>
            <div class="telemetry-stat">
              <span class="telemetry-num">8 – 30元</span>
              <span class="telemetry-label">月起步价格区间</span>
            </div>
            <div class="telemetry-stat">
              <span class="telemetry-num">${ieplCount} / ${iplcCount}</span>
              <span class="telemetry-label">IEPL / IPLC 标注数</span>
            </div>
            <div class="telemetry-stat">
              <span class="telemetry-num">${couponCount} / 20</span>
              <span class="telemetry-label">核验优惠码 / 核心研报</span>
            </div>
          </div>
          <p class="telemetry-note">全库 100% 支持 VLESS；节点总数、速率与退款规则均如实标注未验证/待核实。</p>
        </div>
      </section>

      <section class="section-block" id="home-recommendation">
        <div class="section-head">
          <h2>机场推荐指南：靠谱机场与稳定机场的核心选型体系</h2>
          <span class="section-sub">PILLAR 01 // RECOMMENDATION</span>
        </div>
        <p>挑选靠谱机场、稳定机场与好用的机场代理，不能靠孤立的测速截图做判断，而应围绕「起步价门槛、底层传输电路（IEPL / IPLC）、VLESS 协议兼容性、优惠码真实性、未验证边界披露」五个可核查维度交叉对比。在全库 23 家服务商中，入门观察带（8元/月）共 6 家均配备 IEPL 专线及公开优惠码，适合新手月付试错与冷备份；15–30元/月梯队则集中了 11 家 IPLC 专线与高阶 IEPL 服务，满足长期远程开发与高交互工作流。</p>
        <div class="portal-split-grid">
          <div class="portal-pane">
            <h3>五维筛选标准与重点观察样本</h3>
            <p>其中 <a href="/brands/shandianshu/">闪电鼠</a>（8元/月起步 · IEPL+内网专线 · VLESS · 公开优惠码 <code>sd88</code>）为本站重点合作观察样本，其余 22 家品牌（如大佬云、环球梯、极连云、隐形人等）亦采用完全统一的数据结构平行建档。</p>
            <div class="portal-links-row">
              <a class="btn btn-sm btn-primary" href="/airport-recommendation/">进入机场推荐主专题</a>
              <a class="btn btn-sm btn-outline" href="/recommendations/">场景推荐矩阵</a>
              <a class="btn btn-sm btn-outline" href="/scenarios/">分场景选型指南</a>
            </div>
          </div>
          <div class="portal-pane">
            <h3>关联推荐知识与延伸档案</h3>
            <ul class="mini-article-list">
              <li><a href="/dossier/23-brands-price-line-landscape/">D-01 · 23家服务商8元至30元价格带与线路分层图谱</a></li>
              <li><a href="/dossier/entry-tier-8-yuan-plans-risk-boundary/">D-06 · 8元起步档试用价值、流量倍率与风险边界</a></li>
              <li><a href="/dossier/coupon-verification-and-unverified-claims/">D-20 · 16家机场优惠码核验与购前评估核查清单</a></li>
              <li><a href="/evaluation-standards/">观察站评测标准：五维观察指标与无跑分编造准则</a></li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section-block is-mist" id="home-2027-recommendation">
        <div class="section-head">
          <h2>2027机场推荐专题：面向跨年度的套餐价格与线路评估模型</h2>
          <span class="section-sub">PILLAR 02 // 2027 OUTLOOK</span>
        </div>
        <div class="portal-split-grid">
          <div class="portal-pane">
            <h3>严分三层事实边界，拒绝虚构“未来实测榜”</h3>
            <p>针对“2027机场推荐”“2027机场排行”与“2027机场评测”的前瞻需求，观察站明确划分三类事实：当前可核实资料（2026-12-18 校订的 23 家起步价与 VLESS 生态）、历史技术演变资料（旧版 Clash 淘汰、Mihomo/sing-box 与 Reality 普及），以及 2027 年动态选型关注指标（AI IP 纯净度审查、双栈 IPv6 治理与低成本双订阅冷备份）。</p>
            <div class="portal-links-row">
              <a class="btn btn-sm btn-dark" href="/2027-airport-recommendation/">阅读 2027 机场推荐完整专题</a>
              <a class="btn btn-sm btn-outline" href="/plans/">月付/季付/年付周期分析</a>
            </div>
          </div>
          <div class="portal-pane">
            <h3>2027 长期选型必查要点</h3>
            <ul>
              <li>重点核对本地宽带与 5G 热点晚高峰连续丢包，而非单次瞬间测速数字。</li>
              <li>区分统计复用的 IEPL 与点对点刚性 IPLC 成本定位，匹配自身开发或检索负载。</li>
              <li>认清低价促销的首购折扣与续费转正门槛，首单坚持单月付费验证再延展周期。</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section-block" id="home-ranking-comparison">
        <div class="section-head">
          <h2>机场排行榜与 23 家品牌综合比较（透明维度对照）</h2>
          <span class="section-sub">PILLAR 03 // RANKING LEDGER</span>
        </div>
        <p>观察站机场排行榜直接读取自受控文件 <code>services.json</code>（校订日期：<code>${esc(site.updatedAt)}</code>），明确披露部分入口含有商业合作推介参数。下表展示入门、中阶与专线高阶各梯度代表品牌的关键参数，完整 23 家全量序位对照表请前往独立排行榜专页。</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>档案序位</th><th>服务商名称</th><th>月起步价</th><th>线路架构标注</th><th>协议</th><th>公开优惠码</th><th>品牌档案 / 官网直达</th></tr>
            </thead>
            <tbody>
              ${services
                .slice(0, 10)
                .map(
                  (s) => `<tr>
                    <td><code>${esc(s.code_tag)}</code></td>
                    <td><a href="/brands/${esc(s.id)}/"><strong>${esc(s.name)}</strong></a>${s.is_featured ? ' <span class="badge-chip is-featured">重点观察</span>' : ''}</td>
                    <td><strong>${esc(s.starting_price)}</strong></td>
                    <td>${esc(s.line_type)}</td>
                    <td>${esc(s.protocol)}</td>
                    <td>${s.coupon ? `<code>${esc(s.coupon)}</code>` : esc(s.coupon_note || '未提供')}</td>
                    <td><a href="/brands/${esc(s.id)}/">详情</a> · <a href="/go/${esc(s.id)}">查看套餐</a></td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
        <div class="portal-links-row">
          <a class="btn btn-sm btn-primary" href="/airport-ranking/">查看完整 23 家机场排行榜</a>
          <a class="btn btn-sm btn-outline" href="/rankings/">透明维度对照说明</a>
          <a class="btn btn-sm btn-outline" href="/commercial-disclosure/">商业合作披露声明</a>
        </div>
      </section>

      <section class="section-block" id="brands-archive-matrix" data-brand-filter-root>
        <div class="section-head">
          <h2>23家建档机场服务商全库展示与筛选</h2>
          <span class="section-sub">UNIFIED DATA LAYER // 1–23</span>
        </div>
        ${renderBrandFilterToolbar(services)}
        <div class="brands-grid">
          ${services.map((s, idx) => renderBrandCard(s, idx)).join('')}
        </div>
        <div class="empty-state" data-filter-empty hidden>暂无符合条件的服务商，请尝试放宽过滤条件。</div>
      </section>

      <section class="section-block" id="home-pricing-analysis">
        <div class="section-head">
          <h2>机场价格对比与套餐分析：8元至30元三档成本结构</h2>
          <span class="section-sub">PILLAR 05 // PRICING MATRIX</span>
        </div>
        <p>全库 23 家品牌实际分布于 8 个月付起步价位（8元、15元、18元、20元、22元、24元、25元、30元），整体中位数落在 <strong>20元/月</strong>。判断性价比机场与机场套餐推荐，除比较起步门槛外，仍须前往品牌官网核查基础包内含 GB 总额、节点扣费倍率与设备并发限制。</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>价格梯队</th><th>服务商数量</th><th>线路结构构成</th><th>优惠码覆盖与代表品牌</th></tr>
            </thead>
            <tbody>
              <tr><td>8 元/月（入门观察带）</td><td>6 家</td><td>4 家 IEPL + 2 家 IEPL/内网专线</td><td>全部提供代码（闪电鼠 <code>sd88</code>、大佬云 <code>dly88</code>、环球梯 <code>hq66</code> 等）</td></tr>
              <tr><td>15–18 元/月（中阶均衡带）</td><td>4 家</td><td>2 家 IEPL + 2 家 IPLC专线</td><td>2 家有码（速界 <code>sujie80</code>、极连云 <code>jly888</code>），2 家未提供</td></tr>
              <tr><td>20–30 元/月（专线高阶带）</td><td>13 家</td><td>9 家 IPLC专线 + 3 家 IEPL + 1 家未提供</td><td>8 家有码（隐形人 <code>yxr888</code>、浪网 <code>lw888</code>、边缘节点 <code>xk808</code> 等）</td></tr>
            </tbody>
          </table>
        </div>
        <div class="portal-links-row">
          <a class="btn btn-sm btn-primary" href="/airport-price-comparison/">进入机场价格对比专题</a>
          <a class="btn btn-sm btn-outline" href="/pricing/">价格分布统计图</a>
          <a class="btn btn-sm btn-outline" href="/plans/">套餐周期风险模型</a>
          <a class="btn btn-sm btn-outline" href="/coupons/">16家优惠码核对整理</a>
        </div>
      </section>

      <section class="section-block" id="home-brand-reviews">
        <div class="section-head">
          <h2>机场评测大全与热门品牌深度档案</h2>
          <span class="section-sub">PILLAR 04 // BRAND REVIEWS</span>
        </div>
        <p>每家建档品牌均具备独立评测详情页，完整覆盖 14 项结构化核查条目、1500+ 汉字深度剖析、3–4 条常见问题及同档位横向差异；对未在本地实际抓包的节点数量、峰值速率、流媒体解锁与退款细节统一明确标注“未验证”或“待核实”。</p>
        <div class="portal-split-grid">
          <div class="portal-pane">
            <h3>入门与中阶梯队品牌评测入口（8–18元）</h3>
            <ul class="mini-article-list">
              ${services
                .slice(0, 6)
                .map(
                  (s) => `<li><a href="/brands/${esc(s.id)}/">${esc(s.name)}机场评测</a>（${esc(s.starting_price)} · ${esc(s.line_type)}${s.coupon ? ` · 优惠码 ${esc(s.coupon)}` : ''}）</li>`
                )
                .join('')}
            </ul>
          </div>
          <div class="portal-pane">
            <h3>专线与高阶梯队品牌评测代表（18–30元）</h3>
            <ul class="mini-article-list">
              ${services
                .slice(6, 12)
                .map(
                  (s) => `<li><a href="/brands/${esc(s.id)}/">${esc(s.name)}机场评测</a>（${esc(s.starting_price)} · ${esc(s.line_type)}${s.coupon ? ` · 优惠码 ${esc(s.coupon)}` : ''}）</li>`
                )
                .join('')}
            </ul>
          </div>
        </div>
        <div class="portal-links-row">
          <a class="btn btn-sm btn-primary" href="/airport-reviews/">打开23家机场评测大全</a>
          <a class="btn btn-sm btn-outline" href="/reviews/">透明度核查账本</a>
          <a class="btn btn-sm btn-outline" href="/brands/">23家品牌档案索引</a>
        </div>
      </section>

      <section class="section-block is-mist" id="home-budget-topics">
        <div class="section-head">
          <h2>免费机场、一元机场、一分机场与便宜机场专题</h2>
          <span class="section-sub">PILLARS 06–09 // BUDGET TIERS</span>
        </div>
        <p>面向“免费梯子”“一元体验”“一分促销”与“低价高性价比备用机场”四类高频搜索需求，观察站分别建立独立专题指南与 8 篇原始长文，从专线带宽成本与安全红线帮您拆穿营销套路。</p>
        <div class="budget-four-grid">
          <article class="budget-pillar-card" id="home-free-airport">
            <div>
              <h3><a href="/free-airport-guide/">免费机场专题指南（免费梯子限制与隐私）</a></h3>
              <p>跨境传输与机房 IP 存在刚性带宽成本。公开免费节点普遍存在高峰高丢包、极低限流以及闭源客户端隐私泄露隐患，仅建议用于沙箱非敏感临时测试，日常用网应转向透明月付入门档。</p>
              <ul class="mini-article-list">
                <li><a href="/budget/free-airport-limits-and-paid-gap/">B-01 · 免费机场的实际限制与付费代际差异</a></li>
                <li><a href="/budget/free-airport-security-privacy-and-selection/">B-02 · 免费节点安全隐私风险与合法适用场景</a></li>
              </ul>
            </div>
            <a class="btn btn-sm btn-outline" href="/free-airport-guide/">进入免费机场专题</a>
          </article>
          <article class="budget-pillar-card" id="home-one-yuan-airport">
            <div>
              <h3><a href="/one-yuan-airport/">一元机场专题指南（首购计费与续费成本）</a></h3>
              <p>1 元门槛常属于限制新客首次激活、按天清零的短周期防刷体验，且常附带钱包最低充值或次月大幅涨价条款，下单前须核实循环续费单价与全库正规 8 元入门档的长期总成本。</p>
              <ul class="mini-article-list">
                <li><a href="/budget/one-yuan-airport-billing-and-renewal-costs/">B-03 · 一元机场计费模式与首购续费成本陷阱</a></li>
                <li><a href="/budget/one-yuan-airport-traffic-limits-and-verification/">B-04 · 一元机场流量期限限制与真假服务核验清单</a></li>
              </ul>
            </div>
            <a class="btn btn-sm btn-outline" href="/one-yuan-airport/">进入一元机场专题</a>
          </article>
          <article class="budget-pillar-card" id="home-one-fen-airport">
            <div>
              <h3><a href="/one-fen-airport/">一分机场专题指南（超低价促销与自查）</a></h3>
              <p>0.01 元活动核心目的在于验证支付风控与筛选潜在复购用户，使用前必须逐项确认是否绑定自动续费代扣、是否限低速节点以及退订出口是否清晰。</p>
              <ul class="mini-article-list">
                <li><a href="/budget/one-cent-airport-promo-rules-and-renewal/">B-05 · 一分机场超低价促销规则与续费转正陷阱</a></li>
                <li><a href="/budget/one-cent-airport-authenticity-and-risk-check/">B-06 · 一分机场套餐真实性核验与风险自查清单</a></li>
              </ul>
            </div>
            <a class="btn btn-sm btn-outline" href="/one-fen-airport/">进入一分机场专题</a>
          </article>
          <article class="budget-pillar-card" id="home-cheap-airport">
            <div>
              <h3><a href="/cheap-airport/">便宜机场专题指南（8元 IEPL 专线与性价比）</a></h3>
              <p>全库 6 家 8 元起步品牌均标注 IEPL 或 IEPL+内网专线并附公开优惠码，依托二层以太网统计复用摊薄成本，适合作为轻度检索主力或主用订阅之外的高性价比冷备份方案。</p>
              <ul class="mini-article-list">
                <li><a href="/budget/cheap-airport-price-line-and-billing-cycles/">B-07 · 便宜机场价格与专线关系及付费周期解析</a></li>
                <li><a href="/budget/cheap-airport-target-users-and-value-rating/">B-08 · 便宜机场适用人群与综合性价比评估指南</a></li>
              </ul>
            </div>
            <a class="btn btn-sm btn-primary" href="/cheap-airport/">进入便宜机场专题</a>
          </article>
        </div>
      </section>

      <section class="section-block" id="home-buying-guide">
        <div class="section-head">
          <h2>机场选购指南：买前四项核查与购后验线全流程</h2>
          <span class="section-sub">PILLAR 10 // BUYING CHECKLIST</span>
        </div>
        <div class="portal-split-grid">
          <div class="portal-pane">
            <h3>下单前务必在官网核实的四项关键条款</h3>
            <ul>
              <li><strong>基础包流量与重置日</strong>：核对月度 GB 总额与按购买日抑或自然月 1 日重置。</li>
              <li><strong>节点扣费倍率</strong>：辨明热门地区是否存在 <code>1.5x</code> 或 <code>2x</code> 放大扣减规则。</li>
              <li><strong>设备与 IP 并发数</strong>：多终端共享使用前核查同时在线上限与封禁策略。</li>
              <li><strong>优惠码有效期与退款条款</strong>：分辨首单折扣与循环续费，拒绝未实测先长付年付。</li>
            </ul>
            <div class="portal-links-row">
              <a class="btn btn-sm btn-primary" href="/airport-buying-guide/">进入完整机场选购指南</a>
              <a class="btn btn-sm btn-outline" href="/buying-guide/">七项避坑清单</a>
            </div>
          </div>
          <div class="portal-pane">
            <h3>购后标准实测与服务端 302 安全直达</h3>
            <p>观察站所有品牌购买按钮经受控服务端 <code>/go/&lt;id&gt;</code> 返回 HTTP 302 直达官网并保留原始邀请代码，绝无弹窗干扰。购入单月套餐后，请于工作日 20:30–23:00 晚高峰利用客户端与检测工具核查连续可达率、出口归属及 DNS 安全性。</p>
            <ul class="mini-article-list">
              <li><a href="/knowledge/troubleshooting/">五步网络知识与故障排查决策树</a></li>
              <li><a href="/tech/network-stability-troubleshooting/">断流与间歇卡顿全端排查规范</a></li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section-block" id="home-iepl-iplc">
        <div class="section-head">
          <h2>IEPL 与 IPLC 专线技术知识：二层透传与点对点电路差异</h2>
          <span class="section-sub">PILLAR 11 // IEPL & IPLC ARCHITECTURE</span>
        </div>
        <p>跨境访问链路由「本地宽带第一跳、跨境专线通道、海外落地机房」三段构成。在全库 23 家服务商中，标注 IEPL 与标注 IPLC 的品牌各有 11 家（另有 1 家未提供线路标注），理解二者在电路共享模型与成本梯队上的工程差别，有助于避免盲目加价或错配场景。</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>线路类型</th><th>全库建档数量与典型价位</th><th>传输与调度机制</th><th>核心适用负载与判断要点</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>IEPL 专线</strong></td><td>11 家（8–25元/月为主）</td><td>基于运营商二层以太网与统计复用弹性调度，避开公网出口拥塞</td><td>日常网页检索、常规多设备月付主力及 8 元档低成本高可用备用</td></tr>
              <tr><td><strong>IPLC 专线</strong></td><td>11 家（9 家集中于 20–30元）</td><td>点对点刚性物理/逻辑租用通道，端到端路径固定且抖动收敛</td><td>远程 SSH 开发、大文件推拉与对晚高峰连续不丢包要求更高的工作流</td></tr>
              <tr><td><strong>共性边界</strong></td><td>仍受第一跳与落地 IP 影响</td><td>专线仅优化中间跨境段，不自动保证本地 Wi-Fi 或目标站纯净度</td><td>选型后仍需叠加出口 IP 纯净度与本地晚高峰压测联合判定</td></tr>
            </tbody>
          </table>
        </div>
        <div class="portal-links-row">
          <a class="btn btn-sm btn-primary" href="/iepl-iplc-guide/">进入 IEPL 与 IPLC 综合技术专题</a>
          <a class="btn btn-sm btn-outline" href="/tech/iepl/">T-01 · IEPL专线二层原理</a>
          <a class="btn btn-sm btn-outline" href="/tech/iplc/">T-02 · IPLC专线点对点电路</a>
          <a class="btn btn-sm btn-outline" href="/tech/iepl-vs-iplc/">T-03 · IEPL vs IPLC 选型对照</a>
        </div>
      </section>

      <section class="section-block is-mist" id="home-vless-reality">
        <div class="section-head">
          <h2>VLESS 与 Reality 技术知识：全库协议收敛与防泄漏基础</h2>
          <span class="section-sub">PROTOCOL STACK // VLESS & REALITY</span>
        </div>
        <p>观察站 23 家建档服务商已实现 100% 支持 <strong>VLESS</strong> 协议。相比早期带强时钟同步要求和冗余加密开销的协议，VLESS 将加密与鉴权职责分离并结合 XTLS Vision 流控；配合 <strong>Reality</strong> 直接借用真实外部 TLS 站点指纹与证书链，显著降低握手特征暴露，同时要求客户端正确配置 DNS 分流与 WebRTC 隔离。</p>
        <div class="portal-split-grid">
          <div class="portal-pane">
            <h3>VLESS 与 Reality 协议栈深解</h3>
            <ul class="mini-article-list">
              <li><a href="/tech/vless-reality/">VLESS 与 Reality 全端兼容专题汇总</a></li>
              <li><a href="/tech/vless-protocol/">T-04 · VLESS 无状态头部、时钟免疫与 Vision 流控</a></li>
              <li><a href="/tech/reality-protocol/">T-05 · Reality uTLS 指纹、Public Key 与 SNI 回落机制</a></li>
              <li><a href="/tech/vless-compatibility/">T-06 · Mihomo / sing-box / Xray 跨端订阅兼容核查</a></li>
            </ul>
          </div>
          <div class="portal-pane">
            <h3>DNS、WebRTC 与双栈防泄漏治理</h3>
            <ul class="mini-article-list">
              <li><a href="/tech/dns-diagnostics/">T-07 · Fake-IP 与 Redir-Host 解析防泄漏配置指南</a></li>
              <li><a href="/tech/webrtc-detection/">T-08 · 浏览器 WebRTC STUN 内网与真实 IP 防护</a></li>
              <li><a href="/tech/ipv4-vs-ipv6/">T-09 · 家庭双栈 IPv4/IPv6 与 Happy Eyeballs 治理</a></li>
              <li><a href="/tech/latency-packet-loss-routing/">T-10 · 端到端延迟、抖动、丢包与路由诊断方法</a></li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section-block" id="home-network-tools">
        <div class="section-head">
          <h2>网络工具入口：11 款跨境诊断、IP 纯净度与泄漏自测教程</h2>
          <span class="section-sub">NETWORK TOOLS // 11 GUIDES</span>
        </div>
        <p>科学核查一条节点是否匹配 AI 或流媒体业务，应遵循「出口归属与欺诈分 → BGP 路由回程 → DNS / WebRTC / IPv6 防泄漏 → 本地延迟与压测验证」四步闭环。以下 11 款工具均已在站内配备原理剖析、操作步骤、结果对照表与官方网址入口，点击直接阅读站内中文详细教程。</p>
        <div class="portal-split-grid">
          <div class="portal-pane">
            <h3>权威第三方 IP、路由与泄漏检测平台（7 款）</h3>
            <ul class="mini-article-list">
              ${extNetworkTools.map((t) => `<li><a href="/tools/${esc(t.slug)}/">${esc(t.name)} 详细教程</a> — ${esc(t.category)}</li>`).join('')}
            </ul>
          </div>
          <div class="portal-pane">
            <h3>观察站交互实验室工具与排障方法（4 款）</h3>
            <ul class="mini-article-list">
              ${labDiagnosticTools.map((t) => `<li><a href="/tools/${esc(t.slug)}/">${esc(t.name)} 详细教程</a> — ${esc(t.category)}</li>`).join('')}
            </ul>
            <div class="portal-links-row">
              <a class="btn btn-sm btn-dark" href="/lab/network-tools/">进入网络工具实验室（含成本换算器）</a>
            </div>
          </div>
        </div>
      </section>

      <section class="section-block is-mist" id="home-ai-tools">
        <div class="section-head">
          <h2>AI 工具导航入口：8 大分类与 12 款海外 AI 平台深度攻略</h2>
          <span class="section-sub">AI TOOLS OBSERVATORY // 8 CATEGORIES · 12 GUIDES</span>
        </div>
        <p>海外 AI 对话助手、编程 IDE、研究检索、协同办公、图像视频及自动化引擎对出口 IP 纯净度、SSE 流式稳定以及桌面 TUN 接管高度敏感。下方直达观察站 8 大 AI 分类专栏与全部 12 篇独立 1500+ 汉字配置指南。</p>
        <div class="portal-split-grid">
          <div class="portal-pane">
            <h3>12 款主流 AI 平台独立长文指南</h3>
            <ul class="mini-article-list">
              ${aiTools.map((a) => `<li><a href="/ai/${esc(a.slug)}/">${esc(a.name)} 深度教程</a> — ${esc(a.categoryName)}</li>`).join('')}
            </ul>
          </div>
          <div class="portal-pane">
            <h3>八大 AI 场景分类专栏与共性规则</h3>
            <ul class="mini-article-list">
              ${aiCategories.map((c) => `<li><a href="/ai/category/${esc(c.slug)}/">${esc(c.name)}专栏</a> — ${esc(c.tagline.slice(0, 32))}…</li>`).join('')}
            </ul>
            <p class="mt-2">通用防跳区原则：务必将 AI 域名走固定干净落地国家并关闭自动测速频繁切线，IDE 与知识库插件优先开启 TUN 模式。</p>
            <div class="portal-links-row">
              <a class="btn btn-sm btn-dark" href="/lab/ai-tools/">进入 AI 工具导航中心（8分类·12款）</a>
            </div>
          </div>
        </div>
      </section>

      <section class="section-block" id="clients-and-labs">
        <div class="section-head">
          <h2>一级客户端教程中心：全平台六端配置、权限与排障手册</h2>
          <span class="section-sub">WINDOWS / MACOS / LINUX / ANDROID / IOS / IPADOS</span>
        </div>
        <p>得益于全库 23 家机场统一支持 VLESS 协议，各操作系统均可直接选用现代开源或合规主流客户端：桌面端建议采用基于 Mihomo 内核的 Clash Verge Rev、支持多核的最新版 v2rayN 或 sing-box，移动端与平板对应采用 FlClash、Clash Meta for Android、Shadowrocket 或 Stash，请务必弃用早已停止维护的原版 Clash。下方六大独立教程页均具备各自系统专属的 16 项步骤与 6 维右侧关联导航。</p>
        <div class="hub-grid">
          ${clientHubs
            .map(
              (h) => `<a class="hub-card" href="${esc(h.path)}">
                <strong>${esc(h.title)}</strong>
                <span>${esc(h.desc)}</span>
              </a>`
            )
            .join('')}
        </div>
        <div class="portal-links-row">
          <a class="btn btn-sm btn-primary" href="/clients/">进入一级客户端教程中心（全平台总览与对比表）</a>
        </div>
      </section>

      <section class="section-block" id="core-20-questions">
        <div class="section-head">
          <h2>20 个核心研究问题与独立档案</h2>
          <span class="section-sub">20 ORIGINAL RESEARCH DOSSIERS</span>
        </div>
        <p>围绕机场质量判别、IEPL 与 IPLC 区分、8元至30元成本真相、VLESS/Reality 原理、订阅与 DNS 防泄漏排查及跨端选型，以下 20 个核心问题均对应独立 URL 的 1500+ 汉字原创深研文章，每篇严格按「概念与背景原理 → 实操分析与对照步骤 → 风险识别与选择建议」三小节递进，并配 4 条问答与关联内链。</p>
        <div class="dossiers-grid">
          ${dossiers
            .map(
              (d) => `<article class="dossier-card">
                <div>
                  <div class="dossier-meta"><span>${esc(d.id)} · ${esc(d.category)}</span><span>${esc(d.readTime)}</span></div>
                  <h3 class="dossier-title"><a href="/dossier/${esc(d.slug)}/">${esc(d.title)}</a></h3>
                </div>
                <p class="dossier-summary">${esc(d.summary)}</p>
              </article>`
            )
            .join('')}
        </div>
      </section>

      <section class="section-block is-mist" id="home-latest-research">
        <div class="section-head">
          <h2>最新研究文章与全站更新脉络（${esc(site.updatedAt)} 校订）</h2>
          <span class="section-sub">LATEST RESEARCH & ARCHIVE UPDATES</span>
        </div>
        <p>机场情报观察站所有核心研报、23 家品牌评测、低价专项报告及技术协议文档均已完成 <code>${esc(site.updatedAt)}</code> 数据一致性校订与全文查重检验。下方精选近期校订发布的重点技术、排障与性价比研究文章，如需检索全站全部专题可进入研究文章总索引。</p>
        <div class="portal-split-grid">
          <div class="portal-pane">
            <h3>网络排障与协议深度文章精选</h3>
            <ul class="mini-article-list">
              <li><a href="/tech/latency-packet-loss-routing/">T-10 · 延迟、抖动与非对称路由分析指南</a></li>
              <li><a href="/tech/network-stability-troubleshooting/">T-11 · 断流、丢包与间歇卡顿全端排查规范</a></li>
              <li><a href="/tech/webrtc-detection/">T-08 · WebRTC STUN 穿透原理与三层防泄漏</a></li>
              <li><a href="/tech/ipv4-vs-ipv6/">T-09 · 家庭双栈 IPv4/IPv6 与 Happy Eyeballs 治理</a></li>
            </ul>
          </div>
          <div class="portal-pane">
            <h3>选型评估与低价专项研究精选</h3>
            <ul class="mini-article-list">
              <li><a href="/dossier/23-brands-price-line-landscape/">D-01 · 23家服务商8元至30元价格带与线路分层图谱</a></li>
              <li><a href="/dossier/ai-services-ip-purity-and-region-unlock/">D-12 · AI 平台区域风控与出口 IP 纯净度联动排查</a></li>
              <li><a href="/budget/cheap-airport-target-users-and-value-rating/">B-08 · 便宜机场适用人群与综合性价比评估指南</a></li>
              <li><a href="/articles/">浏览全站最新研究文章与专题总索引 →</a></li>
            </ul>
          </div>
        </div>
      </section>

      ${renderFaqSection(homeFaqs)}

      <section class="section-block" id="home-further-reading">
        <div class="section-head">
          <h2>热门专题集群与延伸阅读地图（12 大关键词专题直达）</h2>
          <span class="section-sub">PILLAR CLUSTERS & RELATED TOPICS</span>
        </div>
        <p>以下 12 个核心专题入口分别对应独立 URL、1500+ 汉字三小节深度解析、10 项 GEO 知识模块与透明数据对照表，并与分场景推荐、优惠码核对及站点规范专栏共同构成完整内链网络：</p>
        <div class="hub-grid">
          ${pillarTopics
            .map(
              (p) => `<a class="hub-card" href="${esc(p.path)}">
                <strong>${esc(p.category)} · ${esc(p.title.split('：')[0])}</strong>
                <span>${esc(p.lead.slice(0, 48))}…</span>
              </a>`
            )
            .join('')}
        </div>
        <div class="portal-links-row">
          <a class="btn btn-sm btn-outline" href="/recommendations/">机场推荐研究矩阵</a>
          <a class="btn btn-sm btn-outline" href="/rankings/">透明维度对照榜</a>
          <a class="btn btn-sm btn-outline" href="/pricing/">价格观察分布</a>
          <a class="btn btn-sm btn-outline" href="/plans/">套餐周期分析</a>
          <a class="btn btn-sm btn-outline" href="/coupons/">16家优惠码大全</a>
          <a class="btn btn-sm btn-outline" href="/scenarios/">分场景选型指南</a>
          <a class="btn btn-sm btn-outline" href="/knowledge/troubleshooting/">网络知识与排障</a>
          <a class="btn btn-sm btn-outline" href="/about/">关于机场情报观察站</a>
        </div>
      </section>

      <div class="disclosure-banner">
        <strong>编辑标准与商业披露：</strong>${esc(site.disclosure)}
      </div>
    `;

    const rightRailHtml = buildRightRail({
      site,
      services,
      tocItems: [
        { id: 'observatory-briefing', label: '观察站定位与实时指标' },
        { id: 'home-recommendation', label: '机场推荐核心专题' },
        { id: 'home-2027-recommendation', label: '2027机场推荐前瞻' },
        { id: 'home-ranking-comparison', label: '机场排行榜与对比表' },
        { id: 'brands-archive-matrix', label: '23家服务商统一矩阵' },
        { id: 'home-pricing-analysis', label: '机场价格与套餐分析' },
        { id: 'home-brand-reviews', label: '机场评测与热门品牌' },
        { id: 'home-budget-topics', label: '免费/一元/一分/便宜专题' },
        { id: 'home-buying-guide', label: '机场选购指南' },
        { id: 'home-iepl-iplc', label: 'IEPL与IPLC线路知识' },
        { id: 'home-vless-reality', label: 'VLESS与Reality技术' },
        { id: 'home-network-tools', label: '11款网络工具入口' },
        { id: 'home-ai-tools', label: '9款AI工具观察入口' },
        { id: 'clients-and-labs', label: '全平台六端客户端手册' },
        { id: 'core-20-questions', label: '20个核心研究问题档案' },
        { id: 'home-latest-research', label: '最新研究文章' },
        { id: 'faq-section', label: '机场常见问题（FAQ）' },
        { id: 'home-further-reading', label: '热门专题与延伸阅读' }
      ],
      relatedDossiers: dossiers.slice(0, 4),
      relatedTopics: [
        { title: '机场推荐指南', path: '/airport-recommendation/', desc: '五维综合选型与靠谱机场方法' },
        { title: '2027机场推荐专题', path: '/2027-airport-recommendation/', desc: '前瞻指标与长期稳定性评估' },
        { title: '机场常见问题大全', path: '/airport-faq/', desc: '选型、专线、协议与故障总库' }
      ]
    });

    const jsonLdList = [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: site.brandZh,
        alternateName: site.brandEn,
        url: `${site.domain}/`,
        description: site.description
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: '机场情报观察站23家服务商档案列表',
        numberOfItems: services.length,
        itemListElement: services.map((s) => ({
          '@type': 'ListItem',
          position: s.rank,
          name: s.name,
          url: `${site.domain}/brands/${s.id}/`
        }))
      },
      buildFaqSchema(homeFaqs)
    ];

    const html = renderPage({
      site,
      navigation,
      currentPath: '/',
      metaTitle: '机场情报观察站｜机场推荐、2027机场推荐与机场评测指南',
      metaDescription: '机场情报观察站提供机场推荐、2027机场推荐、机场排行榜、机场评测、套餐价格对比及IEPL、IPLC线路技术资料，帮助用户了解机场品牌、线路差异与套餐选择方法。',
      breadcrumbs: [{ label: '情报观察首页', path: '/' }],
      mainHtml,
      rightRailHtml,
      jsonLdList
    });

    await writeRouteHtml('/', html);
    canonicalUrls.push(`${site.domain}/`);
  }

  // 2. 专题与枢纽页 (PAGES)
  for (const page of PAGES) {
    const relDossiers = (page.relatedDossiers || []).map((slug) => dossierMap.get(slug)).filter(Boolean);
    const tocItems = (page.sections || []).map((sec) => ({ id: sec.id, label: sec.heading }));
    if (page.widget === 'brand-directory') tocItems.push({ id: 'brand-directory-grid', label: '23家服务商矩阵' });
    if (page.widget === 'ranking-table') tocItems.push({ id: 'transparent-ranking-ledger', label: '23家透明维度对照表' });
    if (page.widget === 'coupon-directory') {
      tocItems.push({ id: 'coupon-verified-list', label: '含优惠码品牌汇总' }, { id: 'coupon-unprovided-list', label: '未提供优惠码品牌' });
    }
    if (page.widget === 'price-matrix' || page.widget === 'price-tiers-summary') {
      tocItems.push({ id: 'price-distribution', label: '起步价格分布条形图' }, { id: 'price-ledger', label: '23家起步价对照表' });
    }
    if (page.widget === 'review-ledger') tocItems.push({ id: 'full-audit-ledger', label: '23家透明度对照全表' });
    if (page.widget === 'budget-hub') {
      tocItems.push({ id: 'budget-8-articles', label: '四类低价专题8篇文章' }, { id: 'entry-brands', label: '8元起步入门梯队' });
    }
    if (page.widget === 'vless-hub') tocItems.push({ id: 'vless-deep-articles', label: 'VLESS与Reality技术文章' });
    if (page.widget === 'lab-tools') {
      tocItems.push({ id: 'budget-simulator', label: '预算折算与线路匹配器' }, { id: 'network-tools-directory', label: '11款网络诊断工具教程' });
    }
    if (page.widget === 'ai-tools-hub') {
      tocItems.push(
        { id: 'ai-categories-nav', label: '八大AI场景分类专栏' },
        { id: 'ai-tools-directory', label: '12款AI工具独立攻略' },
        { id: 'ai-category-network-matrix', label: '八大分类线路要求对比表' }
      );
    }
    if (page.widget === 'clients-hub') {
      tocItems.push(
        { id: 'clients-six-os-grid', label: '六大操作系统独立手册' },
        { id: 'clients-platform-matrix', label: '全平台客户端内核总览表' },
        { id: 'clients-fault-shortcuts', label: '购后验收与排障捷径' }
      );
    }
    if (page.widget === 'articles-index') {
      tocItems.push({ id: 'all-20-dossiers', label: '全部20篇研究问题档案' }, { id: 'budget-and-tech-index', label: '低价与技术专题文章' });
    }
    if (page.faqs?.length) tocItems.push({ id: 'faq-section', label: '常见问题与边界说明' });

    const ctaHtml = page.showShandianshuCta ? renderShandianshuCta(shandianshu) : '';

    const mainHtml = `
      <header class="page-header-card">
        <span class="page-badge">${esc(page.badge)}</span>
        <h1 class="page-title">${esc(page.title)}</h1>
        <p class="page-lead">${esc(page.lead)}</p>
        <div class="article-meta-bar">
          <span>资料来源：机场情报观察站受控数据层</span>
          <span>最近更新：${esc(site.updatedAt)}</span>
          <span>边界规范：未验证字段均如实标注</span>
        </div>
      </header>
      ${renderSectionList(page.sections)}
      ${renderWidget(page.widget, widgetCtx)}
      ${ctaHtml}
      ${renderFaqSection(page.faqs)}
      <div class="disclosure-banner">${esc(site.disclosure)}</div>
    `;

    const rightRailHtml = buildRightRail({
      site,
      services,
      tocItems,
      relatedDossiers: relDossiers,
      relatedTopics: page.relatedTopics || []
    });

    const jsonLdList = [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: page.title,
        description: page.metaDescription,
        url: `${site.domain}${page.path}`,
        inLanguage: 'zh-CN',
        dateModified: site.updatedAt
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '情报观察首页', item: `${site.domain}/` },
          { '@type': 'ListItem', position: 2, name: page.title, item: `${site.domain}${page.path}` }
        ]
      }
    ];
    if (page.faqs?.length) {
      jsonLdList.push(buildFaqSchema(page.faqs));
    }

    const inlineScript =
      page.widget === 'lab-tools'
        ? `window.__AIO_SERVICES__ = ${JSON.stringify(
            services.map((s) => ({
              id: s.id,
              name: s.name,
              starting_price: s.starting_price,
              starting_price_num: s.starting_price_num,
              line_type: s.line_type,
              line_category: s.line_category,
              protocol: s.protocol
            }))
          )};`
        : '';

    const html = renderPage({
      site,
      navigation,
      currentPath: page.path,
      metaTitle: page.metaTitle,
      metaDescription: page.metaDescription,
      breadcrumbs: [
        { label: '情报观察首页', path: '/' },
        { label: page.title, path: page.path }
      ],
      mainHtml,
      rightRailHtml,
      jsonLdList,
      inlineScript
    });

    await writeRouteHtml(page.path, html);
    canonicalUrls.push(`${site.domain}${page.path}`);
  }

  // 2B. 12 个核心大词 SEO 专题页
  const pillarTopics = [...PILLAR_TOPICS_01_04, ...PILLAR_TOPICS_05_08, ...PILLAR_TOPICS_09_12];
  for (const p of pillarTopics) {
    const relDossiers = (p.relatedDossiers || []).map((slug) => dossierMap.get(slug)).filter(Boolean);
    const tocItems = [{ id: 'geo-direct-answer', label: '核心问题简明答案' }];
    for (const sec of p.sections || []) tocItems.push({ id: sec.id, label: sec.heading });
    if (p.widget === 'ranking-table') tocItems.push({ id: 'transparent-ranking-ledger', label: '23家综合比较排行总表' });
    if (p.widget === 'review-ledger') tocItems.push({ id: 'full-audit-ledger', label: '23家品牌档案入口全表' });
    if (p.widget === 'price-matrix' || p.widget === 'price-tiers-summary') {
      tocItems.push({ id: 'price-distribution', label: '起步价分布对比' }, { id: 'price-ledger', label: '23家起步价明细表' });
    }
    if (p.widget === 'iepl-iplc-compare') tocItems.push({ id: 'iepl-iplc-live-matrix', label: '23家 IEPL/IPLC 实时对照' });
    if (p.widget?.startsWith('budget-')) tocItems.push({ id: 'pillar-budget-articles', label: '本专题配套深度文章' });
    if (p.widget === 'coupon-directory') tocItems.push({ id: 'coupon-verified-list', label: '公开优惠码汇总' });
    tocItems.push({ id: 'geo-scenarios-glossary', label: '适用场景、术语与实体' });
    if (p.faqs?.length) tocItems.push({ id: 'faq-section', label: '常见问题（FAQ）' });

    const ctaHtml = p.showShandianshuCta ? renderShandianshuCta(shandianshu) : '';

    const mainHtml = `
      <article>
        <header class="page-header-card">
          <span class="page-badge">${esc(p.badge)}</span>
          <h1 class="page-title">${esc(p.title)}</h1>
          <p class="page-lead">${esc(p.lead)}</p>
          <div class="article-meta-bar">
            <span>资料来源：${esc(p.sourceNote)}</span>
            <span>最近更新：${esc(p.updatedAt)}</span>
            <span>预计阅读：${esc(p.readTime)}</span>
          </div>
        </header>

        <section class="geo-direct-answer" id="geo-direct-answer">
          <div class="geo-one-line-def">
            <span class="geo-direct-answer-label">DEFINITION // 一句话定义</span>
            <p>${renderRichText(p.oneLineDef)}</p>
          </div>
          <div>
            <span class="geo-direct-answer-label">DIRECT ANSWER // 核心直接回答</span>
            <p>${renderRichText(p.directAnswer)}</p>
          </div>
        </section>

        ${renderSectionList(p.sections)}
        ${renderWidget(p.widget, widgetCtx)}

        <section class="section-block" id="geo-scenarios-glossary">
          <div class="section-head">
            <h2>适用场景、核心专业术语解释与相关实体关联</h2>
            <span class="section-sub">GEO KNOWLEDGE CLUSTER</span>
          </div>
          <div class="portal-split-grid">
            <div class="portal-pane">
              <h3>典型适用场景清单</h3>
              <ul>
                ${(p.applicableScenarios || []).map((sc) => `<li>${renderRichText(sc)}</li>`).join('')}
              </ul>
            </div>
            <div class="portal-pane">
              <h3>核心专业术语速查</h3>
              <dl class="geo-glossary-list">
                ${(p.glossary || []).map((g) => `<dt>${esc(g.term)}</dt><dd>${renderRichText(g.def)}</dd>`).join('')}
              </dl>
            </div>
          </div>
          <div class="geo-related-entities">
            <span class="geo-entities-label">相关实体与专题直达：</span>
            ${(p.relatedEntities || []).map((e) => `<a class="entity-chip" href="${esc(e.path)}">${esc(e.label)}</a>`).join('')}
          </div>
        </section>

        ${ctaHtml}
        ${renderFaqSection(p.faqs)}
        <div class="disclosure-banner">${esc(site.disclosure)}</div>
      </article>
    `;

    const rightRailHtml = buildRightRail({
      site,
      services,
      tocItems,
      relatedDossiers: relDossiers,
      relatedTopics: p.relatedTopics || []
    });

    const jsonLdList = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: p.title,
        description: p.metaDescription,
        inLanguage: 'zh-CN',
        datePublished: p.updatedAt,
        dateModified: p.updatedAt,
        author: { '@type': 'Organization', name: site.brandZh },
        publisher: buildPublisher(site),
        mainEntityOfPage: `${site.domain}${p.path}`,
        image: `${site.domain}/assets/og-cover.svg`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '情报观察首页', item: `${site.domain}/` },
          { '@type': 'ListItem', position: 2, name: p.category, item: `${site.domain}${p.path}` }
        ]
      },
      buildFaqSchema(p.faqs || [])
    ];

    const html = renderPage({
      site,
      navigation,
      currentPath: p.path,
      metaTitle: p.metaTitle,
      metaDescription: p.metaDescription,
      ogType: 'article',
      breadcrumbs: [
        { label: '情报观察首页', path: '/' },
        { label: p.category, path: p.path }
      ],
      mainHtml,
      rightRailHtml,
      jsonLdList
    });

    await writeRouteHtml(p.path, html);
    canonicalUrls.push(`${site.domain}${p.path}`);
  }

  // 3. 23 家品牌独立完整档案页 (/brands/<id>/) — 严格覆盖全部 14 项内容
  for (const s of services) {
    const brandPath = `/brands/${s.id}/`;
    const review = brandReviewsMap[s.id];
    const peers = services
      .filter((p) => p.id !== s.id && (p.line_category === s.line_category || Math.abs(p.starting_price_num - s.starting_price_num) <= 5))
      .slice(0, 5);

    const couponHtml = s.coupon
      ? `<button type="button" class="btn btn-coupon" data-copy-coupon="${esc(s.coupon)}">复制优惠码：${esc(s.coupon)}</button>`
      : `<span class="badge-chip">${esc(s.coupon_note || '未提供')}</span>`;

    const brandFaqs = review?.faqs || [];

    const mainHtml = `
      <article>
        <header class="page-header-card">
          <span class="page-badge">${esc(s.code_tag)} // 独立品牌深度档案</span>
          <h1 class="page-title">${esc(s.name)}机场评测与品牌档案（${esc(s.starting_price)} · ${esc(s.line_type)} · ${esc(s.protocol)}）</h1>
          <p class="page-lead">${esc(s.summary)}</p>
          <div class="spec-grid">
            <div class="spec-cell"><span class="spec-label">起步价格</span><span class="spec-val">${esc(s.starting_price)}</span></div>
            <div class="spec-cell"><span class="spec-label">线路类型</span><span class="spec-val">${esc(s.line_type)}</span></div>
            <div class="spec-cell"><span class="spec-label">协议支持</span><span class="spec-val">${esc(s.protocol)}</span></div>
            <div class="spec-cell"><span class="spec-label">优惠码</span><span class="spec-val">${esc(s.coupon ? s.coupon : s.coupon_note || '未提供')}</span></div>
          </div>
          <div class="article-meta-bar">
            <span>资料来源：受控服务商档案层</span>
            <span>最近更新：${esc(site.updatedAt)}</span>
            <span>核验边界：未测速/未披露项均标注未验证</span>
          </div>
          <div class="hero-actions" id="official-entry">
            <a class="btn btn-primary" href="/go/${esc(s.id)}">官方购买</a>
            <a class="btn btn-dark" href="/go/${esc(s.id)}">查看套餐</a>
            <a class="btn btn-outline" href="/go/${esc(s.id)}">访问品牌官网</a>
            ${couponHtml}
          </div>
        </header>

        <section class="section-block" id="brand-14-specs">
          <div class="section-head">
            <h2>品牌基本资料、套餐信息与多维结构化档案</h2>
            <span class="section-sub">STRUCTURED PROFILE // 14-SECTION AUDIT</span>
          </div>
          <div class="brand-14-grid">
            <div class="brand-14-item">
              <h3>1. 品牌基本资料</h3>
              <p>${renderRichText(review.basicProfile)}</p>
            </div>
            <div class="brand-14-item">
              <h3>2. 套餐信息与未验证边界</h3>
              <p>${renderRichText(review.planInfo)}</p>
            </div>
            <div class="brand-14-item">
              <h3>3. 客户端兼容性（全平台 VLESS）</h3>
              <p>${renderRichText(review.clientCompat)}</p>
            </div>
            <div class="brand-14-item">
              <h3>4. 与其他品牌的横向差异</h3>
              <p>${renderRichText(review.peerComparison)}</p>
            </div>
          </div>
        </section>

        <section class="section-block" id="brand-advantages-limits">
          <div class="section-head">
            <h2>适用场景、优势与局限及选购注意事项</h2>
            <span class="section-sub">${esc(s.price_band)}</span>
          </div>
          <div class="two-col-notes">
            <div class="note-box">
              <h3>适用场景与核心优势</h3>
              <ul>
                ${s.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
                ${s.scenarios.map((sc) => `<li>适用场景：${esc(sc)}</li>`).join('')}
              </ul>
            </div>
            <div class="note-box">
              <h3>局限性、选购注意事项与未验证项</h3>
              <ul>
                ${s.watchouts.map((w) => `<li>${esc(w)}</li>`).join('')}
                ${s.unverified_fields.map((u) => `<li><span class="unverified-badge">未验证</span> ${esc(u)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </section>

        ${renderSectionList(review.reviewSections)}
        ${renderFaqSection(brandFaqs)}

        <div class="disclosure-banner" id="commercial-disclosure">
          <strong>官方购买入口与商业合作披露：</strong>${esc(site.disclosure)}
        </div>
      </article>
    `;

    const tocItems = [
      { id: 'brand-14-specs', label: '基本资料、套餐与兼容对比' },
      { id: 'brand-advantages-limits', label: '适用场景、优势局限与注意' },
      ...review.reviewSections.map((sec) => ({ id: sec.id, label: sec.heading })),
      { id: 'faq-section', label: '常见问题（FAQ）' },
      { id: 'commercial-disclosure', label: '官方入口与商业披露' }
    ];

    const rightRailHtml = buildRightRail({
      site,
      services,
      tocItems,
      relatedDossiers: [
        dossierMap.get('23-brands-price-line-landscape'),
        s.line_category === 'iplc'
          ? dossierMap.get('iplc-dedicated-circuit-cost-structure')
          : dossierMap.get('iepl-architecture-and-congestion-resilience'),
        dossierMap.get('coupon-verification-and-unverified-claims')
      ].filter(Boolean),
      relatedTopics: [
        { title: '返回23家品牌档案', path: '/brands/', desc: '按价格或线路继续筛选' },
        { title: '机场综合排行', path: '/rankings/', desc: '查看透明维度对比榜' },
        { title: 'Windows客户端手册', path: '/clients/windows/', desc: '购后导入 VLESS 订阅' }
      ],
      featuredPeers: peers
    });

    const jsonLdList = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: `${s.name}机场评测与品牌档案`,
        description: review.metaDescription,
        inLanguage: 'zh-CN',
        datePublished: site.updatedAt,
        dateModified: site.updatedAt,
        author: { '@type': 'Organization', name: site.brandZh },
        publisher: buildPublisher(site),
        mainEntityOfPage: `${site.domain}${brandPath}`,
        image: `${site.domain}/assets/og-cover.svg`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '情报观察首页', item: `${site.domain}/` },
          { '@type': 'ListItem', position: 2, name: '机场品牌档案', item: `${site.domain}/brands/` },
          { '@type': 'ListItem', position: 3, name: s.name, item: `${site.domain}${brandPath}` }
        ]
      },
      buildFaqSchema(brandFaqs)
    ];

    const html = renderPage({
      site,
      navigation,
      currentPath: brandPath,
      metaTitle: review.metaTitle,
      metaDescription: review.metaDescription,
      ogType: 'article',
      breadcrumbs: [
        { label: '情报观察首页', path: '/' },
        { label: '机场品牌档案', path: '/brands/' },
        { label: s.name, path: brandPath }
      ],
      mainHtml,
      rightRailHtml,
      jsonLdList
    });

    await writeRouteHtml(brandPath, html);
    canonicalUrls.push(`${site.domain}${brandPath}`);
  }

  // 4. 20 篇独立核心研究文章 (/dossier/<slug>/)
  for (const d of dossiers) {
    const dossierPath = `/dossier/${d.slug}/`;
    const relDossiers = (d.relatedSlugs || []).map((slug) => dossierMap.get(slug)).filter(Boolean);
    const tocItems = d.sections.map((sec) => ({ id: sec.id, label: sec.heading }));
    if (d.faqs?.length) tocItems.push({ id: 'faq-section', label: '核心问答（FAQ）' });

    const navItem = navigation.flatMap((g) => g.items).find((i) => i.path === d.relatedNavPath);
    const ctaHtml = d.showShandianshuCta ? renderShandianshuCta(shandianshu) : '';

    const mainHtml = `
      <article>
        <header class="page-header-card">
          <span class="page-badge">${esc(d.id)} // ${esc(d.category)}</span>
          <h1 class="page-title">${esc(d.title)}</h1>
          <p class="page-lead">${esc(d.summary)}</p>
          <div class="article-meta-bar">
            <span>资料来源：观察站深度研究档案</span>
            <span>最近更新：${esc(d.updatedAt)}</span>
            <span>预计阅读：${esc(d.readTime)}</span>
            <span>关联频道：<a href="${esc(d.relatedNavPath)}">${esc(navItem?.title || '专题频道')}</a></span>
          </div>
        </header>
        ${renderSectionList(d.sections)}
        ${ctaHtml}
        ${renderFaqSection(d.faqs)}
        <div class="disclosure-banner">${esc(site.disclosure)}</div>
      </article>
    `;

    const rightRailHtml = buildRightRail({
      site,
      services,
      tocItems,
      relatedDossiers: relDossiers,
      relatedTopics: [
        { title: navItem?.title || '相关专题通道', path: d.relatedNavPath, desc: navItem?.desc || '深入查看该专题核心资料' },
        { title: '情报研究更新索引', path: '/articles/', desc: '查阅全部20篇研究问题档案' },
        { title: '23家机场品牌档案', path: '/brands/', desc: '对照实际建档服务商参数' }
      ]
    });

    const jsonLdList = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: d.title,
        description: d.metaDescription,
        inLanguage: 'zh-CN',
        datePublished: d.updatedAt,
        dateModified: d.updatedAt,
        author: { '@type': 'Organization', name: site.brandZh },
        publisher: buildPublisher(site),
        mainEntityOfPage: `${site.domain}${dossierPath}`,
        image: `${site.domain}/assets/og-cover.svg`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '情报观察首页', item: `${site.domain}/` },
          { '@type': 'ListItem', position: 2, name: '情报研究更新', item: `${site.domain}/articles/` },
          { '@type': 'ListItem', position: 3, name: d.title, item: `${site.domain}${dossierPath}` }
        ]
      },
      buildFaqSchema(d.faqs || [])
    ];

    const html = renderPage({
      site,
      navigation,
      currentPath: dossierPath,
      metaTitle: d.metaTitle,
      metaDescription: d.metaDescription,
      ogType: 'article',
      breadcrumbs: [
        { label: '情报观察首页', path: '/' },
        { label: '情报研究更新', path: '/articles/' },
        { label: d.id, path: dossierPath }
      ],
      mainHtml,
      rightRailHtml,
      jsonLdList
    });

    await writeRouteHtml(dossierPath, html);
    canonicalUrls.push(`${site.domain}${dossierPath}`);
  }

  // 5. 8 篇四类低价专题独立文章 (/budget/<slug>/)
  for (const b of budgetArticles) {
    const budgetPath = `/budget/${b.slug}/`;
    const relList = (b.relatedSlugs || []).map((sl) => {
      const foundB = budgetMap.get(sl);
      if (foundB) return { ...foundB, href: `/budget/${foundB.slug}/` };
      const foundD = dossierMap.get(sl);
      if (foundD) return { ...foundD, href: `/dossier/${foundD.slug}/` };
      return null;
    }).filter(Boolean);

    const tocItems = b.sections.map((sec) => ({ id: sec.id, label: sec.heading }));
    if (b.faqs?.length) tocItems.push({ id: 'faq-section', label: '常见问题（FAQ）' });

    const ctaHtml = b.showShandianshuCta ? renderShandianshuCta(shandianshu) : '';

    const mainHtml = `
      <article>
        <header class="page-header-card">
          <span class="page-badge">${esc(b.id)} // ${esc(b.category)}</span>
          <h1 class="page-title">${esc(b.title)}</h1>
          <p class="page-lead">${esc(b.summary)}</p>
          <div class="article-meta-bar">
            <span>资料来源：低价专题研究与受控数据层</span>
            <span>最近更新：${esc(b.updatedAt)}</span>
            <span>阅读时长：${esc(b.readTime)}</span>
            <span>所属专题：<a href="/budget-free/">免费与低价机场专题</a></span>
          </div>
        </header>
        ${renderSectionList(b.sections)}
        ${ctaHtml}
        ${renderFaqSection(b.faqs)}
        <div class="disclosure-banner">${esc(site.disclosure)}</div>
      </article>
    `;

    const rightRailHtml = buildRightRail({
      site,
      services,
      tocItems,
      relatedDossiers: relList,
      relatedTopics: [
        { title: '返回免费与低价专题', path: '/budget-free/', desc: '查看全部8篇低价深度研究' },
        { title: '品牌优惠码整理', path: '/coupons/', desc: '核验16家公开优惠代码' },
        { title: '机场价格观察', path: '/pricing/', desc: '横向比对8元到30元价位' }
      ]
    });

    const jsonLdList = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: b.title,
        description: b.metaDescription,
        inLanguage: 'zh-CN',
        datePublished: b.updatedAt,
        dateModified: b.updatedAt,
        author: { '@type': 'Organization', name: site.brandZh },
        publisher: buildPublisher(site),
        mainEntityOfPage: `${site.domain}${budgetPath}`,
        image: `${site.domain}/assets/og-cover.svg`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '情报观察首页', item: `${site.domain}/` },
          { '@type': 'ListItem', position: 2, name: '免费与低价机场', item: `${site.domain}/budget-free/` },
          { '@type': 'ListItem', position: 3, name: b.title, item: `${site.domain}${budgetPath}` }
        ]
      },
      buildFaqSchema(b.faqs)
    ];

    const html = renderPage({
      site,
      navigation,
      currentPath: budgetPath,
      metaTitle: b.metaTitle,
      metaDescription: b.metaDescription,
      ogType: 'article',
      breadcrumbs: [
        { label: '情报观察首页', path: '/' },
        { label: '免费与低价机场', path: '/budget-free/' },
        { label: b.id, path: budgetPath }
      ],
      mainHtml,
      rightRailHtml,
      jsonLdList
    });

    await writeRouteHtml(budgetPath, html);
    canonicalUrls.push(`${site.domain}${budgetPath}`);
  }

  // 6. 11 篇技术专题文章 (/tech/<slug>/)
  for (const t of techArticles) {
    const techPath = `/tech/${t.slug}/`;
    const relList = (t.relatedSlugs || []).map((sl) => {
      const foundT = techMap.get(sl);
      if (foundT) return { ...foundT, href: `/tech/${foundT.slug}/` };
      const foundD = dossierMap.get(sl);
      if (foundD) return { ...foundD, href: `/dossier/${foundD.slug}/` };
      return null;
    }).filter(Boolean);

    let extraProvidersHtml = '';
    const tocItems = t.sections.map((sec) => ({ id: sec.id, label: sec.heading }));

    if (t.slug === 'iepl') {
      const ieplList = services.filter((s) => s.line_category === 'iepl');
      extraProvidersHtml = `<section class="section-block" id="iepl-brands">
        <div class="section-head">
          <h2>全库标注 IEPL / 内网专线服务商（${ieplList.length} 家）</h2>
          <span class="section-sub">IEPL ARCHIVED LIST</span>
        </div>
        <div class="brands-grid">${ieplList.map((s, idx) => renderBrandCard(s, idx)).join('')}</div>
      </section>`;
      tocItems.push({ id: 'iepl-brands', label: '11家IEPL服务商档案' });
    } else if (t.slug === 'iplc') {
      const iplcList = services.filter((s) => s.line_category === 'iplc');
      extraProvidersHtml = `<section class="section-block" id="iplc-brands">
        <div class="section-head">
          <h2>全库标注 IPLC 专线服务商（${iplcList.length} 家）</h2>
          <span class="section-sub">IPLC ARCHIVED LIST</span>
        </div>
        <div class="brands-grid">${iplcList.map((s, idx) => renderBrandCard(s, idx)).join('')}</div>
      </section>`;
      tocItems.push({ id: 'iplc-brands', label: '11家IPLC服务商档案' });
    }

    if (t.faqs?.length) tocItems.push({ id: 'faq-section', label: '常见问题（FAQ）' });

    const techPeersMap = new Map();
    for (const sl of t.relatedSlugs || []) {
      const ft = techMap.get(sl);
      if (ft && ft.slug !== t.slug) techPeersMap.set(`/tech/${ft.slug}/`, { path: `/tech/${ft.slug}/`, title: ft.title, category: ft.category, summary: ft.summary });
    }
    const fallbackTechLinks = [
      { path: '/iepl-iplc-guide/', title: 'IEPL与IPLC线路技术专题：二层专线与点对点电路原理及选型对照', category: '专线技术集群', summary: '系统对比 IEPL 与 IPLC 的二层传输机制、价格分布与三段式验证法。' },
      { path: '/tech/vless-reality/', title: 'VLESS与Reality技术：全平台协议支持矩阵与现代客户端指南', category: '协议生态矩阵', summary: '梳理 23 家统一支持的 VLESS 与 Reality 协议栈和兼容客户端。' },
      { path: '/tech/dns-diagnostics/', title: 'DNS解析与防泄漏指南：Fake-IP 与 Redir-Host 分流深度对比', category: 'DNS 与路由诊断', summary: '解决本地解析污染、浏览器安全 DNS 绕过与泄漏测试报错。' },
      { path: '/tech/network-stability-troubleshooting/', title: '网络稳定性排查全流程：五段式排障与长期高韧性配置准则', category: '稳定性工程', summary: '由内向外定位第一跳、内核、DNS 与节点负载故障的实操规范。' }
    ];
    for (const fb of fallbackTechLinks) {
      if (fb.path !== techPath && !techPeersMap.has(fb.path) && techPeersMap.size < 4) {
        techPeersMap.set(fb.path, fb);
      }
    }
    const techClusterLinks = [...techPeersMap.values()].slice(0, 4);
    const techClusterHtml = `<section class="section-block" id="tech-related-cluster">
      <div class="section-head">
        <h2>关联技术专题与上下游知识延伸</h2>
        <span class="section-sub">RELATED TECH ARTICLES</span>
      </div>
      <div class="hub-grid">
        ${techClusterLinks
          .map(
            (x) => `<a class="hub-card" href="${esc(x.path)}">
              <strong>${esc(x.title)}</strong>
              <span>${esc(x.summary)}</span>
            </a>`
          )
          .join('')}
      </div>
    </section>`;

    const ctaHtml = t.showShandianshuCta ? renderShandianshuCta(shandianshu) : '';

    const mainHtml = `
      <article>
        <header class="page-header-card">
          <span class="page-badge">${esc(t.id)} // ${esc(t.category)}</span>
          <h1 class="page-title">${esc(t.title)}</h1>
          <p class="page-lead">${esc(t.summary)}</p>
          <div class="article-meta-bar">
            <span>资料来源：网络传输与协议工程档案</span>
            <span>最近更新：${esc(t.updatedAt)}</span>
            <span>阅读时长：${esc(t.readTime)}</span>
          </div>
        </header>
        ${renderSectionList(t.sections)}
        ${extraProvidersHtml}
        ${techClusterHtml}
        ${ctaHtml}
        ${renderFaqSection(t.faqs)}
        <div class="disclosure-banner">${esc(site.disclosure)}</div>
      </article>
    `;

    const rightRailHtml = buildRightRail({
      site,
      services,
      tocItems,
      relatedDossiers: relList,
      relatedTopics: [
        { title: 'IEPL与IPLC差异对比', path: '/tech/iepl-vs-iplc/', desc: '两类专线成本与负载边界对比' },
        { title: 'VLESS与Reality专题', path: '/tech/vless-reality/', desc: '现代协议栈与兼容性清单' },
        { title: '网络工具实验室', path: '/lab/network-tools/', desc: '使用延迟、路由与防泄漏工具' }
      ]
    });

    const jsonLdList = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: t.title,
        description: t.metaDescription,
        inLanguage: 'zh-CN',
        datePublished: t.updatedAt,
        dateModified: t.updatedAt,
        author: { '@type': 'Organization', name: site.brandZh },
        publisher: buildPublisher(site),
        mainEntityOfPage: `${site.domain}${techPath}`,
        image: `${site.domain}/assets/og-cover.svg`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '情报观察首页', item: `${site.domain}/` },
          { '@type': 'ListItem', position: 2, name: t.category, item: `${site.domain}${t.relatedNavPath}` },
          { '@type': 'ListItem', position: 3, name: t.title, item: `${site.domain}${techPath}` }
        ]
      },
      buildFaqSchema(t.faqs)
    ];

    const html = renderPage({
      site,
      navigation,
      currentPath: techPath,
      metaTitle: t.metaTitle,
      metaDescription: t.metaDescription,
      ogType: 'article',
      breadcrumbs: [
        { label: '情报观察首页', path: '/' },
        { label: t.category, path: t.relatedNavPath },
        { label: t.id, path: techPath }
      ],
      mainHtml,
      rightRailHtml,
      jsonLdList
    });

    await writeRouteHtml(techPath, html);
    canonicalUrls.push(`${site.domain}${techPath}`);
  }

  // 7. 11 篇网络工具独立教程文章 (/tools/<slug>/)
  for (const tool of tools) {
    const toolPath = `/tools/${tool.slug}/`;
    const hIntro = tool.headings?.intro || '一、工具介绍';
    const hPrinciple = tool.headings?.principle || '二、检测原理';
    const hSteps = tool.headings?.steps || '三、详细操作步骤';
    const hResults = tool.headings?.results || '四、结果分析';
    const hLimits = tool.headings?.limits || '五、使用限制与注意事项';
    const tocItems = [
      { id: 'tool-intro', label: hIntro },
      { id: 'tool-principle', label: hPrinciple },
      { id: 'tool-steps', label: hSteps },
      { id: 'tool-results', label: hResults },
      { id: 'tool-limits', label: hLimits },
      { id: 'faq-section', label: '六、常见问题（FAQ）' }
    ];

    const officialBtn = tool.isExternal
      ? `<a class="btn btn-primary" href="${esc(tool.officialUrl)}" target="_blank" rel="noopener noreferrer">访问官方网站入口</a>`
      : `<a class="btn btn-primary" href="${esc(tool.officialUrl)}">前往网络工具实验室</a>`;

    const mainHtml = `
      <article>
        <header class="page-header-card">
          <span class="page-badge">TOOL GUIDE // ${esc(tool.category)}</span>
          <h1 class="page-title">${esc(tool.name)} — 原理讲解、实操步骤与结果分析教程</h1>
          <p class="page-lead">${esc(tool.tagline)}</p>
          <div class="article-meta-bar">
            <span>资料来源：官方工具规范与观察站实操流程</span>
            <span>最近更新：${esc(site.updatedAt)}</span>
            <span>工具分类：${esc(tool.category)}</span>
          </div>
          <div class="hero-actions" style="margin-top:12px;">
            ${officialBtn}
            <a class="btn btn-outline" href="/lab/network-tools/">返回工具实验室全集</a>
          </div>
        </header>

        <section class="section-block article-prose" id="tool-intro">
          <div class="section-head"><h2>${esc(hIntro)}</h2></div>
          ${tool.intro.map((p) => `<p>${renderRichText(p)}</p>`).join('')}
        </section>

        <section class="section-block article-prose" id="tool-principle">
          <div class="section-head"><h2>${esc(hPrinciple)}</h2></div>
          ${tool.principle.map((p) => `<p>${renderRichText(p)}</p>`).join('')}
        </section>

        <section class="section-block article-prose" id="tool-steps">
          <div class="section-head"><h2>${esc(hSteps)}</h2></div>
          <ol class="step-list">
            ${tool.steps.map((s) => `<li>${renderRichText(s)}</li>`).join('')}
          </ol>
        </section>

        <section class="section-block article-prose" id="tool-results">
          <div class="section-head"><h2>${esc(hResults)}</h2></div>
          ${tool.resultAnalysis.map((p) => `<p>${renderRichText(p)}</p>`).join('')}
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr>${tool.resultTable.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>
                ${tool.resultTable.rows.map((r) => `<tr>${r.map((c) => `<td>${renderRichText(c)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="section-block article-prose is-mist" id="tool-limits">
          <div class="section-head"><h2>${esc(hLimits)}</h2></div>
          <ul>
            ${tool.limitations.map((l) => `<li>${renderRichText(l)}</li>`).join('')}
          </ul>
        </section>

        ${renderFaqSection(tool.faqs)}
        <div class="disclosure-banner">${esc(site.disclosure)}</div>
      </article>
    `;

    const siblingTools = tools.filter((x) => x.slug !== tool.slug).slice(0, 4).map((x) => ({
      title: `${x.name} 使用教程`,
      path: `/tools/${x.slug}/`,
      desc: x.category
    }));

    const rightRailHtml = buildRightRail({
      site,
      services,
      tocItems,
      relatedDossiers: [
        dossierMap.get('dns-leak-and-fakeip-routing-guide'),
        dossierMap.get('ai-services-ip-purity-and-region-unlock')
      ].filter(Boolean),
      relatedTopics: [
        { title: '网络工具实验室总览', path: '/lab/network-tools/', desc: '查看全部11款工具与预算模拟器' },
        ...siblingTools
      ]
    });

    const jsonLdList = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: `${tool.name} 使用教程与结果分析`,
        description: tool.metaDescription,
        inLanguage: 'zh-CN',
        datePublished: site.updatedAt,
        dateModified: site.updatedAt,
        author: { '@type': 'Organization', name: site.brandZh },
        publisher: buildPublisher(site),
        mainEntityOfPage: `${site.domain}${toolPath}`,
        image: `${site.domain}/assets/og-cover.svg`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '情报观察首页', item: `${site.domain}/` },
          { '@type': 'ListItem', position: 2, name: '网络工具实验室', item: `${site.domain}/lab/network-tools/` },
          { '@type': 'ListItem', position: 3, name: tool.name, item: `${site.domain}${toolPath}` }
        ]
      },
      buildFaqSchema(tool.faqs)
    ];

    const html = renderPage({
      site,
      navigation,
      currentPath: toolPath,
      metaTitle: tool.metaTitle,
      metaDescription: tool.metaDescription,
      ogType: 'article',
      breadcrumbs: [
        { label: '情报观察首页', path: '/' },
        { label: '网络工具实验室', path: '/lab/network-tools/' },
        { label: tool.name, path: toolPath }
      ],
      mainHtml,
      rightRailHtml,
      jsonLdList
    });

    await writeRouteHtml(toolPath, html);
    canonicalUrls.push(`${site.domain}${toolPath}`);
  }

  // 8. 4 个 AI 分类专页 (/ai/category/<slug>/)
  for (const cat of aiCategories) {
    const catPath = `/ai/category/${cat.slug}/`;
    const matchedAi = cat.toolSlugs.map((sl) => aiToolMap.get(sl)).filter(Boolean);

    const mainHtml = `
      <header class="page-header-card">
        <span class="page-badge">${esc(cat.badge)}</span>
        <h1 class="page-title">${esc(cat.name)} — AI 工具跨境连接观察分类</h1>
        <p class="page-lead">${esc(cat.tagline)}</p>
        <div class="article-meta-bar">
          <span>资料来源：AI 平台连接条件分类观察</span>
          <span>最近更新：${esc(site.updatedAt)}</span>
          <span>收录工具：${matchedAi.length} 款独立指南</span>
        </div>
      </header>
      <section class="section-block" id="cat-overview">
        <div class="section-head"><h2>分类网络特征与通用建议</h2></div>
        ${cat.overview.map((p) => `<p>${renderRichText(p)}</p>`).join('')}
        <div class="category-pills">
          ${aiCategories
            .map(
              (c) => `<a class="category-pill${c.slug === cat.slug ? ' is-active' : ''}" href="/ai/category/${esc(c.slug)}/">${esc(c.name)}</a>`
            )
            .join('')}
        </div>
      </section>
      <section class="section-block" id="cat-tools-list">
        <div class="section-head">
          <h2>本分类收录工具（${matchedAi.length} 款）</h2>
          <span class="section-sub">DETAILED AI GUIDES</span>
        </div>
        <div class="tool-card-grid">
          ${matchedAi
            .map(
              (a, idx) => `<article class="tool-card${idx % 2 === 1 ? ' is-mist' : ''}">
                <div>
                  <div class="tool-card-meta"><span class="badge-chip is-iplc">${esc(a.categoryName)}</span></div>
                  <h3 class="tool-card-title"><a href="/ai/${esc(a.slug)}/">${esc(a.name)}</a></h3>
                  <p class="tool-card-desc">${esc(a.tagline)}</p>
                </div>
                <div class="tool-card-actions">
                  <a class="btn btn-sm btn-primary" href="/ai/${esc(a.slug)}/">查看配置与排障</a>
                  <a class="btn btn-sm btn-outline" href="${esc(a.officialUrl)}" target="_blank" rel="noopener noreferrer">官方平台</a>
                </div>
              </article>`
            )
            .join('')}
        </div>
      </section>
      ${renderFaqSection(cat.faqs)}
      <div class="disclosure-banner">${esc(site.disclosure)}</div>
    `;

    const rightRailHtml = buildRightRail({
      site,
      services,
      tocItems: [
        { id: 'cat-overview', label: '分类网络特征概述' },
        { id: 'cat-tools-list', label: `收录工具（${matchedAi.length}款）` },
        ...(cat.faqs?.length ? [{ id: 'faq-section', label: '常见问题与边界说明' }] : [])
      ],
      relatedDossiers: [
        dossierMap.get('ai-services-ip-purity-and-region-unlock'),
        dossierMap.get('dns-leak-and-fakeip-routing-guide')
      ].filter(Boolean),
      relatedTopics: [
        { title: '返回 AI 工具导航中心', path: '/lab/ai-tools/', desc: '查看全部 8 大分类与 12 款深度攻略' },
        { title: 'Scamalytics 风控检测', path: '/tools/scamalytics/', desc: '核验出口IP欺诈分值' },
        { title: '一级客户端教程中心', path: '/clients/', desc: '开启桌面 TUN 接管编程与知识工具' }
      ]
    });

    const jsonLdList = [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${cat.name} AI 工具观察`,
        description: cat.metaDescription,
        url: `${site.domain}${catPath}`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '情报观察首页', item: `${site.domain}/` },
          { '@type': 'ListItem', position: 2, name: 'AI工具观察', item: `${site.domain}/lab/ai-tools/` },
          { '@type': 'ListItem', position: 3, name: cat.name, item: `${site.domain}${catPath}` }
        ]
      },
      ...(cat.faqs?.length ? [buildFaqSchema(cat.faqs)] : [])
    ];

    const html = renderPage({
      site,
      navigation,
      currentPath: catPath,
      metaTitle: cat.metaTitle,
      metaDescription: cat.metaDescription,
      breadcrumbs: [
        { label: '情报观察首页', path: '/' },
        { label: 'AI工具观察', path: '/lab/ai-tools/' },
        { label: cat.name, path: catPath }
      ],
      mainHtml,
      rightRailHtml,
      jsonLdList
    });

    await writeRouteHtml(catPath, html);
    canonicalUrls.push(`${site.domain}${catPath}`);
  }

  // 9. 12 篇 AI 工具独立完整深度文章 (/ai/<slug>/)
  for (const a of aiTools) {
    const aiPath = `/ai/${a.slug}/`;
    const tocItems = [
      ...(a.sections || []).map((sec) => ({ id: sec.id, label: sec.heading })),
      { id: 'ai-related-reading', label: '相关文章与专题推荐' },
      { id: 'faq-section', label: '常见问题与边界说明' }
    ];

    const relatedHtml =
      a.relatedArticles && a.relatedArticles.length > 0
        ? `<section class="section-block" id="ai-related-reading">
            <div class="section-head">
              <h2>延伸阅读与关联配置文章推荐</h2>
              <span class="section-sub">RELATED GUIDES</span>
            </div>
            <div class="dossiers-grid">
              ${a.relatedArticles
                .map(
                  (r) => `<article class="dossier-card">
                    <h3 class="dossier-title"><a href="${esc(r.path)}">${esc(r.title)}</a></h3>
                    <p class="dossier-summary">${esc(r.desc)}</p>
                  </article>`
                )
                .join('')}
            </div>
          </section>`
        : '';

    const mainHtml = `
      <article>
        <header class="page-header-card">
          <span class="page-badge">AI GUIDE // ${esc(a.categoryName)}</span>
          <h1 class="page-title">${esc(a.name)} — 功能场景、账户操作、付费边界与稳定联网完整指南</h1>
          <p class="page-lead">${esc(a.tagline)}</p>
          <div class="article-meta-bar">
            <span>资料来源：AI 工具官方功能说明与观察站联网排障档案</span>
            <span>最近更新：${esc(a.updatedAt || site.updatedAt)}</span>
            <span>所属分类：<a href="/ai/category/${esc(a.categorySlug)}/">${esc(a.categoryName)}</a> · ${esc(a.readTime || '9 分钟')}</span>
          </div>
          <div class="hero-actions" style="margin-top:12px;">
            <a class="btn btn-primary" href="${esc(a.officialUrl)}" target="_blank" rel="noopener noreferrer">访问 ${esc(a.name)} 官网</a>
            <a class="btn btn-outline" href="/ai/category/${esc(a.categorySlug)}/">所属分类：${esc(a.categoryName)}</a>
            <a class="btn btn-outline" href="/lab/ai-tools/">返回 AI 工具导航中心</a>
          </div>
        </header>

        ${renderSectionList(a.sections)}
        ${relatedHtml}
        ${renderFaqSection(a.faqs)}
        <div class="disclosure-banner">${esc(site.disclosure)}</div>
      </article>
    `;

    const sameCatPeers = aiTools
      .filter((x) => x.slug !== a.slug && x.categorySlug === a.categorySlug)
      .map((x) => ({ title: `${x.name} 深度指南`, path: `/ai/${x.slug}/`, desc: x.categoryName }));
    const otherPeers =
      sameCatPeers.length > 0
        ? sameCatPeers
        : aiTools
            .filter((x) => x.slug !== a.slug)
            .slice(0, 2)
            .map((x) => ({ title: `${x.name} 深度指南`, path: `/ai/${x.slug}/`, desc: x.categoryName }));

    const rightRailHtml = buildRightRail({
      site,
      services,
      tocItems,
      relatedDossiers: [
        dossierMap.get('ai-services-ip-purity-and-region-unlock'),
        dossierMap.get('dns-leak-and-fakeip-routing-guide'),
        dossierMap.get('tun-mode-vs-system-proxy-architecture')
      ].filter(Boolean),
      relatedTopics: [
        { title: `分类专栏：${a.categoryName}`, path: `/ai/category/${a.categorySlug}/`, desc: '查看同场景分类特征与教程列表' },
        { title: 'AI 工具导航中心（8分类·12款）', path: '/lab/ai-tools/', desc: '浏览全部 AI 工具联网教程' },
        ...otherPeers,
        { title: '一级客户端教程中心', path: '/clients/', desc: '桌面 TUN 模式与移动端按需连接配置' },
        { title: 'Scamalytics IP 风险检测', path: '/tools/scamalytics/', desc: '排查出口IP欺诈分值与封控风险' }
      ]
    });

    const jsonLdList = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: `${a.name} 深度使用与联网配置完整指南`,
        description: a.metaDescription,
        inLanguage: 'zh-CN',
        datePublished: a.updatedAt || site.updatedAt,
        dateModified: a.updatedAt || site.updatedAt,
        author: { '@type': 'Organization', name: site.brandZh },
        publisher: buildPublisher(site),
        mainEntityOfPage: `${site.domain}${aiPath}`,
        image: `${site.domain}/assets/og-cover.svg`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '情报观察首页', item: `${site.domain}/` },
          { '@type': 'ListItem', position: 2, name: 'AI工具观察', item: `${site.domain}/lab/ai-tools/` },
          { '@type': 'ListItem', position: 3, name: a.name, item: `${site.domain}${aiPath}` }
        ]
      },
      buildFaqSchema(a.faqs)
    ];

    const html = renderPage({
      site,
      navigation,
      currentPath: aiPath,
      metaTitle: a.metaTitle,
      metaDescription: a.metaDescription,
      ogType: 'article',
      breadcrumbs: [
        { label: '情报观察首页', path: '/' },
        { label: 'AI工具观察', path: '/lab/ai-tools/' },
        { label: a.name, path: aiPath }
      ],
      mainHtml,
      rightRailHtml,
      jsonLdList
    });

    await writeRouteHtml(aiPath, html);
    canonicalUrls.push(`${site.domain}${aiPath}`);
  }

  // 10. 6 篇全平台客户端独立实操教程 (/clients/<os>/)
  for (const m of CLIENT_MANUALS) {
    const tocItems = m.sections.map((sec) => ({ id: sec.id, label: sec.heading }));
    if (m.faqs?.length) tocItems.push({ id: 'faq-section', label: '常见问题（FAQ）' });

    const mainHtml = `
      <article>
        <header class="page-header-card">
          <span class="page-badge">${esc(m.badge)}</span>
          <h1 class="page-title">${esc(m.title)}</h1>
          <p class="page-lead">${esc(m.lead)}</p>
          <div class="article-meta-bar">
            <span>资料来源：开源客户端内核文档与六端差异化实操库</span>
            <span>最近更新：${esc(m.updatedAt || site.updatedAt)}</span>
            <span>协议底座：23家品牌统一适用 VLESS · ${esc(m.readTime || '10 分钟')}</span>
          </div>
          <div class="hero-actions" style="margin-top:12px;">
            <a class="btn btn-primary" href="/clients/">返回一级客户端教程中心</a>
            <a class="btn btn-outline" href="/knowledge/troubleshooting/">五步故障排查决策树</a>
          </div>
        </header>
        ${renderSectionList(m.sections)}
        ${renderFaqSection(m.faqs)}
        <div class="disclosure-banner">${esc(site.disclosure)}</div>
      </article>
    `;

    const rightRailHtml = buildRightRail({
      site,
      services,
      tocItems,
      tutorialSidebar: m.rightRail
    });

    const jsonLdList = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: m.title,
        description: m.metaDescription,
        inLanguage: 'zh-CN',
        datePublished: m.updatedAt || site.updatedAt,
        dateModified: m.updatedAt || site.updatedAt,
        author: { '@type': 'Organization', name: site.brandZh },
        publisher: buildPublisher(site),
        mainEntityOfPage: `${site.domain}${m.path}`,
        image: `${site.domain}/assets/og-cover.svg`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '情报观察首页', item: `${site.domain}/` },
          { '@type': 'ListItem', position: 2, name: '客户端教程中心', item: `${site.domain}/clients/` },
          { '@type': 'ListItem', position: 3, name: m.title, item: `${site.domain}${m.path}` }
        ]
      },
      buildFaqSchema(m.faqs)
    ];

    const html = renderPage({
      site,
      navigation,
      currentPath: m.path,
      metaTitle: m.metaTitle,
      metaDescription: m.metaDescription,
      ogType: 'article',
      breadcrumbs: [
        { label: '情报观察首页', path: '/' },
        { label: '客户端教程中心', path: '/clients/' },
        { label: m.title, path: m.path }
      ],
      mainHtml,
      rightRailHtml,
      jsonLdList
    });

    await writeRouteHtml(m.path, html);
    canonicalUrls.push(`${site.domain}${m.path}`);
  }

  // 11. 404.html
  {
    const html404 = renderPage({
      site,
      navigation,
      currentPath: '/404.html',
      metaTitle: `页面未找到 (404) | ${site.brandZh}`,
      metaDescription: '请求的页面不存在或已迁移，请返回机场情报观察站首页或浏览左侧档案分类导航。',
      noindex: true,
      breadcrumbs: [
        { label: '情报观察首页', path: '/' },
        { label: '404 未找到', path: '/404.html' }
      ],
      mainHtml: `<section class="page-header-card">
        <span class="page-badge">STATUS // 404 NOT FOUND</span>
        <h1 class="page-title">未找到请求的档案页面</h1>
        <p class="page-lead">该路径可能已变更或不存在。你可以直接返回首页、查看23家机场品牌档案或浏览全部20篇研究文章索引。</p>
        <div class="hero-actions" style="margin-top:14px;">
          <a class="btn btn-primary" href="/">返回情报观察首页</a>
          <a class="btn btn-dark" href="/brands/">进入23家品牌档案</a>
          <a class="btn btn-outline" href="/articles/">查阅20篇研究索引</a>
        </div>
      </section>`,
      rightRailHtml: buildRightRail({
        site,
        services,
        relatedDossiers: dossiers.slice(0, 3),
        relatedTopics: [
          { title: '机场价格观察', path: '/pricing/', desc: '查看8元至30元起步价对照' },
          { title: '网络知识与故障排查', path: '/knowledge/troubleshooting/', desc: '快速排查连接问题' }
        ]
      })
    });
    await fs.writeFile(path.join(DIST, '404.html'), html404, 'utf8');
  }

  // 12. sitemap.xml（含全部规范页面，不含 /go/* 与 404.html）
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${canonicalUrls
  .map(
    (u) => `  <url>
    <loc>${esc(u)}</loc>
    <lastmod>${site.updatedAt}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');

  // 13. robots.txt 与 Cloudflare Pages _headers
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /go/

Sitemap: ${site.domain}/sitemap.xml
`;
  await fs.writeFile(path.join(DIST, 'robots.txt'), robotsTxt, 'utf8');

  const headersTxt = `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin

/assets/*
  Cache-Control: public, max-age=3600
`;
  await fs.writeFile(path.join(DIST, '_headers'), headersTxt, 'utf8');

  // 同步生成根目录 assets/、index.html（相对路径加载样式与图标）与 robots.txt 副本（dist/ 保持绝对路径供托管部署）
  const rootAssetsDir = path.join(ROOT, 'assets');
  await fs.rm(rootAssetsDir, { recursive: true, force: true });
  await fs.cp(ASSETS_DIST, rootAssetsDir, { recursive: true });
  const distIndexHtml = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');
  const rootIndexHtml = distIndexHtml.replace(/(href|src)="\/assets\//g, '$1="assets/');
  await fs.writeFile(path.join(ROOT, 'index.html'), rootIndexHtml, 'utf8');
  await fs.writeFile(path.join(ROOT, 'robots.txt'), robotsTxt, 'utf8');

  // 14. 生成服务端受控 302 映射（仅存 functions/ 与 api/，严禁写入 dist/）
  const targetEntries = rawServices.map((s) => [s.id, s.affiliate_url]);
  const targetObj = Object.fromEntries(targetEntries);
  const targetModuleCode = `// 自动生成自受控数据源 src/data/services.json，仅限服务端 302 重定向使用\nexport const GO_TARGETS = ${JSON.stringify(targetObj, null, 2)};\n`;

  await fs.mkdir(path.join(ROOT, 'functions'), { recursive: true });
  await fs.mkdir(path.join(ROOT, 'api'), { recursive: true });
  await fs.writeFile(path.join(ROOT, 'functions', '_go-targets.js'), targetModuleCode, 'utf8');
  await fs.writeFile(path.join(ROOT, 'api', '_go-targets.mjs'), targetModuleCode, 'utf8');

  console.log(`Build complete: ${canonicalUrls.length} canonical pages generated in dist/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
