const config = require('./config');
const { CATEGORIES, PRESETS, buildDefaultCardData } = require('./presets');

// Known demo persona names/handles that MUST NEVER leak into a newly generated user card
const DEMO_NAMES = [
  '林晓雯', '晓雯', '张艳丽', '张店长', '许静怡', '陆嘉豪', '嘉豪',
  '高志远', '志远', '吴明轩', '明轩', '方书瑶', '书瑶', '沈明远', '沈律师',
  '王磊', '陈敏', '程子昂', '子昂', '苏明慧', '苏老师', '周建军',
  '郑启明', '许知远', '知远', '周雨桐', '雨桐', '陈子默', '子默', '赵凯文', '凯文', '林知夏',
];

const EXTRA_INDUSTRY_HINTS = {
  retail_apparel: ['女装', '男装', '童装', '内衣', '服装', '穿搭', '实体店', '衣服', '鞋', '包', '居家服', '导购', '店长'],
  store: ['烘焙', '面包', '蛋糕', '甜品', '咖啡', '奶茶', '餐饮', '饭店', '火锅', '烧烤', '茶饮', '茶歇', '伴手礼', '燕窝', '食品'],
  beauty: ['美业', '美容', '皮肤管理', '护肤', '美甲', '美睫', '纹绣', '医美', 'spa', '养生', '理疗', '头疗'],
  fitness: ['健身', '私教', '教练', '瑜伽', '普拉提', '减脂', '康复', '体态', '搏击', '游泳'],
  auto_sales: ['汽车', '卖车', '4s', '新能源', '二手车', '试驾', '车商', '购车', '比亚迪', '特斯拉', '宝马', '奔驰', '奥迪'],
  real_estate: ['房产', '买房', '卖房', '租房', '中介', '置业', '经纪人', '学区房', '二手房', '新房', '楼盘', '写字楼'],
  insurance: ['保险', '重疾', '医疗险', '意外险', '年金', '保单', '理赔', '家庭保障', '核保'],
  lawyer: ['律师', '法律', '法顾', '律所', '合同纠纷', '欠款', '仲裁', '离婚', '诉讼', '维权'],
  advisor: ['财税', '会计', '代账', '税务', '审计', '财务', '工商', '注册公司', '记账', '企服'],
  designer: ['室内设计', '装修', '家装', '全案', '软装', '工长', '旧房翻新', '精装房', '户型', '设计师'],
  photographer: ['摄影', '跟拍', '婚礼', '婚庆', '旅拍', '航拍', '写真', '形象照', '摄像', '拍视频', '影楼'],
  education: ['老师', '教培', '辅导', '补习', '提分', '升学', '志愿', '英语', '数学', '雅思', '托福', '留学', '考研', '钢琴', '美术'],
  factory: ['包装', '礼盒', '印刷', '源头工厂', '加工厂', '厂长', '制造厂', '打样', '纸箱', '彩盒', '五金厂'],
  wholesale: ['批发', '供货', '供应链', '货源', '一件代发', '贴牌', 'oem', '团购', '选品', '云仓', '代理'],
  tech_service: ['小程序', '软件开发', '建站', '网站开发', '外包', 'ai工作流', '自动化', '系统开发', '数字化', '技术合伙人'],
  job: ['求职', '找工作', '简历', '面试', '跳槽', '应聘', '运营', '新媒体', '短视频', '小红书', '内容策划', '市场'],
  job_tech: ['前端', '后端', '程序员', '全栈', '研发', 'java', 'python', 'react', 'vue', '产品经理', 'ui设计', '测试工程师'],
  job_sales: ['销售经理', '区域经理', '门店督导', '大客户', '渠道bd', '销售主管', '带团队', '门店管理'],
};

const CITY_REGEX = /(北京|上海|广州|深圳|杭州|南京|苏州|成都|武汉|重庆|西安|天津|济南|青岛|宁波|无锡|常州|合肥|郑州|长沙|福州|厦门|昆明|沈阳|大连|哈尔滨|长春|石家庄|太原|南昌|南宁|海口|贵阳|义乌|济宁|佛山|东莞|珠海|温州|嘉兴|绍兴|金华|徐州|烟台|威海|临沂|潍坊)/;

function detectIndustryPreset(text, preferredPresetId) {
  if (preferredPresetId && PRESETS[preferredPresetId]) return preferredPresetId;
  const lower = String(text || '').toLowerCase();
  const isJobIntent = /(找工作|求职|应聘|投简历|找.*岗|面试|跳槽|在职看机会|期望城市|离职)/.test(lower);

  let bestId = null;
  let bestScore = 0;

  for (const preset of Object.values(PRESETS)) {
    if (preset.id === 'minimal_blank') continue;
    let score = 0;
    const kws = Array.from(new Set([...(preset.keywords || []), ...(EXTRA_INDUSTRY_HINTS[preset.id] || [])]));
    for (const kw of kws) {
      const k = String(kw).toLowerCase();
      if (!k) continue;
      if (lower.includes(k)) {
        score += k.length >= 3 ? 4 : 2.5;
      }
    }
    if (isJobIntent && preset.category === 'job') score += 5;
    if (!isJobIntent && preset.category === 'job') score -= 2;

    if (score > bestScore) {
      bestScore = score;
      bestId = preset.id;
    }
  }

  if (bestScore < 2.5) {
    return isJobIntent ? 'job' : 'minimal_blank';
  }
  return bestId;
}

// Local zero-cost rule engine (runs seamlessly when LLM_API_KEY is not configured)
function localOrganizeDraft(text, currentProfile = {}) {
  const txt = String(text || '').trim();
  const issues = [];
  const cliches = ['性格开朗', '吃苦耐劳', '抗压能力强', '用心服务', '品质第一', '性价比高', '人很实在', '按时完成', '认真负责', '诚实守信'];
  const foundCliches = cliches.filter((c) => txt.includes(c));
  if (foundCliches.length) {
    issues.push(`已自动清理空话套话（${foundCliches.join('、')}）`);
  }

  const metrics = [];
  const seenVals = new Set();
  const grab = (re, label) => {
    const m = txt.match(re);
    if (m && m[1]) {
      const v = m[1].trim();
      if (!seenVals.has(v)) {
        seenVals.add(v);
        metrics.push({ v, l: label });
      }
    }
  };
  grab(/(\d+\s*年)/, '从业经验');
  grab(/月销\s*(\d+(?:\.\d+)?\s*万)/, '单店月销');
  grab(/ROI[^\d]*(\d+(?:\.\d+)?)/i, '稳定 ROI');
  grab(/库存\s*(\d+(?:\.\d+)?\s*万)/, '去化滞销');
  grab(/(\d+\s*多?套)/, '交付实景');
  grab(/(\d+\s*家(?:店|门店|直营店|企业)?)/, '服务规模');
  grab(/(\d+\s*多?(?:位|个)?客户)/, '服务客户');
  grab(/(\d+\s*台)/, '累计交付');
  grab(/(\d+%)/, '核心转化/复购');
  grab(/(\d+\s*(?:盒|套|件)起订)/, '起订门槛');
  grab(/带过?\s*(\d+\s*个?(?:人|新人))/, '团队带教');
  grab(/(\d+(?:\.\d+)?\s*万粉)/, '粉丝规模');
  grab(/(\d+(?:\.\d+)?\s*万播放)/, '爆款播放');
  grab(/(\d+\s*单)/, '成交单数');
  grab(/(\d+\s*场)/, '拍摄场次');
  grab(/(\d+\s*分)/, '提分/评分');

  if (metrics.length >= 2) {
    issues.push(`提取出 ${metrics.length} 组真实数字（${metrics.slice(0, 4).map((x) => x.v).join(' / ')}）`);
  }

  if (txt.includes('日常维护') || txt.includes('领导交代')) {
    issues.push('删去了“日常维护”流水账句，保留核心结果');
  }

  const nameM =
    txt.match(/(?:我叫|叫|我是|本人|姓名[：:\s]*)([\u4e00-\u9fa5]{2,4})(?=[，,。.\s、]|$)/) ||
    txt.match(/^([\u4e00-\u9fa5]{2,3})(?=[，,\s])/) ||
    txt.match(/([\u4e00-\u9fa5]{2,3})(?:先生|女士|老师|律师|厂长|店长|经理)/);
  const phoneM = txt.match(/1[3-9]\d[\s-]?\d{4}[\s-]?\d{4}/);
  const wxM = txt.match(/(?:微信号|微信|vx|wx)[：:\s为是]*([a-zA-Z0-9_.-]{4,28})/i);
  const dyM = txt.match(/(?:抖音号|抖音)[：:\s为是]*([^\s，,。；;]{2,24})/);
  const xhsM = txt.match(/(?:小红书号|小红书)[：:\s为是]*([^\s，,。；;]{2,24})/);
  const sphM = txt.match(/(?:视频号)[：:\s为是]*([^\s，,。；;]{2,24})/);
  const socials = [];
  if (dyM) socials.push({ platform: '抖音', handle: dyM[1].trim() });
  if (xhsM) socials.push({ platform: '小红书', handle: xhsM[1].trim() });
  if (sphM) socials.push({ platform: '视频号', handle: sphM[1].trim() });

  const cityM = txt.match(CITY_REGEX);
  const yearsM = txt.match(/(\d+\s*年)/);
  const orgM = txt.match(/(?:开了?|创办了?|属于|公司[：:\s]*|门店[：:\s]*)([\u4e00-\u9fa5A-Za-z0-9]{2,14}(?:工作室|门店|店铺|烘焙|律所|事务所|包装厂|工厂|科技|公司|馆|中心|店))/);
  const cleanOrg = orgM && !/(?:做了|干了|\d+年)/.test(orgM[1]) ? orgM[1] : '';
  const roleM =
    txt.match(/找([\u4e00-\u9fa5A-Za-z]{2,10})岗/) ||
    txt.match(/(?:是一名|是个|担任|职位[：:\s]*|职业[：:\s]*)([\u4e00-\u9fa5A-Za-z/]{2,12})(?=[，,。.\s]|$)/) ||
    txt.match(/(?:主做|专注|干|做)([\u4e00-\u9fa5A-Za-z]{2,10})(?:\d+年|的|[，,。.\s])/);

  const cleanBio = txt
    .replace(/(?:我叫|叫|本人|姓名[：:\s]*)[\u4e00-\u9fa5]{2,4}[，,。\s]*/g, '')
    .replace(/负责[^，,。]*日常维护[^。]*[。]?/g, '')
    .replace(/按时完成[^，,。]*[，,。]?/g, '')
    .replace(/目前在找[^，,。]*[，,。]?/g, '')
    .replace(/(?:电话|手机)[号：:\s]*1[3-9]\d[\s-]?\d{4}[\s-]?\d{4}[，,。\s]*/g, '')
    .replace(/(?:微信号|微信|vx|wx)[：:\s为是]*[a-zA-Z0-9_.-]{4,28}[，,。\s]*/gi, '')
    .replace(/(?:抖音号|抖音|小红书号|小红书|视频号)[：:\s为是]*[^\s，,。；;]{2,24}[，,。\s]*/g, '')
    .replace(/(?:性格开朗|吃苦耐劳|抗压能力强|用心服务|品质第一|性价比高|人很实在|认真负责|诚实守信|坚持)[、，,。\s]*/g, '')
    .replace(/[，,]{2,}/g, '，')
    .replace(/^[，,。\s]+/, '')
    .replace(/[，,\s]+$/, '')
    .trim();

  // Filter out common false-positive names (e.g. "我是做" -> "做")
  let extractedName = '';
  if (nameM && nameM[1]) {
    const cand = nameM[1].trim();
    const nonName = /^(做|干|在|一名|一个|专业|资深|独立|实体|本地|主要|专注|负责|目前|来自|准备|想要)/.test(cand);
    if (!nonName && cand.length >= 2 && cand.length <= 4) extractedName = cand;
  }

  let extractedRole = '';
  if (roleM && roleM[1]) {
    extractedRole = roleM[1]
      .replace(/装修设计/, '室内设计师')
      .replace(/现熬鲜炖燕窝/, '实体店主理人')
      .replace(/卖车|新能源车/, '汽车销售顾问')
      .replace(/买房|卖房/, '房产置业顾问')
      .trim();
  }

  return {
    mode: 'local',
    issues,
    extracted: {
      name: extractedName || (currentProfile.name || ''),
      role: extractedRole || (currentProfile.role || ''),
      org: cleanOrg,
      city: cityM ? cityM[1] : '',
      years: yearsM ? yearsM[1].replace(/\s+/g, '') : '',
      phone: phoneM ? phoneM[0].replace(/[\s-]+/g, '').replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3') : (currentProfile.phone || ''),
      wechat: wxM ? wxM[1] : (currentProfile.wechat || ''),
      socials,
      bio: cleanBio || (currentProfile.bio || ''),
      metrics: metrics.slice(0, 4),
    },
  };
}

async function organizeDraft(text, currentProfile = {}) {
  if (!config.LLM_API_KEY) {
    return localOrganizeDraft(text, currentProfile);
  }
  const sys = `你是一名克制、务实的中文个人名片整理助手。请根据用户粘贴的旧简历或口语大白话，输出严格 JSON（禁止 Markdown 包裹）：
{
  "presetId": "从以下选最贴合的一个：retail_apparel, store, beauty, fitness, auto_sales, real_estate, insurance, lawyer, advisor, designer, photographer, education, factory, wholesale, tech_service, job, job_tech, job_sales, minimal_blank",
  "issues": ["最多3条简短提炼说明，如删掉了哪些空话、提取了哪些真实数字"],
  "extracted": {
    "name": "真实姓名，没提到则留空字符串",
    "role": "简明职位或身份，没提到留空",
    "org": "公司或门店名，没提到留空",
    "city": "城市名，没提到留空",
    "years": "从业年限如8年，没提到留空",
    "phone": "手机号，没提到留空",
    "wechat": "微信号，没提到留空",
    "bio": "35-75字平实克制中文介绍，禁止鸡汤排比、禁止假洋文、严禁编造原文未出现的任何数字",
    "metrics": [{"v":"原文真实数字如120万","l":"4-6字中文指标名"}]
  }
}`;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 16000);
    const resp = await fetch(`${config.LLM_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.LLM_API_KEY}`,
      },
      body: JSON.stringify({
        model: config.LLM_MODEL,
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: sys },
          { role: 'user', content: String(text || '').slice(0, 3000) },
        ],
      }),
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    if (!resp.ok) throw new Error(`LLM HTTP ${resp.status}`);
    const data = await resp.json();
    const content = data?.choices?.[0]?.message?.content || '';
    const parsed = JSON.parse(content.replace(/^```json\s*|\s*```$/g, '').trim());
    if (!parsed.extracted) throw new Error('Invalid JSON shape');
    return {
      mode: 'llm',
      model: config.LLM_MODEL,
      presetId: parsed.presetId,
      issues: parsed.issues || [],
      extracted: parsed.extracted,
    };
  } catch (err) {
    const fallback = localOrganizeDraft(text, currentProfile);
    fallback.fallbackReason = err.message;
    return fallback;
  }
}

function hasDemoPersonaText(str) {
  const s = String(str || '');
  return DEMO_NAMES.some((n) => s.includes(n));
}

// One-Sentence Instant Card Generator: auto-matches 19 industries + STRICTLY strips all demo persona leaks!
async function generateCardFromPrompt(text, opts = {}) {
  const cleanInput = String(text || '').trim();
  const orgRes = await organizeDraft(cleanInput, {});
  const ext = orgRes.extracted || {};

  const presetId =
    (opts.preferredPresetId && PRESETS[opts.preferredPresetId]) ? opts.preferredPresetId :
    (orgRes.presetId && PRESETS[orgRes.presetId]) ? orgRes.presetId :
    detectIndustryPreset(cleanInput);

  const preset = PRESETS[presetId] || PRESETS.minimal_blank;
  const cardData = buildDefaultCardData(preset.id);
  const p = cardData.profile;

  // 1. Privacy-first & zero-leak identity fields (NEVER leave demo persona's name/wechat/phone/address!)
  cardData.phonePrivacy = 'wechat_only';
  cardData.privacyMask = false;

  const finalName = ext.name || opts.fallbackName || '你的姓名';
  const finalRole = ext.role || preset.role;
  const finalCity = ext.city || '';
  const finalYears = ext.years || '';

  p.name = finalName;
  p.role = finalRole;
  p.org = ext.org || (finalCity ? `${finalCity}${finalYears ? ` · ${finalYears}经验` : ''}` : (finalYears ? `从业 ${finalYears}` : preset.label.split(' / ')[0]));
  p.city = finalCity
    ? (finalYears ? `${finalCity} · 从业 ${finalYears}` : `${finalCity} · 欢迎交流`)
    : (finalYears ? `从业 ${finalYears} · 欢迎交流` : '可线上线下沟通');
  p.bio = ext.bio || preset.bio;

  // Strictly replace demo contacts so a hurried user NEVER publishes someone else's WeChat or phone
  p.wechat = ext.wechat || '';
  p.phone = ext.phone || '';
  p.address = finalCity ? `${finalCity}（具体位置加微信发您）` : '常驻城市（加微信发定位）';
  p.vcardNote = [finalCity, finalRole, finalName !== '你的姓名' ? finalName : ''].filter(Boolean).join(' ');

  // 2. Strip any demo persona names/handles from tags and reviews
  p.tags = (p.tags || []).filter((t) => !hasDemoPersonaText(t) && !/小红书：/.test(t));
  if (!p.tags.length) p.tags = ['沟通直接透明', '欢迎先加微信交流'];
  if (hasDemoPersonaText(p.review) || hasDemoPersonaText(p.reviewBy)) {
    p.review = '';
    p.reviewBy = '';
  }

  // 3. Merge custom booster metrics + extracted real numbers (never show fake demo stats)
  const customMetrics = Array.isArray(opts.customMetrics)
    ? opts.customMetrics.filter((m) => m && m.v && m.l).map((m) => ({ v: String(m.v).trim(), l: String(m.l).trim() }))
    : [];
  const mergedMetrics = [...customMetrics];
  for (const m of (ext.metrics || [])) {
    if (!mergedMetrics.some((x) => x.v === m.v)) mergedMetrics.push(m);
  }
  if (mergedMetrics.length >= 1) {
    p.kpis = mergedMetrics.slice(0, 4).map((m) => ({
      v: m.v,
      l: m.l,
      d: `来自本人真实介绍：${p.bio}`,
    }));
    cardData.showKpi = true;
  } else {
    cardData.showKpi = false;
  }

  // 3b. Merge social handles (extracted + user booster inputs)
  const boosterSocials = Array.isArray(opts.socials)
    ? opts.socials.filter((s) => s && s.platform && String(s.handle || '').trim())
    : [];
  const socialMap = new Map();
  for (const s of [...(ext.socials || []), ...boosterSocials]) {
    socialMap.set(s.platform, String(s.handle).trim());
  }
  p.socials = Array.from(socialMap.entries()).map(([platform, handle]) => ({ platform, handle }));

  // 3c. Optional welcome gift / coupon booster
  if (opts.gift && String(opts.gift.title || '').trim()) {
    cardData.toolType = 'coupon';
    p.coupon = {
      title: String(opts.gift.title).trim(),
      desc: String(opts.gift.desc || '微信联系或到店出示此名片页面即可核销').trim(),
      code: String(opts.gift.code || 'VIP-2026').trim(),
      note: '凭此电子名片页面使用',
    };
  }

  // 3d. Optional custom work titles supplied with uploaded photos
  if (Array.isArray(opts.workTitles) && opts.workTitles.length) {
    opts.workTitles.forEach((wt, idx) => {
      if (p.works[idx] && String(wt || '').trim()) {
        p.works[idx].title = String(wt).trim();
        p.works[idx].meta = '本人实拍展示';
      }
    });
  }

  // 4. Default to safe 'banner' cover when no custom portrait was uploaded so wrong-gender full-bleed portrait isn't jarring
  if (opts.hasCustomPortrait) {
    cardData.coverMode = preset.defaultCoverMode || 'banner';
  } else {
    cardData.coverMode = 'banner';
    const nameStr = finalName === '你的姓名' ? '' : finalName;
    if (/(姐|女士|小姐|敏|雯|丽|怡|瑶|慧|桐|燕|芳|娜|琳|静|婷|雪|梅|霞|萍|兰|莉|颖|薇|茜|菲|欣|蕾)$/.test(nameStr) || /(女装|内衣|美业|美容|护肤|烘焙|女士|姐|小姐)/.test(cleanInput)) {
      p.photoUrl = '/demo/female.jpg';
    } else if (/(刚|强|伟|涛|浩|磊|明|军|杰|峰|哲|凯|远|宇|博|阳|龙|虎|鹏|辉|建|国|华|生|亮|超|鑫|先生|哥)$/.test(nameStr) || /(厂长|程序员|律师|卖车|二手车|先生|哥)/.test(cleanInput)) {
      p.photoUrl = '/demo/male.jpg';
    }
  }

  const cat = CATEGORIES.find((c) => c.id === preset.category);
  const missingTips = [];
  if (!ext.name) missingTips.push('姓名');
  if (!ext.wechat) missingTips.push('微信号');

  return {
    engine: orgRes.mode,
    model: orgRes.model || null,
    cardData,
    matchedPreset: {
      id: preset.id,
      label: preset.label,
      categoryId: preset.category,
      categoryName: cat ? cat.name : '通用场景',
    },
    issues: orgRes.issues || [],
    missingTips,
  };
}

function localTeleprompter(profile = {}) {
  const name = profile.name || '我';
  const role = profile.role || '业务负责人';
  const org = profile.org || '';
  const bio = profile.bio || '';
  const s1 = profile.services?.[0]?.t || '';
  const s2 = profile.services?.[1]?.t || '';
  const w0 = profile.works?.[0];
  const workTab = profile.workTabName || '作品';
  const nums = (profile.kpis || []).map((k) => `${k.v} ${k.l}`);

  const oneMin = `您好，我是${name}，目前在做${role}${org ? `（${org}）` : ''}。\n\n我主要聚焦在${s1}${s2 ? `和${s2}` : ''}这块。${bio}${w0 ? `\n\n您可以顺手点一下「${workTab}」那一页，比如最近刚完成的「${w0.title}」（${w0.meta}），${w0.desc}` : ''}\n\n今天先加个微信留着，您随时有相关需要直接发消息我就行，名片底部点一下也能直接存进通讯录。`;
  const thirtySec = `您好，我是${name}，做${role}。${bio}${w0 ? ` 您手机上可以直接看我的代表${workTab}「${w0.title}」（${w0.meta}），有需要随时微信找我。` : ''}`;
  return {
    mode: 'local',
    keyNumbers: nums,
    oneMin,
    thirtySec,
    qaPrep: profile.qaPrep || [],
  };
}

async function retouchPortrait({ imageDataUrl, skinRetouch, hairStyle, bgStyle }) {
  if (!config.IMAGE_RETOUCH_ENDPOINT) {
    return {
      ok: true,
      mode: 'unconfigured',
      message: '尚未在 .env 配置 IMAGE_RETOUCH_ENDPOINT，当前先使用免费前端基础修图（换底/调色/柔光）。填入云端图像编辑接口后将自动启用像素级祛痘坑与发型适配。',
    };
  }
  const resp = await fetch(config.IMAGE_RETOUCH_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(config.IMAGE_RETOUCH_API_KEY ? { Authorization: `Bearer ${config.IMAGE_RETOUCH_API_KEY}` } : {}),
    },
    body: JSON.stringify({ imageDataUrl, skinRetouch, hairStyle, bgStyle }),
  });
  if (!resp.ok) throw new Error(`图像精修接口返回 ${resp.status}`);
  const out = await resp.json();
  return { ok: true, mode: 'remote', ...out };
}

// Incremental refinement: user says 1 more sentence to tweak their existing card without starting over!
async function refineCardWithPrompt(currentCardData, instruction) {
  const data = JSON.parse(JSON.stringify(currentCardData || buildDefaultCardData('minimal_blank')));
  const p = data.profile || {};
  const txt = String(instruction || '').trim();
  const changes = [];

  // Skin switch commands
  if (/暖砂|暖棕|棕褐|复古/.test(txt)) { data.skin = 'sand'; changes.push('配色切为「温润暖砂」'); }
  else if (/纯白|商务蓝|蓝色|极简/.test(txt)) { data.skin = 'pure'; changes.push('配色切为「极简纯白」'); }
  else if (/青灰|青石|冷色调/.test(txt)) { data.skin = 'mist'; changes.push('配色切为「淡雅青灰」'); }
  else if (/米纸|墨绿|暖白/.test(txt)) { data.skin = 'warm'; changes.push('配色切为「暖白米纸」'); }

  // Cover mode commands
  if (/全幅|大片/.test(txt)) { data.coverMode = 'fullbleed'; changes.push('封面切为「全幅人像」'); }
  else if (/装裱|留白/.test(txt)) { data.coverMode = 'framed'; changes.push('封面切为「留白装裱」'); }
  else if (/场景.*头像|不要大脸|小头像/.test(txt)) { data.coverMode = 'banner'; changes.push('封面切为「场景+头像」'); }

  // Privacy commands
  if (/公开手机|显示手机|公开号码/.test(txt)) { data.phonePrivacy = 'show'; data.privacyMask = false; changes.push('手机号设为公开'); }
  else if (/隐藏中间|打码/.test(txt)) { data.phonePrivacy = 'mask'; data.privacyMask = true; changes.push('手机号隐藏中间 4 位'); }
  else if (/隐藏手机|不公开手机|只亮二维码|只留微信/.test(txt)) { data.phonePrivacy = 'wechat_only'; data.privacyMask = false; changes.push('手机号隐藏，优先亮微信码'); }

  // Tool commands
  const giftM = txt.match(/(?:体验券|见面礼|优惠券|免费送|送)[改换成为：:\s]*([^，,。；;]{3,28})/);
  if (giftM && giftM[1]) {
    data.toolType = 'coupon';
    p.coupon = {
      title: giftM[1].trim(),
      desc: '通过此电子名片联系微信或到店出示即可使用',
      code: p.coupon?.code || 'VIP-2026',
      note: '凭此名片页面核销',
    };
    changes.push(`体验券已更新为「${p.coupon.title}」`);
  } else if (/不要工具|关掉工具|关闭工具/.test(txt)) {
    data.toolType = 'none';
    changes.push('已关闭联系页小工具');
  } else if (/报价|预算/.test(txt)) {
    data.toolType = 'calc';
    changes.push('联系页切为「预算 / 报价参考」');
  } else if (/预约/.test(txt)) {
    data.toolType = 'booking';
    changes.push('联系页切为「预约沟通时间」');
  } else if (/问答|常见问题/.test(txt)) {
    data.toolType = 'faq';
    changes.push('联系页切为「常见问题解答」');
  }

  // Extract new personal details, socials, and numbers
  const orgRes = await organizeDraft(txt, {});
  const ext = orgRes.extracted || {};

  if (ext.name) { p.name = ext.name; changes.push(`姓名更新为「${ext.name}」`); }
  if (ext.wechat) { p.wechat = ext.wechat; changes.push(`微信号更新为「${ext.wechat}」`); }
  if (ext.phone) { p.phone = ext.phone; changes.push('已更新备用手机号'); }
  if (ext.city) { p.city = `${ext.city} · 欢迎交流`; p.address = `${ext.city}（具体位置加微信发您）`; changes.push(`城市更新为「${ext.city}」`); }
  if (ext.org) { p.org = ext.org; changes.push(`公司/门店更新为「${ext.org}」`); }

  if (Array.isArray(ext.socials) && ext.socials.length) {
    const map = new Map((p.socials || []).map((s) => [s.platform, s.handle]));
    ext.socials.forEach((s) => { map.set(s.platform, s.handle); changes.push(`已添加${s.platform}：${s.handle}`); });
    p.socials = Array.from(map.entries()).map(([platform, handle]) => ({ platform, handle }));
  }

  if (Array.isArray(ext.metrics) && ext.metrics.length) {
    const existing = Array.isArray(p.kpis) && data.showKpi ? [...p.kpis] : [];
    for (const m of ext.metrics) {
      if (!existing.some((x) => x.v === m.v)) existing.unshift({ v: m.v, l: m.l, d: `来自补充说明：${txt}` });
    }
    p.kpis = existing.slice(0, 4);
    data.showKpi = true;
    changes.push(`新增 ${ext.metrics.length} 组战绩数字`);
  }

  // If user wrote a descriptive sentence that wasn't purely a command, append cleanly to bio
  if (!changes.length && ext.bio) {
    p.bio = p.bio ? `${p.bio.replace(/[。.]$/, '')}；${ext.bio}` : ext.bio;
    changes.push('已将补充内容融入一句话介绍');
  }

  return { cardData: data, changes };
}

module.exports = { organizeDraft, generateCardFromPrompt, refineCardWithPrompt, localTeleprompter, retouchPortrait };
