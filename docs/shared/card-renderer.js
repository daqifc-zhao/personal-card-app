/* Shared Interactive Card Renderer — powers both Studio preview & live /c/:slug */
(function (global) {
  function assetUrl(u) {
    if (!u) return '';
    if (global.__ASSET_BASE__ && typeof u === 'string' && u.startsWith('/demo/')) {
      return global.__ASSET_BASE__ + u;
    }
    return u;
  }

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }
  function escA(s) {
    return esc(s).replace(/`/g, '&#96;');
  }

  function defaultCopy(txt, onDone) {
    const fallback = () => {
      const t = document.createElement('textarea');
      t.value = txt;
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      try { document.execCommand('copy'); } catch {}
      t.remove();
      if (onDone) onDone();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => onDone && onDone()).catch(fallback);
    } else {
      fallback();
    }
  }

  function resolvePhonePrivacy(cardData) {
    if (cardData && cardData.phonePrivacy) return cardData.phonePrivacy;
    return cardData && cardData.privacyMask ? 'mask' : 'show';
  }

  function openPrintResume(profile, phonePrivacy = 'show') {
    const p = profile || {};
    const win = window.open('', '_blank', 'width=820,height=980');
    if (!win) return false;
    const metaParts = [p.role, p.org];
    if (phonePrivacy !== 'wechat_only' && p.phone) metaParts.push(`电话：${p.phone}`);
    if (p.wechat) metaParts.push(`微信：${p.wechat}`);
    win.document.write(`<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><title>${esc(p.name || '个人')} - 个人单页简历</title>
<style>
  body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;color:#181818;margin:0;padding:32px;background:#f5f5f3;}
  .page{max-width:740px;margin:0 auto;background:#fff;padding:36px 42px;box-shadow:0 4px 20px rgba(0,0,0,0.08);}
  h1{margin:0 0 6px;font-size:26px;}
  .meta{color:#555;font-size:13px;margin-bottom:14px;}
  h2{font-size:14px;border-bottom:1.5px solid #181818;padding-bottom:5px;margin:20px 0 10px;}
  .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:12px;}
  .kpi{background:#f7f7f5;padding:10px;border-radius:6px;}
  .kpi b{font-size:18px;display:block;}
  .kpi span{font-size:11px;color:#666;}
  p,li{font-size:13px;line-height:1.65;margin:4px 0;}
  ul{padding-left:18px;}
  .bar{text-align:center;margin-bottom:16px;}
  button{padding:8px 18px;background:#181818;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:13px;}
  @media print { body{background:#fff;padding:0;} .bar{display:none;} .page{box-shadow:none;padding:18px;} }
</style></head><body>
<div class="bar"><button onclick="window.print()">打印 / 另存为 A4 PDF</button></div>
<div class="page">
  <h1>${esc(p.name)}</h1>
  <div class="meta">${esc(metaParts.filter(Boolean).join(' ｜ '))}</div>
  <p>${esc(p.bio)}</p>
  ${(p.kpis && p.kpis.length) ? `<h2>核心实绩</h2><div class="kpis">${p.kpis.map((k) => `<div class="kpi"><b>${esc(k.v)}</b><span>${esc(k.l)}</span></div>`).join('')}</div>` : ''}
  ${(p.timeline && p.timeline.length) ? `<h2>主要经历</h2><ul>${p.timeline.map((t) => `<li><strong>${esc(t.y)}</strong>：${esc(t.txt)}</li>`).join('')}</ul>` : ''}
  ${(p.services && p.services.length) ? `<h2>核心擅长与业务</h2><ul>${p.services.map((s) => `<li><strong>${esc(s.t)}</strong>：${esc(s.d)}</li>`).join('')}</ul>` : ''}
  ${(p.works && p.works.length) ? `<h2>代表项目 / 作品</h2><ul>${p.works.map((w) => `<li><strong>${esc(w.title)}（${esc(w.meta)}）</strong>：${esc(w.desc)}</li>`).join('')}</ul>` : ''}
</div></body></html>`);
    win.document.close();
    return true;
  }

  function downloadVcfFile(profile, shareUrl, phonePrivacy = 'show') {
    const p = profile || {};
    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${p.name || ''}（${p.role || ''}）`,
      `N:${p.name || ''};;;;`,
      `TITLE:${p.role || ''}`,
      `ORG:${p.org || ''}`,
    ];
    if (phonePrivacy !== 'wechat_only' && p.phone) {
      lines.push(`TEL;TYPE=CELL:${String(p.phone).replace(/\s+/g, '')}`);
    }
    lines.push(
      `ADR;TYPE=WORK:;;${p.address || ''};;;;`,
      `NOTE:微信号:${p.wechat || ''}${p.vcardNote ? ` | ${p.vcardNote}` : ''}`,
      `URL:${shareUrl || window.location.href}`,
      'END:VCARD',
    );
    const vcf = lines.join('\r\n');
    const blob = new Blob(['\uFEFF' + vcf], { type: 'text/vcard;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${p.name || '个人'}-名片.vcf`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  function create(container, options = {}) {
    const isWeChat = /MicroMessenger/i.test(navigator.userAgent || '');
    const isMobileDevice = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');

    const ui = {
      step: 0,
      activeKpi: 0,
      activeRadar: 0,
      cardFlipped: false,
      phoneRevealed: false,
      calcQ1: 1,
      calcQ2: 0,
      couponClaimed: false,
      faqOpen: 0,
      slotIdx: 0,
      sampleItem: 0,
      sampleScale: 0,
    };

    let cardData = null;
    let meta = { shareUrl: options.shareUrl || window.location.href };

    container.innerHTML = `
      <div class="card-root skin-warm">
        <div class="card-stage"></div>
        <div class="bottom-dock">
          <button class="dock-sec" data-act="vcard" type="button">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
            保存到通讯录
          </button>
          <button class="dock-pri" data-act="wechat" type="button">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            加微信
          </button>
        </div>
        <div class="sheet-mask">
          <div class="sheet-body">
            <div class="sheet-head">
              <strong class="sheet-title" style="font-size:15.5px;"></strong>
              <button class="sheet-close" data-act="close-sheet" type="button" aria-label="关闭">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div class="sheet-content"></div>
          </div>
        </div>
      </div>
    `;

    const rootEl = container.querySelector('.card-root');
    const stageEl = container.querySelector('.card-stage');
    const dockEl = container.querySelector('.bottom-dock');
    const sheetMask = container.querySelector('.sheet-mask');
    const sheetTitle = container.querySelector('.sheet-title');
    const sheetContent = container.querySelector('.sheet-content');

    function emitToast(msg) {
      if (typeof options.onToast === 'function') options.onToast(msg);
    }

    function emitEvent(type) {
      if (typeof options.onEvent === 'function') options.onEvent(type);
    }

    function getActiveModules() {
      const mods = (cardData && Array.isArray(cardData.modules)) ? cardData.modules : [
        { id: 'intro', name: '简介', visible: true },
        { id: 'biz', name: '业务', visible: true },
        { id: 'work', name: '作品', visible: true },
        { id: 'contact', name: '联系', visible: true },
      ];
      return mods.filter((m) => m.visible);
    }

    function getTabLabel(m) {
      const p = cardData.profile || {};
      if (m.id === 'biz') return p.bizTabName || '业务';
      if (m.id === 'work') return p.workTabName || '作品';
      return m.name;
    }

    function getPhonePrivacy() {
      return resolvePhonePrivacy(cardData);
    }

    function getDisplayPhone() {
      const mode = getPhonePrivacy();
      const raw = cardData.profile?.phone || '';
      if (mode === 'wechat_only' || !raw) return '';
      if (mode !== 'mask' || ui.phoneRevealed) return raw;
      const d = raw.replace(/\s+/g, '');
      return d.length >= 7 ? `${d.slice(0, 3)} **** ${d.slice(-4)}` : '已隐藏';
    }

    function renderKpiBlock() {
      const kpis = cardData.profile?.kpis;
      if (!cardData.showKpi || !Array.isArray(kpis) || !kpis.length) return '';
      const idx = Math.min(ui.activeKpi, kpis.length - 1);
      const active = kpis[idx] || kpis[0];
      return `
        <div class="section-card">
          <div class="card-hd"><span>核心实绩</span><span class="card-hd-sub">点击数字看明细</span></div>
          <div class="kpi-grid">
            ${kpis.map((k, i) => `
              <button class="kpi-btn ${idx === i ? 'active' : ''}" data-act="kpi" data-idx="${i}" type="button">
                <div class="kpi-val">${esc(k.v)}</div>
                <div class="kpi-lbl">${esc(k.l)}</div>
              </button>
            `).join('')}
          </div>
          <div class="kpi-detail">${esc(active.d)}</div>
        </div>
      `;
    }

    function renderRadarBlock() {
      const items = cardData.profile?.radar;
      if (!cardData.showRadar || !Array.isArray(items) || items.length < 3) return '';
      const count = items.length;
      const idx = Math.min(ui.activeRadar, count - 1);
      const cx = 87, cy = 71, R = 42;
      const pt = (i, ratio) => {
        const ang = -Math.PI / 2 + (i * Math.PI * 2) / count;
        return [cx + Math.cos(ang) * R * ratio, cy + Math.sin(ang) * R * ratio];
      };
      const rings = [0.33, 0.66, 1].map((r) => {
        const pts = items.map((_, i) => pt(i, r).map((n) => n.toFixed(1)).join(',')).join(' ');
        return `<polygon points="${pts}" fill="none" stroke="rgba(0,0,0,0.09)" stroke-width="1"/>`;
      }).join('');
      const axes = items.map((_, i) => {
        const [x, y] = pt(i, 1);
        return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>`;
      }).join('');
      const dataPts = items.map((it, i) => pt(i, Math.min(1, Number(it.s || 4) / 5)).map((n) => n.toFixed(1)).join(',')).join(' ');
      const dots = items.map((it, i) => {
        const [x, y] = pt(i, Math.min(1, Number(it.s || 4) / 5));
        const isTopOrBot = i === 0 || (count === 6 && i === 3);
        const [lx, ly] = pt(i, isTopOrBot ? 1.24 : 1.18);
        const anchor = isTopOrBot ? 'middle' : (lx > cx ? 'start' : 'end');
        const dy = i === 0 ? -2 : (count === 6 && i === 3) ? 8 : 3;
        const isAct = i === idx;
        return `
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isAct ? 4.6 : 3}"
            fill="${isAct ? 'var(--c-accent)' : '#FFFFFF'}" stroke="var(--c-accent)" stroke-width="1.8"
            style="cursor:pointer;" data-act="radar" data-idx="${i}" />
          <text x="${lx.toFixed(1)}" y="${(ly + dy).toFixed(1)}" text-anchor="${anchor}"
            font-size="9.5" font-weight="${isAct ? '700' : '500'}"
            fill="${isAct ? 'var(--c-accent)' : 'var(--c-sub)'}"
            style="cursor:pointer;" data-act="radar" data-idx="${i}">${esc(it.k)}</text>
        `;
      }).join('');
      const cur = items[idx] || items[0];

      return `
        <div class="section-card">
          <div class="card-hd"><span>能力结构</span><span class="card-hd-sub">点维度看打分依据</span></div>
          <div class="radar-wrap">
            <svg class="radar-svg" viewBox="0 0 174 142" aria-label="能力结构雷达图">
              ${rings}${axes}
              <polygon points="${dataPts}" fill="rgba(var(--c-accent-rgb), 0.18)" stroke="var(--c-accent)" stroke-width="1.8"/>
              ${dots}
            </svg>
            <div class="radar-list">
              ${items.map((it, i) => `
                <button class="radar-row ${idx === i ? 'active' : ''}" data-act="radar" data-idx="${i}" type="button">
                  <span>${esc(it.k)}</span><span class="radar-score">${Number(it.s || 4).toFixed(1)}</span>
                </button>
              `).join('')}
            </div>
          </div>
          <div class="radar-basis"><strong>${esc(cur.k)}（${Number(cur.s || 4).toFixed(1)}/5）：</strong>${esc(cur.b)}</div>
        </div>
      `;
    }

    function renderQrFirstBox() {
      const p = cardData.profile || {};
      const hasRealQr = Boolean(p.wechatQrUrl);
      const qrThumb = hasRealQr
        ? `<img src="${escA(assetUrl(p.wechatQrUrl))}" alt="微信二维码" />`
        : (global.MiniQR ? global.MiniQR.toSVG(meta.shareUrl, 84, '#171717', '#FFFFFF') : '');
      const title = hasRealQr ? '微信二维码名片' : '扫码加微信沟通';
      const hint = hasRealQr
        ? (isWeChat ? '点开放大长按识别，直接加微信' : '微信扫一扫或点开大图添加')
        : (options.isPublic
          ? '不直接公开手机号，先加微信沟通'
          : '上传个人微信码后可长按直加');
      return `
        <div class="qr-first-card">
          <button class="qr-thumb-btn" data-act="wechat" type="button" aria-label="放大二维码">${qrThumb}</button>
          <div class="qr-first-info">
            <div class="qr-first-title">${esc(title)}</div>
            <div class="qr-first-wx">微信：${esc(p.wechat || '暂未填写')}</div>
            <div class="qr-first-hint">${esc(hint)}</div>
            <div class="qr-first-btns">
              <button class="qr-mini-pri" data-act="copy-wechat" type="button">复制微信号</button>
              <button class="qr-mini-sec" data-act="wechat" type="button">放大二维码</button>
            </div>
          </div>
        </div>
      `;
    }

    function renderContactRows(opts = {}) {
      const p = cardData.profile || {};
      const mode = getPhonePrivacy();
      const showPhone = mode !== 'wechat_only' && Boolean(p.phone);
      const cleanPhone = String(p.phone || '').replace(/\s+/g, '');
      const showWechatRow = opts.showWechatRow !== false;

      return `
        ${showWechatRow ? `
          <div class="contact-row">
            <div class="c-left">
              <div class="c-ico"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></div>
              <div style="min-width:0;"><div class="c-val">${esc(p.wechat || '未填写微信号')}</div><div class="c-lbl">微信 · 扫码或复制添加</div></div>
            </div>
            <button class="c-verb" data-act="wechat" type="button">亮微信码</button>
          </div>
        ` : ''}
        ${showPhone ? `
          <div class="contact-row">
            <div class="c-left">
              <div class="c-ico"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div>
              <div style="min-width:0;"><div class="c-val">${esc(getDisplayPhone())}</div><div class="c-lbl">手机</div></div>
            </div>
            ${mode === 'mask' && !ui.phoneRevealed
              ? `<button class="c-verb" data-act="reveal-phone" type="button">查看号码</button>`
              : (options.isPublic && isMobileDevice && cleanPhone
                ? `<a class="c-verb" href="tel:${escA(cleanPhone)}" data-act="call-phone">打电话</a>`
                : `<button class="c-verb" data-act="copy-phone" type="button">打电话</button>`)
            }
          </div>
        ` : ''}
        <div class="contact-row">
          <div class="c-left">
            <div class="c-ico"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
            <div style="min-width:0;"><div class="c-val">${esc(p.address)}</div><div class="c-lbl">地址</div></div>
          </div>
          <button class="c-verb" data-act="copy-addr" type="button">复制地址</button>
        </div>
      `;
    }

    function isJobCard() {
      return String(cardData?.personaId || '').startsWith('job') || cardData?.profile?.category === 'job';
    }

    function renderBiz() {
      const p = cardData.profile || {};
      const svcs = p.services || [];
      const tl = p.timeline || [];
      const tags = p.tags || [];
      const job = isJobCard();
      return `
        ${renderKpiBlock()}
        ${renderRadarBlock()}
        <div class="section-card">
          <div class="card-hd"><span>${job ? '核心擅长' : '主营业务'}</span><span class="card-hd-sub">${esc(p.city)}</span></div>
          ${svcs.map((s, i) => `
            <div class="svc-row">
              <div class="svc-num">0${i + 1}</div>
              <div><div class="svc-t">${esc(s.t)}</div><div class="svc-d">${esc(s.d)}</div></div>
            </div>
          `).join('')}
        </div>
        <div class="section-card">
          <div class="card-hd"><span>${job ? '工作履历' : '从业经历'}</span></div>
          <div class="timeline">
            ${tl.map((t) => `
              <div class="tl-item"><span class="tl-dot"></span><div class="tl-year">${esc(t.y)}</div><div class="tl-text">${esc(t.txt)}</div></div>
            `).join('')}
          </div>
          ${tags.length ? `<div class="tag-strip">${tags.map((t) => `<span class="plain-tag">${esc(t)}</span>`).join('')}</div>` : ''}
        </div>
      `;
    }

    function renderWorks() {
      const p = cardData.profile || {};
      const works = p.works || [];
      if (!works.length) return '';
      const lead = works[0];
      const rest = works.slice(1);
      return `
        <div style="display:flex; align-items:center; justify-content:space-between; margin:0 2px 10px;">
          <span style="font-size:14px; font-weight:700;">${esc(p.worksTitle || '代表作品')}</span>
          <span style="font-size:11.5px; color:var(--c-muted);">点击可看详情</span>
        </div>
        <button class="lead-work" data-act="work-detail" data-idx="0" type="button">
          <img src="${escA(assetUrl(lead.photo))}" alt="${escA(lead.title)}" />
          <div class="lead-work-body">
            <div class="work-title">${esc(lead.title)}</div>
            <div class="work-meta">${esc(lead.meta)}</div>
            <div class="work-desc">${esc(lead.desc)}</div>
          </div>
        </button>
        ${rest.length ? `
          <div class="work-grid">
            ${rest.map((w, idx) => `
              <button class="work-tile" data-act="work-detail" data-idx="${idx + 1}" type="button">
                <img src="${escA(assetUrl(w.photo))}" alt="${escA(w.title)}" />
                <div class="work-tile-body">
                  <div class="work-tile-t">${esc(w.title)}</div>
                  <div class="work-tile-m">${esc(w.meta)}</div>
                </div>
              </button>
            `).join('')}
          </div>
        ` : ''}
        ${p.review ? `
          <div class="review-card">
            <div class="review-txt">“${esc(p.review)}”</div>
            <div class="review-who">${esc(p.reviewBy)}</div>
          </div>
        ` : ''}
      `;
    }

    function renderOptionalTool() {
      const p = cardData.profile || {};
      const toolType = cardData.toolType || 'none';
      if (toolType === 'none') return '';

      if (toolType === 'calc' && p.calc) {
        const cfg = p.calc;
        const q1 = Math.min(ui.calcQ1, (cfg.q1 || []).length - 1);
        const q2 = Math.min(ui.calcQ2, (cfg.q2 || []).length - 1);
        const val = cfg.matrix?.[q1]?.[q2] || '联系沟通报价';
        const tip = cfg.tips?.[q2] || cfg.tips?.[0] || '';
        return `
          <div class="section-card">
            <div class="card-hd"><span>${esc(cfg.title)}</span><span class="card-hd-sub">仅供参考</span></div>
            <div class="seg-lbl">${esc(cfg.q1L)}</div>
            <div class="seg-row">${(cfg.q1 || []).map((o, i) => `<button class="seg-opt ${q1 === i ? 'active' : ''}" data-act="calc-q1" data-idx="${i}" type="button">${esc(o)}</button>`).join('')}</div>
            <div class="seg-lbl">${esc(cfg.q2L)}</div>
            <div class="seg-row">${(cfg.q2 || []).map((o, i) => `<button class="seg-opt ${q2 === i ? 'active' : ''}" data-act="calc-q2" data-idx="${i}" type="button">${esc(o)}</button>`).join('')}</div>
            <div class="calc-out"><div class="calc-num">${esc(val)}</div><div class="calc-tip">${esc(tip)}</div></div>
            <button class="tool-cta" data-act="tool-wechat" type="button">${esc(cfg.btn || '加微信进一步沟通')}</button>
          </div>
        `;
      }
      if (toolType === 'coupon' && p.coupon) {
        const c = p.coupon;
        return `
          <div class="coupon-box">
            <div style="font-size:14px; font-weight:700; margin-bottom:4px;">${esc(c.title)}</div>
            <div style="font-size:12px; color:var(--c-sub); line-height:1.5;">${esc(c.desc)}</div>
            <div class="coupon-foot">
              <div>
                <div style="font-size:12px; font-weight:700; color:var(--c-accent);">券码：${esc(c.code)}</div>
                <div style="font-size:11px; color:var(--c-muted);">${esc(c.note)}</div>
              </div>
              ${ui.couponClaimed
                ? `<span style="font-size:12px; font-weight:700; color:#15803D;">已领取</span>`
                : `<button class="coupon-claim-btn" data-act="claim-coupon" type="button">领取</button>`
              }
            </div>
          </div>
        `;
      }
      if (toolType === 'faq' && Array.isArray(p.faqs)) {
        return `
          <div class="section-card">
            <div class="card-hd"><span>常见问题</span></div>
            ${p.faqs.map((f, i) => `
              <div class="faq-row ${ui.faqOpen === i ? 'open' : ''}">
                <button class="faq-btn" data-act="faq" data-idx="${i}" type="button">
                  <span>${esc(f.q)}</span><span style="color:var(--c-muted);">${ui.faqOpen === i ? '−' : '+'}</span>
                </button>
                <div class="faq-ans">${esc(f.a)}</div>
              </div>
            `).join('')}
          </div>
        `;
      }
      if (toolType === 'booking' && p.booking) {
        const bk = p.booking;
        const idx = Math.min(ui.slotIdx, (bk.slots || []).length - 1);
        const sel = bk.slots[idx] || ['近期', '语音沟通'];
        return `
          <div class="section-card">
            <div class="card-hd"><span>${esc(bk.title)}</span></div>
            <div class="slot-grid">
              ${bk.slots.map((s, i) => `
                <button class="slot-item ${idx === i ? 'active' : ''}" data-act="slot" data-idx="${i}" type="button">
                  <div style="font-size:12.5px; font-weight:700;">${esc(s[0])}</div>
                  <div style="font-size:11px; color:var(--c-sub); margin-top:2px;">${esc(s[1])}</div>
                </button>
              `).join('')}
            </div>
            <button class="tool-cta" data-act="book-copy" type="button">预约 ${esc(sel[0])} ${esc(sel[1])}</button>
          </div>
        `;
      }
      if (toolType === 'sample' && p.sample) {
        const sp = p.sample;
        const iIdx = Math.min(ui.sampleItem, (sp.items || []).length - 1);
        const sIdx = Math.min(ui.sampleScale, (sp.scales || []).length - 1);
        return `
          <div class="section-card">
            <div class="card-hd"><span>${esc(sp.title)}</span></div>
            <div class="seg-lbl">选择项</div>
            <div class="seg-row">${sp.items.map((x, i) => `<button class="seg-opt ${iIdx === i ? 'active' : ''}" data-act="sample-item" data-idx="${i}" type="button">${esc(x)}</button>`).join('')}</div>
            <div class="seg-lbl">说明</div>
            <div class="seg-row">${sp.scales.map((x, i) => `<button class="seg-opt ${sIdx === i ? 'active' : ''}" data-act="sample-scale" data-idx="${i}" type="button">${esc(x)}</button>`).join('')}</div>
            <button class="tool-cta" data-act="sample-copy" type="button">复制消息发微信</button>
          </div>
        `;
      }
      return '';
    }

    function renderSocialStrip() {
      const socials = (cardData.profile?.socials || []).filter((s) => s && s.platform && s.handle);
      if (!socials.length) return '';
      return `
        <div class="social-strip">
          ${socials.map((s) => `
            <button class="social-pill" data-act="copy-social" data-platform="${escA(s.platform)}" data-handle="${escA(s.handle)}" type="button">
              <b>${esc(s.platform)}</b>
              <span>${esc(s.handle)}</span>
            </button>
          `).join('')}
        </div>
      `;
    }

    function renderContactPage() {
      const mode = getPhonePrivacy();
      return `
        <div class="section-card">
          <div class="card-hd">
            <span>联系与加微信</span>
            <span class="card-hd-sub">${mode === 'wechat_only' ? '隐私模式 · 优先扫码' : '随时联系'}</span>
          </div>
          ${renderQrFirstBox()}
          ${renderContactRows({ showWechatRow: false })}
          ${renderSocialStrip()}
          <button class="save-vcf-btn" data-act="vcard" type="button">保存到手机通讯录</button>
          ${isJobCard() ? `<button class="save-vcf-btn" style="margin-top:7px;" data-act="print-resume" type="button">查看 / 导出 A4 正式单页简历</button>` : ''}
        </div>
        ${renderOptionalTool()}
      `;
    }

    function openSheet(title, html) {
      sheetTitle.textContent = title;
      sheetContent.innerHTML = html;
      sheetMask.classList.add('open');
    }
    function closeSheet() {
      sheetMask.classList.remove('open');
    }

    function openWechatSheet() {
      emitEvent('wechat');
      const p = cardData.profile || {};
      const hasRealQr = Boolean(p.wechatQrUrl);
      const qrBlock = hasRealQr
        ? `<img class="wx-qr-img" src="${escA(assetUrl(p.wechatQrUrl))}" alt="个人微信二维码" />`
        : (global.MiniQR ? global.MiniQR.toSVG(meta.shareUrl, 148, '#171717', '#FFFFFF') : '');
      const hintText = hasRealQr
        ? (isWeChat ? '长按上方二维码识别添加微信' : '用微信扫一扫上方二维码添加好友')
        : (options.isPublic
          ? '复制下方微信号，打开微信右上角「+」粘贴搜索添加'
          : '提示：可在左侧「照片与修图」上传你的个人微信二维码，客户微信内长按即可直接加好友');

      openSheet('添加微信', `
        <div style="text-align:center;">
          <div style="display:inline-block; padding:10px; background:#fff; border:1px solid var(--c-border); border-radius:12px;">${qrBlock}</div>
          <div style="font-size:15px; font-weight:700; margin-top:10px;">微信号：${esc(p.wechat || '暂未填写')}</div>
          <div style="font-size:12px; color:var(--c-muted); margin:5px 0 14px; line-height:1.5;">${esc(hintText)}</div>
          <button class="tool-cta" data-act="copy-wechat-close" type="button">复制微信号</button>
        </div>
      `);
    }

    function openVcardSheet() {
      const p = cardData.profile || {};
      const mode = getPhonePrivacy();
      const showPhone = mode !== 'wechat_only' && Boolean(p.phone);
      openSheet('保存到手机通讯录', `
        <div style="background:var(--c-soft); border-radius:12px; padding:12px; margin-bottom:12px; font-size:12.5px; line-height:1.7;">
          <div style="font-weight:700; font-size:14px;">${esc(p.name)}</div>
          <div style="color:var(--c-sub);">${esc(p.role)} · ${esc(p.org)}</div>
          ${showPhone ? `<div>电话：${esc(getDisplayPhone())}</div>` : `<div style="color:var(--c-muted);">手机：暂不公开（请优先加微信）</div>`}
          <div>微信：${esc(p.wechat)}</div>
          <div>地址：${esc(p.address)}</div>
        </div>
        ${isWeChat ? `
          <div class="wx-tip-box">
            微信内置浏览器不支持直接导入 .vcf 文件。您可以点击右上角「···」选「在默认浏览器打开」再保存，或先点下方一键复制全部联系信息。
          </div>
          <button class="tool-cta" data-act="copy-all-contact" type="button">一键复制全部联系方式</button>
        ` : `
          <button class="tool-cta" data-act="download-vcf-close" type="button">保存为手机联系人（.vcf）</button>
        `}
      `);
    }

    function openWorkDetail(i) {
      const w = cardData.profile?.works?.[i];
      if (!w) return;
      openSheet(w.title, `
        <img src="${escA(assetUrl(w.photo))}" alt="${escA(w.title)}" style="width:100%; border-radius:12px; margin-bottom:12px; display:block;" />
        <div style="font-size:13px; font-weight:700; color:var(--c-accent); margin-bottom:6px;">${esc(w.meta)}</div>
        <p style="font-size:13px; line-height:1.65; color:var(--c-sub); margin:0 0 14px;">${esc(w.desc)}</p>
        <button class="tool-cta" data-act="wechat" type="button">加微信进一步沟通</button>
      `);
    }

    function bindSwipe(el, total) {
      if (!el || total <= 1) return;
      let sx = 0, sy = 0;
      el.addEventListener('touchstart', (e) => {
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      }, { passive: true });
      el.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0 && ui.step < total - 1) setStep(ui.step + 1);
          if (dx > 0 && ui.step > 0) setStep(ui.step - 1);
        }
      }, { passive: true });
    }

    function render() {
      if (!cardData) return;
      const p = cardData.profile || {};
      const skin = cardData.skin || 'warm';
      rootEl.className = `card-root skin-${skin}`;

      const active = getActiveModules();
      if (ui.step >= active.length) ui.step = 0;

      const rawPhotoUrl = p.photoUrl || '/demo/female.jpg';
      const photoUrl = assetUrl(rawPhotoUrl);
      const bannerUrl = assetUrl(p.bannerUrl || p.bannerImg || '/demo/office.jpg');
      const avatarCls = rawPhotoUrl === '/demo/female.jpg' ? 'avatar-closeup' : '';
      const fw = cardData.framework || 'slides';
      const coverMode = cardData.coverMode || 'banner';

      let onFullPhoto = false;

      if (fw === 'slides') {
        const cur = active[ui.step] || active[0];
        onFullPhoto = cur.id === 'intro' && coverMode === 'fullbleed';

        const tabsInner = `
          <div class="mobile-tabs ${onFullPhoto ? 'on-photo' : ''}">
            ${active.map((m, i) => `<button class="m-tab ${i === ui.step ? 'active' : ''}" data-act="step" data-idx="${i}" type="button">${esc(getTabLabel(m))}</button>`).join('')}
          </div>
        `;
        const tabsHTML = onFullPhoto ? tabsInner : `<div class="mobile-top-bar">${tabsInner}</div>`;

        if (cur.id === 'intro') {
          if (coverMode === 'fullbleed') {
            stageEl.innerHTML = `
              ${tabsHTML}
              <div class="cover-full" data-swipe="1">
                <img src="${escA(photoUrl)}" alt="${escA(p.name)}" />
                <div class="cover-full-top"></div><div class="cover-full-bot"></div>
                <div class="cover-full-body">
                  <h1 class="cover-full-name">${esc(p.name)}</h1>
                  <div class="cover-full-role">${esc(p.role)} · ${esc(p.org)}</div>
                  <p class="cover-full-bio">${esc(p.bio)}</p>
                  <div class="cover-full-meta">
                    <span>${esc(p.city)}</span>
                    ${active.length > 1 ? `<button class="cover-next-link" data-act="step" data-idx="1" type="button">查看${esc(getTabLabel(active[1]))} →</button>` : ''}
                  </div>
                </div>
              </div>
            `;
          } else if (coverMode === 'banner') {
            stageEl.innerHTML = `
              ${tabsHTML}
              <div class="page-scroll" data-swipe="1">
                <div class="banner-card">
                  <img class="banner-img" src="${escA(bannerUrl)}" alt="环境" />
                  <div class="banner-body">
                    <div class="banner-avatar"><img class="${avatarCls}" src="${escA(photoUrl)}" alt="${escA(p.name)}" /></div>
                    <h1 class="banner-name">${esc(p.name)}</h1>
                    <div class="banner-role">${esc(p.role)} · ${esc(p.org)}</div>
                    <p class="banner-bio">${esc(p.bio)}</p>
                  </div>
                </div>
                <div class="section-card">${renderContactRows()}</div>
              </div>
            `;
          } else {
            stageEl.innerHTML = `
              ${tabsHTML}
              <div class="framed-wrap" data-swipe="1">
                <div class="framed-mat"><img src="${escA(photoUrl)}" alt="${escA(p.name)}" /></div>
                <h1 class="framed-name">${esc(p.name)}</h1>
                <div class="framed-role">${esc(p.role)} · ${esc(p.org)}</div>
                <p class="framed-bio">${esc(p.bio)}</p>
              </div>
            `;
          }
        } else {
          const bodyHtml = cur.id === 'biz' ? renderBiz() : cur.id === 'work' ? renderWorks() : renderContactPage();
          stageEl.innerHTML = `${tabsHTML}<div class="page-scroll" data-swipe="1">${bodyHtml}</div>`;
        }
        bindSwipe(stageEl.querySelector('[data-swipe="1"]'), active.length);
      } else if (fw === 'bento') {
        stageEl.innerHTML = `
          <div class="mobile-top-bar" style="padding-bottom:2px;"></div>
          <div class="page-scroll">
            <div class="banner-card">
              <img class="banner-img" src="${escA(bannerUrl)}" alt="" />
              <div class="banner-body">
                <div class="banner-avatar"><img class="${avatarCls}" src="${escA(photoUrl)}" alt="${escA(p.name)}" /></div>
                <h1 class="banner-name">${esc(p.name)}</h1>
                <div class="banner-role">${esc(p.role)} · ${esc(p.org)}</div>
                <p class="banner-bio">${esc(p.bio)}</p>
              </div>
            </div>
            ${renderBiz()}
            ${renderWorks()}
            ${renderContactPage()}
          </div>
        `;
      } else {
        const qrSvg = global.MiniQR ? global.MiniQR.toSVG(meta.shareUrl, 110, '#171717', '#FFFFFF') : '';
        stageEl.innerHTML = `
          <div class="mobile-top-bar" style="padding-bottom:2px;"></div>
          <div class="page-scroll">
            <div class="flip-scene">
              <div class="flip-card ${ui.cardFlipped ? 'flipped' : ''}" data-act="flip">
                <div class="flip-face">
                  <div style="display:flex; gap:12px; align-items:center;">
                    <img src="${escA(photoUrl)}" alt="" style="width:62px; height:76px; border-radius:10px; object-fit:cover; object-position:center 16%; flex-shrink:0;" />
                    <div>
                      <div style="font-size:21px; font-weight:700;">${esc(p.name)}</div>
                      <div style="font-size:12px; color:var(--c-sub); margin-top:2px;">${esc(p.role)}</div>
                      <div style="font-size:11.5px; color:var(--c-muted); margin-top:2px;">${esc(p.org)}</div>
                    </div>
                  </div>
                  <div style="font-size:12px; color:var(--c-sub); line-height:1.5;">${esc(p.bio)}</div>
                  <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--c-muted); border-top:1px solid var(--c-border); padding-top:8px;">
                    <span>${esc(p.city)}</span><span style="color:var(--c-accent); font-weight:600;">点击翻面亮码 ↻</span>
                  </div>
                </div>
                <div class="flip-face flip-back">
                  <div style="padding:6px; background:#fff; border:1px solid var(--c-border); border-radius:10px;">${qrSvg}</div>
                  <div style="font-size:12px; font-weight:600; margin-top:8px;">微信扫一扫查看我的名片</div>
                </div>
              </div>
            </div>
            ${renderContactPage()}
            ${renderBiz()}
          </div>
        `;
      }

      dockEl.classList.toggle('on-photo', onFullPhoto);
      if (typeof options.onRender === 'function') {
        options.onRender({ onFullPhoto, step: ui.step, activeModules: active });
      }
    }

    function setStep(i) {
      const active = getActiveModules();
      if (i >= 0 && i < active.length) {
        ui.step = i;
        render();
      }
    }

    // Delegated click handler inside card-root
    rootEl.addEventListener('click', (e) => {
      if (e.target === sheetMask) {
        closeSheet();
        return;
      }
      const btn = e.target.closest('[data-act]');
      if (!btn || !cardData) return;
      const act = btn.dataset.act;
      const idx = Number(btn.dataset.idx);
      const p = cardData.profile || {};

      if (act === 'step') { setStep(idx); return; }
      if (act === 'kpi') { ui.activeKpi = idx; render(); return; }
      if (act === 'radar') { ui.activeRadar = idx; render(); return; }
      if (act === 'flip') { ui.cardFlipped = !ui.cardFlipped; render(); return; }
      if (act === 'reveal-phone') { ui.phoneRevealed = true; render(); return; }
      if (act === 'call-phone') { emitEvent('phone'); return; }
      if (act === 'copy-phone') {
        emitEvent('phone');
        defaultCopy(p.phone || '', () => emitToast('手机号已复制'));
        return;
      }
      if (act === 'copy-addr') {
        emitEvent('address');
        defaultCopy(p.address || '', () => emitToast('地址已复制'));
        return;
      }
      if (act === 'copy-social') {
        emitEvent('tool');
        const pl = btn.dataset.platform || '主页';
        const hd = btn.dataset.handle || '';
        defaultCopy(hd, () => emitToast(`${pl}号已复制：${hd}`));
        return;
      }
      if (act === 'wechat') { openWechatSheet(); return; }
      if (act === 'vcard') { openVcardSheet(); return; }
      if (act === 'close-sheet') { closeSheet(); return; }
      if (act === 'work-detail') { openWorkDetail(idx); return; }
      if (act === 'copy-wechat') {
        emitEvent('wechat');
        defaultCopy(p.wechat || '', () => emitToast('微信号已复制'));
        return;
      }
      if (act === 'copy-wechat-close') {
        defaultCopy(p.wechat || '', () => emitToast('微信号已复制'));
        closeSheet();
        return;
      }
      if (act === 'copy-all-contact') {
        emitEvent('vcard');
        const mode = getPhonePrivacy();
        const lines = [`${p.name}（${p.role}｜${p.org}）`];
        if (mode !== 'wechat_only' && p.phone) lines.push(`电话：${getDisplayPhone()}`);
        lines.push(`微信：${p.wechat}`, `地址：${p.address}`);
        defaultCopy(lines.join('\n'), () => emitToast('已复制全部联系方式'));
        closeSheet();
        return;
      }
      if (act === 'download-vcf-close') {
        emitEvent('vcard');
        downloadVcfFile(p, meta.shareUrl, getPhonePrivacy());
        emitToast('已导出通讯录文件 .vcf');
        closeSheet();
        return;
      }
      if (act === 'print-resume') {
        const ok = openPrintResume(p, getPhonePrivacy());
        if (!ok) emitToast('浏览器拦截了新窗口，请允许弹窗后重试');
        return;
      }
      if (act === 'calc-q1') { ui.calcQ1 = idx; render(); return; }
      if (act === 'calc-q2') { ui.calcQ2 = idx; render(); return; }
      if (act === 'tool-wechat') {
        emitEvent('tool');
        openWechatSheet();
        return;
      }
      if (act === 'claim-coupon') {
        emitEvent('tool');
        ui.couponClaimed = true;
        render();
        emitToast('体验券已领取');
        return;
      }
      if (act === 'faq') {
        ui.faqOpen = ui.faqOpen === idx ? -1 : idx;
        render();
        return;
      }
      if (act === 'slot') { ui.slotIdx = idx; render(); return; }
      if (act === 'book-copy') {
        emitEvent('tool');
        const sel = p.booking?.slots?.[ui.slotIdx] || ['近期', '沟通'];
        defaultCopy(`您好${p.name}，方便约${sel[0]}${sel[1]}聊一下吗？`, () => emitToast('已复制预约消息，可直接发微信'));
        return;
      }
      if (act === 'sample-item') { ui.sampleItem = idx; render(); return; }
      if (act === 'sample-scale') { ui.sampleScale = idx; render(); return; }
      if (act === 'sample-copy') {
        emitEvent('tool');
        const it = p.sample?.items?.[ui.sampleItem] || '';
        const sc = p.sample?.scales?.[ui.sampleScale] || '';
        defaultCopy(`您好${p.name}，想获取【${it}】（${sc}）。`, () => emitToast('已复制消息，可直接发微信'));
      }
    });

    return {
      setCard(nextData, nextMeta) {
        cardData = nextData;
        if (nextMeta) meta = { ...meta, ...nextMeta };
        render();
      },
      resetUi() {
        ui.step = 0;
        ui.activeKpi = 0;
        ui.activeRadar = 0;
        ui.couponClaimed = false;
        ui.phoneRevealed = false;
        ui.calcQ1 = 1;
        ui.calcQ2 = 0;
        ui.faqOpen = 0;
        ui.cardFlipped = false;
      },
      setStep,
      getStep: () => ui.step,
      openWechatSheet,
      openVcardSheet,
      downloadVcf: () => {
        if (!cardData) return;
        downloadVcfFile(cardData.profile, meta.shareUrl, getPhonePrivacy());
        emitToast('已导出通讯录文件 .vcf');
      },
      openPrintResume: () => {
        if (!cardData) return;
        const ok = openPrintResume(cardData.profile, getPhonePrivacy());
        if (!ok) emitToast('浏览器拦截了新窗口，请允许弹窗后重试');
      },
    };
  }

  global.CardRenderer = { create, downloadVcfFile, openPrintResume, assetUrl, esc, escA };
})(window);
