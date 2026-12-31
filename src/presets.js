const storeSales = require('./presets/store-sales');
const creativeB2bJob = require('./presets/creative-b2b-job');
const wizardGuides = require('./presets/wizard-guides');

const CATEGORIES = [
  { id: 'store', name: '实体门店 / 本地生活', desc: '服装零售、餐饮烘焙、美业护肤、健身私教' },
  { id: 'sales', name: '销售 / 顾问 / 高客单', desc: '汽车销售、房产置业、保险规划、律师、财税顾问' },
  { id: 'creative', name: '设计 / 拍摄 / 教培', desc: '室内设计、商业跟拍摄影、学科提分与升学规划' },
  { id: 'b2b', name: '工厂 / 批发 / 企业服务', desc: '包装源头厂、现货批发贴牌、软件与 AI 提效开发' },
  { id: 'job', name: '求职交互简历', desc: '运营市场、技术研发设计、销售门店管理（含战绩卡+雷达+A4简历）' },
  { id: 'general', name: '其他行业 · 极简起步', desc: '不在列表中？用干净骨架 3 分钟自由填写' },
];

const PRESETS = {
  retail_apparel: storeSales.retail_apparel,
  store: storeSales.store,
  beauty: storeSales.beauty,
  fitness: storeSales.fitness,

  auto_sales: storeSales.auto_sales,
  real_estate: storeSales.real_estate,
  insurance: storeSales.insurance,
  lawyer: storeSales.lawyer,
  advisor: storeSales.advisor,

  designer: creativeB2bJob.designer,
  photographer: creativeB2bJob.photographer,
  education: creativeB2bJob.education,

  factory: creativeB2bJob.factory,
  wholesale: creativeB2bJob.wholesale,
  tech_service: creativeB2bJob.tech_service,

  job: creativeB2bJob.job,
  job_tech: creativeB2bJob.job_tech,
  job_sales: creativeB2bJob.job_sales,

  minimal_blank: creativeB2bJob.minimal_blank,
};

function buildDefaultCardData(presetId = 'minimal_blank') {
  const p = PRESETS[presetId] || PRESETS.minimal_blank;
  return {
    personaId: p.id,
    skin: p.defaultSkin || 'warm',
    coverMode: p.defaultCoverMode || 'banner',
    framework: p.defaultFramework || 'slides',
    toolType: p.defaultTool || 'none',
    showKpi: Boolean(p.defaultShowKpi),
    showRadar: Boolean(p.defaultShowRadar),
    // Privacy-first default: prioritize WeChat QR and hide phone number on public card
    phonePrivacy: 'wechat_only',
    privacyMask: false,
    modules: [
      { id: 'intro', name: '简介', visible: true },
      { id: 'biz', name: '业务', visible: true },
      { id: 'work', name: '作品', visible: true },
      { id: 'contact', name: '联系', visible: true },
    ],
    profile: JSON.parse(JSON.stringify(p)),
  };
}

module.exports = { CATEGORIES, PRESETS, WIZARD_GUIDES: wizardGuides, buildDefaultCardData };
