/* 机场情报观察站 — 交互脚本（零弹窗阻拦、脱敏本地过滤、无感剪贴板反馈） */
(() => {
  'use strict';

  // 1. 左侧导航手风琴折叠 / 展开
  document.querySelectorAll('[data-nav-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.nav-group');
      if (!group) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      group.classList.toggle('is-collapsed', expanded);
    });
  });

  // 2. 移动端抽屉式左侧导航
  const drawer = document.getElementById('left-nav-drawer');
  const backdrop = document.getElementById('nav-backdrop');
  const openBtn = document.querySelector('[data-drawer-open]');
  const closeBtn = document.querySelector('[data-drawer-close]');

  function setDrawer(open) {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-visible', open);
    document.body.classList.toggle('drawer-lock', open);
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setDrawer(false);
  });

  // 3. 无感优惠码复制（不使用任何 alert/confirm）
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy-coupon]');
    if (!btn) return;
    const code = btn.getAttribute('data-copy-coupon');
    if (!code) return;

    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = code;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }

    const original = btn.getAttribute('data-original-label') || btn.textContent;
    btn.setAttribute('data-original-label', original);
    btn.textContent = ok ? `已复制 ${code}` : `代码: ${code}`;
    btn.classList.add('is-copied');
    window.clearTimeout(btn._copyTimer);
    btn._copyTimer = window.setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove('is-copied');
    }, 2000);
  });

  // 4. 23家品牌档案本地筛选器（首页与 /brands/）
  const filterRoot = document.querySelector('[data-brand-filter-root]');
  if (filterRoot) {
    const searchInput = filterRoot.querySelector('[data-filter-search]');
    const lineSelect = filterRoot.querySelector('[data-filter-line]');
    const priceSelect = filterRoot.querySelector('[data-filter-price]');
    const couponToggle = filterRoot.querySelector('[data-filter-coupon]');
    const countNode = filterRoot.querySelector('[data-filter-count]');
    const emptyNode = filterRoot.querySelector('[data-filter-empty]');
    const items = Array.from(filterRoot.querySelectorAll('[data-brand-item]'));

    function applyFilter() {
      const kw = (searchInput?.value || '').trim().toLowerCase();
      const lineVal = lineSelect?.value || 'all';
      const priceVal = priceSelect?.value || 'all';
      const onlyCoupon = Boolean(couponToggle?.checked);
      let visible = 0;

      items.forEach((el) => {
        const name = (el.getAttribute('data-name') || '').toLowerCase();
        const line = el.getAttribute('data-line') || '';
        const price = Number(el.getAttribute('data-price') || '0');
        const hasCoupon = el.getAttribute('data-has-coupon') === '1';

        const matchKw = !kw || name.includes(kw);
        const matchLine = lineVal === 'all' || line === lineVal;
        const matchCoupon = !onlyCoupon || hasCoupon;
        let matchPrice = true;
        if (priceVal === 'entry') matchPrice = price <= 10;
        else if (priceVal === 'mid') matchPrice = price > 10 && price <= 19;
        else if (priceVal === 'high') matchPrice = price >= 20;

        const show = matchKw && matchLine && matchCoupon && matchPrice;
        el.hidden = !show;
        if (show) visible += 1;
      });

      if (countNode) countNode.textContent = String(visible);
      if (emptyNode) emptyNode.hidden = visible > 0;
    }

    [searchInput, lineSelect, priceSelect, couponToggle].forEach((ctrl) => {
      if (!ctrl) return;
      ctrl.addEventListener('input', applyFilter);
      ctrl.addEventListener('change', applyFilter);
    });
  }

  // 5. 网络工具实验室交互计算器（基于脱敏数据 window.__AIO_SERVICES__）
  const labRoot = document.querySelector('[data-lab-root]');
  if (labRoot && Array.isArray(window.__AIO_SERVICES__)) {
    const services = window.__AIO_SERVICES__;
    const budgetInput = labRoot.querySelector('[data-lab-budget]');
    const budgetLabel = labRoot.querySelector('[data-lab-budget-val]');
    const lineInput = labRoot.querySelector('[data-lab-line]');
    const discountInput = labRoot.querySelector('[data-lab-discount]');
    const cycleSelect = labRoot.querySelector('[data-lab-cycle]');
    const resultList = labRoot.querySelector('[data-lab-results]');
    const summaryBox = labRoot.querySelector('[data-lab-summary]');

    function renderLab() {
      const maxBudget = Number(budgetInput?.value || 30);
      const lineFilter = lineInput?.value || 'all';
      const discountPct = Math.min(50, Math.max(0, Number(discountInput?.value || 0)));
      const months = Number(cycleSelect?.value || 1);

      if (budgetLabel) budgetLabel.textContent = `${maxBudget} 元/月`;

      const matched = services.filter((s) => {
        const okPrice = s.starting_price_num <= maxBudget;
        const okLine = lineFilter === 'all' || s.line_category === lineFilter;
        return okPrice && okLine;
      });

      if (summaryBox) {
        summaryBox.innerHTML = `符合条件的服务商：<strong>${matched.length} / ${services.length}</strong> 家（按 ${months} 个月周期、${discountPct}% 自定义折扣模拟估算）。`;
      }

      if (resultList) {
        if (!matched.length) {
          resultList.innerHTML = '<div class="empty-state">当前条件暂无匹配服务商，可尝试放宽月预算或切换线路类型。</div>';
          return;
        }
        resultList.innerHTML = matched
          .map((s) => {
            const effectiveMonthly = (s.starting_price_num * (1 - discountPct / 100)).toFixed(1);
            const totalCycle = (Number(effectiveMonthly) * months).toFixed(1);
            return `
              <div class="lab-result-row">
                <div>
                  <a href="/brands/${s.id}/" class="lab-brand-link">${s.name}</a>
                  <span class="badge-chip">${s.line_type}</span>
                  <span class="badge-chip">${s.protocol}</span>
                </div>
                <div class="lab-price-calc">
                  <span>原起步价 ${s.starting_price}</span>
                  <strong>折算 ${effectiveMonthly}元/月（${months}个月约 ${totalCycle}元）</strong>
                  <a href="/go/${s.id}" class="btn btn-sm btn-primary">官方购买</a>
                </div>
              </div>
            `;
          })
          .join('');
      }
    }

    [budgetInput, lineInput, discountInput, cycleSelect].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', renderLab);
      el.addEventListener('change', renderLab);
    });
    renderLab();
  }

  // 6. 右侧栏目录锚点高亮追踪
  const tocLinks = Array.from(document.querySelectorAll('.toc-link'));
  if (tocLinks.length > 0 && 'IntersectionObserver' in window) {
    const targets = tocLinks
      .map((a) => document.getElementById((a.getAttribute('href') || '').replace(/^#/, '')))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tocLinks.forEach((l) => l.classList.remove('is-current'));
            const active = tocLinks.find((l) => l.getAttribute('href') === `#${entry.target.id}`);
            if (active) active.classList.add('is-current');
          }
        });
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 }
    );
    targets.forEach((t) => observer.observe(t));
  }

  // 7. 本地离线文件协议防护与自动切换至本地 HTTP 预览服务（零弹窗、不阻断、杜绝 C:\ 路径 404）
  if (window.location.protocol === 'file:') {
    const PREVIEW_ORIGIN = 'http://127.0.0.1:4321';
    let previewOnline = null;
    let tipEl = null;

    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      tipEl = document.createElement('div');
      tipEl.className = 'disclosure-banner';
      tipEl.id = 'local-preview-notice';
      tipEl.innerHTML =
        '<strong>本地离线浏览提示：</strong>当前以本地文件方式打开，直接点击内页链接会被系统解析到 <code>C:\\</code> 根目录。系统正在检测本地 HTTP 预览服务 <a href="' +
        PREVIEW_ORIGIN +
        '/">' +
        PREVIEW_ORIGIN +
        '/</a>；若未自动跳转，请双击项目根目录的 <code>启动本地预览.bat</code> 后再访问全站 126 个页面与 23 家服务端 <code>/go/&lt;id&gt;</code> 跳转。';
      mainEl.prepend(tipEl);
    }

    const probePreviewServer = () =>
      fetch(`${PREVIEW_ORIGIN}/assets/favicon.svg`, { mode: 'no-cors', cache: 'no-store' })
        .then(() => {
          previewOnline = true;
          return true;
        })
        .catch(() => {
          previewOnline = false;
          return false;
        });

    probePreviewServer().then((ok) => {
      if (ok) {
        window.location.replace(`${PREVIEW_ORIGIN}/`);
      }
    });

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (!href.startsWith('/')) return;

      e.preventDefault();
      if (previewOnline === true) {
        window.location.assign(`${PREVIEW_ORIGIN}${href}`);
        return;
      }

      probePreviewServer().then((ok) => {
        if (ok) {
          window.location.assign(`${PREVIEW_ORIGIN}${href}`);
        } else if (tipEl) {
          tipEl.style.borderLeftColor = 'var(--accent-orange)';
          tipEl.style.background = 'var(--accent-orange-soft)';
          tipEl.innerHTML =
            '<strong>需要启动本地预览服务器才能打开内页 <code>' +
            href.replace(/</g, '&lt;') +
            '</code>：</strong>本地文件模式下浏览器无法访问根路径路由。请先双击项目文件夹里的 <code>启动本地预览.bat</code>，或直接打开 <a href="' +
            PREVIEW_ORIGIN +
            href +
            '">' +
            PREVIEW_ORIGIN +
            href +
            '</a>。';
          tipEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
  }
})();
