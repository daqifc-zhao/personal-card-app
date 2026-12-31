/* Tailored Step 2 Wizard Goals & Extra Selectable Services/Tags per Category & Industry */
const CATEGORY_GOALS = {
  store: [
    { id: 'traffic', label: '到店体验引流', sub: '联系页放核销体验券，吸引新客进店试穿/试吃/体验', toolType: 'coupon', showKpi: false, showRadar: false, coverMode: 'banner' },
    { id: 'booking', label: '老客留存与预约', sub: '联系页放时段预约，方便微信提前留货或约到店档期', toolType: 'booking', showKpi: false, showRadar: false, coverMode: 'banner' },
    { id: 'group', label: '接企业团购 / 批量单', sub: '开启 4 张实力数字卡 + 预算参考，适合商务采购对接', toolType: 'calc', showKpi: true, showRadar: false, coverMode: 'banner' },
  ],
  sales: [
    { id: 'trust', label: '先建信任，打消防备', sub: '用「常见问题解答」+ 实力数字卡先把顾虑讲透，不硬推销', toolType: 'faq', showKpi: true, showRadar: false, coverMode: 'banner' },
    { id: 'booking', label: '约面聊 / 试驾 / 看房 / 初诊', sub: '联系页放快捷预约时段，客户一键选时间发微信', toolType: 'booking', showKpi: true, showRadar: false, coverMode: 'banner' },
    { id: 'quote', label: '帮客户先算大致预算 / 报价', sub: '联系页放交互式粗算器，减少反复比价沟通成本', toolType: 'calc', showKpi: true, showRadar: false, coverMode: 'banner' },
  ],
  creative: [
    { id: 'quote', label: '作品集展示 + 报价参考', sub: '突出实景/客片画廊，联系页放透明报价区间', toolType: 'calc', showKpi: false, showRadar: false, coverMode: 'fullbleed' },
    { id: 'booking', label: '预约档期 / 免费诊断评估', sub: '联系页放预约时段，引导客户发户型/档期/试卷初聊', toolType: 'booking', showKpi: true, showRadar: false, coverMode: 'banner' },
    { id: 'faq', label: '口碑答疑，透明促单', sub: '用 3 个高频问答把收费与流程讲透，省去重复解释', toolType: 'faq', showKpi: true, showRadar: false, coverMode: 'banner' },
  ],
  b2b: [
    { id: 'sample', label: '引导采购拿样 / 领报价表', sub: '联系页放样品申领单，一键复制采购需求发微信', toolType: 'sample', showKpi: true, showRadar: false, coverMode: 'banner' },
    { id: 'quote', label: '展示工厂产能与出厂参考价', sub: '放阶梯单价粗算 + 产能数字卡，证明源头直供', toolType: 'calc', showKpi: true, showRadar: false, coverMode: 'banner' },
    { id: 'visit', label: '约视频看厂 / 需求评估', sub: '联系页放预约沟通时段，支持视频验厂或方案深聊', toolType: 'booking', showKpi: true, showRadar: false, coverMode: 'banner' },
  ],
  job: [
    { id: 'full_hr', label: '正式求职投递（完整战绩 + 能力雷达 + A4 简历）', sub: '给 HR 和业务主管看，点击数字展开明细，支持导出 A4 PDF', toolType: 'booking', showKpi: true, showRadar: true, coverMode: 'banner' },
    { id: 'referral', label: '人脉交流 / 轻量内推', sub: '保留 4 张战绩卡，关闭雷达和多余工具，干净克制不张扬', toolType: 'none', showKpi: true, showRadar: false, coverMode: 'banner' },
    { id: 'salary', label: '作品集 + 薪资到岗速览', sub: '适合社招跳槽，一屏看清项目实绩、期望城市与薪资区间', toolType: 'calc', showKpi: true, showRadar: true, coverMode: 'banner' },
  ],
  general: [
    { id: 'clean', label: '纯粹展示身份与加微信（极简）', sub: '只保留介绍、业务、作品与微信二维码，零多余组件', toolType: 'none', showKpi: false, showRadar: false, coverMode: 'banner' },
    { id: 'booking', label: '方便客户预约沟通时间', sub: '联系页放预约时段卡片，对方选好时间一键发微信', toolType: 'booking', showKpi: false, showRadar: false, coverMode: 'banner' },
    { id: 'faq', label: '提前答清最常被问的 3 件事', sub: '把合作方式、周期和收费原则放进问答，省时高效', toolType: 'faq', showKpi: false, showRadar: false, coverMode: 'banner' },
  ],
};

// Extra realistic services users can tick in Step 2 (merged with each preset's default 3 services)
const EXTRA_SERVICES = {
  retail_apparel: [
    { t: '15 天无忧调换尺码', d: '吊牌完好可到店或同城免费换码换款，买得放心。' },
    { t: '企业团购与员工福利配单', d: '支持 20 套起按预算配礼盒，开具正规发票。' },
  ],
  store: [
    { t: '节令礼盒企业 Logo 定制', d: '支持定制烫金贺卡与公司腰封，适合商务送礼。' },
    { t: '同城冷链 / 闪送准时兜底', d: '按开场前 45 分钟送达排炉，重要场合不掉链子。' },
  ],
  beauty: [
    { t: '居家护肤品成分免费把关', d: '帮看现有护肤品配伍是否冲突，少踩智商税。' },
    { t: '婚礼 / 重要活动前急救提亮', d: '提前 2 周定制温和舒缓提亮方案，上妆更服帖。' },
  ],
  fitness: [
    { t: '产后核心与骨盆温和恢复', d: '从呼吸与核心稳定起步，安全改善腰腹松弛与腰酸。' },
    { t: '日常微信饮食点评与打卡', d: '不用水煮餐，按外卖和食堂给出好执行的微调建议。' },
  ],
  auto_sales: [
    { t: '家用充电桩安装流程协助', d: '从物业盖章到国家电网报装全程指引，提车省心。' },
    { t: '出险理赔与年检保养管家', d: '提车后依然一人对接，用车小事微信随时问。' },
  ],
  real_estate: [
    { t: '学籍占用与抵押查封前置核查', d: '签定金前把产权与潜在风险书面查清，资金走监管。' },
    { t: '免费出具旧房真实挂牌定价建议', d: '对比同小区近期真实成交价，帮卖方加速出手。' },
  ],
  insurance: [
    { t: '父母高龄 / 三高专项医疗搭配', d: '筛选健康告知宽松的防癌医疗与惠民保组合方案。' },
    { t: '年度保单复检与续保提醒', d: '家庭结构变化时同步调整保额，不再买完没人管。' },
  ],
  lawyer: [
    { t: '诉前财产保全与查封冻结', d: '优先锁住对方账户资产，提高实际执行回款率。' },
    { t: '合伙协议与股权退出防坑设计', d: '提前写清分红、退出与竞业条款，避免兄弟反目。' },
  ],
  advisor: [
    { t: '新公司架构设计与主体搭建', d: '起步阶段规划好个独/小规模/一般纳税人组合结构。' },
    { t: '金税四期异常指标自查整改', d: '提前发现进销不符与税负偏离，主动合规消险。' },
  ],
  designer: [
    { t: '全屋主材与定制柜陪选把关', d: '核对板材环保、五金与灯光色温，防止翻车超支。' },
    { t: '老房局部厨卫翻新改造', d: '不搬家也能高效率解决漏水、收纳和采光痛点。' },
  ],
  photographer: [
    { t: '企业宣传片与短视频口播拍摄', d: '配套无线收音与提词布光，半天拍出一个月更新素材。' },
    { t: '现场云相册 15 分钟直播出图', d: '适合沙龙、开业与发布会，来宾扫码实时领图转发。' },
  ],
  education: [
    { t: '寒暑假集中查漏补缺冲刺营', d: '利用假期 10–15 天打通语法与高频核心词断层。' },
    { t: '中高考志愿填报与选科一对一', d: '结合位次与专业就业趋势制定稳妥冲稳保方案。' },
  ],
  factory: [
    { t: '免费盒型结构优化降本建议', d: '在保证质感的前提下优化刀版与排纸，单套可省 10–15%。' },
    { t: '急单夜班加急排产通道', d: '赶节日节点或大促补货可走加急线，进度每日视频同步。' },
  ],
  wholesale: [
    { t: '免费提供无水印图文与空镜素材', d: '拿货或代发直接配齐详情页与实拍视频，快速上架。' },
    { t: '大促爆单专属锁库存保障', d: '开播或开团前提前锁定现货池，避免超卖延迟罚款。' },
  ],
  tech_service: [
    { t: '老旧系统性能提速与二次改造', d: '无需推倒重来，定位卡顿瓶颈并低成本升级体验。' },
    { t: '企业内部飞书 / 微信机器人自动化', d: '自动汇总日报、提醒待办并打通多维表格数据。' },
  ],
  job: [
    { t: '小红书 / 视频号矩阵冷启动', d: '跑通单号模型后批量复制到多账号放大精准获客。' },
    { t: '跨部门与达人商务投放协同', d: '控好千次曝光与线索成本，兼顾品牌调性与真实转化。' },
  ],
  job_tech: [
    { t: '自动化测试与 CI/CD 稳定性建设', d: '补齐核心链路单测与灰度回滚机制，降低线上故障率。' },
    { t: '技术方案评审与新人 Code Review', d: '沉淀清晰工程规范与脚手架，提升团队整体交付质量。' },
  ],
  job_sales: [
    { t: '新店筹建开业 30 天爬坡带教', d: '涵盖招聘培训、陈列动线与本地开业爆破引流方案。' },
    { t: '大客户招投标与长期回款管理', d: '具备独立推进复杂商务谈判与合同回款闭环能力。' },
  ],
  minimal_blank: [
    { t: '1 对 1 深度诊断与方案定制', d: '先了解具体情况再出可执行建议，不套固定模板。' },
    { t: '长期顾问陪跑与持续跟进', d: '不只交付一次文档，按月跟进落地效果随时微调。' },
  ],
};

// Extra realistic tags users can tick in Step 2
const EXTRA_TAGS = {
  store: ['支持微信提前留货', '同城可闪送', '明码标价不推销', '支持开具发票'],
  sales: ['不电话骚扰', '方案先书面发清', '老客转介口碑好', '透明收费无隐形费'],
  creative: ['先看真实案例', '沟通直接高效', '按节点透明交付', '支持开具正规发票'],
  b2b: ['支持先寄样确认', '随时视频看实景', '支持对公与专票', '售后破损包兜底'],
  job: ['可随时安排面试', '能快速上手交付', '熟悉 AI 工具提效', '附带作品与数据复盘'],
  general: ['沟通直接省心', '支持线上线下交流', '注重长期口碑', '欢迎微信先聊'],
};

const PRIVACY_MODES = [
  { id: 'wechat_only', name: '不公开手机号，优先亮二维码', sub: '推荐 · 客户页与源码均隐藏手机号，仅展示微信码/微信号', badge: '隐私推荐' },
  { id: 'mask', name: '隐藏手机号中间 4 位', sub: '展示 138 **** 8899，对方点击「查看号码」后可见' },
  { id: 'show', name: '直接公开手机号', sub: '适合业务热线或急单行业，支持手机端一键拨打' },
];

module.exports = { CATEGORY_GOALS, EXTRA_SERVICES, EXTRA_TAGS, PRIVACY_MODES };
