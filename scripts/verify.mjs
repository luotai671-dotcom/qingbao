import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createAppServer } from '../server/server.mjs';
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
import { GOVERNANCE_PAGES } from '../src/data/content/governance-pages.mjs';
import { PILLAR_TOPICS_01_04 } from '../src/data/content/pillar-topics-01-04.mjs';
import { PILLAR_TOPICS_05_08 } from '../src/data/content/pillar-topics-05-08.mjs';
import { PILLAR_TOPICS_09_12 } from '../src/data/content/pillar-topics-09-12.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const EXPECTED_RANK_ORDER = [
  '闪电鼠',
  '大佬云',
  '环球梯',
  '云界线',
  '榴莲云',
  '神行加速',
  '极连云',
  '隐形人',
  '光年梯',
  '闪跃',
  '速界',
  '光速云',
  '鲲鹏加速',
  '飞V',
  '暮光加速',
  '星岛梦',
  '二猫云',
  '灵动云',
  '边缘节点',
  '浪网',
  '梯子云',
  '瞬云',
  '云图'
];

const FORBIDDEN_RANK_TERMS = [
  '固定第1名',
  '固定第2名',
  '固定第7名',
  '固定席位',
  '第3—6名固定池',
  '年度主推席位',
  '永久主推',
  '固定排名',
  '内部安排',
  '随机排序',
  '人为排序'
];

const LEGACY_BRAND_PATTERNS = [
  /机场\s*Lens/i,
  /机场\s*Pilot/i,
  /机场\s*Scope/i,
  /机场\s*Atlas/i,
  /全球机场研究所/,
  /jichangscope/i,
  /jichangatlas/i,
  /quanqiujichang/i
];

const FORBIDDEN_CODE_PATTERNS = [
  /\balert\s*\(/,
  /\bconfirm\s*\(/,
  /window\.confirm\s*\(/,
  /http-equiv=["']refresh["']/i,
  /file:\/\/\//i,
  /C:\\Users\\/i
];

const TIER1_KEYWORDS = [
  '机场推荐',
  '机场排行',
  '机场排名',
  '机场排行榜',
  '机场评测',
  '机场导航',
  '机场代理',
  '机场指南',
  '机场大全',
  '稳定机场',
  '靠谱机场',
  '好用的机场',
  '性价比机场',
  '机场价格',
  '梯子推荐',
  '科学上网'
];

const TIER2_KEYWORDS = [
  '便宜机场',
  '一元机场',
  '一分机场',
  '低价机场',
  '老牌机场',
  '高速机场',
  '专线机场',
  '低延迟机场',
  '大流量机场',
  '月付机场',
  '季付机场',
  '年付机场',
  '不限时机场',
  '永久流量套餐',
  '备用机场',
  '免费机场',
  '免费梯子',
  '机场优惠码',
  '机场套餐推荐',
  '机场价格对比',
  '机场性价比排行'
];

const YEAR_KEYWORDS = ['2027机场推荐', '2027机场排行', '2027机场评测'];

function countZh(str) {
  return (String(str || '').match(/[\u4e00-\u9fff]/g) || []).length;
}

function getSectionsBodyText(sections = []) {
  let text = '';
  for (const s of sections) {
    if (s.paragraphs) text += ` ${s.paragraphs.join(' ')}`;
    if (s.bullets) text += ` ${s.bullets.join(' ')}`;
    if (s.steps) text += ` ${s.steps.join(' ')}`;
    if (s.table) {
      text += ` ${(s.table.headers || []).join(' ')}`;
      for (const row of s.table.rows || []) text += ` ${row.join(' ')}`;
    }
    if (s.callout) {
      if (typeof s.callout === 'string') text += ` ${s.callout}`;
      else text += ` ${s.callout.text || ''}`;
    }
  }
  return text;
}

function measureSectionsZh(sections = []) {
  return countZh(getSectionsBodyText(sections));
}

function getToolBodyText(tool) {
  return [
    ...(tool.intro || []),
    ...(tool.principle || []),
    ...(tool.steps || []),
    ...(tool.resultAnalysis || []),
    ...(tool.resultTable?.headers || []),
    ...((tool.resultTable?.rows || []).flat()),
    ...(tool.limitations || [])
  ].join(' ');
}

function getLastSectionTail(sections = []) {
  for (let i = (sections || []).length - 1; i >= 0; i -= 1) {
    const s = sections[i];
    if (s.callout) return typeof s.callout === 'string' ? s.callout : s.callout.text || '';
    if (s.bullets?.length) return s.bullets[s.bullets.length - 1];
    if (s.steps?.length) return s.steps[s.steps.length - 1];
    if (s.paragraphs?.length) return s.paragraphs[s.paragraphs.length - 1];
  }
  return '';
}

function makeCjk4GramSet(text) {
  const clean = String(text || '').replace(/[^\u4e00-\u9fff]/g, '');
  const set = new Set();
  for (let i = 0; i <= clean.length - 4; i += 1) {
    set.add(clean.slice(i, i + 4));
  }
  return set;
}

function jaccardSimilarity(setA, setB) {
  if (setA.size === 0 || setB.size === 0) return 0;
  let inter = 0;
  const [small, large] = setA.size <= setB.size ? [setA, setB] : [setB, setA];
  for (const g of small) {
    if (large.has(g)) inter += 1;
  }
  return inter / (setA.size + setB.size - inter);
}

function decodeHtmlAndStripTags(htmlStr) {
  return String(htmlStr || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&')
    .trim();
}

async function walkFiles(dir) {
  const out = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walkFiles(p)));
    else out.push(p);
  }
  return out;
}

function assert(cond, message, failures) {
  if (!cond) failures.push(message);
}

function minMaxRange(arr) {
  return { min: Math.min(...arr), max: Math.max(...arr) };
}

async function main() {
  const failures = [];
  const site = JSON.parse(await fs.readFile(path.join(ROOT, 'src', 'data', 'site.json'), 'utf8'));
  const services = JSON.parse(await fs.readFile(path.join(ROOT, 'src', 'data', 'services.json'), 'utf8'));
  const dossiers = [...DOSSIERS_PART_1, ...DOSSIERS_PART_2];
  const brandReviewsMap = {
    ...BRAND_REVIEWS_01_06,
    ...BRAND_REVIEWS_07_12,
    ...BRAND_REVIEWS_13_18,
    ...BRAND_REVIEWS_19_23
  };
  const techArticles = [...TECH_01_06, ...TECH_07_11];
  const tools = [...TOOLS_01_06, ...TOOLS_07_11];
  const aiTools = [...AI_TOOLS_01_05, ...AI_TOOLS_06_09, ...AI_TOOLS_10_12];
  const pillarTopics = [...PILLAR_TOPICS_01_04, ...PILLAR_TOPICS_05_08, ...PILLAR_TOPICS_09_12];
  const dossierSlugs = new Set(dossiers.map((d) => d.slug));

  // 1. 23 家服务商数据源顺序与字段核验
  assert(services.length === 23, `services.json 应有23家品牌，实际为 ${services.length}`, failures);
  for (let i = 0; i < EXPECTED_RANK_ORDER.length; i += 1) {
    const s = services[i];
    assert(s && s.rank === i + 1 && s.name === EXPECTED_RANK_ORDER[i], `23家排名顺序异常 [${i + 1}]: 期望 ${EXPECTED_RANK_ORDER[i]}，实际 ${s?.name} (rank=${s?.rank})`, failures);
    assert(s && s.protocol === 'VLESS', `${s?.name} 协议字段异常: ${s?.protocol}`, failures);
    assert(s && /^https?:\/\//.test(s.affiliate_url) && s.affiliate_url.includes('code='), `${s?.name} affiliate_url 缺少推广链接或邀请码`, failures);
  }
  assert(dossiers.length === 20, `核心研究文章应有20篇，实际为 ${dossiers.length}`, failures);
  assert(BUDGET_ARTICLES.length === 8, `四类低价文章应有8篇，实际为 ${BUDGET_ARTICLES.length}`, failures);
  assert(techArticles.length === 11, `技术专题文章应有11篇，实际为 ${techArticles.length}`, failures);
  assert(tools.length === 11, `网络工具文章应有11篇，实际为 ${tools.length}`, failures);
  assert(AI_CATEGORIES.length === 8, `AI分类专页应有8个，实际为 ${AI_CATEGORIES.length}`, failures);
  assert(aiTools.length === 12, `AI工具文章应有12篇，实际为 ${aiTools.length}`, failures);
  assert(CLIENT_MANUALS.length === 6, `客户端系统手册应有6篇，实际为 ${CLIENT_MANUALS.length}`, failures);
  assert(GOVERNANCE_PAGES.length === 5, `规范与声明页应有5个，实际为 ${GOVERNANCE_PAGES.length}`, failures);
  assert(pillarTopics.length === 12, `核心大词专题页应有12个，实际为 ${pillarTopics.length}`, failures);

  for (const p of [...PAGES, ...pillarTopics]) {
    for (const sl of p.relatedDossiers || []) {
      assert(dossierSlugs.has(sl), `悬空关联档案检查失败: ${p.path} -> ${sl}`, failures);
    }
  }

  // 2. 内容质量、篇幅（1500+中文字符）、FAQ（>=3条且>=200字）及全站段落去重检查
  const seenParagraphs = new Map();

  function trackParagraphs(articleKey, paragraphs = []) {
    for (const raw of paragraphs) {
      const norm = String(raw || '').replace(/\s+/g, ' ').trim();
      if (countZh(norm) < 40) continue;
      if (seenParagraphs.has(norm)) {
        const prev = seenParagraphs.get(norm);
        if (prev !== articleKey) {
          failures.push(`重复长段落检测: ${articleKey} 与 ${prev} 存在相同段落 "${norm.slice(0, 36)}..."`);
        }
      } else {
        seenParagraphs.set(norm, articleKey);
      }
    }
  }

  const auditArticles = [];
  const pushAuditArticle = (entry) => {
    auditArticles.push({
      ...entry,
      dedupStatus: 'PASS'
    });
  };

  const dossierZhList = [];
  const dossierFaqZhList = [];
  for (const d of dossiers) {
    const zh = measureSectionsZh(d.sections);
    const faqZh = (d.faqs || []).reduce((acc, f) => acc + countZh(f.a), 0);
    dossierZhList.push(zh);
    dossierFaqZhList.push(faqZh);
    assert(d.sections?.length === 3, `研报 ${d.id} 应有3个小节，实际 ${d.sections?.length}`, failures);
    assert(zh >= 1500, `研报 ${d.id} (${d.slug}) 正文字数不足1500汉字（当前 ${zh}）`, failures);
    assert(d.faqs?.length >= 3 && d.faqs?.length <= 5, `研报 ${d.id} FAQ 数量异常 (${d.faqs?.length})`, failures);
    assert(faqZh >= 200, `研报 ${d.id} FAQ 回答不足200汉字（当前 ${faqZh}）`, failures);
    const dText = d.sections.map((s) => [...(s.paragraphs || []), ...(s.bullets || [])].join(' ')).join(' ');
    const dInlineLinks = (dText.match(/\]\(\/[^)]+\)/g) || []).length;
    assert(dInlineLinks >= 3, `研报 ${d.id} (${d.slug}) 正文相关内链不足3条（当前 ${dInlineLinks}）`, failures);
    for (const sec of d.sections || []) trackParagraphs(`dossier:${d.slug}`, sec.paragraphs);
    pushAuditArticle({
      id: d.id,
      category: '20个核心研究问题',
      title: d.title,
      url: `/dossier/${d.slug}/`,
      pureZh: zh,
      faqCount: d.faqs?.length || 0,
      faqZh,
      h2s: (d.sections || []).map((s) => s.heading),
      firstParagraph: d.sections?.[0]?.paragraphs?.[0] || '',
      lastParagraph: getLastSectionTail(d.sections),
      proseText: getSectionsBodyText(d.sections)
    });
  }

  const pillarZhList = [];
  const pillarFaqZhList = [];
  for (const p of pillarTopics) {
    const zh = measureSectionsZh(p.sections);
    const faqZh = (p.faqs || []).reduce((acc, f) => acc + countZh(f.a), 0);
    pillarZhList.push(zh);
    pillarFaqZhList.push(faqZh);
    assert(p.sections?.length === 3, `大词专题 ${p.id} (${p.path}) 应有3个小节，实际 ${p.sections?.length}`, failures);
    assert(zh >= 1500, `大词专题 ${p.id} (${p.path}) 正文字数不足1500汉字（当前 ${zh}）`, failures);
    assert(p.faqs?.length >= 3 && p.faqs?.length <= 5, `大词专题 ${p.id} FAQ 数量异常 (${p.faqs?.length})`, failures);
    assert(faqZh >= 200, `大词专题 ${p.id} FAQ 回答不足200汉字（当前 ${faqZh}）`, failures);
    const pText = p.sections
      .map((s) => [...(s.paragraphs || []), ...(s.bullets || []), ...(s.table ? (s.table.rows || []).flat() : [])].join(' '))
      .join(' ');
    const pInlineLinks = (pText.match(/\]\(\/[^)]+\)/g) || []).length;
    assert(pInlineLinks >= 3, `大词专题 ${p.id} (${p.path}) 正文相关内链不足3条（当前 ${pInlineLinks}）`, failures);
    for (const sec of p.sections || []) trackParagraphs(`pillar:${p.path}`, sec.paragraphs);
    pushAuditArticle({
      id: p.id,
      category: '12大词与核心专题',
      title: p.title,
      url: p.path,
      pureZh: zh,
      faqCount: p.faqs?.length || 0,
      faqZh,
      h2s: (p.sections || []).map((s) => s.heading),
      firstParagraph: p.sections?.[0]?.paragraphs?.[0] || '',
      lastParagraph: getLastSectionTail(p.sections),
      proseText: getSectionsBodyText(p.sections)
    });
  }

  for (const p of PAGES) {
    const faqZh = (p.faqs || []).reduce((acc, f) => acc + countZh(f.a), 0);
    assert((p.faqs || []).length >= 3 && faqZh >= 200, `专题枢纽 ${p.path} FAQ 不达标 (count=${p.faqs?.length}, zh=${faqZh})`, failures);
  }
  const aiToolSlugSet = new Set(aiTools.map((a) => a.slug));
  for (const c of AI_CATEGORIES) {
    const ovZh = (c.overview || []).reduce((acc, p) => acc + countZh(p), 0);
    const faqZh = (c.faqs || []).reduce((acc, f) => acc + countZh(f.a), 0);
    assert(ovZh >= 250, `AI分类专页 ${c.slug} 概述不足250汉字 (zh=${ovZh})`, failures);
    assert((c.toolSlugs || []).length >= 1 && c.toolSlugs.every((sl) => aiToolSlugSet.has(sl)), `AI分类专页 ${c.slug} 工具列表异常`, failures);
    assert((c.faqs || []).length >= 3 && faqZh >= 200, `AI分类专页 ${c.slug} FAQ 不达标 (count=${c.faqs?.length}, zh=${faqZh})`, failures);
  }

  const brandZhList = [];
  const brandFaqZhList = [];
  for (const s of services) {
    const rev = brandReviewsMap[s.id];
    assert(Boolean(rev), `缺少品牌独立评测文章: ${s.id}`, failures);
    if (!rev) continue;
    const baseText = `${rev.basicProfile || ''} ${rev.planInfo || ''} ${rev.clientCompat || ''} ${rev.peerComparison || ''}`;
    const zh = countZh(baseText) + measureSectionsZh(rev.reviewSections);
    const faqZh = (rev.faqs || []).reduce((acc, f) => acc + countZh(f.a), 0);
    brandZhList.push(zh);
    brandFaqZhList.push(faqZh);
    assert(rev.reviewSections?.length >= 3, `品牌 ${s.id} 深度小节不足3个 (${rev.reviewSections?.length})`, failures);
    assert(zh >= 1500, `品牌 ${s.id} (${s.name}) 档案正文字数不足1500汉字（当前 ${zh}）`, failures);
    assert(rev.faqs?.length >= 3 && rev.faqs?.length <= 5, `品牌 ${s.id} FAQ 数量异常 (${rev.faqs?.length})`, failures);
    assert(faqZh >= 200, `品牌 ${s.id} FAQ 回答不足200汉字（当前 ${faqZh}）`, failures);
    trackParagraphs(`brand:${s.id}`, [rev.basicProfile, rev.planInfo, rev.clientCompat, rev.peerComparison]);
    for (const sec of rev.reviewSections || []) trackParagraphs(`brand:${s.id}`, sec.paragraphs);
    pushAuditArticle({
      id: `BR-${String(s.rank).padStart(2, '0')}`,
      category: '23家机场品牌评测档案',
      title: `${s.name}机场评测与档案资料`,
      url: `/brands/${s.id}/`,
      pureZh: zh,
      faqCount: rev.faqs?.length || 0,
      faqZh,
      h2s: (rev.reviewSections || []).map((sec) => sec.heading),
      firstParagraph: rev.basicProfile || '',
      lastParagraph: getLastSectionTail(rev.reviewSections),
      proseText: `${baseText} ${getSectionsBodyText(rev.reviewSections)}`
    });
  }

  const budgetZhList = [];
  const budgetFaqZhList = [];
  for (const b of BUDGET_ARTICLES) {
    const zh = measureSectionsZh(b.sections);
    const faqZh = (b.faqs || []).reduce((acc, f) => acc + countZh(f.a), 0);
    budgetZhList.push(zh);
    budgetFaqZhList.push(faqZh);
    assert(b.sections?.length === 3, `低价专题 ${b.id} 应有3个小节，实际 ${b.sections?.length}`, failures);
    assert(zh >= 1500, `低价专题 ${b.id} (${b.slug}) 正文字数不足1500汉字（当前 ${zh}）`, failures);
    assert(b.faqs?.length >= 3 && b.faqs?.length <= 5, `低价专题 ${b.id} FAQ 数量异常 (${b.faqs?.length})`, failures);
    assert(faqZh >= 200, `低价专题 ${b.id} FAQ 回答不足200汉字（当前 ${faqZh}）`, failures);
    for (const sec of b.sections || []) trackParagraphs(`budget:${b.slug}`, sec.paragraphs);
    pushAuditArticle({
      id: b.id,
      category: `低价机场专题(${b.category})`,
      title: b.title,
      url: `/budget/${b.slug}/`,
      pureZh: zh,
      faqCount: b.faqs?.length || 0,
      faqZh,
      h2s: (b.sections || []).map((s) => s.heading),
      firstParagraph: b.sections?.[0]?.paragraphs?.[0] || '',
      lastParagraph: getLastSectionTail(b.sections),
      proseText: getSectionsBodyText(b.sections)
    });
  }

  const techZhList = [];
  const techFaqZhList = [];
  for (const t of techArticles) {
    const zh = measureSectionsZh(t.sections);
    const faqZh = (t.faqs || []).reduce((acc, f) => acc + countZh(f.a), 0);
    techZhList.push(zh);
    techFaqZhList.push(faqZh);
    assert(t.sections?.length === 3, `技术专题 ${t.id} 应有3个小节，实际 ${t.sections?.length}`, failures);
    assert(zh >= 1500, `技术专题 ${t.id} (${t.slug}) 正文字数不足1500汉字（当前 ${zh}）`, failures);
    assert(t.faqs?.length >= 3 && t.faqs?.length <= 5, `技术专题 ${t.id} FAQ 数量异常 (${t.faqs?.length})`, failures);
    assert(faqZh >= 200, `技术专题 ${t.id} FAQ 回答不足200汉字（当前 ${faqZh}）`, failures);
    for (const sec of t.sections || []) trackParagraphs(`tech:${t.slug}`, sec.paragraphs);
    pushAuditArticle({
      id: t.id,
      category: `技术专题(${t.category})`,
      title: t.title,
      url: `/tech/${t.slug}/`,
      pureZh: zh,
      faqCount: t.faqs?.length || 0,
      faqZh,
      h2s: (t.sections || []).map((s) => s.heading),
      firstParagraph: t.sections?.[0]?.paragraphs?.[0] || '',
      lastParagraph: getLastSectionTail(t.sections),
      proseText: getSectionsBodyText(t.sections)
    });
  }

  const toolsZhList = [];
  const toolsFaqZhList = [];
  for (let idx = 0; idx < tools.length; idx += 1) {
    const tool = tools[idx];
    const toolBody = getToolBodyText(tool);
    const zh = countZh(toolBody);
    const faqZh = (tool.faqs || []).reduce((acc, f) => acc + countZh(f.a), 0);
    toolsZhList.push(zh);
    toolsFaqZhList.push(faqZh);
    const toolHeadings = [
      tool.headings?.intro,
      tool.headings?.principle,
      tool.headings?.steps,
      tool.headings?.results,
      tool.headings?.limits
    ].filter(Boolean);
    assert(toolHeadings.length === 5, `工具 ${tool.slug} 缺少5个差异化 headings 标题（实际 ${toolHeadings.length}）`, failures);
    assert(tool.intro?.length >= 1, `工具 ${tool.slug} 缺少工具介绍`, failures);
    assert(tool.principle?.length >= 1, `工具 ${tool.slug} 缺少检测原理`, failures);
    assert(tool.steps?.length >= 3, `工具 ${tool.slug} 缺少操作步骤`, failures);
    assert(tool.resultAnalysis?.length >= 1 && tool.resultTable?.rows?.length >= 2, `工具 ${tool.slug} 缺少结果分析`, failures);
    assert(tool.limitations?.length >= 2, `工具 ${tool.slug} 缺少使用限制`, failures);
    assert(zh >= 1500, `网络工具 ${tool.slug} (${tool.name}) 纯正文字数不足1500汉字（当前 ${zh}）`, failures);
    const toolInlineLinks = (toolBody.match(/\]\(\/[^)]+\)/g) || []).length;
    assert(toolInlineLinks >= 3, `网络工具 ${tool.slug} 正文站内相关内链不足3条（当前 ${toolInlineLinks}）`, failures);
    assert(Boolean(tool.officialUrl), `工具 ${tool.slug} 缺少官网入口`, failures);
    assert(tool.faqs?.length >= 3 && tool.faqs?.length <= 5 && faqZh >= 200, `工具 ${tool.slug} FAQ 不达标 (count=${tool.faqs?.length}, zh=${faqZh})`, failures);
    trackParagraphs(`tool:${tool.slug}`, [...(tool.intro || []), ...(tool.principle || []), ...(tool.resultAnalysis || [])]);
    pushAuditArticle({
      id: `NT-${String(idx + 1).padStart(2, '0')}`,
      category: '网络工具教程',
      title: `${tool.name} — 原理讲解、实操步骤与结果分析教程`,
      url: `/tools/${tool.slug}/`,
      pureZh: zh,
      faqCount: tool.faqs?.length || 0,
      faqZh,
      h2s: toolHeadings,
      firstParagraph: tool.intro?.[0] || '',
      lastParagraph: tool.limitations?.[tool.limitations.length - 1] || '',
      proseText: toolBody
    });
  }

  const aiZhList = [];
  const aiFaqZhList = [];
  const seenAiH2 = new Set();
  for (const a of aiTools) {
    const zh = measureSectionsZh(a.sections);
    const faqZh = (a.faqs || []).reduce((acc, f) => acc + countZh(f.a), 0);
    aiZhList.push(zh);
    aiFaqZhList.push(faqZh);
    assert(Boolean(a.officialUrl), `AI工具 ${a.slug} 缺少官网入口`, failures);
    assert((a.sections || []).length >= 5, `AI工具 ${a.slug} 应有至少5个独立小节，实际 ${a.sections?.length}`, failures);
    assert(zh >= 1500, `AI工具 ${a.slug} (${a.name}) 正文字数不足1500汉字（当前 ${zh}）`, failures);
    const hasSteps = (a.sections || []).some((s) => (s.steps || []).length >= 3);
    assert(hasSteps, `AI工具 ${a.slug} 缺少可执行的分步操作流程 steps`, failures);
    const aText = (a.sections || [])
      .map((s) => [...(s.paragraphs || []), ...(s.bullets || []), ...(s.steps || []), ...(s.table ? (s.table.rows || []).flat() : [])].join(' '))
      .join(' ');
    const aInlineLinks = (aText.match(/\]\(\/[^)]+\)/g) || []).length;
    assert(aInlineLinks >= 3, `AI工具 ${a.slug} 正文站内相关内链不足3条（当前 ${aInlineLinks}）`, failures);
    assert((a.relatedArticles || []).length >= 3, `AI工具 ${a.slug} 缺少相关文章推荐列表`, failures);
    assert((a.faqs || []).length >= 3 && a.faqs.length <= 5 && faqZh >= 200, `AI工具 ${a.slug} FAQ 不达标 (count=${a.faqs?.length}, zh=${faqZh})`, failures);
    for (const sec of a.sections || []) {
      assert(!seenAiH2.has(sec.heading), `AI工具文章 H2 小节标题重复: "${sec.heading}" (${a.slug})`, failures);
      seenAiH2.add(sec.heading);
      trackParagraphs(`ai:${a.slug}`, sec.paragraphs);
    }
    pushAuditArticle({
      id: `AI-${String(aiZhList.length).padStart(2, '0')}`,
      category: `AI工具观察(${a.categoryName || a.category})`,
      title: `${a.name}（${a.tagline}）`,
      url: `/ai/${a.slug}/`,
      pureZh: zh,
      faqCount: a.faqs?.length || 0,
      faqZh,
      h2s: (a.sections || []).map((sec) => sec.heading),
      firstParagraph: a.sections?.[0]?.paragraphs?.[0] || '',
      lastParagraph: getLastSectionTail(a.sections),
      proseText: getSectionsBodyText(a.sections)
    });
  }

  const clientZhList = [];
  const clientFaqZhList = [];
  const seenClientH2 = new Set();
  for (const m of CLIENT_MANUALS) {
    const zh = measureSectionsZh(m.sections);
    const faqZh = (m.faqs || []).reduce((acc, f) => acc + countZh(f.a), 0);
    clientZhList.push(zh);
    clientFaqZhList.push(faqZh);
    assert(m.sections?.length >= 7, `客户端手册 ${m.path} 章节不足7节 (${m.sections?.length})`, failures);
    assert(zh >= 1500, `客户端手册 ${m.path} (${m.title}) 正文字数不足1500汉字（当前 ${zh}）`, failures);
    const hasSteps = (m.sections || []).some((s) => (s.steps || []).length >= 3);
    const hasTable = (m.sections || []).some((s) => (s.table?.rows || []).length >= 3);
    assert(hasSteps, `客户端手册 ${m.path} 缺少具体实操步骤 steps`, failures);
    assert(hasTable, `客户端手册 ${m.path} 缺少选型或错误代码对照表 table`, failures);
    const mText = (m.sections || [])
      .map((s) => [...(s.paragraphs || []), ...(s.bullets || []), ...(s.steps || [])].join(' '))
      .join(' ');
    const mInlineLinks = (mText.match(/\]\(\/[^)]+\)/g) || []).length;
    assert(mInlineLinks >= 3, `客户端手册 ${m.path} 正文内部链接不足3条（当前 ${mInlineLinks}）`, failures);
    const rr = m.rightRail || {};
    for (const key of ['systemTutorials', 'recommendedClients', 'configGuides', 'commonFaults', 'relatedArticles', 'relatedTech']) {
      assert((rr[key] || []).length >= 2, `客户端手册 ${m.path} 右侧栏模块 ${key} 缺少有效链接`, failures);
    }
    assert(m.faqs?.length >= 3 && m.faqs.length <= 5 && faqZh >= 200, `客户端手册 ${m.path} FAQ 不达标 (count=${m.faqs?.length}, zh=${faqZh})`, failures);
    for (const sec of m.sections || []) {
      assert(!seenClientH2.has(sec.heading), `客户端手册 H2 标题跨平台重复: "${sec.heading}" (${m.path})`, failures);
      seenClientH2.add(sec.heading);
      trackParagraphs(`client:${m.os}`, sec.paragraphs);
    }
    pushAuditArticle({
      id: `OS-${String(clientZhList.length).padStart(2, '0')}`,
      category: `客户端手册(${m.os})`,
      title: m.title,
      url: m.path,
      pureZh: zh,
      faqCount: m.faqs?.length || 0,
      faqZh,
      h2s: (m.sections || []).map((sec) => sec.heading),
      firstParagraph: m.sections?.[0]?.paragraphs?.[0] || '',
      lastParagraph: getLastSectionTail(m.sections),
      proseText: getSectionsBodyText(m.sections)
    });
  }

  // 第四阶段：103 篇全站文章 10 项强制去重与首尾差异化检验
  assert(auditArticles.length >= 30, `全站独立文章应不少于 30 篇，实际 ${auditArticles.length}`, failures);
  const seenArticleUrls = new Set();
  const seenArticleH2s = new Map();
  const seenArticleSignatures = new Map();
  const seenOpeners = new Map();
  const seenClosers = new Map();
  const clichéRegex = /随着互联网的发展|在如今的网络环境中|很多用户都在关注/;
  for (const art of auditArticles) {
    assert(!seenArticleUrls.has(art.url), `文章 URL 重复: ${art.url}`, failures);
    seenArticleUrls.add(art.url);

    for (const h2 of art.h2s) {
      const normH2 = String(h2 || '').replace(/\s+/g, ' ').trim();
      if (seenArticleH2s.has(normH2)) {
        failures.push(`全站文章 H2 小节标题重复: "${normH2}" (${art.url} 与 ${seenArticleH2s.get(normH2)})`);
      } else {
        seenArticleH2s.set(normH2, art.url);
      }
    }

    const sig = art.h2s.map((h) => String(h || '').trim()).join(' | ');
    if (seenArticleSignatures.has(sig)) {
      failures.push(`文章结构小节签名重复: ${art.url} 与 ${seenArticleSignatures.get(sig)}`);
    } else {
      seenArticleSignatures.set(sig, art.url);
    }

    const cleanOpen = String(art.firstParagraph || '').replace(/\s+/g, ' ').trim();
    assert(!clichéRegex.test(cleanOpen), `文章开篇触发禁用套话模板 (${art.url}): "${cleanOpen.slice(0, 30)}"`, failures);
    const openKey = cleanOpen.replace(/[^\u4e00-\u9fffA-Za-z0-9]/g, '').slice(0, 30);
    assert(openKey.length >= 20, `文章开篇过短 (${art.url})`, failures);
    if (seenOpeners.has(openKey)) {
      failures.push(`文章开头段落前30字重复: ${art.url} 与 ${seenOpeners.get(openKey)}`);
    } else {
      seenOpeners.set(openKey, art.url);
    }

    const cleanClose = String(art.lastParagraph || '').replace(/\s+/g, ' ').trim();
    const closeKey = cleanClose.replace(/[^\u4e00-\u9fffA-Za-z0-9]/g, '').slice(-30);
    assert(closeKey.length >= 20, `文章结尾段落过短 (${art.url})`, failures);
    if (seenClosers.has(closeKey)) {
      failures.push(`文章结尾段落后30字重复: ${art.url} 与 ${seenClosers.get(closeKey)}`);
    } else {
      seenClosers.set(closeKey, art.url);
    }

    art.grams = makeCjk4GramSet(art.proseText);
  }

  let maxJaccard = 0;
  let maxJaccardPair = '';
  for (let i = 0; i < auditArticles.length; i += 1) {
    for (let j = i + 1; j < auditArticles.length; j += 1) {
      const sim = jaccardSimilarity(auditArticles[i].grams, auditArticles[j].grams);
      if (sim > maxJaccard) {
        maxJaccard = sim;
        maxJaccardPair = `${auditArticles[i].url} <-> ${auditArticles[j].url}`;
      }
      if (sim >= 0.15) {
        failures.push(`文章正文 4-gram 相似度过高 (${sim.toFixed(3)} >= 0.15): ${auditArticles[i].url} <-> ${auditArticles[j].url}`);
      }
    }
  }

  for (const g of GOVERNANCE_PAGES) {
    const faqZh = (g.faqs || []).reduce((acc, f) => acc + countZh(f.a), 0);
    assert(g.sections?.length >= 3, `规范页面 ${g.path} 小节不足3节`, failures);
    assert(g.faqs?.length >= 3 && faqZh >= 200, `规范页面 ${g.path} FAQ 不达标 (zh=${faqZh})`, failures);
  }

  // 3. 静态文件合规、遗留品牌清理与关键词矩阵覆盖扫描
  const distFiles = await walkFiles(DIST);
  const affiliateDomainsAndCodes = [];
  for (const s of services) {
    const u = new URL(s.affiliate_url);
    affiliateDomainsAndCodes.push(s.affiliate_url, u.hostname);
    const codeMatch = s.affiliate_url.match(/code=([^&]+)/);
    if (codeMatch) affiliateDomainsAndCodes.push(codeMatch[1]);
  }

  let combinedDistHtml = '';
  let totalHtmlFiles = 0;

  for (const f of distFiles) {
    const rel = path.relative(DIST, f);
    const ext = path.extname(f).toLowerCase();
    if (!['.html', '.js', '.css', '.xml', '.txt', '.svg', '.webmanifest', '.json'].includes(ext)) continue;
    const text = await fs.readFile(f, 'utf8');

    for (const token of affiliateDomainsAndCodes) {
      assert(!text.includes(token), `AFF泄露风险: dist/${rel} 包含敏感字段 "${token}"`, failures);
    }
    for (const term of FORBIDDEN_RANK_TERMS) {
      assert(!text.includes(term), `规范四违规: dist/${rel} 包含禁止标签 "${term}"`, failures);
    }
    for (const pat of LEGACY_BRAND_PATTERNS) {
      assert(!pat.test(text), `品牌残留违规: dist/${rel} 匹配历史博客名 ${pat}`, failures);
    }
    for (const pat of FORBIDDEN_CODE_PATTERNS) {
      assert(!pat.test(text), `脚本/路径违规: dist/${rel} 匹配 ${pat}`, failures);
    }
    if (ext === '.html') {
      totalHtmlFiles += 1;
      combinedDistHtml += `\n${text}`;
      assert(!/<a\b[^>]*href=["'][^"']*sitemap\.xml[^"']*["']/i.test(text), `规范三违规: dist/${rel} 存在可点击 sitemap.xml 链接`, failures);
      assert(!/(href|src)=["'][^"']*\\[^"']*["']/i.test(text), `路径反斜杠违规: dist/${rel}`, failures);
    }
  }

  const tier1Hits = TIER1_KEYWORDS.filter((kw) => combinedDistHtml.includes(kw));
  const tier2Hits = TIER2_KEYWORDS.filter((kw) => combinedDistHtml.includes(kw));
  const yearHits = YEAR_KEYWORDS.filter((kw) => combinedDistHtml.includes(kw));
  const brandEvalHits = services.filter((s) => combinedDistHtml.includes(`${s.name}机场评测`));
  for (const kw of TIER1_KEYWORDS) assert(combinedDistHtml.includes(kw), `一级核心词未覆盖: ${kw}`, failures);
  for (const kw of TIER2_KEYWORDS) assert(combinedDistHtml.includes(kw), `二级商业词未覆盖: ${kw}`, failures);
  for (const kw of YEAR_KEYWORDS) assert(combinedDistHtml.includes(kw), `年份前瞻词未覆盖: ${kw}`, failures);
  for (const s of services) assert(combinedDistHtml.includes(`${s.name}机场评测`), `三级品牌长尾词未覆盖: ${s.name}机场评测`, failures);

  // 4. 启动内置 HTTP 预览服务器进行全站实时验收
  const server = await createAppServer({
    distDir: DIST,
    servicesPath: path.join(ROOT, 'src', 'data', 'services.json')
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const canonicalPaths = [
      '/',
      ...PAGES.map((p) => p.path),
      ...pillarTopics.map((p) => p.path),
      ...services.map((s) => `/brands/${s.id}/`),
      ...dossiers.map((d) => `/dossier/${d.slug}/`),
      ...BUDGET_ARTICLES.map((b) => `/budget/${b.slug}/`),
      ...techArticles.map((t) => `/tech/${t.slug}/`),
      ...tools.map((t) => `/tools/${t.slug}/`),
      ...AI_CATEGORIES.map((c) => `/ai/category/${c.slug}/`),
      ...aiTools.map((a) => `/ai/${a.slug}/`),
      ...CLIENT_MANUALS.map((m) => m.path)
    ];

    const expectedTotal = 1 + PAGES.length + pillarTopics.length + 23 + 20 + 8 + 11 + 11 + 8 + 12 + 6;
    assert(expectedTotal === 134, `期望全站规范路径数为 134，当前计算值为 ${expectedTotal}`, failures);
    assert(canonicalPaths.length === expectedTotal, `全站规范路径应为 ${expectedTotal} 个，实际 ${canonicalPaths.length}`, failures);

    const seenTitles = new Set();
    const seenH1s = new Set();
    const seenDescriptions = new Set();
    const seenCanonicals = new Set();
    const seenFaqQuestions = new Map();
    const seenFaqAnswers = new Map();
    const allSiteFaqs = [];
    const pageAnchors = new Map();
    const allInternalLinks = new Set();
    const allAssetPaths = new Set();

    const pureTechNoCtaRoutes = new Set([
      '/tech/iepl/',
      '/tech/iplc/',
      '/tech/vless-protocol/',
      '/tech/reality-protocol/',
      '/tech/dns-diagnostics/',
      '/tech/webrtc-detection/',
      '/tech/ipv4-vs-ipv6/',
      '/tech/latency-packet-loss-routing/',
      '/tech/network-stability-troubleshooting/'
    ]);

    const footerRequiredMarkers = [
      '/assets/logo.svg',
      '/assets/logo-dark.svg',
      '/assets/favicon.svg',
      '机场情报观察站',
      'AIRPORT INTELLIGENCE OBSERVATORY',
      '情报观察',
      '线路与技术',
      '客户端与应用',
      '规范与声明',
      '/evaluation-standards/',
      '/commercial-disclosure/',
      '/privacy-policy/',
      '/disclaimer/',
      '/contact/'
    ];

    let faqVerifiedPages = 0;
    let articlePagesChecked = 0;
    let breadcrumbsVerifiedPages = 0;
    let totalImgsChecked = 0;
    const routeHtmlMap = new Map();
    const htmlByteSizes = [];
    const fetchLatenciesMs = [];
    const seenGoCtaLabels = new Set();
    const allowedGoCtaLabels = new Set(['官方购买', '查看套餐', '访问品牌官网', '了解品牌详情']);
    const requiredOgProps = ['og:type', 'og:locale', 'og:site_name', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt'];
    const requiredTwitterNames = ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image'];

    for (const route of canonicalPaths) {
      const variants = route === '/' ? ['/'] : [route, route.replace(/\/$/, '')];
      let html = '';

      for (const v of variants) {
        const t0 = process.hrtime.bigint();
        const res = await fetch(`${baseUrl}${v}`, { redirect: 'manual' });
        const body = await res.text();
        const t1 = process.hrtime.bigint();
        fetchLatenciesMs.push(Number(t1 - t0) / 1e6);
        assert(res.status === 200, `路由 ${v} 期望 HTTP 200，实际返回 ${res.status}`, failures);
        if (v === route) html = body;
      }

      routeHtmlMap.set(route, html);
      htmlByteSizes.push(Buffer.byteLength(html, 'utf8'));

      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
      const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
      const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
      const h2Matches = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)];
      const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i);

      assert(Boolean(titleMatch && titleMatch[1].trim()), `${route} 缺少 <title>`, failures);
      assert(Boolean(descMatch && descMatch[1].trim()), `${route} 缺少 meta description`, failures);
      assert(canonMatch && canonMatch[1] === `${site.domain}${route}`, `${route} canonical 异常: ${canonMatch?.[1]}`, failures);
      assert(h1Matches.length === 1 && decodeHtmlAndStripTags(h1Matches[0][1]).length > 0, `${route} 应有且仅有1个有效 <h1>，实际 ${h1Matches.length}`, failures);
      assert(h2Matches.length >= 1, `${route} 缺少 <h2> 结构标题`, failures);
      assert(robotsMatch && !robotsMatch[1].includes('noindex'), `${route} 误设 noindex`, failures);
      assert(html.includes('name="viewport"'), `${route} 缺少 viewport meta 标签`, failures);
      for (const ogProp of requiredOgProps) {
        assert(html.includes(`<meta property="${ogProp}"`), `${route} 缺少 ${ogProp}`, failures);
      }
      for (const twName of requiredTwitterNames) {
        assert(html.includes(`<meta name="${twName}"`), `${route} 缺少 ${twName}`, failures);
      }
      if (route !== '/') {
        assert(html.includes('class="breadcrumbs" aria-label="面包屑导航"'), `${route} 缺少可见面包屑导航 DOM`, failures);
        breadcrumbsVerifiedPages += 1;
      }
      for (const imgTag of html.matchAll(/<img\b[^>]*>/gi)) {
        totalImgsChecked += 1;
        const altM = imgTag[0].match(/\balt="([^"]*)"/i);
        assert(Boolean(altM && altM[1].trim()), `${route} 存在缺少非空 alt 的 <img>: ${imgTag[0]}`, failures);
      }
      for (const extTag of html.matchAll(/<(?:script|link|img)\b[^>]+(?:src|href)="(https?:\/\/[^"]+)"/gi)) {
        if (!extTag[0].includes('rel="canonical"')) {
          failures.push(`${route} 存在外部阻塞静态资源引用: ${extTag[1]}`);
        }
      }
      for (const goLink of html.matchAll(/<a\b[^>]*href="\/go\/[^"]+"[^>]*>([\s\S]*?)<\/a>/gi)) {
        const label = decodeHtmlAndStripTags(goLink[1]).replace(/\s+/g, ' ').trim();
        seenGoCtaLabels.add(label);
        assert(allowedGoCtaLabels.has(label), `${route} 使用了非标准 /go/ 按钮文案: "${label}"`, failures);
      }
      assert(!html.includes('访问品牌网站'), `${route} 仍残留旧按钮文案「访问品牌网站」，应统一为「访问品牌官网」`, failures);

      if (titleMatch) {
        assert(!seenTitles.has(titleMatch[1]), `重复 <title>: ${titleMatch[1]} (${route})`, failures);
        seenTitles.add(titleMatch[1]);
      }
      if (h1Matches.length === 1) {
        const h1Text = decodeHtmlAndStripTags(h1Matches[0][1]).replace(/\s+/g, ' ').trim();
        assert(!seenH1s.has(h1Text), `重复 <h1>: ${h1Text} (${route})`, failures);
        seenH1s.add(h1Text);
      }
      if (descMatch) {
        assert(!seenDescriptions.has(descMatch[1]), `重复 meta description: ${route}`, failures);
        seenDescriptions.add(descMatch[1]);
      }
      if (canonMatch) {
        assert(!seenCanonicals.has(canonMatch[1]), `重复 canonical: ${canonMatch[1]}`, failures);
        seenCanonicals.add(canonMatch[1]);
      }

      for (const marker of footerRequiredMarkers) {
        assert(html.includes(marker), `${route} 缺少页脚/Logo/规范标识 "${marker}"`, failures);
      }

      // 解析并检验所有 JSON-LD 与可见 FAQ 1:1 一致性
      const ldObjects = [];
      for (const m of html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
        try {
          ldObjects.push(JSON.parse(m[1]));
        } catch (err) {
          failures.push(`${route} JSON-LD 解析失败: ${err.message}`);
        }
      }

      const ldTypes = new Set(ldObjects.map((o) => o['@type']));
      assert(ldTypes.has('Organization'), `${route} 缺少 Organization JSON-LD`, failures);
      if (route === '/') {
        assert(ldTypes.has('WebSite'), '首页缺少 WebSite JSON-LD', failures);
        assert(ldTypes.has('ItemList'), '首页缺少 ItemList JSON-LD', failures);
      } else {
        assert(ldTypes.has('BreadcrumbList'), `${route} 缺少 BreadcrumbList JSON-LD`, failures);
      }

      const pillarPathSet = new Set(pillarTopics.map((p) => p.path));
      const isArticlePage =
        pillarPathSet.has(route) ||
        route.startsWith('/dossier/') ||
        (route.startsWith('/brands/') && route !== '/brands/') ||
        route.startsWith('/budget/') ||
        (route.startsWith('/tech/') && route !== '/tech/vless-reality/') ||
        route.startsWith('/tools/') ||
        (route.startsWith('/ai/') && !route.startsWith('/ai/category/')) ||
        (route.startsWith('/clients/') && route !== '/clients/');

      if (pillarPathSet.has(route)) {
        assert(html.includes('geo-one-line-def'), `大词专题页 ${route} 缺少 GEO 一句话定义模块`, failures);
        assert(html.includes('geo-direct-answer'), `大词专题页 ${route} 缺少 GEO 简明核心答案模块`, failures);
        assert(html.includes('id="geo-scenarios-glossary"'), `大词专题页 ${route} 缺少适用场景/专业术语与相关实体模块`, failures);
        assert(html.includes('geo-related-entities'), `大词专题页 ${route} 缺少相关实体关联链接`, failures);
      }

      if (route.startsWith('/tech/') && route !== '/tech/vless-reality/') {
        const routeMain = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/i) || [])[1] || '';
        const techCrossLinks = [
          ...new Set([...routeMain.matchAll(/href="(\/tech\/[^"#]+|\/iepl-iplc-guide\/)"/g)].map((m) => m[1]))
        ].filter((l) => l !== route);
        assert(techCrossLinks.length >= 3, `技术文章 ${route} <main> 内相关技术互链不足3条（当前 ${techCrossLinks.length}）`, failures);
      }

      if (isArticlePage) {
        articlePagesChecked += 1;
        const art = ldObjects.find((o) => o['@type'] === 'Article');
        assert(Boolean(art), `${route} 缺少 Article JSON-LD`, failures);
        assert(art?.inLanguage === 'zh-CN', `${route} Article 缺少 inLanguage`, failures);
        assert(art?.dateModified === '2026-12-18', `${route} Article dateModified 异常: ${art?.dateModified}`, failures);
        assert(Boolean(art?.image), `${route} Article 缺少 image`, failures);
        assert(Boolean(art?.publisher?.logo?.url), `${route} Article 缺少 publisher.logo`, failures);
        assert(ldTypes.has('FAQPage'), `${route} 缺少 FAQPage JSON-LD`, failures);
        assert(html.includes('article-meta-bar') && html.includes('资料来源') && html.includes('2026-12-18'), `${route} 缺少 GEO 资料来源或更新时间栏`, failures);
      }

      // 校验 FAQPage 结构化数据与前端 DOM 展示完全一致
      const faqSchema = ldObjects.find((o) => o['@type'] === 'FAQPage');
      const domFaqItems = [...html.matchAll(/<article\s+class="faq-item">\s*<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>\s*<\/article>/gi)].map(
        (m) => ({
          q: decodeHtmlAndStripTags(m[1]),
          a: decodeHtmlAndStripTags(m[2])
        })
      );

      if (faqSchema) {
        faqVerifiedPages += 1;
        const schemaEntities = faqSchema.mainEntity || [];
        assert(
          schemaEntities.length === domFaqItems.length && domFaqItems.length > 0,
          `${route} FAQPage 条数 (${schemaEntities.length}) 与前端展示 (${domFaqItems.length}) 不一致`,
          failures
        );
        for (let i = 0; i < Math.min(schemaEntities.length, domFaqItems.length); i += 1) {
          assert(schemaEntities[i].name === domFaqItems[i].q, `${route} FAQ[${i}] 问题文本与 Schema 不一致`, failures);
          assert(
            schemaEntities[i].acceptedAnswer?.text === domFaqItems[i].a,
            `${route} FAQ[${i}] 回答文本与 Schema 不一致\n   Schema: ${schemaEntities[i].acceptedAnswer?.text}\n   DOM:    ${domFaqItems[i].a}`,
            failures
          );
        }
        for (const item of domFaqItems) {
          const normQ = item.q.replace(/\s+/g, ' ').trim();
          const normA = item.a.replace(/\s+/g, ' ').trim();
          if (seenFaqQuestions.has(normQ)) {
            failures.push(`全站 FAQ 问题重复: "${normQ}" (${route} 与 ${seenFaqQuestions.get(normQ)})`);
          } else {
            seenFaqQuestions.set(normQ, route);
          }
          if (seenFaqAnswers.has(normA)) {
            failures.push(`全站 FAQ 答案重复: (${route} 与 ${seenFaqAnswers.get(normA)}) "${normA.slice(0, 36)}..."`);
          } else {
            seenFaqAnswers.set(normA, route);
          }
          allSiteFaqs.push({ route, q: normQ, a: normA });
        }
      } else {
        assert(domFaqItems.length === 0, `${route} 页面展示有 FAQ 但缺少 FAQPage Schema`, failures);
      }

      const idSet = new Set();
      for (const m of html.matchAll(/\bid="([^"]+)"/g)) idSet.add(m[1]);
      pageAnchors.set(route, idSet);

      for (const m of html.matchAll(/\bhref="([^"]+)"/g)) {
        const href = m[1];
        if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')) continue;
        if (href.startsWith('/assets/')) {
          allAssetPaths.add(href);
        } else if (href.startsWith('#')) {
          const anchor = href.slice(1);
          assert(idSet.has(anchor), `${route} 同页锚点 #${anchor} 不存在`, failures);
        } else if (href.startsWith('/')) {
          allInternalLinks.add(href);
        }
      }

      for (const m of html.matchAll(/\bsrc="([^"]+)"/g)) {
        const src = m[1];
        if (src.startsWith('/assets/')) allAssetPaths.add(src);
      }

      if (route.startsWith('/brands/') && route !== '/brands/') {
        const requiredBrandSections = [
          '1. 品牌基本资料',
          '2. 套餐信息与未验证边界',
          '3. 客户端兼容性',
          '4. 与其他品牌的横向差异',
          '适用场景与核心优势',
          '局限性、选购注意事项与未验证项',
          '官方购买入口与商业合作披露'
        ];
        for (const marker of requiredBrandSections) {
          assert(html.includes(marker), `品牌页 ${route} 缺少区块 "${marker}"`, failures);
        }
      }

      if (pureTechNoCtaRoutes.has(route)) {
        assert(!html.includes('cta-callout'), `纯技术科普页 ${route} 不应强插商业推广 CTA 卡片`, failures);
      }
    }

    // 校验首页精确 Title/Description 与门户完整性
    const homeHtml = await (await fetch(`${baseUrl}/`)).text();
    const expectedHomeTitle = '机场情报观察站｜机场推荐、2027机场推荐与机场评测指南';
    const expectedHomeDesc =
      '机场情报观察站提供机场推荐、2027机场推荐、机场排行榜、机场评测、套餐价格对比及IEPL、IPLC线路技术资料，帮助用户了解机场品牌、线路差异与套餐选择方法。';
    const homeTitleMatch = homeHtml.match(/<title>([^<]+)<\/title>/i);
    const homeDescMatch = homeHtml.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
    assert(homeTitleMatch?.[1] === expectedHomeTitle, `首页 Title 不匹配期望值: ${homeTitleMatch?.[1]}`, failures);
    assert(homeDescMatch?.[1] === expectedHomeDesc, `首页 Meta Description 不匹配期望值: ${homeDescMatch?.[1]}`, failures);

    const homeMain = (homeHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i) || [])[1] || '';

    // 校验两条完整专题内链通路（Chain 1 与 Chain 2）
    const chainPairs = [
      ['/', '/airport-recommendation/'],
      ['/airport-recommendation/', '/2027-airport-recommendation/'],
      ['/2027-airport-recommendation/', '/airport-ranking/'],
      ['/airport-ranking/', '/airport-reviews/'],
      ['/', '/free-airport-guide/'],
      ['/free-airport-guide/', '/one-yuan-airport/'],
      ['/one-yuan-airport/', '/one-fen-airport/'],
      ['/one-fen-airport/', '/cheap-airport/'],
      ['/cheap-airport/', '/airport-price-comparison/'],
      ['/airport-price-comparison/', '/airport-buying-guide/']
    ];
    for (const [fromR, toR] of chainPairs) {
      const fromHtml = fromR === '/' ? homeHtml : await (await fetch(`${baseUrl}${fromR}`)).text();
      const fromMain = (fromHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i) || [])[1] || '';
      assert(fromMain.includes(`href="${toR}"`), `专题内链链路断裂: ${fromR} <main> 未链接至 ${toR}`, failures);
    }
    const reviewsHtml = await (await fetch(`${baseUrl}/airport-reviews/`)).text();
    for (const s of services) {
      assert(reviewsHtml.includes(`/brands/${s.id}/`), `/airport-reviews/ 未链接品牌档案 /brands/${s.id}/`, failures);
    }
    for (const p of pillarTopics) {
      assert(homeMain.includes(p.path), `首页 <main> 未包含核心大词专题入口 ${p.path}`, failures);
    }
    for (const b of BUDGET_ARTICLES) {
      assert(homeMain.includes(`/budget/${b.slug}/`), `首页 <main> 未包含低价专题文章 /budget/${b.slug}/`, failures);
    }
    assert(homeMain.includes('<table'), '首页 <main> 缺少数据对比表', failures);
    assert(homeMain.includes('id="faq-section"'), '首页 <main> 缺少常见问题 FAQ 模块', failures);

    const requiredHomeModuleIds = [
      'observatory-briefing',
      'home-recommendation',
      'home-2027-recommendation',
      'home-ranking-comparison',
      'brands-archive-matrix',
      'home-pricing-analysis',
      'home-brand-reviews',
      'home-free-airport',
      'home-one-yuan-airport',
      'home-one-fen-airport',
      'home-cheap-airport',
      'home-buying-guide',
      'home-iepl-iplc',
      'home-vless-reality',
      'home-network-tools',
      'home-ai-tools',
      'clients-and-labs',
      'core-20-questions',
      'home-latest-research',
      'home-further-reading'
    ];
    for (const moduleId of requiredHomeModuleIds) {
      assert(homeMain.includes(`id="${moduleId}"`), `首页 <main> 缺少模块 #${moduleId}`, failures);
    }
    const clientBlockMatch = homeMain.match(/<section[^>]+id="clients-and-labs"[^>]*>([\s\S]*?)<\/section>/i);
    assert(Boolean(clientBlockMatch && /<p>[\s\S]{30,}<\/p>/i.test(clientBlockMatch[1])), '首页 #clients-and-labs 缺少实质性导读段落', failures);
    for (const tool of tools) {
      assert(homeMain.includes(`/tools/${tool.slug}/`), `首页 <main> 未覆盖网络工具 /tools/${tool.slug}/`, failures);
    }
    for (const a of aiTools) {
      assert(homeMain.includes(`/ai/${a.slug}/`), `首页 <main> 未覆盖 AI 工具 /ai/${a.slug}/`, failures);
    }

    for (const d of dossiers) {
      assert(homeHtml.includes(`/dossier/${d.slug}/`), `首页未包含研报直达链接 /dossier/${d.slug}/`, failures);
    }
    for (const s of services) {
      assert(homeHtml.includes(`/brands/${s.id}/`), `首页未包含品牌档案链接 /brands/${s.id}/`, failures);
      assert(homeHtml.includes(`/go/${s.id}`), `首页未包含购买直达入口 /go/${s.id}`, failures);
    }

    const netToolsHubHtml = await (await fetch(`${baseUrl}/lab/network-tools/`)).text();
    for (const tool of tools) {
      assert(netToolsHubHtml.includes(`/tools/${tool.slug}/`), `网络工具实验室页未内链工具文章 /tools/${tool.slug}/`, failures);
    }

    const aiHubHtml = await (await fetch(`${baseUrl}/lab/ai-tools/`)).text();
    for (const cat of AI_CATEGORIES) {
      assert(aiHubHtml.includes(`/ai/category/${cat.slug}/`), `AI工具观察页未内链分类专页 /ai/category/${cat.slug}/`, failures);
    }
    for (const a of aiTools) {
      assert(aiHubHtml.includes(`/ai/${a.slug}/`), `AI工具观察页未内链工具文章 /ai/${a.slug}/`, failures);
    }

    const clientsHubRes = await fetch(`${baseUrl}/clients/`);
    assert(clientsHubRes.status === 200, `一级客户端教程中心 /clients/ 返回 ${clientsHubRes.status}`, failures);
    const clientsHubHtml = await clientsHubRes.text();
    for (const m of CLIENT_MANUALS) {
      assert(clientsHubHtml.includes(m.path), `客户端教程中心未内链系统教程 ${m.path}`, failures);
    }

    // 5. 静态资源 HTTP 200 检查
    for (const asset of allAssetPaths) {
      const res = await fetch(`${baseUrl}${asset}`);
      assert(res.status === 200, `静态资源 ${asset} 返回 ${res.status}`, failures);
    }

    // 6. 全部内部页面链接与带锚点链接校验
    for (const link of allInternalLinks) {
      const [linkPath, hash] = link.split('#');
      if (linkPath.startsWith('/go/')) {
        const res = await fetch(`${baseUrl}${linkPath}`, { redirect: 'manual' });
        assert(res.status === 302, `跳转链接 ${linkPath} 应返回 302，实际 ${res.status}`, failures);
      } else {
        const res = await fetch(`${baseUrl}${linkPath}`, { redirect: 'manual' });
        assert(res.status === 200, `站内链接 ${link} 返回 ${res.status}`, failures);
        if (hash) {
          const normalized = linkPath.endsWith('/') ? linkPath : `${linkPath}/`;
          const targetIds = pageAnchors.get(normalized);
          assert(targetIds && targetIds.has(hash), `跨页锚点 ${link} 在目标页不存在`, failures);
        }
      }
    }

    // 7. sitemap.xml, robots.txt, 404 检查
    const robotsRes = await fetch(`${baseUrl}/robots.txt`);
    const robotsText = await robotsRes.text();
    assert(robotsRes.status === 200, `robots.txt 状态异常: ${robotsRes.status}`, failures);
    assert(robotsText.includes('Disallow: /go/'), 'robots.txt 未屏蔽 /go/', failures);
    assert(robotsText.includes(`Sitemap: ${site.domain}/sitemap.xml`), 'robots.txt 缺少正确 Sitemap 行', failures);

    const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
    const sitemapText = await sitemapRes.text();
    assert(sitemapRes.status === 200, `sitemap.xml 状态异常: ${sitemapRes.status}`, failures);
    assert(!sitemapText.includes('/go/'), 'sitemap.xml 不应包含 /go/ 路径', failures);
    const sitemapLocs = [...sitemapText.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    assert(
      sitemapLocs.length === canonicalPaths.length && new Set(sitemapLocs).size === canonicalPaths.length,
      `sitemap.xml 存在重复或缺失 URL（条数=${sitemapLocs.length}，去重=${new Set(sitemapLocs).size}，规范数=${canonicalPaths.length}）`,
      failures
    );
    for (const p of canonicalPaths) {
      assert(sitemapText.includes(`<loc>${site.domain}${p}</loc>`), `sitemap.xml 遗漏 ${p}`, failures);
    }

    const notFoundRes = await fetch(`${baseUrl}/this-route-does-not-exist-check`);
    assert(notFoundRes.status === 404, `未知路径应返回 404，实际 ${notFoundRes.status}`, failures);

    // 8. 23 家 /go/<id> 服务端 302 无感直达专项验收（规范五 12项）
    for (const s of services) {
      for (const pathVariant of [`/go/${s.id}`, `/go/${s.id}/`]) {
        const res = await fetch(`${baseUrl}${pathVariant}`, { redirect: 'manual' });
        assert(res.status === 302, `${pathVariant} 期望 302，实际 ${res.status}`, failures);
        const location = res.headers.get('location');
        assert(location === s.affiliate_url, `${pathVariant} Location 失配: 期望 "${s.affiliate_url}"，实际 "${location}"`, failures);
        const cc = res.headers.get('cache-control') || '';
        assert(cc.includes('no-store') && cc.includes('no-cache'), `${pathVariant} 缺少 no-store/no-cache 缓存头`, failures);
        assert(res.headers.get('referrer-policy') === 'no-referrer', `${pathVariant} Referrer-Policy 必须为 no-referrer`, failures);
        const xRobots = res.headers.get('x-robots-tag') || '';
        assert(xRobots.includes('noindex') && xRobots.includes('nofollow'), `${pathVariant} X-Robots-Tag 必须含 noindex, nofollow`, failures);
      }
    }

    const unknownGoRes = await fetch(`${baseUrl}/go/unknown-provider-probe`, { redirect: 'manual' });
    assert(unknownGoRes.status === 404, `未知 /go/ 路径应返回 404，实际 ${unknownGoRes.status}`, failures);
    assert(allSiteFaqs.length >= 50, `全站独立 FAQ 数量应不少于 50 个，实际 ${allSiteFaqs.length}`, failures);

    // 8.5 第五阶段全站可发现性（BFS 零孤页）、Google/Bing 接口、移动端响应式与载荷性能检验
    const bfsVisited = new Set(['/']);
    const bfsQueue = ['/'];
    const routeInDegree = new Map(canonicalPaths.map((p) => [p, 0]));
    while (bfsQueue.length > 0) {
      const curRoute = bfsQueue.shift();
      const curHtml = routeHtmlMap.get(curRoute) || '';
      for (const m of curHtml.matchAll(/href="(\/[^"#?]*)"/g)) {
        let target = m[1];
        if (
          target.startsWith('/go/') ||
          target.startsWith('/assets/') ||
          target.endsWith('.xml') ||
          target.endsWith('.svg') ||
          target.endsWith('.webmanifest')
        ) {
          continue;
        }
        if (!target.endsWith('/')) target += '/';
        if (routeHtmlMap.has(target)) {
          routeInDegree.set(target, (routeInDegree.get(target) || 0) + 1);
          if (!bfsVisited.has(target)) {
            bfsVisited.add(target);
            bfsQueue.push(target);
          }
        }
      }
    }
    const orphanRoutes = canonicalPaths.filter((p) => !bfsVisited.has(p));
    assert(orphanRoutes.length === 0, `全站存在孤岛页面（从首页 BFS 不可达）: ${orphanRoutes.join(', ')}`, failures);
    const minInDegree = Math.min(...routeInDegree.values());

    assert(
      site.verification && 'googleSiteVerification' in site.verification && 'bingMsValidate' in site.verification,
      'site.json verification 缺少 googleSiteVerification 或 bingMsValidate 字段',
      failures
    );
    const layoutSrc = await fs.readFile(path.join(ROOT, 'src', 'templates', 'layout.mjs'), 'utf8');
    assert(
      layoutSrc.includes('google-site-verification') && layoutSrc.includes('msvalidate.01'),
      'layout.mjs 未预置 GSC / Bing Meta 验证输出接口',
      failures
    );
    const verificationDirStat = await fs.stat(path.join(ROOT, 'src', 'static', 'verification'));
    assert(verificationDirStat.isDirectory(), '缺少 src/static/verification/ 验证文件目录', failures);
    const distFileRelNames = distFiles.map((df) => path.relative(DIST, df).replace(/\\/g, '/'));
    assert(!distFileRelNames.includes('.gitkeep'), 'dist/ 不应包含占位文件 .gitkeep', failures);
    assert(!distFileRelNames.some((n) => n.endsWith('.md')), 'dist/ 不应包含占位 Markdown 文件', failures);

    const stylesSrc = await fs.readFile(path.join(ROOT, 'src', 'assets', 'styles.css'), 'utf8');
    for (const cssMarker of ['max-width: 1279px', 'max-width: 899px', '.mobile-topbar', 'overflow-x: hidden', '.table-wrap']) {
      assert(stylesSrc.includes(cssMarker), `styles.css 缺少移动端适配关键样式: ${cssMarker}`, failures);
    }

    const assetSizeMap = {};
    for (const assetName of ['styles.css', 'app.js', 'logo.svg', 'logo-dark.svg', 'favicon.svg', 'og-cover.svg', 'manifest.webmanifest']) {
      const st = await fs.stat(path.join(DIST, 'assets', assetName));
      assetSizeMap[assetName] = st.size;
    }
    const htmlBytesRange = {
      min: Math.min(...htmlByteSizes),
      avg: Math.round(htmlByteSizes.reduce((acc, v) => acc + v, 0) / htmlByteSizes.length),
      max: Math.max(...htmlByteSizes)
    };
    const avgFetchMs = (fetchLatenciesMs.reduce((acc, v) => acc + v, 0) / fetchLatenciesMs.length).toFixed(2);

    // 9. 验证 Cloudflare Workers (wrangler.jsonc + worker.js)、Cloudflare Pages & Vercel 受控映射与直达逻辑
    const cfTargets = await fs.readFile(path.join(ROOT, 'functions', '_go-targets.js'), 'utf8');
    const vcTargets = await fs.readFile(path.join(ROOT, 'api', '_go-targets.mjs'), 'utf8');
    for (const s of services) {
      assert(cfTargets.includes(s.affiliate_url), `Cloudflare _go-targets.js 遗漏 ${s.id}`, failures);
      assert(vcTargets.includes(s.affiliate_url), `Vercel _go-targets.mjs 遗漏 ${s.id}`, failures);
    }

    const wranglerConfig = JSON.parse(await fs.readFile(path.join(ROOT, 'wrangler.jsonc'), 'utf8'));
    assert(wranglerConfig.main === 'worker.js', `wrangler.jsonc main 应为 worker.js，实际 ${wranglerConfig.main}`, failures);
    assert(wranglerConfig.assets?.directory === './dist', `wrangler.jsonc assets.directory 应为 ./dist`, failures);
    assert(
      Array.isArray(wranglerConfig.assets?.run_worker_first) && wranglerConfig.assets.run_worker_first.includes('/go/*'),
      'wrangler.jsonc assets.run_worker_first 应包含 "/go/*"',
      failures
    );

    const { default: workerHandler } = await import(pathToFileURL(path.join(ROOT, 'worker.js')).href);
    let delegatedHomeToAssets = false;
    const mockEnv = {
      ASSETS: {
        fetch: async (req) => {
          if (new URL(req.url).pathname === '/') delegatedHomeToAssets = true;
          return new Response('ok', { status: 200 });
        }
      }
    };
    const wHomeRes = await workerHandler.fetch(new Request(`${site.domain}/`), mockEnv);
    assert(delegatedHomeToAssets && wHomeRes.status === 200, 'worker.js 未将普通页面请求委托给 env.ASSETS.fetch', failures);

    for (const s of services) {
      for (const pathVariant of [`/go/${s.id}`, `/go/${s.id}/`]) {
        const wRes = await workerHandler.fetch(new Request(`${site.domain}${pathVariant}`), mockEnv);
        assert(wRes.status === 302, `worker.js ${pathVariant} 期望 302，实际 ${wRes.status}`, failures);
        assert(wRes.headers.get('location') === s.affiliate_url, `worker.js ${pathVariant} Location 失配`, failures);
        const wCc = wRes.headers.get('cache-control') || '';
        assert(wCc.includes('no-store') && wCc.includes('no-cache'), `worker.js ${pathVariant} 缺少 no-store/no-cache`, failures);
        assert(wRes.headers.get('referrer-policy') === 'no-referrer', `worker.js ${pathVariant} Referrer-Policy 必须为 no-referrer`, failures);
        const wXr = wRes.headers.get('x-robots-tag') || '';
        assert(wXr.includes('noindex') && wXr.includes('nofollow'), `worker.js ${pathVariant} X-Robots-Tag 必须含 noindex, nofollow`, failures);
      }
    }
    const wUnknownRes = await workerHandler.fetch(new Request(`${site.domain}/go/unknown-probe`), mockEnv);
    assert(wUnknownRes.status === 404, `worker.js 未知 /go/ 路径应返回 404，实际 ${wUnknownRes.status}`, failures);

    // 10. 验证项目根目录同步的 index.html、robots.txt 与 assets/ 一致且无违规路径
    const [distIndex, rootIndex, distRobots, rootRobots] = await Promise.all([
      fs.readFile(path.join(DIST, 'index.html'), 'utf8'),
      fs.readFile(path.join(ROOT, 'index.html'), 'utf8'),
      fs.readFile(path.join(DIST, 'robots.txt'), 'utf8'),
      fs.readFile(path.join(ROOT, 'robots.txt'), 'utf8')
    ]);
    const expectedRootIndex = distIndex.replace(/(href|src)="\/assets\//g, '$1="assets/');
    assert(rootIndex === expectedRootIndex, '根目录 index.html 与相对资源改写预期不一致', failures);
    assert(!/file:\/\/\//i.test(rootIndex), '根目录 index.html 不应包含 file:/// 路径', failures);
    assert(rootRobots === distRobots, '根目录 robots.txt 与 dist/robots.txt 内容不一致', failures);

    const distAssetsList = await walkFiles(path.join(DIST, 'assets'));
    for (const da of distAssetsList) {
      const relAsset = path.relative(path.join(DIST, 'assets'), da);
      const ra = path.join(ROOT, 'assets', relAsset);
      const [dBuf, rBuf] = await Promise.all([fs.readFile(da), fs.readFile(ra)]);
      assert(dBuf.equals(rBuf), `根目录 assets/${relAsset} 与 dist/assets/${relAsset} 内容不一致`, failures);
    }

    if (failures.length > 0) {
      console.error(`\n[VERIFY FAILED] 共发现 ${failures.length} 项问题:`);
      for (const msg of failures) console.error(` - ${msg}`);
      process.exitCode = 1;
      return;
    }

    const dR = minMaxRange(dossierZhList);
    const bR = minMaxRange(brandZhList);
    const buR = minMaxRange(budgetZhList);
    const tR = minMaxRange(techZhList);
    const ntR = minMaxRange(toolsZhList);
    const pR = minMaxRange(pillarZhList);
    const aiR = minMaxRange(aiZhList);
    const clR = minMaxRange(clientZhList);

    // 输出第四阶段全站内容去重与字数验收台账 docs/stage4-content-audit-ledger.md
    const ledgerRows = auditArticles
      .map(
        (a) =>
          `| ${a.id} | ${a.category} | ${a.title.replace(/\|/g, '\\|')} | \`${a.url}\` | ${a.pureZh} | ${a.faqCount} | ${a.faqZh} | ${a.dedupStatus} |`
      )
      .join('\n');
    const ledgerMd = `# 机场情报观察站｜第四阶段全站内容验收与10项去重台账

- 验证域名：\`${site.domain}\`
- 统计基准：纯正文中文字符数严格扣除标题、H1、H2小节标题、侧边导航、目录与FAQ部分
- 合格文章总数：**${auditArticles.length} 篇**（要求 ≥ 30 篇，全篇纯正文均 ≥ 1500 汉字）
- 全站独立 FAQ 总数：**${allSiteFaqs.length} 条**（覆盖 ${faqVerifiedPages} 个页面，要求 ≥ 50 条；每篇均含 3–5 条且回答 ≥ 200 汉字）
- 10 项强制去重检验结论：**全部 PASS（0 违规）**
  1. \`<title>\` 查重（134 页）：0 重复
  2. \`<h1>\` 查重（134 页）：0 重复
  3. 文章 H2 小节标题跨站查重（${seenArticleH2s.size} 个独立小节）：0 重复
  4. 开篇段落首30字查重及套话拦截：0 重复、0 模板套话
  5. 结尾段落末30字查重：0 重复
  6. 全篇两两 4-gram Jaccard 正文相似度：最高 \`${maxJaccard.toFixed(4)}\`（${maxJaccardPair}），远低于 0.15 阈值
  7. 全站 FAQ 问题查重（${allSiteFaqs.length} 条）：0 重复
  8. 全站 FAQ 答案查重（${allSiteFaqs.length} 条）：0 重复
  9. URL 与 Canonical 规范地址查重（${canonicalPaths.length} 页）：0 重复
  10. 文章小节结构签名查重（${auditArticles.length} 篇）：0 重复

## 各栏目篇幅分布统计

| 栏目分类 | 文章数 | 纯正文汉字区间 | FAQ 总字数最低值 |
| --- | ---: | --- | ---: |
| 12 大词与核心专题 | 12 | ${pR.min}–${pR.max} 字 | ${Math.min(...pillarFaqZhList)} 字 |
| 20 个核心研究问题 | 20 | ${dR.min}–${dR.max} 字 | ${Math.min(...dossierFaqZhList)} 字 |
| 23 家机场品牌档案与评测 | 23 | ${bR.min}–${bR.max} 字 | ${Math.min(...brandFaqZhList)} 字 |
| 四类低价机场专题（每类2篇） | 8 | ${buR.min}–${buR.max} 字 | ${Math.min(...budgetFaqZhList)} 字 |
| 网络协议与诊断技术专题 | 11 | ${tR.min}–${tR.max} 字 | ${Math.min(...techFaqZhList)} 字 |
| 网络工具独立实操教程 | 11 | ${ntR.min}–${ntR.max} 字 | ${Math.min(...toolsFaqZhList)} 字 |
| AI 工具观察与使用教程 | 12 | ${aiR.min}–${aiR.max} 字 | ${Math.min(...aiFaqZhList)} 字 |
| 六大系统客户端手册 | 6 | ${clR.min}–${clR.max} 字 | ${Math.min(...clientFaqZhList)} 字 |

## 103 篇独立文章逐篇核验明细

| 编号 | 所属栏目 | 文章标题 | 独立 URL | 纯正文汉字数 | FAQ 数量 | FAQ 总字数 | 10项去重状态 |
| --- | --- | --- | --- | ---: | ---: | ---: | --- |
${ledgerRows}
`;
    await fs.writeFile(path.join(ROOT, 'docs', 'stage4-content-audit-ledger.md'), ledgerMd, 'utf8');

    console.log('\n[VERIFY PASSED] 机场情报观察站（134页全站、103篇1500+纯正文文章及10项去重自动化验收）100% 通过！');
    console.log(` - 规范页面（含单复斜杠测试）：${canonicalPaths.length} 个全部 HTTP 200（dist HTML 文件数含 404.html 共 ${totalHtmlFiles} 个）`);
    console.log(` - 结构化与 GEO 校验：${canonicalPaths.length} 页含 Organization；${articlePagesChecked} 篇深度页均含 Article + BreadcrumbList + FAQPage + 资料来源栏`);
    console.log(` - FAQ 全站核验：${faqVerifiedPages} 个页面共 ${allSiteFaqs.length} 条独立 FAQ（0 问题重复，0 答案重复，1:1 Schema 对齐）`);
    console.log(` - 纯正文字数区间统计（严格不含标题/H2/FAQ）：12大词专题 ${pR.min}–${pR.max}；20研报 ${dR.min}–${dR.max}；23品牌 ${bR.min}–${bR.max}；8低价 ${buR.min}–${buR.max}；11技术 ${tR.min}–${tR.max}；11网络工具 ${ntR.min}–${ntR.max}；12 AI ${aiR.min}–${aiR.max}；6客户端 ${clR.min}–${clR.max}`);
    console.log(` - 10项去重与相似度：103篇文章标题/H1/H2/开篇/结尾/FAQ/URL/签名全0重复；最高两两4-gram Jaccard = ${maxJaccard.toFixed(4)} (${maxJaccardPair})`);
    console.log(` - 关键词覆盖：一级 ${tier1Hits.length}/${TIER1_KEYWORDS.length}、二级 ${tier2Hits.length}/${TIER2_KEYWORDS.length}、年份前瞻 ${yearHits.length}/${YEAR_KEYWORDS.length}、品牌+机场评测 ${brandEvalHits.length}/23`);
    console.log(` - 静态资源加载：${allAssetPaths.size} 项（含 logo.svg / logo-dark.svg / favicon.svg / styles.css / app.js）全部 HTTP 200`);
    console.log(` - 站内跳转与跨页锚点：${allInternalLinks.size} 个内部链接 0 死链`);
    console.log(` - 服务端 /go/<id> 302 直达：${services.length} 家（含双斜杠与邀请码字节级对齐）全部 HTTP 302（按钮文案：${[...seenGoCtaLabels].join(' / ')}）`);
    console.log(` - 第五阶段 SEO/GEO/可抓取性与性能：BFS 可达 ${bfsVisited.size}/${canonicalPaths.length}（0 孤页，最小入链 ${minInDegree}）；${totalImgsChecked} 处图片 alt 与 ${breadcrumbsVerifiedPages} 页可见面包屑全部通过；OG/Twitter/viewport 134/134 完整；0 外部阻塞资源；HTML 载荷 ${(htmlBytesRange.min / 1024).toFixed(1)}–${(htmlBytesRange.max / 1024).toFixed(1)} KB（均值 ${(htmlBytesRange.avg / 1024).toFixed(1)} KB），styles.css ${(assetSizeMap['styles.css'] / 1024).toFixed(1)} KB，app.js ${(assetSizeMap['app.js'] / 1024).toFixed(1)} KB，本地平均响应 ${avgFetchMs} ms`);
    console.log(' - 遗留品牌/AFF泄露/禁止排名/弹窗/本地路径/前后台sitemap链接扫描：全部 0 违规');
    console.log(' - 12篇AI工具独立长文实测:');
    for (let i = 0; i < aiTools.length; i += 1) {
      const a = aiTools[i];
      console.log(`   AI-${String(i + 1).padStart(2, '0')} | /ai/${a.slug}/ | ${aiZhList[i]}字 | ${a.sections.length}小节 | FAQ:${a.faqs.length}条(${aiFaqZhList[i]}字)`);
    }
    console.log(' - 6篇客户端差异化教程实测:');
    for (let i = 0; i < CLIENT_MANUALS.length; i += 1) {
      const m = CLIENT_MANUALS[i];
      console.log(`   OS-${String(i + 1).padStart(2, '0')} | ${m.path} | ${clientZhList[i]}字 | ${m.sections.length}小节 | FAQ:${m.faqs.length}条(${clientFaqZhList[i]}字)`);
    }
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
