const config = require('./config');

// Local zero-cost rule engine (runs seamlessly when LLM_API_KEY is not configured)
function localOrganizeDraft(text, currentProfile = {}) {
  const txt = String(text || '').trim();
  const issues = [];
  const cliches = ['性格开朗', '吃苦耐劳', '抗压能力强', '用心服务', '品质第一', '性价比高', '人很实在', '按时完成'];
  const foundCliches = cliches.filter((c) => txt.includes(c));
  if (foundCliches.length) {
    issues.push(`夹杂空话套话（${foundCliches.join('、')}）：客户或面试官扫一眼就会略过，已自动清理。`);
  }

  const metrics = [];
  const grab = (re, label) => {
    const m = txt.match(re);
    if (m) metrics.push({ v: m[1].trim(), l: label });
  };
  grab(/(\d+\s*年)/, '从业经验');
  grab(/月销\s*(\d+(?:\.\d+)?\s*万)/, '单店月销');
  grab(/ROI[^\d]*(\d+(?:\.\d+)?)/i, '稳定 ROI');
  grab(/库存\s*(\d+(?:\.\d+)?\s*万)/, '去化滞销');
  grab(/(\d+\s*多?套)/, '完工实景');
  grab(/(\d+\s*家)/, '实体门店');
  grab(/(\d+%)/, '老客复购');
  grab(/(\d+\s*盒起订)/, '定制起订');
  grab(/带过?\s*(\d+\s*个?新人)/, '团队带教');
  grab(/(\d+(?:\.\d+)?\s*万粉)/, '粉丝规模');
  grab(/(\d+(?:\.\d+)?\s*万播放)/, '爆款播放');
  grab(/(\d+\s*单)/, '成交单数');

  if (metrics.length >= 2) {
    issues.push(`真实数字（${metrics.slice(0, 4).map((x) => x.v).join(' / ')}）埋在长句里不显眼：已拎到最前面并自动配好指标名。`);
  } else {
    issues.push('缺少具体数字支撑：建议补上从业年限、服务人数或真实成果（系统严禁替你瞎编数字）。');
  }

  if (txt.includes('日常维护') || txt.includes('领导交代')) {
    issues.push('把核心成绩写成了“日常维护”流水账：已自动删去流水账句，保留真实结果。');
  } else {
    issues.push('大段口语未拆结构：已按「身份定位 → 核心成绩 → 联系方式」整理清晰。');
  }

  const nameM = txt.match(/(?:我叫|叫|我是)([\u4e00-\u9fa5]{2,3})(?=[，,。.\s])/);
  const phoneM = txt.match(/1[3-9]\d[\s-]?\d{4}[\s-]?\d{4}/);
  const wxM = txt.match(/微信[号：:\s]*([a-zA-Z0-9_-]{4,24})/);
  const cityM = txt.match(/(上海|北京|杭州|苏州|南京|宁波|深圳|广州|成都|武汉|义乌|济南|青岛|西安|重庆)/);
  const roleM = txt.match(/找([\u4e00-\u9fa5A-Za-z]{2,10})岗位/) || txt.match(/干([\u4e00-\u9fa5]{2,6})\d/) || txt.match(/做([\u4e00-\u9fa5]{2,8})的/);

  const cleanBio = txt
    .replace(/(?:我叫|叫)[\u4e00-\u9fa5]{2,3}[，,。\s]*/g, '')
    .replace(/负责[^，,。]*日常维护[^。]*[。]?/g, '')
    .replace(/按时完成[^，,。]*[，,。]?/g, '')
    .replace(/目前在找[^，,。]*[，,。]?/g, '')
    .replace(/电话[：:\s]*1[3-9]\d[\s-]?\d{4}[\s-]?\d{4}[，,。\s]*/g, '')
    .replace(/微信[号：:\s]*[a-zA-Z0-9_-]{4,24}[，,。\s]*/g, '')
    .replace(/(?:性格开朗|吃苦耐劳|抗压能力强|用心服务|品质第一|性价比高|人很实在|坚持)[、，,。\s]*/g, '')
    .replace(/[，,]{2,}/g, '，')
    .replace(/^[，,。\s]+/, '')
    .trim();

  const role = roleM
    ? roleM[1].replace(/装修设计/, '室内设计师').replace(/现熬鲜炖燕窝/, '实体店主理人')
    : (currentProfile.role || '业务负责人');

  return {
    mode: 'local',
    issues,
    extracted: {
      name: nameM ? nameM[1] : (currentProfile.name || ''),
      role,
      city: cityM ? cityM[1] : '',
      phone: phoneM ? phoneM[0].replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3') : (currentProfile.phone || ''),
      wechat: wxM ? wxM[1] : (currentProfile.wechat || ''),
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
  "issues": ["最多3条具体毛病，如删掉了哪些空话、把哪些真实数字提前了"],
  "extracted": {
    "name": "真实姓名，没提到则留空",
    "role": "简明职位或身份",
    "city": "城市名，没提到留空",
    "phone": "手机号，没提到留空",
    "wechat": "微信号，没提到留空",
    "bio": "40-75字平实克制中文介绍，禁止鸡汤排比、禁止假洋文、严禁编造原文未出现的任何数字",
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
    return { mode: 'llm', model: config.LLM_MODEL, issues: parsed.issues || [], extracted: parsed.extracted };
  } catch (err) {
    const fallback = localOrganizeDraft(text, currentProfile);
    fallback.fallbackReason = err.message;
    return fallback;
  }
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

module.exports = { organizeDraft, localTeleprompter, retouchPortrait };
