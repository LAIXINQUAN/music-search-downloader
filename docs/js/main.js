/**
 * QB音乐 项目主页 — 交互脚本
 * 重构版：仿 EchoMusic 文档站画风，移除所有炫技特效（粒子/光标/聚光灯/音乐雨/视差等），
 * 仅保留核心功能：i18n、镜像横幅、滚动进度、导航高亮、回到顶部、数字滚动、
 *              Tab 切换、复制代码、FAQ 折叠、平滑滚动、移动菜单、下载弹层、公益寻人、直链解析。
 */

// ===== 多语言 (i18n) =====
// 当前语言：zh 简体中文 / en English（默认中文，选择结果保存在 localStorage 'qb_lang'）
let currentLang = 'zh';

/**
 * 中英文翻译字典
 * zh 为默认中文文案，en 为英文翻译；
 * 含 HTML 的键（a1/a2…含链接、dlHint、ftCopy）配合 data-i18n-html 使用 innerHTML 渲染。
 */
const I18N = {
  zh: {
    langName: '中文',
    navFeatures: '功能', navTech: '技术', navChangelog: '更新', navFaq: '常见问题',
    navStart: '开始用', navDocs: '文档',
    kicker: 'Windows · v3.8.0 · 免费开源',
    heroText: '在桌面听歌，就这么简单',
    heroSub: '一个免费、开源的 Windows 音乐下载软件，聚合酷我、QQ音乐、网易云等多个平台，搜歌、在线播放、无损下载全搞定。',
    heroDownload: '下载 v3.8.0', heroDocs: '查看文档', heroSource: '查看源码',
    wtSearch: '搜索', wtHot: '热门', wtDl: '下载', wtLocal: '本地',
    featTitle: '能做什么', featDesc: '一个客户端，覆盖你日常听歌的所有需求。',
    f1Title: '多源聚合搜索', f1Desc: '接入了歌曲宝、酷我、酷狗、QQ音乐、网易云等平台，一首歌能搜出多个来源的结果，不怕找不到。',
    f2Title: '在线播放 + 音效增强', f2Desc: '搜到直接听，支持 5 段均衡器、母带处理、环绕声效果，还有个炫酷的 3D 粒子频谱可视化。',
    f3Title: '多音质下载', f3Desc: '标准、高清、无损三种音质随心选，下载列表管理，进度实时显示，缓存到本地随时听。',
    f4Title: '明暗主题切换', f4Desc: '浅色 / 深色一键切换，晚上听歌不刺眼，白天也清晰。',
    f5Title: '桌面歌词 + 迷你模式', f5Desc: '悬浮歌词窗口 + 迷你播放器，挂后台也能跟着唱，不占地方。',
    f6Title: '后台播放 + 通知栏控制', f6Desc: '关了窗口照样放，系统通知栏直接切歌暂停，不打断你的工作流。',
    techTitle: '技术栈', techDesc: '基于这些技术构建，欢迎贡献代码。',
    factPlatform: '接入平台', factPlatformVal: '歌曲宝、酷我、酷狗、QQ音乐、网易云',
    factQuality: '音质', factQualityVal: '标准、高清、无损',
    factSize: '安装包', factSizeVal: '390 MB · Windows 10 / 11',
    factLicense: '许可', factLicenseVal: '专有许可，仅限非商业使用',
    clTitle: '更新日志', clDesc: '每次迭代，都让体验更好一点。',
    clv38: '任务栏播放 · 全新集成', clv37: '文档与版本发布', clv366: '内容与云 · 全面升级',
    clv365: '功能修复 & 体验优化', clv360: '音效引擎 & 沉浸模式', clv350: '多平台支持 & 明暗主题', clv300: '首个正式发布',
    faqTitle: '常见问题', faqDesc: '你可能想知道的。',
    q1: 'QB音乐收费吗？',
    a1: '免费版完全免费，基于专有许可发布（仅限非商业用途）。个人使用、学习研究、修改与自用分发均免费；但禁止将本软件或衍生版本用于商业用途。详见 <a href="LICENSE" target="_blank" rel="noopener">许可证</a>。',
    q2: '支持哪些音乐平台？', a2: '目前接入歌曲宝、酷我音乐、酷狗音乐、QQ音乐、网易云音乐共 5 个平台，搜索结果会聚合展示。',
    q3: '需要登录或注册吗？', a3: '不需要。打开即用，无需注册账号，不收集任何个人信息。',
    q4: '下载的音乐在哪？', a4: '默认保存在我的文档下的 QB音乐/downloads 文件夹，可以在设置里修改下载路径。',
    q5: '支持哪些系统？', a5: '目前仅支持 Windows 10 / 11 桌面端。也可以通过源代码在任意安装了 Node.js 的系统上运行 Web 版本。',
    startTitle: '开始用', startDesc: '两条路，选一条走。',
    startDownloadTitle: '下载安装包',
    startDownloadDesc: 'Windows 10 / 11 · 390 MB，双击装完就能用。',
    startSourceTitle: '从源码运行',
    startSourceDesc: '装了 Node.js 就能跑，改起来方便。',
    copy: '复制', cmtElectron: '# 或者启动桌面客户端',
    dlBtn: '下载安装包',
    dlHint: '或查看 <a href="https://github.com/LAIXINQUAN/music-search-downloader/releases" target="_blank" rel="noopener">所有版本</a>',
    fbTitle: '下载 QB音乐 Windows 客户端',
    fbSub: 'v3.8.0 · 390MB · Windows 10 / 11，请选择一个下载源',
    fbMain: '主要', fbMainName: '飞机盘下载', fbBackup: '备用', fbBackupName: '备用下载源',
    fbCharity: '公益寻人', fbCharitySub: '宝贝回家 · 帮走失的孩子回家', fbLoading: '正在加载寻人信息…', fbClose: '关闭',
    ftReleases: 'Releases', ftDocs: '使用与开发文档', ft404: '公益 404',
    ftCopy: 'QB音乐 专有许可（仅限非商业使用）&copy; LAIXINGQUAN &middot; <a href="LICENSE" target="_blank" rel="noopener">许可证</a>',
    ftStats: '访问统计',
    mirrorBadge: '镜像', mirrorText: '您正在访问镜像站，内容与 GitHub 源站同步。', mirrorLink: '前往 GitHub 源站', mirrorClose: '关闭提示',
    copied: '已复制', copyFailed: '失败',
    dlPhoto: '的照片', dlDetail: '详情', dlMissing: '寻人信息暂时无法加载', dlLostAt: '失踪于'
  },
  en: {
    langName: 'English',
    navFeatures: 'Features', navTech: 'Tech', navChangelog: 'Changelog', navFaq: 'FAQ',
    navStart: 'Get Started', navDocs: 'Docs',
    kicker: 'Windows · v3.8.0 · Free & open source',
    heroText: 'Music at your fingertips, right on your desktop',
    heroSub: 'A free and open-source Windows music download app that aggregates Kuwo, QQ Music, NetEase Cloud and more. Search, stream and download lossless in one place.',
    heroDownload: 'Download v3.8.0', heroDocs: 'Docs', heroSource: 'Source',
    wtSearch: 'Search', wtHot: 'Trending', wtDl: 'Downloads', wtLocal: 'Library',
    featTitle: 'What it does', featDesc: 'One client to cover all your daily listening needs.',
    f1Title: 'Aggregated Search', f1Desc: 'Integrated with Gequbao, Kuwo, Kugou, QQ Music, NetEase Cloud and more. One song, multiple sources — you will never miss it.',
    f2Title: 'Streaming + Audio FX', f2Desc: 'Listen on the spot. Supports a 5-band EQ, mastering, surround effects and a cool 3D particle spectrum visualizer.',
    f3Title: 'Multi-quality Downloads', f3Desc: 'Standard, HD and lossless quality. Manage your download list with real-time progress and cached local playback.',
    f4Title: 'Light / Dark Themes', f4Desc: 'Switch between light and dark in one tap. Easy on the eyes at night, crisp during the day.',
    f5Title: 'Desktop Lyrics + Mini Mode', f5Desc: 'Floating lyrics window and a mini player. Keep singing along in the background without taking up space.',
    f6Title: 'Background Play + Notifications', f6Desc: 'Keeps playing even when the window is closed. Skip or pause right from the system notification.',
    techTitle: 'Tech Stack', techDesc: 'Built on these technologies — contributions welcome.',
    factPlatform: 'Sources', factPlatformVal: 'Gequbao, Kuwo, Kugou, QQ Music, NetEase Cloud',
    factQuality: 'Quality', factQualityVal: 'Standard, HD, lossless',
    factSize: 'Installer', factSizeVal: '390 MB · Windows 10 / 11',
    factLicense: 'License', factLicenseVal: 'Proprietary, non-commercial use only',
    clTitle: 'Changelog', clDesc: 'Every iteration makes it a little better.',
    clv38: 'Taskbar Player · New Integration', clv37: 'Docs & Releases', clv366: 'Content & Cloud · Major Upgrade',
    clv365: 'Fixes & Polish', clv360: 'Audio Engine & Immersive Mode', clv350: 'More Platforms & Themes', clv300: 'First Release',
    faqTitle: 'FAQ', faqDesc: 'Questions you might have.',
    q1: 'Is QB Music free?',
    a1: 'The free version is completely free, released under a proprietary license (non-commercial use only). Personal use, learning, modification and self-distribution are free; commercial use of the software or its derivatives is prohibited. See <a href="LICENSE" target="_blank" rel="noopener">the license</a>.',
    q2: 'Which platforms are supported?', a2: 'Currently integrated with 5 platforms: Gequbao, Kuwo, Kugou, QQ Music and NetEase Cloud. Search results are aggregated in one view.',
    q3: 'Do I need an account?', a3: 'No. Open and use it right away — no registration, and no personal data is collected.',
    q4: 'Where do downloaded songs go?', a4: 'By default they are saved in the QB音乐/downloads folder under My Documents. You can change the download path in settings.',
    q5: 'Which systems are supported?', a5: 'Currently Windows 10 / 11 desktop only. You can also run the web version from source on any system with Node.js installed.',
    startTitle: 'Get Started', startDesc: 'Two ways in. Pick one.',
    startDownloadTitle: 'Download the installer',
    startDownloadDesc: 'Windows 10 / 11 · 390 MB. Install and go.',
    startSourceTitle: 'Run from source',
    startSourceDesc: 'Works anywhere Node.js runs. Easy to tweak.',
    copy: 'Copy', cmtElectron: '# Or launch the desktop client',
    dlBtn: 'Download installer',
    dlHint: 'or view <a href="https://github.com/LAIXINQUAN/music-search-downloader/releases" target="_blank" rel="noopener">all releases</a>',
    fbTitle: 'Download QB Music Windows Client',
    fbSub: 'v3.8.0 · 390MB · Windows 10 / 11, choose a source',
    fbMain: 'Primary', fbMainName: 'Feijipan', fbBackup: 'Backup', fbBackupName: 'Backup source',
    fbCharity: 'Charity', fbCharitySub: 'Baobei Huijia · Help lost children return home', fbLoading: 'Loading missing-child info…', fbClose: 'Close',
    ftReleases: 'Releases', ftDocs: 'Docs', ft404: 'Charity 404',
    ftCopy: 'QB音乐 Proprietary License (non-commercial use only) &copy; LAIXINGQUAN &middot; <a href="LICENSE" target="_blank" rel="noopener">License</a>',
    ftStats: 'Site Stats',
    mirrorBadge: 'Mirror', mirrorText: 'You are viewing a mirror — content is synced with the GitHub origin.', mirrorLink: 'Visit GitHub origin', mirrorClose: 'Dismiss',
    copied: 'Copied', copyFailed: 'Failed',
    dlPhoto: "'s photo", dlDetail: 'Details', dlMissing: 'Unable to load missing-child info', dlLostAt: 'missing since'
  }
};

/**
 * 应用指定语言到页面
 * @param {string} lang 语言代码（zh / en）
 */
function applyLang(lang) {
  currentLang = I18N[lang] ? lang : 'zh';
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';

  // 遍历所有带 data-i18n 的元素并替换文本（带 data-i18n-html 的用 innerHTML）
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    const key = el.getAttribute('data-i18n');
    const val = dict[key];
    if (val == null) return;
    if (el.hasAttribute('data-i18n-html')) el.innerHTML = val;
    else el.textContent = val;
  });

  // 控件上的当前语言名称
  const cur = document.querySelector('.lang-current');
  if (cur) cur.textContent = dict.langName;

  // 高亮菜单中当前语言选项
  document.querySelectorAll('.lang-menu [data-lang]').forEach(function (opt) {
    opt.classList.toggle('on', opt.getAttribute('data-lang') === currentLang);
  });

  // 重新渲染下载弹层公益卡片（刷新详情/失踪于等动态文案）
  initDlCharity();

  localStorage.setItem('qb_lang', currentLang);
}

/**
 * 初始化语言切换控件（右上角 language）
 * 绑定菜单展开/选择，并应用已保存的语言
 */
function initLang() {
  const sw = document.getElementById('language');
  if (!sw) return;

  // 选择语言
  sw.querySelectorAll('.lang-menu [data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(this.getAttribute('data-lang'));
      sw.classList.remove('open');
    });
  });

  // 点击控件主体：展开/收起菜单
  sw.addEventListener('click', function (e) {
    if (!e.target.closest('.lang-menu')) sw.classList.toggle('open');
  });

  // 点击页面其他区域：收起菜单
  document.addEventListener('click', function (e) {
    if (!sw.contains(e.target)) sw.classList.remove('open');
  });

  // 应用本地保存的语言（默认中文）
  applyLang(localStorage.getItem('qb_lang') || 'zh');
}

// ===== 0.5 明暗主题切换 =====
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  const saved = localStorage.getItem('qb_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (saved === 'dark' || (!saved && prefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  btn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('qb_theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('qb_theme', 'dark');
    }
  });
}

/**
 * 镜像站提示横幅：检测当前域名是否为备用镜像（Netlify / Cloudflare Pages），
 * 是则显示「镜像站」提示并提供 GitHub 源站跳转链接；
 * 同时将 canonical / og:url 切换为镜像站自身地址（源站保持 GitHub 地址），便于搜索引擎收录两端；
 * 用户点击关闭后记住状态（localStorage 'qb_mirror_banner_closed'），下次不再显示。
 */
function initMirrorBanner() {
  const banner = document.getElementById('mirrorBanner');
  if (!banner) return;

  // 主站是 GitHub Pages，其余托管域名都算镜像
  const host = location.hostname;
  const isOrigin = /(^|\.)laixinquan\.github\.io$/i.test(host);
  const isMirror =
    /(^|\.)netlify\.app$/i.test(host) ||
    /(^|\.)music-search-downloader\.pages\.dev$/i.test(host) ||
    /(^|\.)edgeone\.app$/i.test(host) ||
    isMirrorFallback(host);
  if (isOrigin || !isMirror) return;

  // 镜像域名下，将 canonical 与 og:url 指向镜像站自身地址（SEO 按域名差异化）
  const MIRROR_URL = location.origin + '/';
  const canonical = document.getElementById('canonicalLink');
  if (canonical) canonical.href = MIRROR_URL;
  const ogUrl = document.getElementById('ogUrl');
  if (ogUrl) ogUrl.content = MIRROR_URL;

  if (localStorage.getItem('qb_mirror_banner_closed') === '1') return;

  // 显示横幅
  banner.hidden = false;

  const closeBtn = document.getElementById('mirrorClose');
  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      banner.hidden = true;
      localStorage.setItem('qb_mirror_banner_closed', '1');
    });
  }
}

// 兜底：本地预览与其他自定义域名，只要不是主站也不算源站；但 file:// 与 localhost 不提示
function isMirrorFallback(host) {
  if (!host) return false;
  if (host === 'localhost' || host === '127.0.0.1' || host === '::1') return false;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) return false;
  return true;
}

// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
  initRevealOnScroll();
  initScrollProgress();
  initNavScroll();
  initBackToTop();
  initCountUp();
  initWinTabs();
  initCopyCode();
  initFAQ();
  initSmoothScroll();
  initMobileMenu();
  initDirectDownload();
  initDlCharity();
  // 镜像站提示横幅（需在 initLang 前检测域名，文案由 initLang 统一填充）
  initMirrorBanner();
  // 多语言切换（放在最后：应用已保存语言并覆盖动态文本）
  initThemeToggle();
  initLang();
});

// ===== 1. 滚动渐显动画（简洁淡入上浮） =====
function initRevealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  reveals.forEach(el => observer.observe(el));
}

// ===== 2. 导航栏滚动高亮 =====
function initNavScroll() {
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.topbar-links a[data-section]');
  if (!sections.length || !navLinks.length) return;

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if (top < 120) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }, { passive: true });
}

// ===== 3. 回到顶部按钮 =====
function initBackToTop() {
  const btn = document.querySelector('.back-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== 4. 数字滚动动画 =====
function initCountUp() {
  const countEls = document.querySelectorAll('.stat-num[data-count]');
  if (!countEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      const duration = 1400;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });

  countEls.forEach(el => observer.observe(el));
}

// ===== 5. 截图窗口 Tab 切换 + 自动轮播 =====
function initWinTabs() {
  const tabs = document.querySelectorAll('.win-tab');
  const panels = document.querySelectorAll('.win-panel');
  if (!tabs.length || !panels.length) return;

  let autoTimer;

  function switchTab(target) {
    tabs.forEach(t => t.classList.remove('on'));
    panels.forEach(p => p.classList.remove('active'));
    const tab = document.querySelector(`.win-tab[data-tab="${target}"]`);
    const panel = document.querySelector(`.win-panel[data-panel="${target}"]`);
    if (tab) tab.classList.add('on');
    if (panel) panel.classList.add('active');
  }

  function startAutoSwitch() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      const current = document.querySelector('.win-tab.on');
      const all = [...tabs];
      const idx = all.indexOf(current);
      const next = all[(idx + 1) % all.length];
      if (next) switchTab(next.dataset.tab);
    }, 3500);
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      switchTab(tab.dataset.tab);
      startAutoSwitch();
    });
  });

  startAutoSwitch();
}

// ===== 6. 复制代码按钮 =====
function initCopyCode() {
  const btn = document.querySelector('.copy-btn');
  if (!btn) return;

  const rawCommands = [
    'git clone https://github.com/LAIXINQUAN/music-search-downloader.git',
    'cd music-search-downloader',
    'npm install',
    'npm start',
    '',
    '# 或者启动桌面客户端',
    'npm run electron'
  ].join('\n');

  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(rawCommands).then(() => {
      btn.textContent = I18N[currentLang].copied;
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = I18N[currentLang].copy;
        btn.classList.remove('copied');
      }, 2000);
    }).catch(() => {
      btn.textContent = I18N[currentLang].copyFailed;
      setTimeout(() => { btn.textContent = I18N[currentLang].copy; }, 1500);
    });
  });
}

// ===== 7. FAQ 折叠面板 =====
function initFAQ() {
  const questions = document.querySelectorAll('.faq-question');
  if (!questions.length) return;

  questions.forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const isOpen = item.classList.contains('open');

      // 关闭所有
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

      // 打开当前（如果不是已经打开的）
      if (!isOpen) item.classList.add('open');
    });
  });
}

// ===== 8. 平滑滚动导航 =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ===== 9. 滚动进度条 =====
function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress-bar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = progress + '%';
  }, { passive: true });
}

// ===== 10. 移动端菜单 =====
function initMobileMenu() {
  const btn = document.querySelector('.mobile-menu-btn');
  const links = document.querySelector('.topbar-links');
  if (!btn || !links) return;

  function closeMenu() {
    btn.classList.remove('open');
    links.classList.remove('open');
  }

  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('open');
  });

  // 点击导航链接后收起菜单
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeMenu);
  });

  // 点击页面其他区域关闭
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !links.contains(e.target)) closeMenu();
  });

  // ESC 关闭
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // 窗口放大时关闭
  window.addEventListener('resize', () => {
    if (window.innerWidth > 640) closeMenu();
  });
}

// ===== 11. 直链解析模块 =====
/**
 * 直链解析接口（公共 JxPan 实例，返回临时直链）
 */
const DL_API_URL =
  'https://jx.fsapk.xx.kg/?url=https://share.feijipan.com/s/c274tgA9&id=59470337199';
// 备用下载页（自动下载未触发时提供给用户手动点击）
const DL_FALLBACK_URL = 'https://share.feijipan.com/n/OYU4TmP';
// 直链缓存有效期（30 分钟）
const DL_CACHE_TTL = 30 * 60 * 1000;
// 实时解析超时（15 秒）
const DL_FETCH_TIMEOUT = 15000;
// localStorage 缓存键
const DL_CACHE_KEY = 'qb_direct_url_cache';

/**
 * 读取缓存的直链；未缓存或已过期则返回 null
 * @returns {string|null}
 */
function getCachedDirectUrl() {
  try {
    const raw = localStorage.getItem(DL_CACHE_KEY);
    if (!raw) return null;
    const cached = JSON.parse(raw);
    if (!cached || !cached.url || Date.now() - cached.ts > DL_CACHE_TTL) return null;
    return cached.url;
  } catch (e) {
    return null;
  }
}

/**
 * 写入直链缓存
 * @param {string} url 直链地址
 */
function setCachedDirectUrl(url) {
  try {
    localStorage.setItem(DL_CACHE_KEY, JSON.stringify({ url: url, ts: Date.now() }));
  } catch (e) {
    /* 忽略存储失败 */
  }
}

/**
 * 调用 JxPan 接口解析直链，带超时控制
 * @param {boolean} force 是否强制实时解析（跳过缓存）
 * @returns {Promise<string|null>} 成功返回直链，失败返回 null
 */
async function resolveDirectUrl(force) {
  if (!force) {
    const cached = getCachedDirectUrl();
    if (cached) return cached;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DL_FETCH_TIMEOUT);
  try {
    const sep = DL_API_URL.includes('?') ? '&' : '?';
    const res = await fetch(`${DL_API_URL}${sep}_=${Date.now()}`, { signal: controller.signal });
    const json = await res.json();
    if (json && json.success && json.data && json.data.download_url) {
      setCachedDirectUrl(json.data.download_url);
      return json.data.download_url;
    }
    return null;
  } catch (err) {
    console.error('[直链解析失败]', err);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * 页面加载后后台预解析直链，为下次点击提前准备
 */
function prewarmDirectUrl() {
  if (getCachedDirectUrl()) return;
  setTimeout(() => {
    resolveDirectUrl(false).catch(() => {});
  }, 500);
}

/**
 * 初始化下载按钮交互
 */
function initDirectDownload() {
  const dlBtn = document.querySelector('.dl-btn');
  if (!dlBtn) return;

  const fallback = document.getElementById('dlFallback');
  if (!fallback) return;

  const showFallback = () => {
    fallback.classList.add('show');
    fallback.setAttribute('aria-hidden', 'false');
  };
  const hideFallback = () => {
    fallback.classList.remove('show');
    fallback.setAttribute('aria-hidden', 'true');
  };

  const closeBtn = document.getElementById('dlFallbackClose');
  if (closeBtn) closeBtn.addEventListener('click', hideFallback);

  // 点击遮罩空白处关闭
  fallback.addEventListener('click', (e) => {
    if (e.target === fallback) hideFallback();
  });

  // ESC 关闭
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && fallback.classList.contains('show')) hideFallback();
  });

  // 点击下载按钮：弹出下载界面，由用户自选主要/备用下载源
  dlBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showFallback();
  });

  // 后台预解析直链（可选优化，失败不影响弹层展示）
  prewarmDirectUrl();
}

// ===== 12. HTML 转义（安全） =====
/**
 * HTML 转义，防止动态数据中的特殊字符破坏结构
 * @param {string} str 原始文本
 * @returns {string} 转义后的安全文本
 */
function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ===== 13. 下载弹层内公益寻人卡片渲染 =====
/**
 * 初始化下载弹层内的宝贝回家公益寻人卡片
 * 从腾讯 data.js 提供的全局 jsondata.data 中随机取走失儿童渲染；
 * 数据缺失或加载失败时给出兜底提示。
 */
function initDlCharity() {
  const card = document.getElementById('dlCharityCard');
  if (!card) return;

  try {
    const list = (typeof jsondata !== 'undefined' && Array.isArray(jsondata.data)) ? jsondata.data : [];
    if (!list.length) throw new Error('寻人数据为空');

    // 随机取 4 位不重复的走失儿童
    const count = 4;
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = copy[i]; copy[i] = copy[j]; copy[j] = t;
    }
    const children = copy.slice(0, count);

    // 渲染 4 张寻人卡片（2×2 网格）
    card.innerHTML = children.map(function (child) {
      const photo = child.child_pic
        ? '<img loading="lazy" src="' + escapeHtml(child.child_pic) + '" alt="' + escapeHtml(child.name) + I18N[currentLang].dlPhoto + '">'
        : '';
      return (
        '<div class="charity-card">' +
          photo +
          '<div class="charity-info">' +
            '<div class="charity-name">' + escapeHtml(child.name) + '（' + escapeHtml(child.sex) + '）</div>' +
            '<div class="charity-meta">' + escapeHtml(child.lost_time) + ' · ' + escapeHtml(child.lost_place) + '</div>' +
            '<div class="charity-feature">' + escapeHtml(child.child_feature) + '</div>' +
            '<a class="charity-link" href="' + escapeHtml(child.url) + '" target="_blank" rel="noopener">' + I18N[currentLang].dlDetail + ' →</a>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  } catch (e) {
    card.innerHTML = '<div class="dl-charity-loading">' + I18N[currentLang].dlMissing + '</div>';
  }
}
