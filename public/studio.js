/* Studio Workbench Application Logic — 6-Category 19-Template Industry Wizard + Tiered Editor */
const SKINS = [
  { id: 'warm', name: '暖白米纸', sub: '温润耐看 · 墨绿', bg: '#F9F7F2', accent: '#1F5D4B' },
  { id: 'pure', name: '极简纯白', sub: '干净利落 · 商务蓝', bg: '#F5F6F8', accent: '#2563EB' },
  { id: 'sand', name: '温润暖砂', sub: '展厅暖调 · 棕褐', bg: '#F4EFE8', accent: '#8C5332' },
  { id: 'mist', name: '淡雅青灰', sub: '克制沉稳 · 青石色', bg: '#F1F4F3', accent: '#315953' },
];
const COVER_MODES = [
  { id: 'fullbleed', name: '全幅人像', sub: '大片感最强' },
  { id: 'banner', name: '场景+头像', sub: '不露大脸也体面' },
  { id: 'framed', name: '留白装裱', sub: '普通照不糊' },
];
const FRAMEWORKS = [
  { id: 'slides', name: '分屏滑动', sub: '默认推荐' },
  { id: 'bento', name: '卡片网格', sub: '一屏浏览' },
  { id: 'flip', name: '3D 翻转', sub: '正反面名片' },
];
const TOOLS = [
  { id: 'calc', name: '预算 / 报价参考', sub: '选条件看参考价' },
  { id: 'coupon', name: '到店体验券', sub: '门店核销优惠/试吃' },
  { id: 'faq', name: '常见问题解答', sub: '提前答清最常问 3 件事' },
  { id: 'booking', name: '预约沟通时间', sub: '选时段约面聊或面试' },
  { id: 'sample', name: '样品申领单', sub: '选款与量级，B2B 拿样' },
  { id: 'none', name: '不放工具', sub: '仅保留联系方式' },
];
const BG_PRESETS = [
  { id: 'original', name: '原图背景', color: 'transparent', swatch: 'linear-gradient(135deg,#cbd5e1 50%,#94a3b8 50%)' },
  { id: 'white', name: '纯白棚拍', color: '#FAF9F6', swatch: '#FFFFFF' },
  { id: 'warm', name: '暖白墙面', color: '#EFEAE0', swatch: '#EFEAE0' },
  { id: 'gray', name: '浅灰棚拍', color: '#E3E4E6', swatch: '#E3E4E6' },
];
const FILTER_PRESETS = [
  { id: 'natural', name: '自然原色' },
  { id: 'clean', name: '清透提亮' },
  { id: 'film', name: '柔和微暖' },
  { id: 'bw', name: '黑白人像' },
];
const SKIN_OPTS = [
  { id: 'off', name: '关闭' },
  { id: 'light', name: '轻度淡化痘印痘坑' },
  { id: 'studio', name: '自然精修（锁五官）' },
];
const HAIR_OPTS = [
  { id: 'keep', name: '保持原发型' },
  { id: 'buzz', name: '干练短寸' },
  { id: 'sidepart', name: '自然侧分' },
  { id: 'textured', name: '清爽碎发' },
];

const SAMPLE_DRAFTS = {
  job: '我叫李明哲，性格开朗、吃苦耐劳、抗压能力强。在杭州做了3年电商运营，负责店铺日常维护和活动报名，按时完成领导交代的任务。去年带一个新天猫店从0做到月销120万，ROI稳定在3.8，清掉滞销库存35万，还带过2个新人。目前在找电商运营主管岗位，电话13911223344，微信limingzhe_ec。',
  design: '我叫赵晓峰，干装修设计11年了，人很实在、性价比高、用心服务。主要在南京做旧房翻新和100平以上的住宅全案，做过80多套实景，工期一般3个月，不拿材料回扣。电话13788990011，微信zhaoxiaofeng_nj。',
  store: '我是做现熬鲜炖燕窝和伴手礼的，叫林燕，在苏州开了2家实体店，坚持品质第一、用心服务。复购率有70%，也给本地企业做50盒起订的节日伴手礼，支持同城冷链当天送到。电话13622334455，微信linyan_shop。',
};

const { esc, escA } = window.CardRenderer;

const app = {
  sysInfo: { shareBaseUrl: window.location.origin, inviteRequired: false, aiTextEnabled: false, aiImageEnabled: false },
  categories: [],
  presets: {},
  user: null,
  cards: [],
  currentCard: null,
  authMode: 'login',
  viewMode: 'studio',
  isDirty: false,
  saving: false,
  promptTab: 'oneMin',
  promptData: null,
  pendingDraft: null,
  wizard: {
    open: false,
    mode: 'onboarding', // 'onboarding' | 'create' | 'switch'
    catId: 'all',
    query: '',
    busy: false,
  },
  photo: {
    rawImg: null,
    isCustom: false,
    dirtyUpload: false,
    beforeUrl: '',
    processedUrl: '',
    bg: 'original',
    filter: 'natural',
    zoom: 100,
    offsetY: 0,
    brightness: 0,
    chroma: 36,
    skinRetouch: 'off',
    hairStyle: 'keep',
  },
};

let renderer = null;
let toastTimer = null;

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

async function api(url, opts = {}) {
  const res = await fetch(url, {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
    ...opts,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `请求失败 (${res.status})`);
  return data;
}

function getShareUrl() {
  if (!app.currentCard) return app.sysInfo.shareBaseUrl;
  return `${app.sysInfo.shareBaseUrl}/c/${app.currentCard.slug}`;
}

function markDirty(dirty = true) {
  app.isDirty = dirty;
  const btn = document.getElementById('saveBtn');
  const lbl = document.getElementById('saveBtnLabel');
  if (!btn || !lbl) return;
  btn.classList.toggle('btn-save-dirty', dirty);
  lbl.textContent = app.saving ? '保存中...' : (dirty ? '保存发布 *' : '已保存');
}

/* =========================================================================
   Bootstrap & Auth
   ========================================================================= */
async function init() {
  renderer = window.CardRenderer.create(document.getElementById('studioCardMount'), {
    isPublic: false,
    onToast: showToast,
    onRender: ({ onFullPhoto, step }) => {
      const st = document.getElementById('phoneStatus');
      if (st) st.classList.toggle('on-photo', Boolean(onFullPhoto));
      syncQuickChips(step);
    },
  });

  try {
    const [info, presetRes, me] = await Promise.all([
      api('/api/system/info'),
      api('/api/presets'),
      api('/api/auth/me'),
    ]);
    app.sysInfo = info;
    app.categories = presetRes.categories || [];
    app.presets = presetRes.presets || {};
    document.getElementById('inviteField').classList.toggle('hidden', !info.inviteRequired);
    document.getElementById('slugPrefix').textContent = `${info.shareBaseUrl.replace(/^https?:\/\//, '')}/c/`;
    if (info.aiTextEnabled) {
      document.getElementById('orgSubtitle').textContent = '已接入云端大模型：粘贴旧简历或口语，自动诊断空话并提炼进名片（严禁编造指标）。';
    }
    if (info.aiImageEnabled) {
      document.getElementById('aiImageNote').textContent = '已接入云端 AI 精修接口，点击下方按钮即可执行像素级肤质与发型适配。';
    }

    if (me.user) {
      app.user = me.user;
      await enterStudio();
    } else {
      showAuthView();
    }
  } catch (err) {
    showToast(`初始化失败：${err.message}`);
    showAuthView();
  }
}

function showAuthView() {
  closeIndustryWizard(true);
  document.getElementById('authView').classList.remove('hidden');
  document.getElementById('studioView').classList.add('hidden');
}

function switchAuthTab(mode) {
  app.authMode = mode;
  document.getElementById('authTabLogin').classList.toggle('active', mode === 'login');
  document.getElementById('authTabReg').classList.toggle('active', mode === 'register');
  document.getElementById('regExtraFields').classList.toggle('hidden', mode !== 'register');
  document.getElementById('authSubmitBtn').textContent = mode === 'login' ? '登录进入工作台' : '注册并选择我的行业模板';
  document.getElementById('authErr').classList.add('hidden');
}

async function submitAuth(e) {
  e.preventDefault();
  const errEl = document.getElementById('authErr');
  errEl.classList.add('hidden');
  const account = document.getElementById('authAccount').value.trim();
  const password = document.getElementById('authPassword').value;
  const btn = document.getElementById('authSubmitBtn');
  btn.disabled = true;

  try {
    if (app.authMode === 'login') {
      const res = await api('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ account, password }),
      });
      app.user = res.user;
    } else {
      const res = await api('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          account,
          password,
          displayName: document.getElementById('authDisplayName').value.trim(),
          inviteCode: document.getElementById('authInvite').value.trim(),
          skipStarterCard: true,
        }),
      });
      app.user = res.user;
    }
    await enterStudio();
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove('hidden');
  } finally {
    btn.disabled = false;
  }
}

async function quickDemoLogin() {
  document.getElementById('authAccount').value = 'demo';
  document.getElementById('authPassword').value = 'demo123456';
  switchAuthTab('login');
  await submitAuth(new Event('submit'));
}

async function logout() {
  await api('/api/auth/logout', { method: 'POST' }).catch(() => {});
  app.user = null;
  app.cards = [];
  app.currentCard = null;
  showAuthView();
  showToast('已退出登录');
}

/* =========================================================================
   Studio Data Lifecycle & Full-Screen Industry Wizard
   ========================================================================= */
async function enterStudio() {
  document.getElementById('authView').classList.add('hidden');
  const res = await api('/api/cards');
  app.cards = res.cards || [];

  // Only show full-screen Industry Wizard automatically for brand-new empty accounts
  if (!app.cards.length) {
    document.getElementById('studioView').classList.add('hidden');
    openIndustryWizard('onboarding');
    return;
  }

  document.getElementById('studioView').classList.remove('hidden');
  loadCardIntoEditor(app.cards[0]);
}

function openIndustryWizard(mode = 'switch') {
  app.wizard.mode = mode;
  app.wizard.catId = 'all';
  app.wizard.query = '';
  app.wizard.open = true;
  app.wizard.busy = false;

  const isOnboarding = mode === 'onboarding';
  const isSwitch = mode === 'switch';
  const isCreate = mode === 'create';

  document.getElementById('wizardTitle').textContent = isOnboarding
    ? '第一步：选择你的行业与使用场景'
    : isCreate
      ? '新建名片 · 选择行业模板'
      : '更换行业模板（6 大类 19 套行业方案）';
  document.getElementById('wizardDesc').textContent = isSwitch
    ? '选一个更贴合你行业的模板，默认保留你已填的姓名、电话、微信与上传照片，只替换行业业务与案例骨架。'
    : '选定行业后系统自动填好 80% 贴合该行业的业务、案例、联系小工具与后台提词，进去只需微调个人信息即可发布。';

  document.getElementById('wizardCloseBtn').classList.toggle('hidden', isOnboarding);
  document.getElementById('wizardKeepBar').classList.toggle('hidden', !isSwitch);
  document.getElementById('wizardNameWrap').classList.toggle('hidden', !isCreate);
  document.getElementById('wizardKeepPersonal').checked = true;
  document.getElementById('wizardCardTitle').value = '';
  document.getElementById('wizardSearch').value = '';

  renderWizardContent();
  document.getElementById('industryWizard').classList.add('open');
}

function closeIndustryWizard(force = false) {
  if (!force && app.wizard.mode === 'onboarding' && !app.cards.length) return;
  app.wizard.open = false;
  document.getElementById('industryWizard').classList.remove('open');
}

function onWizardSearch(val) {
  app.wizard.query = String(val || '').trim().toLowerCase();
  renderWizardContent();
}

function setWizardCategory(catId) {
  app.wizard.catId = catId;
  renderWizardContent();
}

function renderWizardContent() {
  const allPresets = Object.values(app.presets);
  const q = app.wizard.query;

  // Render category tabs
  const catsEl = document.getElementById('wizardCats');
  catsEl.innerHTML = [
    `<button class="wizard-cat-btn ${app.wizard.catId === 'all' ? 'active' : ''}" type="button" onclick="setWizardCategory('all')">全部行业 (${allPresets.length})</button>`,
    ...app.categories.map((cat) => {
      const cnt = allPresets.filter((p) => p.category === cat.id).length;
      return `<button class="wizard-cat-btn ${app.wizard.catId === cat.id ? 'active' : ''}" type="button" onclick="setWizardCategory('${cat.id}')">${esc(cat.name)} (${cnt})</button>`;
    }),
  ].join('');

  // Filter presets
  const matches = (p) => {
    if (!q && app.wizard.catId !== 'all' && p.category !== app.wizard.catId) return false;
    if (!q) return true;
    const hay = [p.label, p.sub, p.role, ...(p.keywords || []), ...(p.highlights || [])].join(' ').toLowerCase();
    return hay.includes(q);
  };

  const curId = app.wizard.mode === 'switch' ? app.currentCard?.data?.personaId : null;
  const host = document.getElementById('wizardGridHost');

  const renderCard = (p) => {
    const isCur = curId === p.id;
    const ctaText = app.wizard.mode === 'switch' ? (isCur ? '当前使用 · 重新应用 →' : '切换到此模板 →') : '选用此模板起步 →';
    return `
      <button class="tpl-card ${isCur ? 'current' : ''}" type="button" onclick="selectWizardTemplate('${p.id}')">
        <div class="tpl-cover">
          <img src="${escA(p.bannerUrl || '/demo/office.jpg')}" alt="${escA(p.label)}" loading="lazy" />
          <div class="tpl-cover-badges">
            ${p.badge ? `<span class="tpl-pill-hot">${esc(p.badge)}</span>` : '<span></span>'}
            ${isCur ? `<span class="tpl-pill-cur">当前模板</span>` : ''}
          </div>
        </div>
        <div class="tpl-card-body">
          <div class="tpl-card-title">${esc(p.label)}</div>
          <div class="tpl-card-sub">${esc(p.sub)}</div>
          <div class="tpl-chips">
            ${(p.highlights || []).map((h) => `<span class="tpl-chip">${esc(h)}</span>`).join('')}
          </div>
          <div class="tpl-card-foot">
            <span class="tpl-card-sample">示例：${esc(p.name)} · ${esc(p.role)}</span>
            <span class="tpl-card-cta">${ctaText}</span>
          </div>
        </div>
      </button>
    `;
  };

  if (q) {
    const list = allPresets.filter(matches);
    if (!list.length) {
      host.innerHTML = `
        <div style="text-align:center; padding:44px 16px;">
          <div style="font-size:15px; font-weight:700; margin-bottom:6px;">没搜到“${esc(q)}”对应的细分模板</div>
          <div style="font-size:12.5px; color:var(--st-muted); margin-bottom:14px;">可以直接选用「通用极简名片」，再用顶部「大白话一键整理」30 秒生成你的专属内容。</div>
          <button class="btn btn-primary" type="button" onclick="selectWizardTemplate('minimal_blank')">使用通用极简名片起步 →</button>
        </div>
      `;
      return;
    }
    host.innerHTML = `
      <div class="wizard-cat-heading"><h3>搜索结果</h3><span>共找到 ${list.length} 套匹配模板</span></div>
      <div class="wizard-grid">${list.map(renderCard).join('')}</div>
    `;
    return;
  }

  const visibleCats = app.wizard.catId === 'all'
    ? app.categories
    : app.categories.filter((c) => c.id === app.wizard.catId);

  host.innerHTML = visibleCats.map((cat) => {
    const list = allPresets.filter((p) => p.category === cat.id);
    if (!list.length) return '';
    return `
      <div class="wizard-cat-heading">
        <h3>${esc(cat.name)}</h3>
        <span>${esc(cat.desc)}</span>
      </div>
      <div class="wizard-grid">${list.map(renderCard).join('')}</div>
    `;
  }).join('');
}

async function selectWizardTemplate(presetId) {
  if (app.wizard.busy) return;
  const tpl = app.presets[presetId];
  if (!tpl) return;

  if (app.wizard.mode === 'onboarding' || app.wizard.mode === 'create') {
    app.wizard.busy = true;
    try {
      const customTitle = document.getElementById('wizardCardTitle').value.trim();
      const userName = (app.user?.display_name || app.user?.displayName || '').trim();
      const defaultTitle = customTitle || (userName && userName !== app.user?.account ? `${userName} · ${tpl.label}` : `${tpl.label}名片`);

      const res = await api('/api/cards', {
        method: 'POST',
        body: JSON.stringify({ presetId, title: defaultTitle }),
      });

      const created = res.card;
      // Pre-fill new user's real displayName if they entered a Chinese name during registration
      if (app.wizard.mode === 'onboarding' && userName && /^[\u4e00-\u9fa5]{2,4}$/.test(userName)) {
        created.data.profile.name = userName;
        await api(`/api/cards/${encodeURIComponent(created.id)}`, {
          method: 'PUT',
          body: JSON.stringify({ data: created.data }),
        }).catch(() => {});
      }

      app.cards.unshift(created);
      closeIndustryWizard(true);
      document.getElementById('studioView').classList.remove('hidden');
      loadCardIntoEditor(created);
      // Direct beginners straight to "填写信息" tab so they can immediately tweak the 6 core fields!
      switchTab('content');
      showToast(`已生成「${tpl.label}」名片，只需修改左侧核心 6 项即可发布`);
    } catch (err) {
      showToast(`创建失败：${err.message}`);
    } finally {
      app.wizard.busy = false;
    }
    return;
  }

  // Switch mode: update current card with optional personal-info preservation
  const keepPersonal = document.getElementById('wizardKeepPersonal').checked;
  applyPersonaTemplate(presetId, keepPersonal);
  closeIndustryWizard(true);
}

function renderCardSelector() {
  const sel = document.getElementById('cardSelect');
  sel.innerHTML = app.cards.map((c) => `<option value="${escA(c.id)}" ${c.id === app.currentCard?.id ? 'selected' : ''}>${esc(c.title)}</option>`).join('');
  const st = app.currentCard?.stats || { totalViews: 0, todayViews: 0, contactClicks: 0 };
  document.getElementById('statTotal').textContent = st.totalViews;
  document.getElementById('statToday').textContent = st.todayViews;
  document.getElementById('statClicks').textContent = st.contactClicks;
}

function selectCardById(id) {
  if (app.isDirty && !confirm('当前名片有未保存的改动，确定切换并放弃未保存改动吗？')) {
    renderCardSelector();
    return;
  }
  const found = app.cards.find((c) => c.id === id);
  if (found) loadCardIntoEditor(found);
}

function loadCardIntoEditor(card) {
  app.currentCard = JSON.parse(JSON.stringify(card));
  renderer.resetUi();
  markDirty(false);
  renderCardSelector();
  renderAllControls();
  loadPortraitImageForRetouch(app.currentCard.data.profile.photoUrl || '/demo/female.jpg', false);
  renderLivePreview();
}

async function saveCurrentCard(silent = false) {
  if (!app.currentCard || app.saving) return true;
  app.saving = true;
  markDirty(app.isDirty);

  try {
    if (app.photo.dirtyUpload && app.photo.processedUrl.startsWith('data:image/')) {
      const up = await api('/api/upload', {
        method: 'POST',
        body: JSON.stringify({ dataUrl: app.photo.processedUrl }),
      });
      app.currentCard.data.profile.photoUrl = up.url;
      app.photo.dirtyUpload = false;
    }

    const res = await api(`/api/cards/${encodeURIComponent(app.currentCard.id)}`, {
      method: 'PUT',
      body: JSON.stringify({
        title: app.currentCard.title,
        slug: app.currentCard.slug,
        isPublished: true,
        data: app.currentCard.data,
      }),
    });

    app.currentCard = JSON.parse(JSON.stringify(res.card));
    const idx = app.cards.findIndex((c) => c.id === res.card.id);
    if (idx >= 0) app.cards[idx] = res.card;
    else app.cards.unshift(res.card);

    app.saving = false;
    markDirty(false);
    renderCardSelector();
    document.getElementById('f_slug').value = app.currentCard.slug;
    renderLivePreview();
    if (!silent) showToast(`已保存并发布：/c/${app.currentCard.slug}`);
    return true;
  } catch (err) {
    app.saving = false;
    markDirty(true);
    showToast(`保存失败：${err.message}`);
    return false;
  }
}

async function deleteCurrentCard() {
  if (!app.currentCard) return;
  if (app.cards.length <= 1) {
    showToast('至少保留 1 张名片');
    return;
  }
  if (!confirm(`确认删除名片「${app.currentCard.title}」吗？删除后二维码链接将失效。`)) return;
  try {
    await api(`/api/cards/${encodeURIComponent(app.currentCard.id)}`, { method: 'DELETE' });
    app.cards = app.cards.filter((c) => c.id !== app.currentCard.id);
    loadCardIntoEditor(app.cards[0]);
    showToast('已删除名片');
  } catch (err) {
    showToast(`删除失败：${err.message}`);
  }
}

/* =========================================================================
   Image Compression & Real Uploads (/api/upload)
   ========================================================================= */
function fileToCompressedDataUrl(file, maxEdge = 1200, quality = 0.88) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('读取图片失败'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('无法解析该图片格式'));
      img.onload = () => {
        const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(c.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function uploadImageFile(file, maxEdge = 1200) {
  const dataUrl = await fileToCompressedDataUrl(file, maxEdge, 0.88);
  const res = await api('/api/upload', { method: 'POST', body: JSON.stringify({ dataUrl }) });
  return res.url;
}

function loadPortraitImageForRetouch(url, markAsDirtyUpload) {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    app.photo.rawImg = img;
    app.photo.bg = 'original';
    app.photo.filter = 'natural';
    app.photo.zoom = 100;
    app.photo.offsetY = 0;
    app.photo.brightness = 0;
    app.photo.chroma = 36;
    app.photo.skinRetouch = 'off';
    app.photo.dirtyUpload = Boolean(markAsDirtyUpload);
    syncPhotoSliders();
    document.getElementById('photoSourceLabel').textContent = url.startsWith('/demo/') ? '当前：内置实拍示范照' : '当前：自定义上传照片';
    processPhoto(Boolean(markAsDirtyUpload));
  };
  img.src = url;
}

function useDemoPortrait(url, label) {
  if (!app.currentCard) return;
  app.currentCard.data.profile.photoUrl = url;
  document.getElementById('photoSourceLabel').textContent = `当前：${label}`;
  loadPortraitImageForRetouch(url, false);
  markDirty(true);
  renderLivePreview();
}

function handlePhotoUpload(e) {
  const f = e.target.files?.[0];
  e.target.value = '';
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    const img = new Image();
    img.onload = () => {
      app.photo.rawImg = img;
      app.photo.isCustom = true;
      app.photo.bg = 'original';
      app.photo.filter = 'clean';
      app.photo.zoom = 100;
      app.photo.offsetY = 0;
      app.photo.brightness = 2;
      app.photo.dirtyUpload = true;
      document.getElementById('photoSourceLabel').textContent = `已选择：${f.name.slice(0, 16)}`;
      syncPhotoSliders();
      renderPhotoOptionPills();
      processPhoto(true);
      markDirty(true);
      showToast('照片已载入，点右上角「保存发布」同步到二维码页');
    };
    img.src = r.result;
  };
  r.readAsDataURL(f);
}

async function handleWechatQrUpload(e) {
  const f = e.target.files?.[0];
  e.target.value = '';
  if (!f || !app.currentCard) return;
  try {
    showToast('正在上传微信二维码...');
    const url = await uploadImageFile(f, 800);
    app.currentCard.data.profile.wechatQrUrl = url;
    renderMediaThumbs();
    markDirty(true);
    renderLivePreview();
    showToast('个人微信二维码已上传，记得点「保存发布」');
  } catch (err) {
    showToast(`上传失败：${err.message}`);
  }
}

function clearWechatQr() {
  if (!app.currentCard) return;
  app.currentCard.data.profile.wechatQrUrl = '';
  renderMediaThumbs();
  markDirty(true);
  renderLivePreview();
}

async function handleBannerUpload(e) {
  const f = e.target.files?.[0];
  e.target.value = '';
  if (!f || !app.currentCard) return;
  try {
    showToast('正在上传场景头图...');
    const url = await uploadImageFile(f, 1280);
    app.currentCard.data.profile.bannerUrl = url;
    renderMediaThumbs();
    markDirty(true);
    renderLivePreview();
    showToast('场景头图已更新');
  } catch (err) {
    showToast(`上传失败：${err.message}`);
  }
}

async function handleWorkPhotoUpload(idx, e) {
  const f = e.target.files?.[0];
  e.target.value = '';
  if (!f || !app.currentCard) return;
  try {
    showToast('正在上传作品图...');
    const url = await uploadImageFile(f, 1200);
    app.currentCard.data.profile.works[idx].photo = url;
    markDirty(true);
    renderLivePreview();
    showToast('作品配图已更新');
  } catch (err) {
    showToast(`上传失败：${err.message}`);
  }
}

function processPhoto(applyToCard = true) {
  const img = app.photo.rawImg;
  if (!img) return;
  const w = 600, h = 800;

  const cB = document.createElement('canvas');
  cB.width = w; cB.height = h;
  const bCtx = cB.getContext('2d');
  drawFit(bCtx, img, w, h, app.photo.zoom, app.photo.offsetY);
  app.photo.beforeUrl = cB.toDataURL('image/jpeg', 0.88);

  const cW = document.createElement('canvas');
  cW.width = w; cW.height = h;
  const wCtx = cW.getContext('2d');
  drawFit(wCtx, img, w, h, app.photo.zoom, app.photo.offsetY);

  const bgSpec = BG_PRESETS.find((b) => b.id === app.photo.bg);
  if (bgSpec && bgSpec.id !== 'original') {
    const idata = wCtx.getImageData(0, 0, w, h);
    const d = idata.data;
    const pts = [[6, 6], [w - 7, 6], [6, Math.floor(h * 0.3)], [w - 7, Math.floor(h * 0.3)]];
    let sr = 0, sg = 0, sb = 0;
    pts.forEach(([px, py]) => {
      const k = (py * w + px) * 4;
      sr += d[k]; sg += d[k + 1]; sb += d[k + 2];
    });
    sr /= pts.length; sg /= pts.length; sb /= pts.length;
    const tol = Number(app.photo.chroma) * 1.85;
    const feather = 26;
    const rgb = hexRgb(bgSpec.color);
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const dist = Math.sqrt((r - sr) ** 2 + (g - sg) ** 2 + (b - sb) ** 2);
      if (dist < tol + feather) {
        const a = Math.max(0, Math.min(1, dist <= tol ? 1 : 1 - (dist - tol) / feather));
        d[i] = Math.round(r * (1 - a) + rgb.r * a);
        d[i + 1] = Math.round(g * (1 - a) + rgb.g * a);
        d[i + 2] = Math.round(b * (1 - a) + rgb.b * a);
      }
    }
    wCtx.putImageData(idata, 0, 0);
  }

  const cF = document.createElement('canvas');
  cF.width = w; cF.height = h;
  const fCtx = cF.getContext('2d');
  let flt = `brightness(${100 + Number(app.photo.brightness)}%)`;
  if (app.photo.filter === 'clean') flt += ' contrast(104%) saturate(102%)';
  if (app.photo.filter === 'film') flt += ' sepia(10%) contrast(105%) saturate(95%)';
  if (app.photo.filter === 'bw') flt += ' grayscale(100%) contrast(110%)';
  fCtx.filter = flt;
  fCtx.drawImage(cW, 0, 0);
  fCtx.filter = 'none';

  if (app.photo.skinRetouch !== 'off') {
    fCtx.save();
    fCtx.globalAlpha = app.photo.skinRetouch === 'studio' ? 0.18 : 0.09;
    fCtx.filter = 'blur(3px) brightness(103%)';
    fCtx.drawImage(cF, 0, 0);
    fCtx.restore();
  }

  app.photo.processedUrl = cF.toDataURL('image/jpeg', 0.90);
  document.getElementById('thumbPreview').src = app.photo.processedUrl;
  document.getElementById('cmpBefore').src = app.photo.beforeUrl;
  document.getElementById('cmpAfter').src = app.photo.processedUrl;
  document.getElementById('chromaRow').style.display = app.photo.bg === 'original' ? 'none' : 'grid';

  if (applyToCard && app.currentCard) {
    app.photo.dirtyUpload = true;
    app.currentCard.data.profile.photoUrl = app.photo.processedUrl;
    markDirty(true);
    renderLivePreview();
  }
}

function drawFit(ctx, img, w, h, zoom, offY) {
  const s = Math.max(w / img.width, h / img.height) * (zoom / 100);
  const dw = img.width * s, dh = img.height * s;
  ctx.fillStyle = '#EFEFE9';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2 + (offY / 100) * h, dw, dh);
}
function hexRgb(h) {
  const n = parseInt(h.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function syncPhotoSliders() {
  document.getElementById('zoomRange').value = app.photo.zoom;
  document.getElementById('zoomVal').textContent = `${app.photo.zoom}%`;
  document.getElementById('offsetYRange').value = app.photo.offsetY;
  document.getElementById('offsetYVal').textContent = `${app.photo.offsetY}%`;
  document.getElementById('brightRange').value = app.photo.brightness;
  document.getElementById('brightVal').textContent = app.photo.brightness >= 0 ? `+${app.photo.brightness}` : app.photo.brightness;
  document.getElementById('chromaRange').value = app.photo.chroma;
  document.getElementById('chromaVal').textContent = app.photo.chroma;
}
function updatePhotoParam(k, v) {
  app.photo[k] = Number(v);
  syncPhotoSliders();
  processPhoto(true);
}
function updateCompare(v) {
  document.getElementById('cmpAfterWrap').style.clipPath = `inset(0 0 0 ${v}%)`;
  document.getElementById('cmpDiv').style.left = `${v}%`;
}

async function triggerCloudRetouch() {
  if (!app.photo.beforeUrl) return;
  try {
    showToast('正在请求云端精修接口...');
    const res = await api('/api/ai/retouch', {
      method: 'POST',
      body: JSON.stringify({
        imageDataUrl: app.photo.beforeUrl,
        skinRetouch: app.photo.skinRetouch,
        hairStyle: app.photo.hairStyle,
        bgStyle: app.photo.bg,
      }),
    });
    if (res.mode === 'unconfigured') {
      showToast(res.message);
    } else if (res.imageUrl || res.imageDataUrl) {
      const next = res.imageUrl || res.imageDataUrl;
      app.currentCard.data.profile.photoUrl = next;
      loadPortraitImageForRetouch(next, next.startsWith('data:'));
      markDirty(true);
      renderLivePreview();
      showToast('云端 AI 精修完成，请拖动对比验货');
    }
  } catch (err) {
    showToast(`精修调用失败：${err.message}`);
  }
}

/* =========================================================================
   Controls & Tiered Form Editor
   ========================================================================= */
function renderAllControls() {
  if (!app.currentCard) return;
  const d = app.currentCard.data;

  // Tab 1: Current Template Summary Card
  const tpl = app.presets[d.personaId] || app.presets.minimal_blank || Object.values(app.presets)[0];
  const cat = app.categories.find((c) => c.id === tpl?.category);
  document.getElementById('curTplThumb').src = tpl?.bannerUrl || d.profile?.bannerUrl || '/demo/office.jpg';
  document.getElementById('curTplCat').textContent = cat ? cat.name : '行业模板';
  document.getElementById('curTplName').textContent = tpl ? tpl.label : '自定义模板';
  document.getElementById('curTplSub').textContent = tpl ? tpl.sub : '';

  document.getElementById('coverModeRow').innerHTML = COVER_MODES.map((m) => `
    <button class="opt-card ${d.coverMode === m.id ? 'active' : ''}" style="text-align:center;" type="button" onclick="setCardOption('coverMode','${m.id}',0)">
      <div class="opt-name" style="justify-content:center;">${esc(m.name)}</div>
      <div class="opt-sub">${esc(m.sub)}</div>
    </button>
  `).join('');

  document.getElementById('skinGrid').innerHTML = SKINS.map((s) => `
    <button class="opt-card skin-card ${d.skin === s.id ? 'active' : ''}" type="button" onclick="setCardOption('skin','${s.id}')">
      <span class="skin-orb" style="background:${s.bg}; --orb-accent:${s.accent};"></span>
      <div><div class="opt-name">${esc(s.name)}</div><div class="opt-sub">${esc(s.sub)}</div></div>
    </button>
  `).join('');

  document.getElementById('quickSkinDots').innerHTML = SKINS.map((s) => `
    <button class="q-dot ${d.skin === s.id ? 'active' : ''}" type="button" title="${esc(s.name)}" onclick="setCardOption('skin','${s.id}')">
      <span style="background:linear-gradient(135deg, ${s.bg} 48%, ${s.accent} 48%);"></span>
    </button>
  `).join('');

  document.getElementById('fwRow').innerHTML = FRAMEWORKS.map((f) => `
    <button class="opt-card ${d.framework === f.id ? 'active' : ''}" style="text-align:center;" type="button" onclick="setCardOption('framework','${f.id}',0)">
      <div class="opt-name" style="justify-content:center;">${esc(f.name)}</div>
      <div class="opt-sub">${esc(f.sub)}</div>
    </button>
  `).join('');

  document.getElementById('toolGrid').innerHTML = TOOLS.map((t) => `
    <button class="opt-card ${d.toolType === t.id ? 'active' : ''}" type="button" onclick="setToolOption('${t.id}')">
      <div class="opt-name">${esc(t.name)}</div>
      <div class="opt-sub">${esc(t.sub)}</div>
    </button>
  `).join('');

  renderPhotoOptionPills();
  renderMediaThumbs();
  renderLayoutList();
  syncTextInputs();
}

function renderPhotoOptionPills() {
  document.getElementById('bgPresetRow').innerHTML = BG_PRESETS.map((b) => `
    <button class="pill-btn ${app.photo.bg === b.id ? 'active' : ''}" type="button" onclick="app.photo.bg='${b.id}'; renderPhotoOptionPills(); processPhoto(true);">
      <span class="dot-sw" style="background:${b.swatch};"></span>${esc(b.name)}
    </button>
  `).join('');
  document.getElementById('filterPresetRow').innerHTML = FILTER_PRESETS.map((f) => `
    <button class="pill-btn ${app.photo.filter === f.id ? 'active' : ''}" type="button" onclick="app.photo.filter='${f.id}'; renderPhotoOptionPills(); processPhoto(true);">${esc(f.name)}</button>
  `).join('');
  document.getElementById('skinRetouchRow').innerHTML = SKIN_OPTS.map((o) => `
    <button class="pill-btn ${app.photo.skinRetouch === o.id ? 'active' : ''}" type="button" onclick="app.photo.skinRetouch='${o.id}'; renderPhotoOptionPills(); processPhoto(true);">${esc(o.name)}</button>
  `).join('');
  document.getElementById('hairStyleRow').innerHTML = HAIR_OPTS.map((o) => `
    <button class="pill-btn ${app.photo.hairStyle === o.id ? 'active' : ''}" type="button" onclick="app.photo.hairStyle='${o.id}'; renderPhotoOptionPills();">${esc(o.name)}</button>
  `).join('');
}

function renderMediaThumbs() {
  const p = app.currentCard?.data?.profile || {};
  const wxEl = document.getElementById('wxQrThumb');
  wxEl.innerHTML = p.wechatQrUrl ? `<img src="${escA(p.wechatQrUrl)}" alt="微信二维码" />` : '未上传';
  document.getElementById('bannerThumb').src = p.bannerUrl || '/demo/office.jpg';
}

function renderLayoutList() {
  const d = app.currentCard.data;
  const p = d.profile || {};
  const getLbl = (m) => (m.id === 'biz' ? (p.bizTabName || '业务') : m.id === 'work' ? (p.workTabName || '作品') : m.name);

  document.getElementById('f_cardTitle').value = app.currentCard.title || '';
  document.getElementById('f_slug').value = app.currentCard.slug || '';

  document.getElementById('moduleList').innerHTML = d.modules.map((m, i) => `
    <div class="mod-row ${m.visible ? '' : 'off'}">
      <button class="toggle ${m.visible ? 'on' : ''}" type="button" onclick="toggleMod(${i})"></button>
      <div style="font-size:12.5px; font-weight:700;">${esc(getLbl(m))}</div>
      <div style="display:flex; gap:4px;">
        <button class="icon-btn" type="button" ${i === 0 ? 'disabled' : ''} onclick="moveMod(${i},-1)">↑</button>
        <button class="icon-btn" type="button" ${i === d.modules.length - 1 ? 'disabled' : ''} onclick="moveMod(${i},1)">↓</button>
      </div>
    </div>
  `).join('');
  document.getElementById('kpiToggle').classList.toggle('on', Boolean(d.showKpi));
  document.getElementById('radarToggle').classList.toggle('on', Boolean(d.showRadar));
  document.getElementById('privacyToggle').classList.toggle('on', Boolean(d.privacyMask));
}

function syncTextInputs() {
  const d = app.currentCard.data;
  const p = d.profile;
  document.getElementById('f_name').value = p.name || '';
  document.getElementById('f_role').value = p.role || '';
  document.getElementById('f_org').value = p.org || '';
  document.getElementById('f_city').value = p.city || '';
  document.getElementById('f_bio').value = p.bio || '';
  document.getElementById('f_phone').value = p.phone || '';
  document.getElementById('f_wechat').value = p.wechat || '';
  document.getElementById('f_addr').value = p.address || '';
  document.getElementById('f_kw').value = p.vcardNote || '';
  document.getElementById('f_worksTitle').value = p.worksTitle || '';
  document.getElementById('f_review').value = p.review || '';
  document.getElementById('f_reviewBy').value = p.reviewBy || '';
  document.getElementById('f_tags').value = (p.tags || []).join('，');

  document.getElementById('svcEditor').innerHTML = (p.services || []).map((s, i) => `
    <div class="item-box">
      <input class="input" style="margin-bottom:5px;" value="${escA(s.t)}" oninput="setArrField('services',${i},'t',this.value)" />
      <input class="input" value="${escA(s.d)}" oninput="setArrField('services',${i},'d',this.value)" />
    </div>
  `).join('');

  document.getElementById('workEditor').innerHTML = (p.works || []).map((w, i) => `
    <div class="item-box">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:6px;">
        <span style="font-size:11.5px; font-weight:700; color:var(--st-muted);">作品 / 项目 ${i + 1}</span>
        <label class="btn btn-sm" style="cursor:pointer;">更换配图<input type="file" accept="image/*" style="display:none;" onchange="handleWorkPhotoUpload(${i}, event)" /></label>
      </div>
      <div class="grid-2" style="margin-bottom:5px;">
        <input class="input" value="${escA(w.title)}" oninput="setArrField('works',${i},'title',this.value)" />
        <input class="input" value="${escA(w.meta)}" oninput="setArrField('works',${i},'meta',this.value)" />
      </div>
      <input class="input" value="${escA(w.desc)}" oninput="setArrField('works',${i},'desc',this.value)" />
    </div>
  `).join('');

  document.getElementById('timelineEditor').innerHTML = (p.timeline || []).map((t, i) => `
    <div class="item-box">
      <input class="input" style="margin-bottom:5px;" value="${escA(t.y)}" placeholder="时间段如 2021 – 至今" oninput="setArrField('timeline',${i},'y',this.value)" />
      <input class="input" value="${escA(t.txt)}" placeholder="经历描述" oninput="setArrField('timeline',${i},'txt',this.value)" />
    </div>
  `).join('');

  document.getElementById('kpiEditor').innerHTML = (p.kpis || []).map((k, i) => `
    <div class="item-box">
      <div class="grid-2" style="margin-bottom:5px;">
        <input class="input" value="${escA(k.v)}" placeholder="数字如 4.8万" oninput="setArrField('kpis',${i},'v',this.value)" />
        <input class="input" value="${escA(k.l)}" placeholder="标签如 精准粉丝" oninput="setArrField('kpis',${i},'l',this.value)" />
      </div>
      <input class="input" value="${escA(k.d)}" placeholder="点击数字后展开的真实明细依据" oninput="setArrField('kpis',${i},'d',this.value)" />
    </div>
  `).join('');

  renderToolContentEditor();
}

function renderToolContentEditor() {
  const d = app.currentCard.data;
  const p = d.profile;
  const toolSpec = TOOLS.find((t) => t.id === d.toolType);
  document.getElementById('toolEditSub').textContent = `· 当前：${toolSpec ? toolSpec.name : '未启用'}`;
  const host = document.getElementById('toolContentEditor');

  if (d.toolType === 'none') {
    host.innerHTML = '<div class="note-box" style="margin:4px 0 0;">当前联系页未启用工具；如需体验券、预约、FAQ 或报价参考，请在「样式与模板」开启。</div>';
    return;
  }
  if (d.toolType === 'coupon' && p.coupon) {
    host.innerHTML = `
      <div class="field"><label>体验券标题</label><input class="input" value="${escA(p.coupon.title)}" oninput="setNestedField('coupon','title',this.value)" /></div>
      <div class="field"><label>使用说明</label><input class="input" value="${escA(p.coupon.desc)}" oninput="setNestedField('coupon','desc',this.value)" /></div>
      <div class="grid-2">
        <div class="field" style="margin-bottom:0;"><label>核销券码</label><input class="input" value="${escA(p.coupon.code)}" oninput="setNestedField('coupon','code',this.value)" /></div>
        <div class="field" style="margin-bottom:0;"><label>小字备注</label><input class="input" value="${escA(p.coupon.note)}" oninput="setNestedField('coupon','note',this.value)" /></div>
      </div>
    `;
    return;
  }
  if (d.toolType === 'faq' && Array.isArray(p.faqs)) {
    host.innerHTML = p.faqs.map((f, i) => `
      <div class="item-box">
        <input class="input" style="margin-bottom:5px;" value="${escA(f.q)}" placeholder="常见提问 ${i + 1}" oninput="setArrField('faqs',${i},'q',this.value)" />
        <textarea class="textarea" style="min-height:46px;" placeholder="坦诚回答" oninput="setArrField('faqs',${i},'a',this.value)">${esc(f.a)}</textarea>
      </div>
    `).join('');
    return;
  }
  if (d.toolType === 'booking' && p.booking) {
    host.innerHTML = `
      <div class="field"><label>预约卡片标题</label><input class="input" value="${escA(p.booking.title)}" oninput="setNestedField('booking','title',this.value)" /></div>
      ${(p.booking.slots || []).map((s, i) => `
        <div class="grid-2" style="margin-bottom:6px;">
          <input class="input" value="${escA(s[0])}" placeholder="日期如 本周五" oninput="setBookingSlot(${i},0,this.value)" />
          <input class="input" value="${escA(s[1])}" placeholder="方式如 15:00 语音" oninput="setBookingSlot(${i},1,this.value)" />
        </div>
      `).join('')}
    `;
    return;
  }
  if (d.toolType === 'calc' && p.calc) {
    host.innerHTML = `
      <div class="field"><label>工具标题</label><input class="input" value="${escA(p.calc.title)}" oninput="setNestedField('calc','title',this.value)" /></div>
      <div class="field" style="margin-bottom:0;"><label>底部引导按钮文字</label><input class="input" value="${escA(p.calc.btn)}" oninput="setNestedField('calc','btn',this.value)" /></div>
    `;
    return;
  }
  if (d.toolType === 'sample' && p.sample) {
    host.innerHTML = `
      <div class="field"><label>申领单标题</label><input class="input" value="${escA(p.sample.title)}" oninput="setNestedField('sample','title',this.value)" /></div>
      <div class="field" style="margin-bottom:0;"><label>可申领样品项（中文逗号隔开）</label><input class="input" value="${escA((p.sample.items || []).join('，'))}" oninput="setSampleItems(this.value)" /></div>
    `;
    return;
  }
  host.innerHTML = '';
}

function syncQuickChips(activeStep) {
  if (!app.currentCard) return;
  const d = app.currentCard.data;
  const p = d.profile || {};
  const b1 = document.querySelector('.q-chip[data-step="1"]');
  const b2 = document.querySelector('.q-chip[data-step="2"]');
  if (b1) b1.textContent = p.bizTabName || '业务';
  if (b2) b2.textContent = p.workTabName || '作品';
  const curStep = activeStep !== undefined ? activeStep : renderer.getStep();
  document.querySelectorAll('.q-chip[data-step]').forEach((el) => {
    el.classList.toggle('active', d.framework === 'slides' && Number(el.dataset.step) === curStep);
  });
}

function renderLivePreview() {
  if (!app.currentCard || !renderer) return;
  renderer.setCard(app.currentCard.data, { shareUrl: getShareUrl() });
}

/* =========================================================================
   Mutation Handlers
   ========================================================================= */
function setViewMode(m) {
  app.viewMode = m;
  document.getElementById('workspace').classList.toggle('client-only', m === 'client');
  document.getElementById('modeStudioBtn').classList.toggle('active', m === 'studio');
  document.getElementById('modeClientBtn').classList.toggle('active', m === 'client');
}
function switchTab(t) {
  document.querySelectorAll('.editor-tab').forEach((el) => el.classList.toggle('active', el.dataset.tab === t));
  document.querySelectorAll('.tab-panel').forEach((el) => el.classList.toggle('active', el.id === `panel-${t}`));
}
function setCardOption(k, val, resetStep) {
  app.currentCard.data[k] = val;
  if (resetStep !== undefined) renderer.setStep(resetStep);
  markDirty(true);
  renderAllControls();
  renderLivePreview();
}
function setToolOption(id) {
  app.currentCard.data.toolType = id;
  if (app.currentCard.data.framework === 'slides') {
    const idx = app.currentCard.data.modules.filter((m) => m.visible).findIndex((m) => m.id === 'contact');
    if (idx >= 0) renderer.setStep(idx);
  }
  markDirty(true);
  renderAllControls();
  renderLivePreview();
}
function quickStep(i) {
  app.currentCard.data.framework = 'slides';
  renderer.setStep(i);
  renderAllControls();
  renderLivePreview();
}

function applyPersonaTemplate(id, keepPersonal = true) {
  const tpl = app.presets[id];
  if (!tpl || !app.currentCard) return;

  const oldP = app.currentCard.data.profile || {};
  const preserved = keepPersonal ? {
    name: oldP.name,
    phone: oldP.phone,
    wechat: oldP.wechat,
    address: oldP.address,
    wechatQrUrl: oldP.wechatQrUrl,
    photoUrl: (oldP.photoUrl && !oldP.photoUrl.startsWith('/demo/')) ? oldP.photoUrl : null,
  } : {};

  const d = app.currentCard.data;
  d.personaId = id;
  d.skin = tpl.defaultSkin || d.skin;
  d.coverMode = tpl.defaultCoverMode || d.coverMode;
  d.toolType = tpl.defaultTool || 'none';
  d.showKpi = Boolean(tpl.defaultShowKpi);
  d.showRadar = Boolean(tpl.defaultShowRadar);
  d.profile = JSON.parse(JSON.stringify(tpl));

  if (keepPersonal) {
    if (preserved.name) d.profile.name = preserved.name;
    if (preserved.phone) d.profile.phone = preserved.phone;
    if (preserved.wechat) d.profile.wechat = preserved.wechat;
    if (preserved.address) d.profile.address = preserved.address;
    if (preserved.wechatQrUrl) d.profile.wechatQrUrl = preserved.wechatQrUrl;
    if (preserved.photoUrl) d.profile.photoUrl = preserved.photoUrl;
  }

  renderer.resetUi();
  markDirty(true);
  renderAllControls();
  loadPortraitImageForRetouch(d.profile.photoUrl, false);
  renderLivePreview();
  showToast(keepPersonal ? `已切换至「${tpl.label}」（已保留你的个人联系与照片）` : `已完整套用「${tpl.label}」模板`);
}

function setProfileField(k, v) {
  app.currentCard.data.profile[k] = v;
  markDirty(true);
  renderLivePreview();
}
function setArrField(arrName, idx, key, val) {
  app.currentCard.data.profile[arrName][idx][key] = val;
  markDirty(true);
  renderLivePreview();
}
function setNestedField(objKey, key, val) {
  if (!app.currentCard.data.profile[objKey]) return;
  app.currentCard.data.profile[objKey][key] = val;
  markDirty(true);
  renderLivePreview();
}
function setBookingSlot(idx, pos, val) {
  app.currentCard.data.profile.booking.slots[idx][pos] = val;
  markDirty(true);
  renderLivePreview();
}
function setSampleItems(raw) {
  app.currentCard.data.profile.sample.items = String(raw || '').split(/[，,\s]+/).map((x) => x.trim()).filter(Boolean);
  markDirty(true);
  renderLivePreview();
}
function setTagsField(raw) {
  app.currentCard.data.profile.tags = String(raw || '').split(/[，,]+/).map((x) => x.trim()).filter(Boolean);
  markDirty(true);
  renderLivePreview();
}
function setMetaField(k, v) {
  app.currentCard[k] = v;
  markDirty(true);
}
function toggleMod(i) {
  const mods = app.currentCard.data.modules;
  if (mods[i].visible && mods.filter((m) => m.visible).length <= 1) {
    showToast('至少保留 1 个页面');
    return;
  }
  mods[i].visible = !mods[i].visible;
  renderer.setStep(0);
  markDirty(true);
  renderLayoutList();
  renderLivePreview();
}
function moveMod(i, delta) {
  const mods = app.currentCard.data.modules;
  const t = i + delta;
  if (t < 0 || t >= mods.length) return;
  [mods[i], mods[t]] = [mods[t], mods[i]];
  renderer.setStep(0);
  markDirty(true);
  renderLayoutList();
  renderLivePreview();
}
function toggleFeature(k) {
  app.currentCard.data[k] = !app.currentCard.data[k];
  markDirty(true);
  renderLayoutList();
  renderLivePreview();
}

/* =========================================================================
   Private Teleprompter Modal (POST /api/ai/teleprompter)
   ========================================================================= */
async function openPromptCardModal() {
  app.promptTab = 'oneMin';
  document.getElementById('promptModalBody').innerHTML = '<div style="padding:18px; color:var(--st-muted); font-size:13px;">正在根据你当前名片内容生成提词卡...</div>';
  document.getElementById('promptModal').classList.add('open');
  try {
    app.promptData = await api('/api/ai/teleprompter', {
      method: 'POST',
      body: JSON.stringify({ profile: app.currentCard.data.profile }),
    });
    renderPromptModal();
  } catch (err) {
    document.getElementById('promptModalBody').innerHTML = `<div class="diag-item">${esc(err.message)}</div>`;
  }
}
function switchPromptTab(t) {
  app.promptTab = t;
  renderPromptModal();
}
function renderPromptModal() {
  document.querySelectorAll('.m-pill[data-ptab]').forEach((el) => el.classList.toggle('active', el.dataset.ptab === app.promptTab));
  const data = app.promptData || {};
  const body = document.getElementById('promptModalBody');
  if (app.promptTab === 'oneMin') {
    body.innerHTML = `
      <div style="font-size:11.5px; color:var(--st-muted); margin-bottom:6px;">只需记住这几个硬数字（其余照着大白话自然讲）：</div>
      <div class="num-chip-row">${(data.keyNumbers || []).map((n) => `<span class="num-chip">${esc(n)}</span>`).join('')}</div>
      <div class="script-box">${esc(data.oneMin || '')}</div>
      <button class="btn btn-primary" style="width:100%;" type="button" onclick="copyText(app.promptData.oneMin,'已复制 1 分钟讲解词')">复制 1 分钟讲解词</button>
    `;
  } else if (app.promptTab === 'thirtySec') {
    body.innerHTML = `
      <div style="font-size:11.5px; color:var(--st-muted); margin-bottom:8px;">遇到对方赶时间或打断时直接念这段（约 30 秒）：</div>
      <div class="script-box">${esc(data.thirtySec || '')}</div>
      <button class="btn btn-primary" style="width:100%;" type="button" onclick="copyText(app.promptData.thirtySec,'已复制 30 秒极简讲解词')">复制 30 秒极简版</button>
    `;
  } else {
    const rows = data.qaPrep || [];
    body.innerHTML = rows.length ? `
      <table class="qa-table">
        <thead><tr><th style="width:28%;">对方最可能怎么问</th><th style="width:26%;">背后真正在意什么</th><th>一句话接住的思路</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td><strong>${esc(r.q)}</strong></td><td style="color:var(--st-muted);">${esc(r.why)}</td><td>${esc(r.ans)}</td></tr>`).join('')}</tbody>
      </table>
    ` : '<div class="note-box">当前模板暂无预设高频追问。</div>';
  }
}

/* =========================================================================
   One-Click Old Resume / Plain-Text Organizer (POST /api/ai/organize)
   ========================================================================= */
function openOrganizerModal() {
  document.getElementById('orgResult').innerHTML = '';
  document.getElementById('orgModal').classList.add('open');
}
function fillSampleDraft(k) {
  document.getElementById('orgInput').value = SAMPLE_DRAFTS[k] || '';
  document.getElementById('orgResult').innerHTML = '';
}
async function diagnoseDraft() {
  const txt = document.getElementById('orgInput').value.trim();
  if (txt.length < 12) {
    showToast('请先粘贴至少 12 个字的介绍或旧简历');
    return;
  }
  const btn = document.getElementById('orgRunBtn');
  btn.disabled = true;
  btn.textContent = '正在诊断提炼...';
  try {
    const res = await api('/api/ai/organize', {
      method: 'POST',
      body: JSON.stringify({ text: txt, currentProfile: app.currentCard.data.profile }),
    });
    app.pendingDraft = res.extracted;
    const modeTag = res.mode === 'llm' ? `云端模型 ${res.model}` : '本地零成本规则引擎';
    document.getElementById('orgResult').innerHTML = `
      <div style="margin-top:12px; font-size:12px; font-weight:700; margin-bottom:6px;">诊断出的 ${(res.issues || []).length} 个问题（${esc(modeTag)}）：</div>
      ${(res.issues || []).map((x) => `<div class="diag-item">${esc(x)}</div>`).join('')}
      <div class="diag-ok">
        <strong>提炼结果预览（严格不编造）：</strong><br/>
        姓名与身份：${esc(res.extracted.name)} · ${esc(res.extracted.role)} ${res.extracted.city ? `（${esc(res.extracted.city)}）` : ''}<br/>
        精简后简介：${esc(res.extracted.bio)}<br/>
        提取到的真实指标：${(res.extracted.metrics || []).length ? esc(res.extracted.metrics.map((m) => `${m.v} ${m.l}`).join(' ｜ ')) : '未检测到数字'}
      </div>
      <button class="btn btn-primary" style="width:100%; margin-top:10px;" type="button" onclick="applyOrganizedDraft()">第 2 步：一键填入当前名片</button>
    `;
  } catch (err) {
    showToast(`整理失败：${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = '第 1 步：诊断毛病并提炼';
  }
}

function applyOrganizedDraft() {
  const d = app.pendingDraft;
  if (!d || !app.currentCard) return;
  const p = app.currentCard.data.profile;
  if (d.name) p.name = d.name;
  if (d.role) p.role = d.role;
  if (d.phone) p.phone = d.phone;
  if (d.wechat) p.wechat = d.wechat;
  if (d.bio) p.bio = d.bio;
  if (d.city) {
    p.org = `${d.city} · ${p.role}`;
    p.city = `${d.city} · 可随时沟通`;
    p.address = `${d.city}市（具体地址联系微信发送）`;
  }
  if (Array.isArray(d.metrics) && d.metrics.length) {
    p.kpis = d.metrics.map((m) => ({ v: m.v, l: m.l, d: `提取自原始介绍：${p.bio}` }));
    app.currentCard.data.showKpi = true;
  }
  closeModal('orgModal');
  markDirty(true);
  renderAllControls();
  renderLivePreview();
  showToast('已提炼并填入名片，点「保存发布」即同步至二维码');
}

/* =========================================================================
   Live QR Modal & 9:16 Lock-Screen Wallpaper
   ========================================================================= */
async function openQrModal() {
  if (app.isDirty) {
    const ok = await saveCurrentCard(true);
    if (!ok) return;
  }
  const url = getShareUrl();
  const p = app.currentCard.data.profile;
  document.getElementById('modalQrBox').innerHTML = window.MiniQR.toSVG(url, 180, '#171717', '#FFFFFF');
  document.getElementById('modalQrName').textContent = `${p.name} · ${p.role}`;
  document.getElementById('modalQrSub').textContent = p.org;
  document.getElementById('modalLiveUrl').textContent = url;
  document.getElementById('modalOpenLiveLink').href = `/c/${encodeURIComponent(app.currentCard.slug)}`;
  document.getElementById('modalLanTip').textContent = app.sysInfo.publicBaseUrl
    ? '已绑定公网正式域名：任何人用微信扫一扫上方二维码即可在手机上实时查看。'
    : '局域网真机测试模式：手机连同一个 Wi-Fi，用微信扫一扫上方二维码即可立刻真机体验。正式上线公网时在 .env 填入 PUBLIC_BASE_URL 即可。';
  document.getElementById('qrModal').classList.add('open');
}

function copyLiveUrl() {
  copyText(getShareUrl(), '已复制名片公开链接');
}

async function openWallpaperModal() {
  if (app.isDirty) await saveCurrentCard(true);
  renderWallpaper();
  document.getElementById('wallpaperModal').classList.add('open');
}

function renderWallpaper() {
  const c = document.getElementById('wpCanvas');
  const ctx = c.getContext('2d');
  const W = c.width, H = c.height;
  const d = app.currentCard.data;
  const sk = SKINS.find((s) => s.id === d.skin) || SKINS[0];
  const p = d.profile;
  const url = getShareUrl();

  ctx.fillStyle = sk.bg;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(20,20,20,0.22)';
  ctx.textAlign = 'center';
  ctx.font = '700 66px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText('09:41', W / 2, 138);

  const cx = 44, cy = 206, cw = W - 88, ch = 684;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(cx, cy, cw, ch, 26);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.08)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(cx + 20, cy + 20, cw - 40, 266, 18);
    ctx.clip();
    ctx.translate(cx + 20, cy + 20);
    drawFit(ctx, img, cw - 40, 266, 100, -6);
    ctx.restore();
  };
  img.src = p.photoUrl || '/demo/female.jpg';

  ctx.fillStyle = '#171717';
  ctx.font = '700 30px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText(p.name || '', W / 2, cy + 332);
  ctx.fillStyle = '#666660';
  ctx.font = '500 17px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText(`${p.role || ''} · ${p.org || ''}`.slice(0, 24), W / 2, cy + 366);

  const qsz = 204;
  window.MiniQR.drawCanvas(ctx, url, (W - qsz) / 2, cy + 402, qsz, '#171717', '#FFFFFF');
  ctx.fillStyle = sk.accent;
  ctx.font = '600 16px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText('微信扫一扫 · 查看我的名片与联系方式', W / 2, cy + 642);
}

function downloadWallpaper() {
  const a = document.createElement('a');
  a.href = document.getElementById('wpCanvas').toDataURL('image/png');
  a.download = `${app.currentCard.data.profile.name || '个人'}-锁屏亮码壁纸.png`;
  a.click();
  showToast('已保存锁屏亮码壁纸 PNG');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function copyText(txt, msg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(() => showToast(msg)).catch(() => fallbackCopy(txt, msg));
  } else {
    fallbackCopy(txt, msg);
  }
}
function fallbackCopy(txt, msg) {
  const t = document.createElement('textarea');
  t.value = txt;
  document.body.appendChild(t);
  t.select();
  try { document.execCommand('copy'); showToast(msg); } catch { showToast(txt); }
  t.remove();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && app.wizard.open && app.wizard.mode !== 'onboarding') {
    closeIndustryWizard();
    return;
  }
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
  if (!app.currentCard || app.currentCard.data.framework !== 'slides') return;
  const total = app.currentCard.data.modules.filter((m) => m.visible).length;
  const cur = renderer.getStep();
  if (e.key === 'ArrowRight' && cur < total - 1) renderer.setStep(cur + 1);
  if (e.key === 'ArrowLeft' && cur > 0) renderer.setStep(cur - 1);
});

window.addEventListener('beforeunload', (e) => {
  if (app.isDirty) {
    e.preventDefault();
    e.returnValue = '';
  }
});

init();
