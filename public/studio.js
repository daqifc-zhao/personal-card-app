/* Studio Workbench — 3-Step Guided Industry Wizard + QR-First Privacy + Tiered Editor */
const SKINS = [
  { id: 'warm', name: '暖白米纸', sub: '温润耐看 · 墨绿', bg: '#F9F7F2', accent: '#1F5D4B' },
  { id: 'pure', name: '极简纯白', sub: '干净利落 · 商务蓝', bg: '#F5F6F8', accent: '#2563EB' },
  { id: 'sand', name: '温润暖砂', sub: '展厅暖调 · 棕褐', bg: '#F4EFE8', accent: '#8C5332' },
  { id: 'mist', name: '淡雅青灰', sub: '克制沉稳 · 青石色', bg: '#F1F4F3', accent: '#315953' },
];
const COVER_MODES = [
  { id: 'banner', name: '场景+头像', sub: '没有大片也很体面' },
  { id: 'fullbleed', name: '全幅人像', sub: '高清人像大片感强' },
  { id: 'framed', name: '留白装裱', sub: '普通生活照不显糊' },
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
const DEFAULT_PRIVACY_MODES = [
  { id: 'wechat_only', name: '不公开手机号，优先亮二维码', sub: '推荐 · 客户页与源码均隐藏手机号，仅展示微信码/微信号', badge: '隐私推荐' },
  { id: 'mask', name: '隐藏手机号中间 4 位', sub: '展示 138 **** 8899，对方点击「查看号码」后可见' },
  { id: 'show', name: '直接公开手机号', sub: '适合业务热线或急单行业，支持手机端一键拨打' },
];

const SAMPLE_DRAFTS = {
  job: '我叫李明哲，性格开朗、吃苦耐劳、抗压能力强。在杭州做了3年电商运营，负责店铺日常维护和活动报名，按时完成领导交代的任务。去年带一个新天猫店从0做到月销120万，ROI稳定在3.8，清掉滞销库存35万，还带过2个新人。目前在找电商运营主管岗位，电话13911223344，微信limingzhe_ec。',
  design: '我叫赵晓峰，干装修设计11年了，人很实在、性价比高、用心服务。主要在南京做旧房翻新和100平以上的住宅全案，做过80多套实景，工期一般3个月，不拿材料回扣。电话13788990011，微信zhaoxiaofeng_nj。',
  store: '我是做现熬鲜炖燕窝和伴手礼的，叫林燕，在苏州开了2家实体店，坚持品质第一、用心服务。复购率有70%，也给本地企业做50盒起订的节日伴手礼，支持同城冷链当天送到。电话13622334455，微信linyan_shop。',
};

const GUEST_SAMPLES = {
  designer: '我叫王小刚，在济南做了 9 年室内设计，主做 90-160 平住宅全案和旧房翻新，完工过 110 套实景，不吃材料回扣，微信号 wangxiaogang_sj',
  retail: '我是林晓雯，在青岛万象城开了 2 家舒适内衣与居家服实体店，从业 6 年，到店免费量体配码，15 天无忧调换，微信 linxiaowen_shop',
  job: '我叫李明哲，在杭州做了 3 年新媒体运营，独立起号做到 5.2 万粉，单条最高 85 万播放，带来 380 条客户咨询和 62 单成交，目前在找运营主管岗位，微信 limingzhe_ec',
  auto: '我叫赵志远，在南京做新能源汽车销售 6 年，累计交车 500 台，报价透明无隐藏金融费，支持主城上门试驾和旧车高价置换，微信 zhiyuan_car',
  factory: '我叫周建军，在义乌开包装礼盒源头工厂 12 年，自有印刷和糊盒产线，500 套起订，3 天打实样，7 天出货，支持视频看车间，微信 zhou_packfactory',
};

const { esc, escA, assetUrl } = window.CardRenderer;

const app = {
  sysInfo: { staticMode: false, shareBaseUrl: window.location.origin, inviteRequired: false, aiTextEnabled: false, aiImageEnabled: false },
  categories: [],
  presets: {},
  wizardGuides: { CATEGORY_GOALS: {}, EXTRA_SERVICES: {}, EXTRA_TAGS: {}, PRIVACY_MODES: DEFAULT_PRIVACY_MODES },
  user: null,
  cards: [],
  currentCard: null,
  authMode: 'login',
  authContext: 'normal', // 'normal' | 'claim_qr' | 'claim_studio'
  viewMode: 'studio',
  isDirty: false,
  saving: false,
  promptTab: 'oneMin',
  promptData: null,
  pendingDraft: null,
  orgTarget: 'studio', // 'studio' | 'wizard'
  guest: {
    stage: 'composer', // 'composer' | 'result'
    draft: null,
    matchedPreset: null,
    engine: 'local',
    issues: [],
    photoDataUrl: '',
    wechatQrDataUrl: '',
    workPhotos: [], // [{ dataUrl, title }]
    openBooster: null,
    previewStep: 0,
    busy: false,
  },
  deliveryTab: 'poster',
  deliveryQrSource: 'wechat', // 'wechat' (domain-free personal WeChat QR) | 'url' (live server card URL)
  voice: { rec: null, activeBtnId: null },
  wizard: {
    open: false,
    mode: 'onboarding', // 'onboarding' | 'create' | 'switch' | 'guest_pick'
    step: 1, // 1 | 2 | 3
    catId: 'all',
    query: '',
    busy: false,
    selectedPresetId: null,
    selectedGoalId: null,
    servicePool: [],
    selectedServiceIdx: [],
    tagPool: [],
    selectedTags: [],
    cardTitle: '',
    draft: null,
    previewStep: 0,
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
let wizardRenderer = null;
let guestRenderer = null;
let toastTimer = null;

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

async function api(url, opts = {}) {
  if (window.__STATIC_MODE__ && typeof window.__LOCAL_API_HANDLER__ === 'function') {
    return await window.__LOCAL_API_HANDLER__(url, opts);
  }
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

function getCardPhonePrivacy(cardData) {
  if (cardData && cardData.phonePrivacy) return cardData.phonePrivacy;
  return cardData && cardData.privacyMask ? 'mask' : 'show';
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
    if (presetRes.wizardGuides) app.wizardGuides = presetRes.wizardGuides;

    document.getElementById('inviteField').classList.toggle('hidden', !info.inviteRequired);
    document.getElementById('slugPrefix').textContent = `${info.shareBaseUrl.replace(/^https?:\/\//, '')}/c/`;

    // Adapt UI cleanly for GitHub Pages 0-cost static mode
    if (info.staticMode) {
      document.getElementById('guestStaticBadge')?.classList.remove('hidden');
      document.getElementById('guestLoginTopBtn')?.classList.add('hidden');
      document.getElementById('guestDemoLink')?.classList.add('hidden');
      document.getElementById('studioLogoutBtn')?.classList.add('hidden');
      document.getElementById('statsPill')?.classList.add('hidden');
      document.getElementById('slugFieldWrap')?.classList.add('hidden');
      document.getElementById('staticSlugNote')?.classList.remove('hidden');
      const demoBtn = document.getElementById('guestDemoBtn');
      if (demoBtn) demoBtn.textContent = '先看示例名片与工作台体验 →';
    }

    if (info.aiTextEnabled) {
      document.getElementById('orgSubtitle').textContent = '已接入云端大模型：粘贴旧简历或口语，自动诊断空话并提炼进名片（严禁编造指标）。';
    }
    if (info.aiImageEnabled) {
      document.getElementById('aiImageNote').textContent = '已接入云端 AI 精修接口，点击下方按钮即可执行像素级肤质与发型适配。';
    }

    if (me.user) {
      app.user = me.user;
      if (info.staticMode) {
        // In static mode, load saved cards silently; show 1-sentence landing on first visit, or Studio if user already created cards
        const cRes = await api('/api/cards');
        app.cards = cRes.cards || [];
        if (app.cards.length) {
          document.getElementById('guestView').classList.add('hidden');
          document.getElementById('studioView').classList.remove('hidden');
          loadCardIntoEditor(app.cards[0]);
        } else {
          showAuthView();
        }
      } else {
        await enterStudio();
      }
    } else {
      showAuthView();
    }
  } catch (err) {
    showToast(`初始化失败：${err.message}`);
    showAuthView();
  }
}

function showAuthView() {
  // Guest-first landing: NEVER block new visitors with a login wall!
  closeIndustryWizard(true);
  closeAuthModal();
  document.getElementById('studioView').classList.add('hidden');
  document.getElementById('guestView').classList.remove('hidden');
  document.getElementById('guestLoginTopBtn').classList.toggle('hidden', Boolean(app.user) || Boolean(app.sysInfo.staticMode));
  document.getElementById('guestBackStudioBtn').classList.toggle('hidden', !app.user || !app.cards.length);
  renderGuestStage();
}

function openGuestInstantCreator() {
  app.guest.stage = 'composer';
  app.guest.draft = null;
  app.guest.photoDataUrl = '';
  app.guest.wechatQrDataUrl = '';
  app.guest.workPhotos = [];
  app.guest.openBooster = null;
  document.getElementById('guestPromptInput').value = '';
  ['b_giftTitle', 'b_giftCode', 'b_dy', 'b_xhs', 'b_sph', 'b_m1v', 'b_m1l', 'b_m2v', 'b_m2l'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  syncGuestAttachPills();
  renderBoosterWorks();
  syncBoosterStates();
  document.getElementById('studioView').classList.add('hidden');
  document.getElementById('guestView').classList.remove('hidden');
  document.getElementById('guestLoginTopBtn').classList.add('hidden');
  document.getElementById('guestBackStudioBtn').classList.remove('hidden');
  renderGuestStage();
}

/* ---------- Built-in Mandarin Voice Dictation (Web Speech API) ---------- */
function stopVoiceInput() {
  if (app.voice.rec) {
    try { app.voice.rec.stop(); } catch {}
    app.voice.rec = null;
  }
  if (app.voice.activeBtnId) {
    const btn = document.getElementById(app.voice.activeBtnId);
    if (btn) {
      btn.classList.remove('recording');
      const sp = btn.querySelector('span');
      if (sp) sp.textContent = '语音口述';
      else btn.textContent = '语音';
    }
    app.voice.activeBtnId = null;
  }
}

function toggleVoiceInput(targetInputId, btnId) {
  if (app.voice.activeBtnId === btnId) {
    stopVoiceInput();
    showToast('已停止语音录入');
    return;
  }
  stopVoiceInput();

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    showToast('当前浏览器暂不支持网页语音，请直接用手机输入法语音键口述（电脑推荐 Chrome / Edge）');
    const el = document.getElementById(targetInputId);
    if (el) el.focus();
    return;
  }

  const inputEl = document.getElementById(targetInputId);
  const btn = document.getElementById(btnId);
  if (!inputEl || !btn) return;

  const baseText = inputEl.value.trim();
  const rec = new SR();
  rec.lang = 'zh-CN';
  rec.continuous = true;
  rec.interimResults = true;

  let finalText = '';
  rec.onstart = () => {
    app.voice.rec = rec;
    app.voice.activeBtnId = btnId;
    btn.classList.add('recording');
    const sp = btn.querySelector('span');
    if (sp) sp.textContent = '正在听... 点此停';
    else btn.textContent = '听写中';
    showToast('请直接开口说，边说边实时转文字');
  };
  rec.onresult = (e) => {
    let interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const piece = e.results[i][0].transcript;
      if (e.results[i].isFinal) finalText += piece;
      else interim += piece;
    }
    const prefix = baseText ? `${baseText}，` : '';
    inputEl.value = `${prefix}${finalText}${interim}`.trim();
  };
  rec.onerror = (e) => {
    stopVoiceInput();
    if (e.error === 'not-allowed') showToast('请允许浏览器使用麦克风权限后再试');
    else if (e.error !== 'aborted') showToast('未能识别语音，请检查麦克风或直接打字');
  };
  rec.onend = () => stopVoiceInput();

  try {
    rec.start();
  } catch {
    stopVoiceInput();
    showToast('启动语音失败，请检查麦克风权限');
  }
}

/* ---------- 4 Optional Quick Boosters ---------- */
function toggleBooster(key) {
  app.guest.openBooster = app.guest.openBooster === key ? null : key;
  ['works', 'gift', 'socials', 'metrics'].forEach((k) => {
    document.getElementById(`boosterDrawer-${k}`)?.classList.toggle('hidden', app.guest.openBooster !== k);
  });
  syncBoosterStates();
}

async function handleBoosterWorkPhotos(e) {
  const files = Array.from(e.target.files || []).slice(0, 3 - app.guest.workPhotos.length);
  e.target.value = '';
  if (!files.length) {
    if (app.guest.workPhotos.length >= 3) showToast('最多上传 3 张实拍图');
    return;
  }
  for (const f of files) {
    try {
      const dataUrl = await fileToCompressedDataUrl(f, 1100, 0.86);
      app.guest.workPhotos.push({ dataUrl, title: f.name.replace(/\.[^.]+$/, '').slice(0, 14) || `实拍展示 ${app.guest.workPhotos.length + 1}` });
    } catch {}
  }
  renderBoosterWorks();
  syncBoosterStates();
  showToast(`已添加 ${app.guest.workPhotos.length} 张实拍图`);
}

function removeBoosterWork(idx) {
  app.guest.workPhotos.splice(idx, 1);
  renderBoosterWorks();
  syncBoosterStates();
}

function renderBoosterWorks() {
  const host = document.getElementById('boosterWorksGrid');
  if (!host) return;
  if (!app.guest.workPhotos.length) {
    host.innerHTML = '<div style="grid-column:1/-1; font-size:11.5px; color:var(--st-subtle); padding:6px 0;">暂未上传（不传时先展示行业示范图，随时可换）</div>';
    return;
  }
  host.innerHTML = app.guest.workPhotos.map((w, i) => `
    <div class="booster-work-card">
      <img src="${escA(w.dataUrl)}" alt="实拍${i + 1}" />
      <input class="input" style="padding:4px 6px; font-size:11px; margin-bottom:4px;" value="${escA(w.title)}" placeholder="短标题" oninput="app.guest.workPhotos[${i}].title=this.value" />
      <button class="btn btn-sm" style="width:100%; padding:3px; font-size:10.5px;" type="button" onclick="removeBoosterWork(${i})">移除</button>
    </div>
  `).join('');
}

function collectBoosterPayload() {
  const socials = [];
  const dy = document.getElementById('b_dy')?.value.trim();
  const xhs = document.getElementById('b_xhs')?.value.trim();
  const sph = document.getElementById('b_sph')?.value.trim();
  if (dy) socials.push({ platform: '抖音', handle: dy });
  if (xhs) socials.push({ platform: '小红书', handle: xhs });
  if (sph) socials.push({ platform: '视频号', handle: sph });

  const giftTitle = document.getElementById('b_giftTitle')?.value.trim();
  const giftCode = document.getElementById('b_giftCode')?.value.trim();
  const gift = giftTitle ? { title: giftTitle, code: giftCode || 'VIP-2026' } : null;

  const customMetrics = [];
  const m1v = document.getElementById('b_m1v')?.value.trim();
  const m1l = document.getElementById('b_m1l')?.value.trim();
  const m2v = document.getElementById('b_m2v')?.value.trim();
  const m2l = document.getElementById('b_m2l')?.value.trim();
  if (m1v && m1l) customMetrics.push({ v: m1v, l: m1l });
  if (m2v && m2l) customMetrics.push({ v: m2v, l: m2l });

  const workTitles = app.guest.workPhotos.map((w) => w.title);
  return { socials, gift, customMetrics, workTitles };
}

function syncBoosterStates() {
  const b = collectBoosterPayload();
  const status = {
    works: { filled: app.guest.workPhotos.length > 0, text: `+ 传作品 / 门店实拍图 (${app.guest.workPhotos.length}/3)` },
    gift: { filled: Boolean(b.gift), text: b.gift ? '✓ 已添见面礼 / 体验券' : '+ 补见面礼 / 体验券' },
    socials: { filled: b.socials.length > 0, text: b.socials.length ? `✓ 已填 ${b.socials.length} 个社媒号` : '+ 补抖音 / 小红书 / 视频号' },
    metrics: { filled: b.customMetrics.length > 0, text: b.customMetrics.length ? `✓ 已填 ${b.customMetrics.length} 组战绩` : '+ 补硬数据战绩' },
  };
  document.querySelectorAll('#boosterPills .booster-pill').forEach((btn) => {
    const k = btn.dataset.booster;
    if (!status[k]) return;
    btn.textContent = status[k].text;
    btn.classList.toggle('open', app.guest.openBooster === k);
    btn.classList.toggle('filled', app.guest.openBooster !== k && status[k].filled);
  });
}

function returnToStudioFromGuest() {
  if (!app.user || !app.cards.length) return;
  document.getElementById('guestView').classList.add('hidden');
  document.getElementById('studioView').classList.remove('hidden');
}

function fillGuestSample(key) {
  document.getElementById('guestPromptInput').value = GUEST_SAMPLES[key] || '';
  document.getElementById('guestPromptInput').focus();
}

function syncGuestAttachPills() {
  const hasP = Boolean(app.guest.photoDataUrl);
  const hasW = Boolean(app.guest.wechatQrDataUrl);
  const p1 = document.getElementById('guestPhotoPill');
  const w1 = document.getElementById('guestWxPill');
  if (p1) {
    p1.classList.toggle('attached', hasP);
    document.getElementById('guestPhotoPillTxt').textContent = hasP ? '✓ 已选头像' : '顺手传头像（选填）';
  }
  if (w1) {
    w1.classList.toggle('attached', hasW);
    document.getElementById('guestWxPillTxt').textContent = hasW ? '✓ 已选微信码' : '顺手传微信二维码（推荐）';
  }
  const p2 = document.getElementById('grPhotoBtn');
  const w2 = document.getElementById('grWxBtn');
  if (p2) {
    p2.classList.toggle('attached', hasP);
    document.getElementById('grPhotoTxt').textContent = hasP ? '✓ 已上传头像（点此更换）' : '上传我的照片';
  }
  if (w2) {
    w2.classList.toggle('attached', hasW);
    document.getElementById('grWxTxt').textContent = hasW ? '✓ 已上传个人微信码' : '上传个人微信二维码（推荐）';
  }
}

async function handleGuestLocalFile(kind, e) {
  const f = e.target.files?.[0];
  e.target.value = '';
  if (!f) return;
  try {
    const dataUrl = await fileToCompressedDataUrl(f, kind === 'wechatQr' ? 800 : 1200, 0.88);
    if (kind === 'photo') {
      app.guest.photoDataUrl = dataUrl;
      if (app.guest.draft) {
        app.guest.draft.profile.photoUrl = dataUrl;
        app.guest.previewStep = 0;
        renderGuestPreview();
      }
    } else {
      app.guest.wechatQrDataUrl = dataUrl;
      if (app.guest.draft) {
        app.guest.draft.profile.wechatQrUrl = dataUrl;
        app.guest.previewStep = 3;
        renderGuestPreview();
      }
    }
    syncGuestAttachPills();
    showToast(kind === 'wechatQr' ? '微信二维码已载入预览' : '个人照片已载入预览');
  } catch (err) {
    showToast(`图片读取失败：${err.message}`);
  }
}

async function runGuestGenerate(preferredPresetId = null) {
  const txt = document.getElementById('guestPromptInput').value.trim();
  if (!preferredPresetId && txt.length < 6) {
    showToast('先写一句话说明你是做什么的，或点下方示例试一下');
    document.getElementById('guestPromptInput').focus();
    return;
  }
  if (app.guest.busy) return;
  app.guest.busy = true;
  const btn = document.getElementById('guestGenBtn');
  if (btn) { btn.disabled = true; btn.textContent = '正在生成名片...'; }

  try {
    const prevName = app.guest.draft?.profile?.name;
    const prevWechat = app.guest.draft?.profile?.wechat;
    const boosters = collectBoosterPayload();
    const res = await api('/api/public/generate-card', {
      method: 'POST',
      body: JSON.stringify({
        text: txt || `${app.presets[preferredPresetId]?.label || '个人名片'}`,
        preferredPresetId,
        hasCustomPortrait: Boolean(app.guest.photoDataUrl),
        fallbackName: prevName && prevName !== '你的姓名' ? prevName : undefined,
        ...boosters,
      }),
    });
    app.guest.draft = res.cardData;
    app.guest.matchedPreset = res.matchedPreset;
    app.guest.engine = res.engine || 'local';
    app.guest.issues = res.issues || [];
    if (prevWechat && !app.guest.draft.profile.wechat) app.guest.draft.profile.wechat = prevWechat;
    if (app.guest.photoDataUrl) app.guest.draft.profile.photoUrl = app.guest.photoDataUrl;
    if (app.guest.wechatQrDataUrl) app.guest.draft.profile.wechatQrUrl = app.guest.wechatQrDataUrl;
    if (app.guest.workPhotos.length) {
      app.guest.workPhotos.forEach((wp, i) => {
        if (app.guest.draft.profile.works[i]) {
          app.guest.draft.profile.works[i].photo = wp.dataUrl;
          if (wp.title) app.guest.draft.profile.works[i].title = wp.title;
        }
      });
    }
    stopVoiceInput();
    app.guest.stage = 'result';
    app.guest.previewStep = 0;
    renderGuestStage();
  } catch (err) {
    showToast(`生成失败：${err.message}`);
  } finally {
    app.guest.busy = false;
    if (btn) { btn.disabled = false; btn.textContent = '立即生成我的名片 →'; }
  }
}

function backToGuestComposer() {
  app.guest.stage = 'composer';
  renderGuestStage();
}

function openGuestTemplateBrowse() {
  openIndustryWizard('guest_pick');
}

function renderGuestStage() {
  const isRes = app.guest.stage === 'result' && Boolean(app.guest.draft);
  document.getElementById('guestComposerStage').classList.toggle('hidden', isRes);
  document.getElementById('guestResultStage').classList.toggle('hidden', !isRes);
  syncGuestAttachPills();
  if (!isRes) {
    renderBoosterWorks();
    syncBoosterStates();
    return;
  }

  const d = app.guest.draft;
  const p = d.profile;
  const mp = app.guest.matchedPreset || { label: '个人名片' };

  document.getElementById('guestMatchBadge').textContent = `✓ 已自动匹配：${mp.label}`;
  const chips = [
    '已清零示例假人名与假联系方式',
    getCardPhonePrivacy(d) === 'wechat_only' ? '默认隐藏手机号 · 优先亮二维码' : '已开启自定义隐私规则',
    ...(app.guest.issues || []).slice(0, 2),
  ];
  document.getElementById('guestCleanChips').innerHTML = chips.map((c) => `<span class="clean-chip">${esc(c)}</span>`).join('');

  document.getElementById('gr_name').value = p.name === '你的姓名' ? '' : (p.name || '');
  document.getElementById('gr_wechat').value = p.wechat || '';

  document.getElementById('grCoverRow').innerHTML = COVER_MODES.map((m) => `
    <button class="pill-btn ${d.coverMode === m.id ? 'active' : ''}" type="button" onclick="setGuestDraftOpt('coverMode','${m.id}')">${esc(m.name)}</button>
  `).join('');

  document.getElementById('grSkinDots').innerHTML = SKINS.map((s) => `
    <button class="q-dot ${d.skin === s.id ? 'active' : ''}" type="button" title="${esc(s.name)}" onclick="setGuestDraftOpt('skin','${s.id}')">
      <span style="background:linear-gradient(135deg, ${s.bg} 48%, ${s.accent} 48%);"></span>
    </button>
  `).join('');

  document.getElementById('grToolSelect').innerHTML = TOOLS.map((t) => `
    <option value="${escA(t.id)}" ${d.toolType === t.id ? 'selected' : ''}>小工具：${esc(t.name)}</option>
  `).join('');

  const curPriv = getCardPhonePrivacy(d);
  const privLabels = [
    { id: 'wechat_only', name: '只亮二维码（推荐）' },
    { id: 'mask', name: '隐藏中间 4 位' },
    { id: 'show', name: '公开号码' },
  ];
  document.getElementById('grPrivacyRow').innerHTML = privLabels.map((pm) => `
    <button class="pill-btn ${curPriv === pm.id ? 'active' : ''}" type="button" onclick="setGuestPrivacy('${pm.id}')">${esc(pm.name)}</button>
  `).join('');

  const tabBtns = document.querySelectorAll('#guestPreviewTabs .q-chip');
  if (tabBtns[1]) tabBtns[1].textContent = p.bizTabName || '业务';
  if (tabBtns[2]) tabBtns[2].textContent = p.workTabName || '作品';

  document.getElementById('guestClaimBtn').textContent = app.sysInfo.staticMode
    ? '满意！立即保存并生成海报 / 交付物料 →'
    : (app.user ? '满意！立即保存并弹出交付中心 →' : '满意！免费保存并领永久二维码 →');

  renderGuestPreview();
}

function renderGuestPreview() {
  if (!app.guest.draft) return;
  const targetStep = app.guest.previewStep;
  if (!guestRenderer) {
    guestRenderer = window.CardRenderer.create(document.getElementById('guestCardMount'), {
      isPublic: false,
      shareUrl: `${app.sysInfo.shareBaseUrl}/c/preview`,
      onToast: showToast,
      onRender: ({ step }) => {
        app.guest.previewStep = step;
        document.querySelectorAll('#guestPreviewTabs .q-chip').forEach((btn, idx) => btn.classList.toggle('active', idx === step));
      },
    });
  }
  guestRenderer.setCard(app.guest.draft, { shareUrl: `${app.sysInfo.shareBaseUrl}/c/preview` });
  guestRenderer.setStep(targetStep);
}

function setGuestPreviewStep(i) {
  app.guest.previewStep = i;
  if (guestRenderer) guestRenderer.setStep(i);
}

function setGuestDraftField(k, v) {
  if (!app.guest.draft) return;
  app.guest.draft.profile[k] = k === 'name' && !v.trim() ? '你的姓名' : v;
  renderGuestPreview();
}

function setGuestDraftOpt(k, val) {
  if (!app.guest.draft) return;
  app.guest.draft[k] = val;
  if (k === 'toolType') app.guest.previewStep = 3;
  if (k === 'coverMode') app.guest.previewStep = 0;
  renderGuestStage();
}

function setGuestPrivacy(mode) {
  if (!app.guest.draft) return;
  app.guest.draft.phonePrivacy = mode;
  app.guest.draft.privacyMask = mode === 'mask';
  app.guest.previewStep = 3;
  renderGuestStage();
}

async function claimGuestCard(openQrAfter = true) {
  if (!app.guest.draft) return;
  if (!app.user && !app.sysInfo.staticMode) {
    openAuthModal('register', openQrAfter ? 'claim_qr' : 'claim_studio');
    return;
  }
  await persistGuestDraftForLoggedInUser(openQrAfter);
}

async function runGuestRefine() {
  const input = document.getElementById('guestRefineInput');
  const instruction = input?.value.trim();
  if (!instruction || !app.guest.draft) {
    showToast('请输入或语音口述一句微调指令');
    return;
  }
  stopVoiceInput();
  const btn = document.getElementById('guestRefineBtn');
  if (btn) btn.disabled = true;
  try {
    const res = await api('/api/public/refine-card', {
      method: 'POST',
      body: JSON.stringify({ cardData: app.guest.draft, instruction }),
    });
    app.guest.draft = res.cardData;
    input.value = '';
    if (/体验券|抖音|小红书|视频号|隐私|手机|报价|预约|问答/.test(instruction)) {
      app.guest.previewStep = 3;
    }
    renderGuestStage();
    showToast(res.changes?.length ? `已微调：${res.changes.join('、')}` : '已更新名片');
  } catch (err) {
    showToast(`微调失败：${err.message}`);
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function persistGuestDraftForLoggedInUser(openQrAfter = true) {
  if (!app.guest.draft) return;
  const draft = JSON.parse(JSON.stringify(app.guest.draft));
  try {
    showToast('正在保存你的专属名片...');
    if (draft.profile.photoUrl?.startsWith('data:image/')) {
      const up = await api('/api/upload', { method: 'POST', body: JSON.stringify({ dataUrl: draft.profile.photoUrl }) });
      draft.profile.photoUrl = up.url;
    }
    if (draft.profile.wechatQrUrl?.startsWith('data:image/')) {
      const up = await api('/api/upload', { method: 'POST', body: JSON.stringify({ dataUrl: draft.profile.wechatQrUrl }) });
      draft.profile.wechatQrUrl = up.url;
    }
    for (const w of (draft.profile.works || [])) {
      if (w.photo?.startsWith('data:image/')) {
        const up = await api('/api/upload', { method: 'POST', body: JSON.stringify({ dataUrl: w.photo }) });
        w.photo = up.url;
      }
    }
    const mp = app.guest.matchedPreset || { id: draft.personaId || 'minimal_blank', label: '电子名片' };
    const cleanName = draft.profile.name && draft.profile.name !== '你的姓名' ? draft.profile.name : (app.user?.display_name || '我');
    const title = `${cleanName} · ${mp.label}`;
    const res = await api('/api/cards', {
      method: 'POST',
      body: JSON.stringify({ presetId: mp.id, title, data: draft }),
    });
    app.cards.unshift(res.card);
    app.guest.draft = null;
    app.guest.photoDataUrl = '';
    app.guest.wechatQrDataUrl = '';
    app.guest.workPhotos = [];
    app.guest.stage = 'composer';
    document.getElementById('guestView').classList.add('hidden');
    document.getElementById('studioView').classList.remove('hidden');
    loadCardIntoEditor(res.card);
    if (openQrAfter) {
      await openQrModal();
      showToast('永久二维码与转发海报已就绪');
    } else {
      switchTab('content');
      showToast('已保存进工作台，可继续细调作品与讲解提词卡');
    }
  } catch (err) {
    showToast(`保存失败：${err.message}`);
  }
}

function openAuthModal(tab = 'login', context = 'normal') {
  app.authContext = context;
  const isClaim = context === 'claim_qr' || context === 'claim_studio';
  document.getElementById('authModalTitle').textContent = isClaim
    ? '最后一步：保存名片并领永久二维码'
    : '登录互动电子名片';
  document.getElementById('authModalSub').textContent = isClaim
    ? '设账号即可永久保存，改内容二维码不变'
    : '登录后管理你的名片、扫码统计与讲解提词卡';
  const draftName = app.guest.draft?.profile?.name;
  if (isClaim && draftName && draftName !== '你的姓名') {
    document.getElementById('authDisplayName').value = draftName;
  }
  switchAuthTab(tab);
  document.getElementById('authModal').classList.add('open');
}

function closeAuthModal() {
  document.getElementById('authModal').classList.remove('open');
}

function switchAuthTab(mode) {
  app.authMode = mode;
  const isClaim = app.authContext === 'claim_qr' || app.authContext === 'claim_studio';
  document.getElementById('authTabLogin').classList.toggle('active', mode === 'login');
  document.getElementById('authTabReg').classList.toggle('active', mode === 'register');
  document.getElementById('regExtraFields').classList.toggle('hidden', mode !== 'register');
  document.getElementById('authDisplayNameField').classList.toggle('hidden', isClaim);
  document.getElementById('authSubmitBtn').textContent = isClaim
    ? (mode === 'login' ? '登录并保存这张名片 →' : '立即保存并领永久二维码 →')
    : (mode === 'login' ? '登录进入工作台' : '注册并进入');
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
      const draftName = app.guest.draft?.profile?.name;
      const fallbackDisp = (draftName && draftName !== '你的姓名') ? draftName : document.getElementById('authDisplayName').value.trim();
      const res = await api('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          account,
          password,
          displayName: fallbackDisp,
          inviteCode: document.getElementById('authInvite').value.trim(),
          skipStarterCard: true,
        }),
      });
      app.user = res.user;
    }

    const ctx = app.authContext;
    closeAuthModal();

    if ((ctx === 'claim_qr' || ctx === 'claim_studio') && app.guest.draft) {
      const listRes = await api('/api/cards');
      app.cards = listRes.cards || [];
      await persistGuestDraftForLoggedInUser(ctx === 'claim_qr');
      return;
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
  if (app.sysInfo.staticMode) {
    const res = await api('/api/cards', {
      method: 'POST',
      body: JSON.stringify({ presetId: 'designer', title: '陈敏 · 室内设计师示例名片' }),
    });
    app.cards.unshift(res.card);
    document.getElementById('guestView').classList.add('hidden');
    document.getElementById('studioView').classList.remove('hidden');
    loadCardIntoEditor(res.card);
    showToast('已载入室内设计师示例名片，可自由修改并导出海报');
    return;
  }
  app.authContext = 'normal';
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
  app.guest.stage = 'composer';
  app.guest.draft = null;
  showAuthView();
  showToast('已退出登录');
}

/* =========================================================================
   Studio Entry & 3-Step Guided Wizard
   ========================================================================= */
async function enterStudio() {
  closeAuthModal();
  const res = await api('/api/cards');
  app.cards = res.cards || [];

  // Brand-new empty account lands on the frictionless 1-sentence generator (not a heavy form)
  if (!app.cards.length) {
    showAuthView();
    return;
  }

  document.getElementById('guestView').classList.add('hidden');
  document.getElementById('studioView').classList.remove('hidden');
  loadCardIntoEditor(app.cards[0]);
}

function openIndustryWizard(mode = 'switch') {
  app.wizard.mode = mode;
  app.wizard.step = 1;
  app.wizard.catId = 'all';
  app.wizard.query = '';
  app.wizard.open = true;
  app.wizard.busy = false;
  app.wizard.selectedPresetId = null;
  app.wizard.draft = null;
  app.wizard.cardTitle = '';
  app.wizard.previewStep = 0;

  document.getElementById('wizardKeepPersonal').checked = true;
  document.getElementById('wizardSearch').value = '';
  document.getElementById('wizardKeepBar').classList.toggle('hidden', mode !== 'switch');
  document.getElementById('wizardCloseBtn').classList.toggle('hidden', mode === 'onboarding');

  renderWizardView();
  document.getElementById('industryWizard').classList.add('open');
}

function closeIndustryWizard(force = false) {
  if (!force && app.wizard.mode === 'onboarding' && !app.cards.length) return;
  app.wizard.open = false;
  document.getElementById('industryWizard').classList.remove('open');
}

function goWizardStep(stepNum) {
  if (stepNum > 1 && !app.wizard.draft) return;
  app.wizard.step = stepNum;
  renderWizardView();
  const body = document.getElementById('wizardBody');
  if (body) body.scrollTop = 0;
}

function wizardPrev() {
  if (app.wizard.step > 1) goWizardStep(app.wizard.step - 1);
}

function wizardNext() {
  if (app.wizard.step === 2) {
    goWizardStep(3);
  } else if (app.wizard.step === 3) {
    finishWizard(false);
  }
}

function renderWizardView() {
  const s = app.wizard.step;
  const mode = app.wizard.mode;

  // Update header copy per step
  const titles = {
    1: mode === 'guest_pick' ? '从 6 大类 19 套行业模板挑选' : mode === 'onboarding' ? '第 1 步：先选你的行业与使用场景' : mode === 'create' ? '新建名片 · 第 1 步：选行业' : '更换行业模板 · 第 1 步：选新行业',
    2: '第 2 步：按你的行业定制用途、服务与隐私',
    3: '第 3 步：填入你的真实资料，1 分钟成型',
  };
  const descs = {
    1: mode === 'guest_pick' ? '点选任意行业模板，系统立即结合你的介绍生成干净名片（已自动清零示例假资料）。' : '选完行业后还会帮你定制名片用途、勾选真实服务并设置隐私保护，不用对着空框发愁。',
    2: '全程点选零打字：决定客户扫码看到什么小工具、勾选你真实提供的服务，并默认保护手机号。',
    3: '改完姓名、微信号或上传微信二维码即可实时看效果，确认无误再进工作台精调和扫码。',
  };
  document.getElementById('wizardTitle').textContent = titles[s];
  document.getElementById('wizardDesc').textContent = descs[s];
  document.getElementById('wizardStepper').classList.toggle('hidden', mode === 'guest_pick');
  document.getElementById('wizardCloseBtn').textContent = mode === 'guest_pick' ? '返回' : '返回工作台';

  // Update stepper pills
  document.querySelectorAll('#wizardStepper .wiz-step-pill').forEach((btn) => {
    const n = Number(btn.dataset.wstep);
    btn.classList.toggle('active', n === s);
    btn.classList.toggle('done', n < s);
    btn.disabled = n > 1 && !app.wizard.draft;
  });

  // Toggle header tools & skip button & footer
  document.getElementById('wizardStep1Tools').classList.toggle('hidden', s !== 1);
  document.getElementById('wizardSkipBtn').classList.toggle('hidden', s === 1);
  document.getElementById('wizardFooter').classList.toggle('hidden', s === 1);

  document.getElementById('wizardStep1Host').classList.toggle('hidden', s !== 1);
  document.getElementById('wizardStep2Host').classList.toggle('hidden', s !== 2);
  document.getElementById('wizardStep3Host').classList.toggle('hidden', s !== 3);

  if (s === 1) {
    renderWizardStep1();
  } else if (s === 2) {
    renderWizardStep2();
    document.getElementById('wizardPrevBtn').textContent = '← 重选行业';
    document.getElementById('wizardFooterHint').textContent = '已按你的行业自动配置小工具与隐私规则，进工作台后随时可改';
    document.getElementById('wizardNextBtn').textContent = '下一步：填本人资料 →';
  } else if (s === 3) {
    renderWizardStep3();
    document.getElementById('wizardPrevBtn').textContent = '← 返回第 2 步调整';
    document.getElementById('wizardFooterHint').textContent = '隐私模式已开启时，手机号绝不会出现在公开扫码页与源码里';
    document.getElementById('wizardNextBtn').textContent = mode === 'switch' ? '确认并应用到当前名片 →' : '生成我的专属名片 →';
  }
}

/* ---------- Step 1: Industry Grid ---------- */
function onWizardSearch(val) {
  app.wizard.query = String(val || '').trim().toLowerCase();
  renderWizardStep1();
}

function setWizardCategory(catId) {
  app.wizard.catId = catId;
  renderWizardStep1();
}

function renderWizardStep1() {
  const allPresets = Object.values(app.presets);
  const q = app.wizard.query;

  document.getElementById('wizardCats').innerHTML = [
    `<button class="wizard-cat-btn ${app.wizard.catId === 'all' ? 'active' : ''}" type="button" onclick="setWizardCategory('all')">全部行业 (${allPresets.length})</button>`,
    ...app.categories.map((cat) => {
      const cnt = allPresets.filter((p) => p.category === cat.id).length;
      return `<button class="wizard-cat-btn ${app.wizard.catId === cat.id ? 'active' : ''}" type="button" onclick="setWizardCategory('${cat.id}')">${esc(cat.name)} (${cnt})</button>`;
    }),
  ].join('');

  const matches = (p) => {
    if (!q && app.wizard.catId !== 'all' && p.category !== app.wizard.catId) return false;
    if (!q) return true;
    const hay = [p.label, p.sub, p.role, ...(p.keywords || []), ...(p.highlights || [])].join(' ').toLowerCase();
    return hay.includes(q);
  };

  const curId = app.wizard.mode === 'switch' ? app.currentCard?.data?.personaId : null;
  const host = document.getElementById('wizardStep1Host');

  const renderCard = (p) => {
    const isCur = curId === p.id;
    return `
      <button class="tpl-card ${isCur ? 'current' : ''}" type="button" onclick="chooseWizardIndustry('${p.id}')">
        <div class="tpl-cover">
          <img src="${escA(assetUrl(p.bannerUrl || '/demo/office.jpg'))}" alt="${escA(p.label)}" loading="lazy" />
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
            <span class="tpl-card-cta">选此行业，下一步 →</span>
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
          <div style="font-size:12.5px; color:var(--st-muted); margin-bottom:14px;">可以选「通用极简名片」，在第 3 步粘贴一段大白话一键自动生成你的专属名片。</div>
          <button class="btn btn-primary" type="button" onclick="chooseWizardIndustry('minimal_blank')">使用通用极简名片，下一步 →</button>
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

function chooseWizardIndustry(presetId) {
  const tpl = app.presets[presetId];
  if (!tpl) return;

  // When browsing templates from Guest 1-sentence landing, apply directly & return to instant result view!
  if (app.wizard.mode === 'guest_pick') {
    closeIndustryWizard(true);
    runGuestGenerate(presetId);
    return;
  }

  const keepPersonal = app.wizard.mode === 'switch' && document.getElementById('wizardKeepPersonal').checked;
  const oldP = (keepPersonal && app.currentCard?.data?.profile) ? app.currentCard.data.profile : null;
  const oldPrivacy = (keepPersonal && app.currentCard?.data) ? getCardPhonePrivacy(app.currentCard.data) : 'wechat_only';

  const draft = {
    personaId: tpl.id,
    skin: tpl.defaultSkin || 'warm',
    coverMode: tpl.defaultCoverMode || 'banner',
    framework: tpl.defaultFramework || 'slides',
    toolType: tpl.defaultTool || 'none',
    showKpi: Boolean(tpl.defaultShowKpi),
    showRadar: Boolean(tpl.defaultShowRadar),
    phonePrivacy: oldPrivacy || 'wechat_only',
    privacyMask: oldPrivacy === 'mask',
    modules: [
      { id: 'intro', name: '简介', visible: true },
      { id: 'biz', name: '业务', visible: true },
      { id: 'work', name: '作品', visible: true },
      { id: 'contact', name: '联系', visible: true },
    ],
    profile: JSON.parse(JSON.stringify(tpl)),
  };

  // Pre-fill real user name on onboarding or keep existing personal info on switch
  const regName = (app.user?.display_name || app.user?.displayName || '').trim();
  if (oldP) {
    if (oldP.name) draft.profile.name = oldP.name;
    if (oldP.phone) draft.profile.phone = oldP.phone;
    if (oldP.wechat) draft.profile.wechat = oldP.wechat;
    if (oldP.address) draft.profile.address = oldP.address;
    if (oldP.wechatQrUrl) draft.profile.wechatQrUrl = oldP.wechatQrUrl;
    if (oldP.photoUrl && !oldP.photoUrl.startsWith('/demo/')) draft.profile.photoUrl = oldP.photoUrl;
  } else if (regName && regName !== app.user?.account && /^[\u4e00-\u9fa5A-Za-z·\s]{2,12}$/.test(regName)) {
    draft.profile.name = regName;
  }

  // Pick initial goal matching the template's default tool
  const goals = app.wizardGuides.CATEGORY_GOALS?.[tpl.category] || app.wizardGuides.CATEGORY_GOALS?.general || [];
  const matchedGoal = goals.find((g) => g.toolType === draft.toolType) || goals[0] || null;

  // Build selectable service pool (3 defaults + 2 extra tailored services)
  const extraSvcs = app.wizardGuides.EXTRA_SERVICES?.[tpl.id] || [];
  const svcPool = [...(tpl.services || []), ...extraSvcs].map((x) => JSON.parse(JSON.stringify(x)));

  // Build selectable tag pool
  const extraTags = app.wizardGuides.EXTRA_TAGS?.[tpl.category] || [];
  const tagPool = Array.from(new Set([...(tpl.tags || []), ...extraTags]));

  app.wizard.selectedPresetId = presetId;
  app.wizard.selectedGoalId = matchedGoal ? matchedGoal.id : null;
  app.wizard.servicePool = svcPool;
  app.wizard.selectedServiceIdx = [0, 1, 2].filter((i) => i < svcPool.length);
  app.wizard.tagPool = tagPool;
  app.wizard.selectedTags = [...(tpl.tags || [])];
  app.wizard.draft = draft;
  app.wizard.previewStep = 0;

  const displayNameForTitle = draft.profile.name || regName;
  app.wizard.cardTitle = displayNameForTitle ? `${displayNameForTitle} · ${tpl.label}` : `${tpl.label}名片`;

  goWizardStep(2);
}

/* ---------- Step 2: Industry-Tailored Needs, Services & Privacy ---------- */
function renderWizardStep2() {
  const tpl = app.presets[app.wizard.selectedPresetId];
  const d = app.wizard.draft;
  if (!tpl || !d) return;

  const cat = app.categories.find((c) => c.id === tpl.category);
  const goals = app.wizardGuides.CATEGORY_GOALS?.[tpl.category] || [];
  const privacyModes = app.wizardGuides.PRIVACY_MODES || DEFAULT_PRIVACY_MODES;

  document.getElementById('wizardStep2Host').innerHTML = `
    <div class="wiz-panel-wrap">
      <div class="wiz-selected-banner">
        <div class="wiz-selected-left">
          <img src="${escA(assetUrl(tpl.bannerUrl || '/demo/office.jpg'))}" alt="" />
          <div style="min-width:0;">
            <div style="font-size:11px; font-weight:700; color:var(--st-brand);">${esc(cat ? cat.name : '已选行业')}</div>
            <div style="font-size:14.5px; font-weight:700; color:var(--st-ink);">${esc(tpl.label)}</div>
          </div>
        </div>
        <button class="btn btn-sm" type="button" onclick="goWizardStep(1)">换其他行业</button>
      </div>

      <!-- Q1: Primary Goal -->
      <div class="wiz-block">
        <div class="wiz-block-hd">
          <span class="wiz-block-title">1. 你发这张名片，最想帮客户解决什么？（单选）</span>
          <span class="wiz-block-sub">决定联系页小工具与战绩模块</span>
        </div>
        <div class="wiz-goal-grid">
          ${goals.map((g) => `
            <button class="opt-card ${app.wizard.selectedGoalId === g.id ? 'active' : ''}" type="button" onclick="selectWizardGoal('${g.id}')">
              <div class="opt-name">${esc(g.label)}</div>
              <div class="opt-sub">${esc(g.sub)}</div>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Q2: Real Services & Highlight Tags -->
      <div class="wiz-block">
        <div class="wiz-block-hd">
          <span class="wiz-block-title">2. 勾选你真实提供的服务与优势（最多勾 4 项，省去自己打字）</span>
          <span class="wiz-block-sub">已选 ${app.wizard.selectedServiceIdx.length} 项服务 · ${app.wizard.selectedTags.length} 个标签</span>
        </div>
        <div class="wiz-svc-grid">
          ${app.wizard.servicePool.map((svc, idx) => {
            const checked = app.wizard.selectedServiceIdx.includes(idx);
            return `
              <label class="wiz-svc-item ${checked ? 'checked' : ''}">
                <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleWizardService(${idx})" />
                <div>
                  <div class="wiz-svc-t">${esc(svc.t)}</div>
                  <div class="wiz-svc-d">${esc(svc.d)}</div>
                </div>
              </label>
            `;
          }).join('')}
        </div>
        <div style="font-size:12px; font-weight:600; color:var(--st-muted); margin-bottom:7px;">底部信任标签（点选即可）</div>
        <div class="pill-row">
          ${app.wizard.tagPool.map((tag) => {
            const active = app.wizard.selectedTags.includes(tag);
            return `<button class="pill-btn ${active ? 'active' : ''}" type="button" onclick="toggleWizardTag('${escA(tag)}')">${active ? '✓ ' : '+ '}${esc(tag)}</button>`;
          }).join('')}
        </div>
      </div>

      <!-- Q3: Privacy Protection -->
      <div class="wiz-block">
        <div class="wiz-block-hd">
          <span class="wiz-block-title">3. 联系方式隐私保护（先亮二维码，避免手机号被随便扒走）</span>
          <span class="wiz-block-sub">默认不公开手机号</span>
        </div>
        <div class="wiz-goal-grid">
          ${privacyModes.map((pm) => `
            <button class="opt-card ${d.phonePrivacy === pm.id ? 'active' : ''}" type="button" onclick="setWizardPrivacy('${pm.id}')">
              <div class="opt-name">
                <span>${esc(pm.name)}</span>
                ${pm.badge ? `<span class="opt-badge">${esc(pm.badge)}</span>` : ''}
              </div>
              <div class="opt-sub">${esc(pm.sub)}</div>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Q4: Photo Style & Palette -->
      <div class="wiz-block">
        <div class="wiz-block-hd">
          <span class="wiz-block-title">4. 封面照片构图与整体配色</span>
          <span class="wiz-block-sub">没有专业大片建议选「场景+头像」</span>
        </div>
        <div class="wiz-style-split">
          <div>
            <div style="font-size:12px; font-weight:600; color:var(--st-muted); margin-bottom:7px;">封面构图</div>
            <div class="grid-3">
              ${COVER_MODES.map((m) => `
                <button class="opt-card ${d.coverMode === m.id ? 'active' : ''}" style="text-align:center;" type="button" onclick="setWizardDraftOpt('coverMode','${m.id}')">
                  <div class="opt-name" style="justify-content:center;">${esc(m.name)}</div>
                  <div class="opt-sub">${esc(m.sub)}</div>
                </button>
              `).join('')}
            </div>
          </div>
          <div>
            <div style="font-size:12px; font-weight:600; color:var(--st-muted); margin-bottom:7px;">干净亮色底色</div>
            <div class="grid-2">
              ${SKINS.map((s) => `
                <button class="opt-card skin-card ${d.skin === s.id ? 'active' : ''}" type="button" onclick="setWizardDraftOpt('skin','${s.id}')">
                  <span class="skin-orb" style="background:${s.bg}; --orb-accent:${s.accent};"></span>
                  <div><div class="opt-name">${esc(s.name)}</div><div class="opt-sub">${esc(s.sub)}</div></div>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function selectWizardGoal(goalId) {
  const tpl = app.presets[app.wizard.selectedPresetId];
  const goals = app.wizardGuides.CATEGORY_GOALS?.[tpl.category] || [];
  const g = goals.find((x) => x.id === goalId);
  if (!g || !app.wizard.draft) return;
  app.wizard.selectedGoalId = goalId;
  app.wizard.draft.toolType = g.toolType;
  app.wizard.draft.showKpi = Boolean(g.showKpi);
  app.wizard.draft.showRadar = Boolean(g.showRadar);
  if (g.coverMode) app.wizard.draft.coverMode = g.coverMode;
  renderWizardStep2();
}

function toggleWizardService(idx) {
  const cur = app.wizard.selectedServiceIdx;
  const pos = cur.indexOf(idx);
  if (pos >= 0) {
    if (cur.length <= 1) {
      showToast('至少保留 1 项核心服务');
      renderWizardStep2();
      return;
    }
    cur.splice(pos, 1);
  } else {
    if (cur.length >= 4) {
      showToast('最多勾选 4 项，避免手机屏幕太长');
      renderWizardStep2();
      return;
    }
    cur.push(idx);
    cur.sort((a, b) => a - b);
  }
  app.wizard.draft.profile.services = cur.map((i) => JSON.parse(JSON.stringify(app.wizard.servicePool[i])));
  renderWizardStep2();
}

function toggleWizardTag(tag) {
  const cur = app.wizard.selectedTags;
  const pos = cur.indexOf(tag);
  if (pos >= 0) cur.splice(pos, 1);
  else {
    if (cur.length >= 4) {
      showToast('底部标签最多选 4 个最清爽');
      return;
    }
    cur.push(tag);
  }
  app.wizard.draft.profile.tags = [...cur];
  renderWizardStep2();
}

function setWizardPrivacy(mode) {
  app.wizard.draft.phonePrivacy = mode;
  app.wizard.draft.privacyMask = mode === 'mask';
  renderWizardStep2();
}

function setWizardDraftOpt(k, val) {
  app.wizard.draft[k] = val;
  renderWizardStep2();
}

/* ---------- Step 3: Personal Info + Uploads + Live Preview ---------- */
function renderWizardStep3() {
  const d = app.wizard.draft;
  const p = d.profile;
  const mode = app.wizard.mode;
  const privacy = getCardPhonePrivacy(d);
  const phoneLbl = privacy === 'wechat_only'
    ? '手机号（选填 · 当前设为隐藏不公开）'
    : privacy === 'mask'
      ? '手机号（展示时隐藏中间 4 位）'
      : '手机号（公开显示，支持一键拨打）';

  document.getElementById('wizardStep3Host').innerHTML = `
    <div class="wiz-step3-grid">
      <div>
        <div class="ai-entry-bar" style="margin-bottom:12px;">
          <div>
            <div class="ai-entry-t">懒得逐项改？粘贴旧简历或大白话一键自动填</div>
            <div class="ai-entry-s">自动提炼姓名、身份、真实数字与介绍（绝不编造）</div>
          </div>
          <button class="btn btn-primary btn-sm" type="button" onclick="openOrganizerModal('wizard')">一键整理填入</button>
        </div>

        <div class="wiz-block" style="padding:14px 16px;">
          <div class="wiz-block-hd" style="margin-bottom:9px;">
            <span class="wiz-block-title">1. 上传微信二维码与照片（可现在传，也可进工作台再传）</span>
          </div>
          <div class="wiz-upload-duo">
            <div class="upload-card" style="padding:9px;">
              <div class="upload-thumb square" id="wizWxThumb">${p.wechatQrUrl ? `<img src="${escA(p.wechatQrUrl)}" alt="微信码" />` : '微信码'}</div>
              <div style="flex:1; min-width:0;">
                <div style="font-size:12px; font-weight:700; margin-bottom:2px;">个人微信二维码 <span class="opt-badge">推荐</span></div>
                <div style="font-size:10.5px; color:var(--st-muted); line-height:1.35; margin-bottom:6px;">不暴露手机号，客户扫码/长按直加微信</div>
                <label class="btn btn-primary btn-sm" style="cursor:pointer;">上传微信码<input type="file" accept="image/*" style="display:none;" onchange="handleWizardUpload('wechatQrUrl', event)" /></label>
              </div>
            </div>
            <div class="upload-card" style="padding:9px;">
              <div class="upload-thumb" style="width:48px; height:58px;" id="wizPhotoThumb"><img src="${escA(assetUrl(p.photoUrl || '/demo/female.jpg'))}" alt="形象照" /></div>
              <div style="flex:1; min-width:0;">
                <div style="font-size:12px; font-weight:700; margin-bottom:2px;">个人形象照</div>
                <div style="font-size:10.5px; color:var(--st-muted); line-height:1.35; margin-bottom:6px;">支持任意生活照，进工作台还能换底修图</div>
                <label class="btn btn-sm" style="cursor:pointer;">上传照片<input type="file" accept="image/*" style="display:none;" onchange="handleWizardUpload('photoUrl', event)" /></label>
              </div>
            </div>
          </div>
        </div>

        <div class="wiz-block" style="padding:14px 16px;">
          <div class="wiz-block-hd" style="margin-bottom:9px;">
            <span class="wiz-block-title">2. 填入你的真实基本信息</span>
            <span class="wiz-block-sub">右侧实时看手机效果</span>
          </div>
          <div class="grid-2">
            <div class="field"><label>你的姓名</label><input class="input" id="wiz_name" value="${escA(p.name)}" oninput="setWizardField('name',this.value)" /></div>
            <div class="field"><label>职位 / 身份</label><input class="input" id="wiz_role" value="${escA(p.role)}" oninput="setWizardField('role',this.value)" /></div>
          </div>
          <div class="grid-2">
            <div class="field"><label>公司 / 门店名称</label><input class="input" id="wiz_org" value="${escA(p.org)}" oninput="setWizardField('org',this.value)" /></div>
            <div class="field"><label>所在城市 / 年限</label><input class="input" id="wiz_city" value="${escA(p.city)}" oninput="setWizardField('city',this.value)" /></div>
          </div>
          <div class="grid-2">
            <div class="field"><label>微信号（客户可一键复制）</label><input class="input" id="wiz_wechat" value="${escA(p.wechat)}" oninput="setWizardField('wechat',this.value)" /></div>
            <div class="field"><label>${esc(phoneLbl)}</label><input class="input" id="wiz_phone" value="${escA(p.phone)}" placeholder="${privacy === 'wechat_only' ? '选填，不会公开展示' : '请输入手机号'}" oninput="setWizardField('phone',this.value)" /></div>
          </div>
          <div class="field"><label>地址 / 常驻商圈（选填）</label><input class="input" id="wiz_addr" value="${escA(p.address)}" oninput="setWizardField('address',this.value)" /></div>
          <div class="field" style="margin-bottom:${d.toolType === 'coupon' || mode === 'create' ? '10px' : '0'};">
            <label>一句话介绍（已按行业预填，按你实际情况微调即可）</label>
            <textarea class="textarea" id="wiz_bio" oninput="setWizardField('bio',this.value)">${esc(p.bio)}</textarea>
          </div>
          ${d.toolType === 'coupon' && p.coupon ? `
            <div class="grid-2">
              <div class="field" style="margin-bottom:0;"><label>到店体验券标题</label><input class="input" value="${escA(p.coupon.title)}" oninput="setWizardCoupon('title',this.value)" /></div>
              <div class="field" style="margin-bottom:0;"><label>核销券码</label><input class="input" value="${escA(p.coupon.code)}" oninput="setWizardCoupon('code',this.value)" /></div>
            </div>
          ` : ''}
          ${mode === 'create' ? `
            <div class="field" style="margin-top:10px; margin-bottom:0;">
              <label>这张名片的后台备注名（方便管理多张名片）</label>
              <input class="input" value="${escA(app.wizard.cardTitle)}" oninput="app.wizard.cardTitle=this.value" placeholder="如：给客户看的门店名片" />
            </div>
          ` : ''}
        </div>
      </div>

      <!-- Right Live Mini Preview -->
      <div class="wiz-preview-col">
        <div class="quick-bar" style="margin-bottom:10px;">
          <button class="q-chip ${app.wizard.previewStep === 0 ? 'active' : ''}" type="button" onclick="setWizardPreviewStep(0)">简介</button>
          <button class="q-chip ${app.wizard.previewStep === 1 ? 'active' : ''}" type="button" onclick="setWizardPreviewStep(1)">${esc(p.bizTabName || '业务')}</button>
          <button class="q-chip ${app.wizard.previewStep === 2 ? 'active' : ''}" type="button" onclick="setWizardPreviewStep(2)">${esc(p.workTabName || '作品')}</button>
          <button class="q-chip ${app.wizard.previewStep === 3 ? 'active' : ''}" type="button" onclick="setWizardPreviewStep(3)">联系 / 亮码</button>
        </div>
        <div class="wiz-phone-shell">
          <div class="wiz-phone-screen">
            <div id="wizardCardMount"></div>
          </div>
        </div>
        <div style="font-size:11.5px; color:var(--st-muted); margin-top:8px; text-align:center;">
          可点上方「联系 / 亮码」检查二维码与隐私隐藏效果
        </div>
      </div>
    </div>
  `;

  wizardRenderer = window.CardRenderer.create(document.getElementById('wizardCardMount'), {
    isPublic: false,
    shareUrl: `${app.sysInfo.shareBaseUrl}/c/preview`,
    onToast: showToast,
    onRender: ({ step }) => {
      app.wizard.previewStep = step;
      document.querySelectorAll('#wizardStep3Host .q-chip').forEach((btn, idx) => btn.classList.toggle('active', idx === step));
    },
  });
  wizardRenderer.setCard(d, { shareUrl: `${app.sysInfo.shareBaseUrl}/c/preview` });
  wizardRenderer.setStep(app.wizard.previewStep);
}

function setWizardPreviewStep(i) {
  app.wizard.previewStep = i;
  if (wizardRenderer) wizardRenderer.setStep(i);
}

function setWizardField(k, v) {
  if (!app.wizard.draft) return;
  app.wizard.draft.profile[k] = v;
  if (k === 'name' && app.wizard.mode !== 'switch') {
    const tpl = app.presets[app.wizard.selectedPresetId];
    if (v.trim() && tpl) app.wizard.cardTitle = `${v.trim()} · ${tpl.label}`;
  }
  if (wizardRenderer) wizardRenderer.setCard(app.wizard.draft);
}

function setWizardCoupon(k, v) {
  if (!app.wizard.draft?.profile?.coupon) return;
  app.wizard.draft.profile.coupon[k] = v;
  if (wizardRenderer) wizardRenderer.setCard(app.wizard.draft);
}

async function handleWizardUpload(field, e) {
  const f = e.target.files?.[0];
  e.target.value = '';
  if (!f || !app.wizard.draft) return;
  try {
    showToast(field === 'wechatQrUrl' ? '正在上传微信二维码...' : '正在上传照片...');
    const url = await uploadImageFile(f, field === 'wechatQrUrl' ? 800 : 1200);
    app.wizard.draft.profile[field] = url;
    if (field === 'wechatQrUrl') {
      const box = document.getElementById('wizWxThumb');
      if (box) box.innerHTML = `<img src="${escA(url)}" alt="微信码" />`;
      app.wizard.previewStep = 3; // Jump preview to Contact tab so user immediately sees their uploaded WeChat QR!
    } else {
      const box = document.getElementById('wizPhotoThumb');
      if (box) box.innerHTML = `<img src="${escA(url)}" alt="形象照" />`;
      app.wizard.previewStep = 0;
    }
    if (wizardRenderer) {
      wizardRenderer.setCard(app.wizard.draft);
      wizardRenderer.setStep(app.wizard.previewStep);
    }
    showToast(field === 'wechatQrUrl' ? '微信二维码已上传，右侧「联系」页已实时更新' : '形象照已上传');
  } catch (err) {
    showToast(`上传失败：${err.message}`);
  }
}

async function finishWizard(usedSkip = false) {
  if (app.wizard.busy || !app.wizard.draft) return;
  app.wizard.busy = true;
  const nextBtn = document.getElementById('wizardNextBtn');
  if (nextBtn) nextBtn.disabled = true;

  try {
    const tpl = app.presets[app.wizard.selectedPresetId];
    const draft = JSON.parse(JSON.stringify(app.wizard.draft));

    if (app.wizard.mode === 'onboarding' || app.wizard.mode === 'create') {
      const title = (app.wizard.cardTitle || `${draft.profile.name || '我'} · ${tpl.label}`).trim();
      const res = await api('/api/cards', {
        method: 'POST',
        body: JSON.stringify({ presetId: tpl.id, title, data: draft }),
      });
      app.cards.unshift(res.card);
      closeIndustryWizard(true);
      document.getElementById('studioView').classList.remove('hidden');
      loadCardIntoEditor(res.card);
      switchTab(usedSkip ? 'content' : 'style');
      showToast(usedSkip ? `已创建「${tpl.label}」示例名片，可继续修改` : `你的专属名片已生成！点右上角「扫码与交付」即可真机测试`);
    } else {
      // Switch mode on existing card: apply directly into editor (user can preview & click Save, or auto-save? Let's apply to editor and mark dirty so accidental switch never overwrites published link before review, OR auto-save? Actually auto-saving on explicit "确认并应用" in Step 3 after they filled their real data is cleaner, or markDirty? Let's markDirty(true) and toast "已应用新行业方案，确认预览无误后点「保存发布」同步到二维码" so existing live QR isn't mutated unexpectedly!)
      app.currentCard.data = draft;
      closeIndustryWizard(true);
      renderer.resetUi();
      markDirty(true);
      renderAllControls();
      loadPortraitImageForRetouch(draft.profile.photoUrl || '/demo/female.jpg', false);
      renderLivePreview();
      showToast(`已应用「${tpl.label}」配置，点右上角「保存发布」即更新线上二维码`);
    }
  } catch (err) {
    showToast(`操作失败：${err.message}`);
  } finally {
    app.wizard.busy = false;
    if (nextBtn) nextBtn.disabled = false;
  }
}

/* =========================================================================
   Studio Data Lifecycle
   ========================================================================= */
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
  // Ensure normalized phonePrivacy field on loaded card
  if (!app.currentCard.data.phonePrivacy) {
    app.currentCard.data.phonePrivacy = app.currentCard.data.privacyMask ? 'mask' : 'show';
  }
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
  img.src = assetUrl(url);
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

  const tpl = app.presets[d.personaId] || app.presets.minimal_blank || Object.values(app.presets)[0];
  const cat = app.categories.find((c) => c.id === tpl?.category);
  document.getElementById('curTplThumb').src = assetUrl(tpl?.bannerUrl || d.profile?.bannerUrl || '/demo/office.jpg');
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
  wxEl.innerHTML = p.wechatQrUrl ? `<img src="${escA(assetUrl(p.wechatQrUrl))}" alt="微信二维码" />` : '未上传';
  document.getElementById('bannerThumb').src = assetUrl(p.bannerUrl || '/demo/office.jpg');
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

  const curPrivacy = getCardPhonePrivacy(d);
  const privacyModes = app.wizardGuides.PRIVACY_MODES || DEFAULT_PRIVACY_MODES;
  document.getElementById('privacyModeList').innerHTML = privacyModes.map((pm) => `
    <button class="opt-card ${curPrivacy === pm.id ? 'active' : ''}" type="button" onclick="setStudioPrivacy('${pm.id}')">
      <div class="opt-name">
        <span>${esc(pm.name)}</span>
        ${pm.badge ? `<span class="opt-badge">${esc(pm.badge)}</span>` : ''}
      </div>
      <div class="opt-sub">${esc(pm.sub)}</div>
    </button>
  `).join('');

  document.getElementById('kpiToggle').classList.toggle('on', Boolean(d.showKpi));
  document.getElementById('radarToggle').classList.toggle('on', Boolean(d.showRadar));
}

function setStudioPrivacy(mode) {
  app.currentCard.data.phonePrivacy = mode;
  app.currentCard.data.privacyMask = mode === 'mask';
  markDirty(true);
  renderLayoutList();
  syncPhoneLabel();
  renderLivePreview();
}

function syncPhoneLabel() {
  const lbl = document.getElementById('f_phone_lbl');
  if (!lbl || !app.currentCard) return;
  const mode = getCardPhonePrivacy(app.currentCard.data);
  lbl.textContent = mode === 'wechat_only' ? '手机号（选填 · 当前不公开）' : mode === 'mask' ? '手机号（隐藏中间 4 位）' : '手机号（公开显示）';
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
  const findSoc = (pl) => (p.socials || []).find((s) => s.platform === pl)?.handle || '';
  if (document.getElementById('f_soc_dy')) document.getElementById('f_soc_dy').value = findSoc('抖音');
  if (document.getElementById('f_soc_xhs')) document.getElementById('f_soc_xhs').value = findSoc('小红书');
  if (document.getElementById('f_soc_sph')) document.getElementById('f_soc_sph').value = findSoc('视频号');
  syncPhoneLabel();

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
function setStudioSocial(platform, val) {
  const p = app.currentCard.data.profile;
  const list = Array.isArray(p.socials) ? p.socials.filter((s) => s.platform !== platform) : [];
  const clean = String(val || '').trim();
  if (clean) list.push({ platform, handle: clean });
  p.socials = list;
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
   One-Click Old Resume / Plain-Text Organizer (works in BOTH Studio & Wizard Step 3!)
   ========================================================================= */
function openOrganizerModal(target = 'studio') {
  app.orgTarget = target;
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
  const activeProfile = app.orgTarget === 'wizard' ? (app.wizard.draft?.profile || {}) : (app.currentCard?.data?.profile || {});
  const btn = document.getElementById('orgRunBtn');
  btn.disabled = true;
  btn.textContent = '正在诊断提炼...';
  try {
    const res = await api('/api/ai/organize', {
      method: 'POST',
      body: JSON.stringify({ text: txt, currentProfile: activeProfile }),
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
      <button class="btn btn-primary" style="width:100%; margin-top:10px;" type="button" onclick="applyOrganizedDraft()">第 2 步：一键填入名片</button>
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
  if (!d) return;
  const targetData = app.orgTarget === 'wizard' ? app.wizard.draft : app.currentCard?.data;
  if (!targetData) return;

  const p = targetData.profile;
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
    targetData.showKpi = true;
  }

  closeModal('orgModal');
  if (app.orgTarget === 'wizard') {
    const tpl = app.presets[app.wizard.selectedPresetId];
    if (d.name && tpl && app.wizard.mode !== 'switch') app.wizard.cardTitle = `${d.name} · ${tpl.label}`;
    renderWizardStep3();
    showToast('已提炼并填入下方资料，可看右侧实时预览');
  } else {
    markDirty(true);
    renderAllControls();
    renderLivePreview();
    showToast('已提炼并填入名片，点「保存发布」即同步至二维码');
  }
}

/* =========================================================================
   Upgraded 4-Mode Delivery Center (Direct WeChat QR + 3:4 Poster + Standalone HTML + Fullscreen QR + Print Stand)
   ========================================================================= */
function buildWechatPitchText() {
  const d = app.currentCard.data;
  const p = d.profile;
  const url = getShareUrl();
  const isJob = String(d.personaId || '').startsWith('job');
  const includeUrl = !app.sysInfo.staticMode && app.deliveryQrSource === 'url';

  if (isJob) {
    return includeUrl
      ? `您好，我是${p.name}（${p.role}），这是我的个人互动简历名片，里面有核心项目实绩，手机点开即可浏览，也可导出 A4 简历：\n${url}`
      : `您好，我是${p.name}（${p.role}），附上我的个人名片海报，上面有我的核心经历与联系方式${p.wechat ? `（微信号：${p.wechat}）` : ''}，欢迎随时交流！`;
  }
  const hasCoupon = d.toolType === 'coupon' && p.coupon?.title;
  return includeUrl
    ? `您好，我是${p.name}（${p.role} · ${p.org}）。这是我的电子名片，里面有我过往的代表${p.workTabName || '案例'}${hasCoupon ? `，还附带了「${p.coupon.title}」` : ''}，您手机点开随时查看：\n${url}`
    : `您好，我是${p.name}（${p.role} · ${p.org}）。附上我的个人名片海报${hasCoupon ? `（凭海报可享「${p.coupon.title}」）` : ''}，长按图片就能直接加我微信${p.wechat ? `（${p.wechat}）` : ''}，有需要随时联系！`;
}

function resolveDefaultQrSource() {
  if (app.sysInfo.staticMode) return 'wechat';
  const hasWx = Boolean(app.currentCard?.data?.profile?.wechatQrUrl);
  if (app.sysInfo.publicBaseUrl) return 'url';
  return hasWx ? 'wechat' : 'wechat';
}

function syncDeliveryQrUi() {
  const isStatic = Boolean(app.sysInfo.staticMode);
  const p = app.currentCard?.data?.profile || {};
  const hasWx = Boolean(p.wechatQrUrl);

  document.getElementById('qrSrcUrlBtn')?.classList.toggle('hidden', isStatic);
  document.getElementById('liveUrlSection')?.classList.toggle('hidden', isStatic);

  if (isStatic) app.deliveryQrSource = 'wechat';

  document.getElementById('qrSrcWechatBtn')?.classList.toggle('active', app.deliveryQrSource === 'wechat');
  document.getElementById('qrSrcUrlBtn')?.classList.toggle('active', app.deliveryQrSource === 'url');
  document.getElementById('deliveryWxNudge')?.classList.toggle('hidden', !(app.deliveryQrSource === 'wechat' && !hasWx));

  const sub = document.getElementById('deliverySubText');
  if (sub) {
    sub.textContent = app.deliveryQrSource === 'wechat'
      ? '直接印本人微信二维码：免域名、零费用、微信内长按识别永不失效'
      : '印在线名片网址码：后续修改内容与案例，印出去的二维码永不变';
  }
  const posterHint = document.getElementById('posterDescHint');
  if (posterHint) {
    posterHint.textContent = app.deliveryQrSource === 'wechat'
      ? '发私聊、客户群或朋友圈最体面，对方微信内长按海报直接加你微信（无需域名）'
      : '发私聊、客户群或朋友圈最体面，对方微信内长按识别即可打开你的互动名片页';
  }
  const printHint = document.getElementById('printDescHint');
  if (printHint) {
    printHint.textContent = app.deliveryQrSource === 'wechat'
      ? '适合印在纸质名片背面或摆在门店收银台，顾客微信扫码直接加好友，永不失效'
      : '适合印在纸质名片背面、摆在门店收银台桌牌，内容随时改、此码永不作废';
  }
  const pitchEl = document.getElementById('modalPitchBox');
  if (pitchEl && app.currentCard) pitchEl.textContent = buildWechatPitchText();
}

function setDeliveryQrSource(src) {
  app.deliveryQrSource = src;
  syncDeliveryQrUi();
  if (app.deliveryTab === 'poster') renderSharePosterCanvas();
  if (app.deliveryTab === 'face') renderWallpaper();
  if (app.deliveryTab === 'print') renderPrintStandCanvas();
}

async function handleDeliveryWechatUpload(e) {
  const f = e.target.files?.[0];
  e.target.value = '';
  if (!f || !app.currentCard) return;
  try {
    showToast('正在上传个人微信二维码...');
    const url = await uploadImageFile(f, 800);
    app.currentCard.data.profile.wechatQrUrl = url;
    app.deliveryQrSource = 'wechat';
    renderMediaThumbs();
    renderLivePreview();
    await saveCurrentCard(true);
    syncDeliveryQrUi();
    if (app.deliveryTab === 'poster') renderSharePosterCanvas();
    if (app.deliveryTab === 'face') renderWallpaper();
    if (app.deliveryTab === 'print') renderPrintStandCanvas();
    showToast('个人微信二维码已直接印上交付物料');
  } catch (err) {
    showToast(`上传失败：${err.message}`);
  }
}

async function openQrModal(initialTab = 'poster') {
  if (app.isDirty) {
    const ok = await saveCurrentCard(true);
    if (!ok) return;
  }
  const url = getShareUrl();
  const p = app.currentCard.data.profile;
  app.deliveryQrSource = resolveDefaultQrSource();

  document.getElementById('modalQrBox').innerHTML = window.MiniQR.toSVG(url, 168, '#171717', '#FFFFFF');
  document.getElementById('modalQrName').textContent = `${p.name} · ${p.role}`;
  document.getElementById('modalQrSub').textContent = p.org;
  document.getElementById('modalLiveUrl').textContent = url;
  document.getElementById('modalOpenLiveLink').href = `/c/${encodeURIComponent(app.currentCard.slug)}`;
  document.getElementById('modalLanTip').textContent = app.sysInfo.publicBaseUrl
    ? '已绑定公网正式域名：任何人用微信扫一扫或点开链接即可在手机上实时查看。'
    : '局域网真机测试模式：手机连同一个 Wi-Fi 可扫码看在线页；对外发陌生客户推荐切上方「本人微信码（免域名永不失效）」。';

  syncDeliveryQrUi();
  app.deliveryTab = initialTab;
  document.getElementById('qrModal').classList.add('open');
  switchDeliveryTab(initialTab);
}

function switchDeliveryTab(tab) {
  app.deliveryTab = tab;
  document.querySelectorAll('#deliveryTabs .m-pill').forEach((el) => el.classList.toggle('active', el.dataset.dtab === tab));
  ['poster', 'link', 'face', 'print'].forEach((k) => {
    document.getElementById(`dpanel-${k}`)?.classList.toggle('hidden', k !== tab);
  });
  if (tab === 'poster') renderSharePosterCanvas();
  if (tab === 'face') renderWallpaper();
  if (tab === 'print') renderPrintStandCanvas();
}

function copyLiveUrl() {
  copyText(getShareUrl(), '已复制名片公开链接');
}

function copyWechatPitch() {
  copyText(buildWechatPitchText(), '已复制微信转发开场白，去微信粘贴即可');
}

// Draws either user's real uploaded personal WeChat QR image OR fallback encoded QR cleanly into (x, y, sz)
function drawQrBlockOnCanvas(ctx, x, y, sz, fg = '#171717', bg = '#FFFFFF') {
  const p = app.currentCard?.data?.profile || {};
  const useWechatImg = app.deliveryQrSource === 'wechat' && Boolean(p.wechatQrUrl);
  if (useWechatImg) {
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, sz, sz);
    const qImg = new Image();
    qImg.crossOrigin = 'anonymous';
    qImg.onload = () => {
      const pad = Math.round(sz * 0.04);
      const box = sz - pad * 2;
      const scale = Math.min(box / qImg.width, box / qImg.height);
      const dw = qImg.width * scale;
      const dh = qImg.height * scale;
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, sz, sz);
      ctx.drawImage(qImg, x + (sz - dw) / 2, y + (sz - dh) / 2, dw, dh);
    };
    qImg.src = assetUrl(p.wechatQrUrl);
    return;
  }
  const fallbackPayload = app.deliveryQrSource === 'wechat'
    ? (p.wechat ? `WECHAT:${p.wechat}` : getShareUrl())
    : getShareUrl();
  window.MiniQR.drawCanvas(ctx, fallbackPayload, x, y, sz, fg, bg);
}

function wrapCanvasText(ctx, text, x, y, maxW, lineH, maxLines) {
  const chars = Array.from(String(text || ''));
  const noLineStart = /^[，。、；：！？,.;:!?）)】」》]/;
  let line = '';
  let row = 0;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const test = line + ch;
    if (ctx.measureText(test).width > maxW && line) {
      if (noLineStart.test(ch)) {
        line += ch;
        continue;
      }
      row++;
      if (row >= maxLines) {
        ctx.fillText(line.slice(0, -1) + '…', x, y + (row - 1) * lineH);
        return;
      }
      ctx.fillText(line, x, y + (row - 1) * lineH);
      line = ch;
    } else {
      line = test;
    }
  }
  if (line && row < maxLines) ctx.fillText(line, x, y + row * lineH);
}

function renderSharePosterCanvas() {
  const c = document.getElementById('posterCanvas');
  if (!c || !app.currentCard) return;
  const ctx = c.getContext('2d');
  const W = c.width, H = c.height;
  const d = app.currentCard.data;
  const sk = SKINS.find((s) => s.id === d.skin) || SKINS[0];
  const p = d.profile;
  const isWechatQr = app.deliveryQrSource === 'wechat';

  ctx.fillStyle = sk.bg;
  ctx.fillRect(0, 0, W, H);

  const m = 28;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(m, m, W - m * 2, H - m * 2, 24);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.08)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const bImg = new Image();
  bImg.crossOrigin = 'anonymous';
  bImg.onload = () => {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(m + 14, m + 14, W - (m + 14) * 2, 224, 16);
    ctx.clip();
    ctx.translate(m + 14, m + 14);
    drawFit(ctx, bImg, W - (m + 14) * 2, 224, 100, 0);
    ctx.restore();
    drawAvatarCircle();
  };
  bImg.src = assetUrl(p.bannerUrl || '/demo/office.jpg');

  function drawAvatarCircle() {
    const aImg = new Image();
    aImg.crossOrigin = 'anonymous';
    aImg.onload = () => {
      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(m + 78, m + 236, 50, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(m + 78, m + 236, 45, 0, Math.PI * 2);
      ctx.clip();
      ctx.translate(m + 33, m + 191);
      const isFemaleDemo = p.photoUrl === '/demo/female.jpg';
      if (isFemaleDemo) {
        const s = Math.max(90 / aImg.width, 90 / aImg.height) * 1.75;
        ctx.drawImage(aImg, -aImg.width * s * 0.36, -aImg.height * s * 0.08, aImg.width * s, aImg.height * s);
      } else {
        drawFit(ctx, aImg, 90, 90, 118, -10);
      }
      ctx.restore();
    };
    aImg.src = assetUrl(p.photoUrl || '/demo/female.jpg');
  }
  drawAvatarCircle();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#181715';
  ctx.font = '700 34px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText(p.name || '', m + 146, m + 276);

  ctx.fillStyle = '#5E5B55';
  ctx.font = '500 18px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText(`${p.role || ''} · ${p.org || ''}`.slice(0, 22), m + 146, m + 308);

  ctx.fillStyle = '#2B2A27';
  ctx.font = '400 19px "PingFang SC","Microsoft YaHei",sans-serif';
  wrapCanvasText(ctx, p.bio || '', m + 32, m + 362, W - (m + 32) * 2, 30, 3);

  const svcs = (p.services || []).slice(0, 3);
  svcs.forEach((s, i) => {
    const sy = m + 468 + i * 34;
    ctx.fillStyle = sk.accent;
    ctx.beginPath();
    ctx.arc(m + 40, sy - 6, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#33322E';
    ctx.font = '600 18px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillText(String(s.t || '').slice(0, 20), m + 54, sy);
  });

  const fy = H - m - 168;
  ctx.strokeStyle = 'rgba(0,0,0,0.08)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(m + 28, fy);
  ctx.lineTo(W - m - 28, fy);
  ctx.stroke();

  const qsz = 128;
  drawQrBlockOnCanvas(ctx, W - m - 32 - qsz, fy + 20, qsz, '#171717', '#FFFFFF');

  ctx.fillStyle = sk.accent;
  ctx.font = '700 20px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText(isWechatQr ? '长按识别 · 添加微信' : '长按识别二维码', m + 32, fy + 62);
  ctx.fillStyle = '#5E5B55';
  ctx.font = '500 16px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText(isWechatQr ? '随时沟通需求、看近期案例与报价' : '查看完整案例、作品与联系方式', m + 32, fy + 94);
  if (p.wechat) {
    ctx.fillStyle = '#8C887F';
    ctx.font = '500 15px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillText(`微信号：${p.wechat}`, m + 32, fy + 126);
  }
}

function renderPrintStandCanvas() {
  const c = document.getElementById('printCanvas');
  if (!c || !app.currentCard) return;
  const ctx = c.getContext('2d');
  const W = c.width, H = c.height;
  const d = app.currentCard.data;
  const sk = SKINS.find((s) => s.id === d.skin) || SKINS[0];
  const p = d.profile;
  const isWechatQr = app.deliveryQrSource === 'wechat';

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = sk.accent;
  ctx.fillRect(0, 0, W, 16);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#171717';
  ctx.font = '700 44px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText(p.name || '', W / 2, 114);

  ctx.fillStyle = '#5E5B55';
  ctx.font = '500 24px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText(`${p.role || ''}${p.org ? ` · ${p.org}` : ''}`.slice(0, 26), W / 2, 160);

  const qsz = 380;
  const qx = (W - qsz) / 2;
  const qy = 216;
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(qx - 24, qy - 24, qsz + 48, qsz + 48, 28);
  ctx.stroke();
  drawQrBlockOnCanvas(ctx, qx, qy, qsz, '#111111', '#FFFFFF');

  ctx.fillStyle = sk.accent;
  ctx.font = '700 28px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText(isWechatQr ? '微信扫一扫 · 直接加我微信' : '微信扫一扫 · 查看我的电子名片', W / 2, 694);

  ctx.fillStyle = '#666660';
  ctx.font = '500 21px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText(isWechatQr ? '免输号码 · 扫码即加好友沟通' : '作品案例 · 业务介绍 · 一键加微信', W / 2, 742);

  if (p.wechat) {
    ctx.fillStyle = '#8C887F';
    ctx.font = '500 20px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillText(`微信号：${p.wechat}`, W / 2, 816);
  }
}

function openPresentQrOverlay() {
  if (!app.currentCard) return;
  closeModal('qrModal');
  const p = app.currentCard.data.profile;
  const url = getShareUrl();
  const useWechatImg = app.deliveryQrSource === 'wechat' && Boolean(p.wechatQrUrl);
  document.getElementById('presentAvatar').src = assetUrl(p.photoUrl || '/demo/female.jpg');
  document.getElementById('presentName').textContent = p.name || '';
  document.getElementById('presentRole').textContent = `${p.role || ''}${p.org ? ` · ${p.org}` : ''}`;
  document.getElementById('presentQrBox').innerHTML = useWechatImg
    ? `<img src="${escA(assetUrl(p.wechatQrUrl))}" alt="个人微信二维码" style="width:224px;height:224px;object-fit:contain;display:block;" />`
    : window.MiniQR.toSVG(app.deliveryQrSource === 'wechat' && p.wechat ? `WECHAT:${p.wechat}` : url, 224, '#111111', '#FFFFFF');
  document.getElementById('presentHeadline').textContent = app.deliveryQrSource === 'wechat'
    ? '微信扫一扫 · 直接添加我的微信'
    : '微信扫一扫 · 查看我的名片与联系方式';
  document.getElementById('presentSub').textContent = p.wechat ? `微信号：${p.wechat}` : url;
  document.getElementById('presentQrOverlay').classList.add('open');
}

function closePresentQrOverlay() {
  document.getElementById('presentQrOverlay').classList.remove('open');
}

function downloadDeliveryCanvas(canvasId, suffix) {
  const c = document.getElementById(canvasId);
  if (!c) return;
  const a = document.createElement('a');
  a.href = c.toDataURL('image/png');
  a.download = `${app.currentCard?.data?.profile?.name || '个人'}-${suffix}.png`;
  a.click();
  showToast(`已保存 ${suffix} PNG`);
}

function renderWallpaper() {
  const c = document.getElementById('wpCanvas');
  if (!c || !app.currentCard) return;
  const ctx = c.getContext('2d');
  const W = c.width, H = c.height;
  const d = app.currentCard.data;
  const sk = SKINS.find((s) => s.id === d.skin) || SKINS[0];
  const p = d.profile;
  const isWechatQr = app.deliveryQrSource === 'wechat';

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
  img.src = assetUrl(p.photoUrl || '/demo/female.jpg');

  ctx.fillStyle = '#171717';
  ctx.font = '700 30px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText(p.name || '', W / 2, cy + 332);
  ctx.fillStyle = '#666660';
  ctx.font = '500 17px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText(`${p.role || ''} · ${p.org || ''}`.slice(0, 24), W / 2, cy + 366);

  const qsz = 204;
  drawQrBlockOnCanvas(ctx, (W - qsz) / 2, cy + 402, qsz, '#171717', '#FFFFFF');
  ctx.fillStyle = sk.accent;
  ctx.font = '600 16px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText(isWechatQr ? '微信扫一扫 · 直接添加我的微信' : '微信扫一扫 · 查看我的名片与联系方式', W / 2, cy + 642);
}

/* =========================================================================
   Single-File Offline Interactive HTML Card Export (Zero Server / Zero Domain)
   ========================================================================= */
function imageToInlineDataUrl(url, maxEdge = 900) {
  return new Promise((resolve) => {
    if (!url || String(url).startsWith('data:image/')) return resolve(url || '');
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(c.toDataURL('image/jpeg', 0.86));
      } catch {
        resolve(url);
      }
    };
    img.onerror = () => resolve(url);
    img.src = assetUrl(url);
  });
}

async function exportStandaloneHtml() {
  if (!app.currentCard) return;
  const btn = document.getElementById('exportHtmlBtn');
  if (btn) { btn.disabled = true; btn.textContent = '正在打包单文件离线名片...'; }
  try {
    const base = window.__ASSET_BASE__ ? `${window.__ASSET_BASE__}/shared` : '/shared';
    const [cardCss, qrJs, rendererJs] = await Promise.all([
      fetch(`${base}/card.css`).then((r) => r.text()),
      fetch(`${base}/qr.js`).then((r) => r.text()),
      fetch(`${base}/card-renderer.js`).then((r) => r.text()),
    ]);

    // Deep clone & enforce strict privacy sanitization before export
    const exportData = JSON.parse(JSON.stringify(app.currentCard.data));
    const p = exportData.profile || {};
    if (p.qaPrep) delete p.qaPrep;
    if (getCardPhonePrivacy(exportData) === 'wechat_only') p.phone = '';

    // Inline all photos into base64 so the single .html works offline anywhere!
    p.photoUrl = await imageToInlineDataUrl(p.photoUrl || '/demo/female.jpg', 900);
    p.bannerUrl = await imageToInlineDataUrl(p.bannerUrl || '/demo/office.jpg', 1000);
    if (p.wechatQrUrl) p.wechatQrUrl = await imageToInlineDataUrl(p.wechatQrUrl, 680);
    for (const w of (p.works || [])) {
      if (w.photo) w.photo = await imageToInlineDataUrl(w.photo, 900);
    }

    const safeJson = JSON.stringify(exportData).replace(/</g, '\\u003c');
    const safeCss = cardCss.replace(/<\/style/gi, '<\\/style');
    const safeJs = `${qrJs}\n;\n${rendererJs}`.replace(/<\/script/gi, '<\\/script');
    const title = `${p.name || '个人'}${p.role ? ` · ${p.role}` : ''} · 互动电子名片`;

    const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, viewport-fit=cover" />
<title>${esc(title)}</title>
<style>${safeCss}
html,body{margin:0;padding:0;width:100%;height:100%;background:#ECECE8;font-family:"PingFang SC","Microsoft YaHei",sans-serif;}
.pub-wrap{width:100%;height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;}
.pub-frame{width:100%;height:100%;position:relative;overflow:hidden;}
.pub-toast{position:fixed;left:50%;bottom:84px;transform:translate(-50%,8px);z-index:90;background:rgba(24,24,27,0.92);color:#fff;padding:8px 16px;border-radius:999px;font-size:12.5px;font-weight:600;opacity:0;pointer-events:none;transition:all 180ms ease;white-space:nowrap;}
.pub-toast.show{opacity:1;transform:translate(-50%,0);}
@media(min-width:520px){.pub-wrap{padding:18px 16px;}.pub-frame{width:400px;height:min(790px,calc(100dvh - 44px));border-radius:26px;box-shadow:0 22px 54px -16px rgba(0,0,0,0.22),0 0 0 1px rgba(0,0,0,0.06);}}
</style>
</head>
<body>
<div class="pub-wrap"><main class="pub-frame" id="cardMount"></main></div>
<div class="pub-toast" id="pubToast" role="status" aria-live="polite"></div>
<script>${safeJs}<\/script>
<script>
(function(){
  var data = ${safeJson};
  var toastEl = document.getElementById('pubToast'), timer = null;
  function showToast(m){ toastEl.textContent=m; toastEl.classList.add('show'); clearTimeout(timer); timer=setTimeout(function(){toastEl.classList.remove('show');},2400); }
  var share = data.profile && data.profile.wechat ? ('WECHAT:' + data.profile.wechat) : window.location.href;
  var r = window.CardRenderer.create(document.getElementById('cardMount'), { isPublic: true, shareUrl: share, onToast: showToast });
  r.setCard(data, { shareUrl: share });
})();
<\/script>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${p.name || '个人'}-互动电子名片.html`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    showToast('已导出单文件离线互动名片 .html（可直接双击或发好友打开）');
  } catch (err) {
    showToast(`导出失败：${err.message}`);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '导出单文件离线互动名片（.html）'; }
  }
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
  if (e.key === 'Escape') {
    if (document.getElementById('presentQrOverlay')?.classList.contains('open')) {
      closePresentQrOverlay();
      return;
    }
    if (app.wizard.open && app.wizard.mode !== 'onboarding') {
      closeIndustryWizard();
      return;
    }
  }
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
  if (app.wizard.open) return;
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
