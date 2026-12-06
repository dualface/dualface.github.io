window.CRAFT = (() => {
  const CHAPTERS = [
    { id: '01', file: '01-responsiveness.html', short: '01 响应速度', title: '响应速度与感知快感', count: 8, color: '--accent-1' },
    { id: '02', file: '02-motion.html', short: '02 动效手感', title: '动效与物理手感', count: 7, color: '--accent-2' },
    { id: '03', file: '03-information-nav.html', short: '03 信息导航', title: '信息架构与导航', count: 10, color: '--accent-3' },
    { id: '04', file: '04-error-trust.html', short: '04 容错信任', title: '容错性与用户信任', count: 8, color: '--accent-4' },
    { id: '05', file: '05-visual-stability.html', short: '05 视觉稳定', title: '视觉一致性与稳定性', count: 8, color: '--accent-5' },
    { id: '06', file: '06-copy.html', short: '06 界面文案', title: '界面文案与微文案', count: 5, color: '--accent-6' },
    { id: '07', file: '07-product-judgment.html', short: '07 产品判断', title: '产品判断与打磨', count: 11, color: '--accent-7' },
    { id: '08', file: '08-system-ui.html', short: '08 系统渗入UI', title: '渗透进 UI 的系统词汇', count: 6, color: '--accent-8' },
  ];

  const TERMS = [
    ['01', 't1', 'perceived latency', '感知延迟'],
    ['01', 't2', 'response time limits', '响应时间三阈值'],
    ['01', 't3', 'Doherty threshold', '多尔蒂阈值 (400ms)'],
    ['01', 't4', 'optimistic UI', '乐观 UI'],
    ['01', 't5', 'skeleton screen', '骨架屏'],
    ['01', 't6', 'stale-while-revalidate', '过期先用・后台刷新'],
    ['01', 't7', 'prefetch on intent', '意图预取'],
    ['01', 't8', 'animate the result, not the wait', '动画化结果而非等待'],
    ['02', 't9', 'frequency-gated motion', '频次门控动效'],
    ['02', 't10', 'ease-out vs ease-in', '缓出 vs 缓入曲线'],
    ['02', 't11', 'interruptible animation', '可打断动画'],
    ['02', 't12', 'spatial continuity / transform-origin', '空间连续性与变换原点'],
    ['02', 't13', 'rubber-banding', '橡皮筋阻尼回弹'],
    ['02', 't14', 'reduced motion', '减少动态效果'],
    ['02', 't15', 'hitstop / juice', '顿帧与交互果汁感'],
    ['03', 't16', 'progressive disclosure', '渐进式披露'],
    ['03', 't17', 'information scent', '信息气味'],
    ['03', 't18', 'affordance / signifier', '可供性与意符'],
    ['03', 't19', 'recognition over recall', '识别优于回忆'],
    ['03', 't20', "Hick's law", '希克定律'],
    ['03', 't21', "Fitts's law", '菲茨定律'],
    ['03', 't22', "Jakob's law", '雅各布定律'],
    ['03', 't23', 'mental model', '心智模型'],
    ['03', 't24', 'empty state', '空状态设计'],
    ['03', 't25', 'keyboard-first / command palette', '键盘优先与命令面板'],
    ['04', 't26', 'undo over confirm', '撤销优于确认弹窗'],
    ['04', 't27', 'poka-yoke', '防呆设计'],
    ['04', 't28', 'error prevention / recovery', '防错与优雅恢复'],
    ['04', 't29', 'complete state coverage', '全状态覆盖'],
    ['04', 't30', 'graceful degradation', '优雅降级'],
    ['04', 't31', 'idempotency', '幂等性'],
    ['04', 't32', 'autosave / no lost work', '自动保存与永不丢稿'],
    ['04', 't33', 'local-first', '本地优先架构'],
    ['05', 't34', 'layout shift (CLS)', '布局偏移'],
    ['05', 't35', 'stable identity', '稳定标识 (Key)'],
    ['05', 't36', 'visual hierarchy', '视觉层级'],
    ['05', 't37', 'design tokens', '设计令牌'],
    ['05', 't38', 'optical alignment', '视觉对齐'],
    ['05', 't39', 'concentric radius', '同心圆角'],
    ['05', 't40', 'tabular numerals', '等宽数字'],
    ['05', 't41', 'information density', '信息密度'],
    ['06', 't42', 'microcopy', '微文案'],
    ['06', 't43', 'verb-first labels', '动词前置标签'],
    ['06', 't44', 'one verb per action', '一动一词'],
    ['06', 't45', 'let the layout explain', '用布局自解释'],
    ['06', 't46', 'front-loading', '核心信息前置'],
    ['07', 't47', 'job to be done', '待办任务 (JTBD)'],
    ['07', 't48', 'time to value / aha moment', '首次价值时间与顿悟时刻'],
    ['07', 't49', 'pit of success', '成功之坑'],
    ['07', 't50', 'sensible defaults', '明智默认值'],
    ['07', 't51', 'escape hatch', '逃生舱 / 专家出口'],
    ['07', 't52', 'low floor, high ceiling', '低门槛高上限'],
    ['07', 't53', 'paper cuts', '微小割手体验'],
    ['07', 't54', 'friction log', '摩擦日志'],
    ['07', 't55', 'Kano model (delighter)', '卡诺模型与惊喜点'],
    ['07', 't56', 'peak-end rule', '峰终定律'],
    ['07', 't57', 'dogfooding', '吃自己的狗粮'],
    ['08', 't58', 'race condition / last-write-wins', '竞态与最后写入胜出'],
    ['08', 't59', 'debounce / throttle', '防抖与节流'],
    ['08', 't60', 'tail latency (p99)', '尾延迟 (P99)'],
    ['08', 't61', 'cold start', '冷启动'],
    ['08', 't62', 'backpressure', '背压'],
    ['08', 't63', 'eventual consistency', '最终一致性'],
  ];

  const state = {
    reducedMotion: localStorage.getItem('craft-reduced-motion') === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    theme: localStorage.getItem('craft-theme') || 'dark',
  };

  let toastEl = null;
  let toastTimer = null;
  let cachedTokens = null;

  function themeColors() {
    if (cachedTokens) return cachedTokens;
    const cs = getComputedStyle(document.documentElement);
    const get = k => cs.getPropertyValue(k).trim();
    const isLight = state.theme === 'light';
    cachedTokens = {
      isLight,
      bg: get('--bg'),
      elev: get('--bg-elev'),
      card: get('--bg-card'),
      stage: get('--bg-stage'),
      text: get('--text'),
      muted: get('--text-muted'),
      dim: get('--text-dim'),
      border: get('--border'),
      borderStrong: get('--border-strong'),
      grid: isLight ? 'rgba(15,23,42,0.08)' : 'rgba(148,163,184,0.12)',
      axis: isLight ? 'rgba(15,23,42,0.22)' : 'rgba(148,163,184,0.28)',
      track: isLight ? 'rgba(15,23,42,0.12)' : 'rgba(148,163,184,0.2)',
      accent: get('--accent'),
      a1: get('--accent-1'),
      a2: get('--accent-2'),
      a3: get('--accent-3'),
      a4: get('--accent-4'),
      a7: get('--accent-7'),
      a8: get('--accent-8'),
      danger: get('--danger'),
      success: get('--success'),
      warn: get('--warn'),
    };
    return cachedTokens;
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1800);
  }

  function applyThemeAndMotion() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.body.classList.toggle('reduced-motion', state.reducedMotion);
    cachedTokens = null;
    const btnT = document.getElementById('btn-theme');
    const btnM = document.getElementById('btn-motion');
    if (btnT) btnT.innerHTML = `${state.theme === 'dark' ? '☀️' : '🌙'}<span class="btn-lbl">${state.theme === 'dark' ? ' 浅色' : ' 深色'}</span>`;
    if (btnM) {
      btnM.innerHTML = `${state.reducedMotion ? '⏸' : '▶'}<span class="btn-lbl">${state.reducedMotion ? ' 减弱' : ' 动画'}</span>`;
      btnM.classList.toggle('active', state.reducedMotion);
    }
    window.dispatchEvent(new CustomEvent('craft-theme-change', { detail: state.theme }));
  }

  // Visibility tracker: auto-trigger demos on viewport entry & pause offscreen canvases
  const visMap = new WeakMap();
  const visCallbacks = new WeakMap();
  const visObserver = ('IntersectionObserver' in window)
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const prev = visMap.get(entry.target);
          visMap.set(entry.target, entry.isIntersecting);
          const cb = visCallbacks.get(entry.target);
          if (cb) {
            if (entry.isIntersecting && !prev && cb.onEnter) cb.onEnter();
            if (cb.onChange) cb.onChange(entry.isIntersecting);
          }
        });
      }, { rootMargin: '80px 0px', threshold: 0.12 })
    : null;

  function observeVisibility(el, opts = {}) {
    if (!el) return () => true;
    visMap.set(el, true);
    if (visObserver) {
      visCallbacks.set(el, opts);
      visObserver.observe(el);
    } else if (opts.onEnter) {
      opts.onEnter();
    }
    return () => visMap.get(el) !== false;
  }

  function initShell(currentChapterId) {
    const ch = CHAPTERS.find(c => c.id === currentChapterId);
    if (ch) {
      document.documentElement.style.setProperty('--accent', `var(${ch.color})`);
    }

    const navLinks = CHAPTERS.map(c =>
      `<a class="chapter-link ${c.id === currentChapterId ? 'active' : ''}" href="./${c.file}">${c.short}</a>`
    ).join('');

    const selectOpts = `<option value="./index.html" ${!currentChapterId ? 'selected' : ''}>📚 63 词目录</option>` +
      CHAPTERS.map(c => `<option value="./${c.file}" ${c.id === currentChapterId ? 'selected' : ''}>${c.short}</option>`).join('') +
      `<option value="../index.html">🏠 仓库总索引</option>`;

    const backControl = currentChapterId
      ? `<a class="back-btn" href="./index.html" title="返回 63 词索引页">← 目录</a>
         <a class="back-btn subtle back-btn-lab" href="../index.html" title="返回学习仓库总索引">总索引</a>`
      : `<a class="back-btn" href="../index.html" title="返回学习仓库总索引">← 总索引</a>`;

    const header = document.createElement('header');
    header.className = 'topbar';
    header.innerHTML = `
      <div class="topbar-inner">
        <div class="topbar-left">
          ${backControl}
          <a class="brand brand-text-desktop" href="./index.html">
            <span class="brand-dot"></span>
            <span>63 词图鉴</span>
          </a>
        </div>
        <nav class="chapter-nav" aria-label="章节切换">${navLinks}</nav>
        <select class="chapter-select" id="mobile-chapter-select" aria-label="选择章节">${selectOpts}</select>
        <div class="top-actions">
          <button class="icon-btn" id="btn-cmdk" title="搜索全部 63 个概念">🔍<span class="btn-lbl"> 搜索</span> <span class="kbd">⌘K</span></button>
          <button class="icon-btn" id="btn-motion" title="切换减少动态效果"></button>
          <button class="icon-btn" id="btn-theme" title="切换深浅色主题"></button>
        </div>
      </div>
    `;
    document.body.prepend(header);

    const mobileSel = document.getElementById('mobile-chapter-select');
    mobileSel.addEventListener('change', () => { window.location.href = mobileSel.value; });

    // Inject clear breadcrumb back links at top of chapter hero
    const hero = document.querySelector('.chapter-hero');
    if (hero && ch) {
      const crumb = document.createElement('div');
      crumb.className = 'hero-crumb';
      crumb.innerHTML = `<a href="../index.html">🏠 学习仓库总索引</a><span>/</span><a href="./index.html">📚 63 词目录</a><span>/</span><span>${ch.short}</span>`;
      hero.prepend(crumb);
    }

    // Pager at bottom of chapter pages
    if (ch) {
      const idx = CHAPTERS.indexOf(ch);
      const prev = idx > 0 ? CHAPTERS[idx - 1] : null;
      const next = idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;
      const main = document.querySelector('main.container');
      if (main) {
        const pager = document.createElement('nav');
        pager.className = 'chapter-pager';
        pager.innerHTML = `
          ${prev
            ? `<a class="pager-card" href="./${prev.file}"><span class="pager-dir">← 上一章</span><span class="pager-title">${prev.id} · ${prev.title}</span></a>`
            : `<a class="pager-card" href="./index.html"><span class="pager-dir">← 返回索引页</span><span class="pager-title">63 词全景目录</span></a>`
          }
          ${next
            ? `<a class="pager-card next" href="./${next.file}"><span class="pager-dir">下一章 →</span><span class="pager-title">${next.id} · ${next.title}</span></a>`
            : `<a class="pager-card next" href="../poteto-12-concepts/index.html"><span class="pager-dir">延伸联动 →</span><span class="pager-title">@poteto 12 概念交互图鉴</span></a>`
          }
        `;
        main.appendChild(pager);
      }
    }

    // Toast + Command Palette
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    document.body.appendChild(toastEl);

    const cmdk = document.createElement('div');
    cmdk.className = 'cmdk-backdrop';
    cmdk.id = 'cmdk-backdrop';
    cmdk.innerHTML = `
      <div class="cmdk-dialog" role="dialog" aria-label="快速跳转">
        <div class="cmdk-input-wrap">
          <span style="opacity:.6">⌘</span>
          <input class="cmdk-input" id="cmdk-input" placeholder="搜索 63 个产品/UI/系统词汇（支持中英文）…" autocomplete="off" />
          <span class="kbd">ESC</span>
        </div>
        <div class="cmdk-list" id="cmdk-list"></div>
      </div>
    `;
    document.body.appendChild(cmdk);

    const inputEl = document.getElementById('cmdk-input');
    const listEl = document.getElementById('cmdk-list');
    let filtered = TERMS;
    let sel = 0;

    function renderCmdk() {
      const q = inputEl.value.trim().toLowerCase();
      filtered = TERMS.filter(([chId, , en, zh]) =>
        !q || en.toLowerCase().includes(q) || zh.toLowerCase().includes(q) || chId.includes(q)
      );
      sel = Math.min(sel, Math.max(0, filtered.length - 1));
      if (!filtered.length) {
        listEl.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-dim);font-size:13px;">未找到匹配概念</div>`;
        return;
      }
      listEl.innerHTML = filtered.slice(0, 30).map(([chId, anchor, en, zh], i) => {
        const c = CHAPTERS.find(x => x.id === chId);
        return `<div class="cmdk-item ${i === sel ? 'active' : ''}" data-href="./${c.file}#${anchor}">
          <div><strong>${en}</strong><span class="cmdk-item-zh">${zh}</span></div>
          <span class="cmdk-item-ch">${c.short}</span>
        </div>`;
      }).join('');
      listEl.querySelectorAll('.cmdk-item').forEach(el => {
        el.addEventListener('click', () => { window.location.href = el.dataset.href; });
      });
    }

    function openCmdk() {
      cmdk.classList.add('open');
      inputEl.value = '';
      sel = 0;
      renderCmdk();
      setTimeout(() => inputEl.focus(), 10);
    }
    function closeCmdk() { cmdk.classList.remove('open'); }

    document.getElementById('btn-cmdk').addEventListener('click', openCmdk);
    cmdk.addEventListener('click', e => { if (e.target === cmdk) closeCmdk(); });
    inputEl.addEventListener('input', () => { sel = 0; renderCmdk(); });
    inputEl.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(filtered.length - 1, sel + 1); renderCmdk(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); renderCmdk(); }
      else if (e.key === 'Enter' && filtered[sel]) {
        const [chId, anchor] = filtered[sel];
        const c = CHAPTERS.find(x => x.id === chId);
        window.location.href = `./${c.file}#${anchor}`;
      } else if (e.key === 'Escape') closeCmdk();
    });
    window.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        cmdk.classList.contains('open') ? closeCmdk() : openCmdk();
      } else if (e.key === 'Escape' && cmdk.classList.contains('open')) {
        closeCmdk();
      }
    });

    applyThemeAndMotion();
    document.getElementById('btn-theme').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('craft-theme', state.theme);
      applyThemeAndMotion();
    });
    document.getElementById('btn-motion').addEventListener('click', () => {
      state.reducedMotion = !state.reducedMotion;
      localStorage.setItem('craft-reduced-motion', state.reducedMotion ? '1' : '0');
      applyThemeAndMotion();
    });

    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const txt = btn.parentElement.querySelector('.prompt-text')?.textContent.trim() || '';
        navigator.clipboard?.writeText(txt).then(
          () => showToast('已复制 Prompt 话术'),
          () => showToast('请手动选中复制')
        );
      });
    });
  }

  function bindSeg(id, fn) {
    const el = document.getElementById(id);
    if (!el) return;
    el.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => {
        el.querySelectorAll('button').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        fn(b.dataset.val);
      });
    });
  }

  function setupHiDPI(canvas, hFallback = 225) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width || 500));
    const h = Math.max(180, Math.floor(rect.height || hFallback));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  return { CHAPTERS, TERMS, state, themeColors, observeVisibility, initShell, bindSeg, setupHiDPI, showToast };
})();
