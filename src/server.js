const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const config = require('./config');
const db = require('./db');
const auth = require('./auth');
const ai = require('./ai');
const { CATEGORIES, PRESETS, WIZARD_GUIDES } = require('./presets');

const MIME_MAP = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 8 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(Object.assign(new Error('请求体超过限制（最大 8MB）'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(Object.assign(new Error('无效的 JSON 请求格式'), { statusCode: 400 }));
      }
    });
    req.on('error', reject);
  });
}

function getAuthUser(req) {
  const token = auth.extractTokenFromReq(req);
  const payload = auth.verifyToken(token);
  if (!payload?.uid) return null;
  return db.findUserById(payload.uid);
}

function getClientIp(req) {
  return String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
}

function sanitizePublicCard(card) {
  const data = JSON.parse(JSON.stringify(card.data));
  // Strip private owner-only teleprompter Q&A from public response
  if (data.profile && data.profile.qaPrep) delete data.profile.qaPrep;
  // Strip phone number completely when privacy mode is wechat_only so it cannot be scraped from HTML/JSON
  const phonePrivacy = data.phonePrivacy || (data.privacyMask ? 'mask' : 'show');
  if (phonePrivacy === 'wechat_only' && data.profile) {
    data.profile.phone = '';
  }
  return {
    id: card.id,
    slug: card.slug,
    title: card.title,
    data,
    updatedAt: card.updatedAt,
  };
}

function saveDataUrlUpload(dataUrl) {
  const m = String(dataUrl || '').match(/^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!m) throw Object.assign(new Error('仅支持 JPG / PNG / WebP 图片上传'), { statusCode: 400 });
  const mime = m[1];
  const buf = Buffer.from(m[2], 'base64');
  if (buf.length > 6 * 1024 * 1024) throw Object.assign(new Error('单张图片不能超过 6MB'), { statusCode: 413 });

  // Verify magic bytes
  const isJpg = buf[0] === 0xff && buf[1] === 0xd8;
  const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  const isWebp = buf.slice(0, 4).toString('ascii') === 'RIFF' && buf.slice(8, 12).toString('ascii') === 'WEBP';
  if (!isJpg && !isPng && !isWebp) {
    throw Object.assign(new Error('图片文件格式校验失败'), { statusCode: 400 });
  }
  const ext = isPng ? 'png' : isWebp ? 'webp' : 'jpg';
  const fileName = `${Date.now().toString(36)}_${crypto.randomBytes(6).toString('hex')}.${ext}`;
  fs.writeFileSync(path.join(config.UPLOAD_DIR, fileName), buf);
  return { url: `/uploads/${fileName}`, size: buf.length, mime };
}

function escHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function serveStaticFile(res, baseDir, relPath, cacheControl = 'no-cache') {
  const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '');
  const full = path.join(baseDir, safePath);
  if (!full.startsWith(baseDir) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
    return false;
  }
  const ext = path.extname(full).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_MAP[ext] || 'application/octet-stream',
    'Cache-Control': cacheControl,
  });
  fs.createReadStream(full).pipe(res);
  return true;
}

function renderPublicCardPage(req, res, slug) {
  const card = db.getCardBySlug(slug);
  if (!card) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>名片不存在</title><style>body{font-family:-apple-system,"PingFang SC",sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#F6F5F1;color:#181715;text-align:center;padding:24px;}a{color:#1F5D4B;font-weight:600;}</style></head><body><div><h2>未找到该电子名片</h2><p style="color:#666;">链接可能已修改或暂未发布。</p><p><a href="/">创建我自己的互动电子名片 →</a></p></div></body></html>`);
    return;
  }

  db.recordEvent(card.id, 'view', getClientIp(req), req.headers['user-agent'] || '');

  const pub = sanitizePublicCard(card);
  const p = pub.data.profile || {};
  const baseUrl = config.getShareBaseUrl(req);
  const ogImg = p.photoUrl ? (p.photoUrl.startsWith('http') ? p.photoUrl : `${baseUrl}${p.photoUrl}`) : '';
  const ogTitle = `${p.name || '个人名片'}${p.role ? ` · ${p.role}` : ''}`;
  const ogDesc = (p.bio || p.org || '微信扫码查看个人名片与联系方式').slice(0, 120);

  const tpl = fs.readFileSync(path.join(config.PUBLIC_DIR, 'card.html'), 'utf8');
  const safeJson = JSON.stringify(pub).replace(/</g, '\\u003c');
  const html = tpl
    .replaceAll('__OG_TITLE__', escHtml(ogTitle))
    .replaceAll('__OG_DESC__', escHtml(ogDesc))
    .replaceAll('__OG_IMAGE__', escHtml(ogImg))
    .replace('__INITIAL_CARD_JSON__', safeJson);

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(html);
}

const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = decodeURIComponent(urlObj.pathname);
    const method = req.method.toUpperCase();

    // ---------------- System & Presets ----------------
    if (method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, time: new Date().toISOString() });
    }
    if (method === 'GET' && pathname === '/api/system/info') {
      return sendJson(res, 200, {
        shareBaseUrl: config.getShareBaseUrl(req),
        lanBaseUrl: config.LAN_BASE_URL,
        publicBaseUrl: config.PUBLIC_BASE_URL || null,
        inviteRequired: Boolean(config.INVITE_CODE),
        aiTextEnabled: Boolean(config.LLM_API_KEY),
        aiImageEnabled: Boolean(config.IMAGE_RETOUCH_ENDPOINT),
        demoUrl: `${config.getShareBaseUrl(req)}/c/demo`,
      });
    }
    if (method === 'GET' && pathname === '/api/presets') {
      return sendJson(res, 200, { categories: CATEGORIES, presets: PRESETS, wizardGuides: WIZARD_GUIDES });
    }
    if (method === 'POST' && pathname === '/api/public/generate-card') {
      const body = await readJsonBody(req, 64 * 1024);
      const text = String(body.text || '').trim();
      if (text.length < 6) {
        return sendJson(res, 400, { error: '请至少输入 6 个字说明你是做什么的（如：济南室内设计师，做了8年旧房翻新）' });
      }
      const result = await ai.generateCardFromPrompt(text, {
        preferredPresetId: body.preferredPresetId,
        hasCustomPortrait: Boolean(body.hasCustomPortrait),
        fallbackName: body.fallbackName,
        socials: body.socials,
        gift: body.gift,
        customMetrics: body.customMetrics,
        workTitles: body.workTitles,
      });
      return sendJson(res, 200, result);
    }
    if (method === 'POST' && pathname === '/api/public/refine-card') {
      const body = await readJsonBody(req, 128 * 1024);
      const instruction = String(body.instruction || '').trim();
      if (instruction.length < 2) {
        return sendJson(res, 400, { error: '请说一句想补充或修改的内容（如：加上抖音号 xxx，或换暖砂色）' });
      }
      const result = await ai.refineCardWithPrompt(body.cardData, instruction);
      return sendJson(res, 200, result);
    }

    // ---------------- Auth API ----------------
    if (method === 'GET' && pathname === '/api/auth/me') {
      const user = getAuthUser(req);
      return sendJson(res, 200, { user });
    }
    if (method === 'POST' && pathname === '/api/auth/register') {
      const body = await readJsonBody(req);
      const account = String(body.account || '').trim();
      const password = String(body.password || '');
      const displayName = String(body.displayName || '').trim();
      const inviteCode = String(body.inviteCode || '').trim();

      if (config.INVITE_CODE && inviteCode !== config.INVITE_CODE) {
        return sendJson(res, 403, { error: '公测邀请码不正确，请联系管理员获取' });
      }
      if (!/^[a-zA-Z0-9_.\-@]{3,32}$/.test(account)) {
        return sendJson(res, 400, { error: '账号需为 3–32 位手机号、邮箱或字母数字组合' });
      }
      if (password.length < 6) {
        return sendJson(res, 400, { error: '密码至少需要 6 位' });
      }
      if (db.findUserByAccount(account)) {
        return sendJson(res, 409, { error: '该账号已注册，请直接登录' });
      }

      const user = db.createUser({ account, password, displayName: displayName || account });
      let firstCard = null;
      if (body.initialCardData) {
        firstCard = db.createCard({
          userId: user.id,
          presetId: body.initialCardData.personaId || body.presetId || 'minimal_blank',
          title: body.initialCardTitle || `${body.initialCardData.profile?.name || user.displayName}的名片`,
          data: body.initialCardData,
        });
      } else if (!body.skipStarterCard && body.presetId) {
        firstCard = db.createCard({ userId: user.id, presetId: body.presetId, title: `${user.displayName}的名片` });
      }
      const token = auth.signToken({ uid: user.id, account: user.account });
      return sendJson(res, 201, { user, token, firstCard, needsOnboarding: !firstCard }, { 'Set-Cookie': auth.buildSessionCookie(token) });
    }
    if (method === 'POST' && pathname === '/api/auth/login') {
      const body = await readJsonBody(req);
      const row = db.findUserByAccount(body.account);
      if (!row || !auth.verifyPassword(body.password || '', row.password_hash)) {
        return sendJson(res, 401, { error: '账号或密码错误' });
      }
      const user = { id: row.id, account: row.account, display_name: row.display_name, created_at: row.created_at };
      const token = auth.signToken({ uid: row.id, account: row.account });
      return sendJson(res, 200, { user, token }, { 'Set-Cookie': auth.buildSessionCookie(token) });
    }
    if (method === 'POST' && pathname === '/api/auth/logout') {
      return sendJson(res, 200, { ok: true }, { 'Set-Cookie': auth.clearSessionCookie() });
    }

    // ---------------- Public Card API ----------------
    const pubApiMatch = pathname.match(/^\/api\/c\/([a-zA-Z0-9_-]+)(?:\/(event))?$/);
    if (pubApiMatch) {
      const [, slug, sub] = pubApiMatch;
      const card = db.getCardBySlug(slug);
      if (!card) return sendJson(res, 404, { error: '名片不存在或未发布' });
      if (method === 'GET' && !sub) {
        return sendJson(res, 200, { card: sanitizePublicCard(card) });
      }
      if (method === 'POST' && sub === 'event') {
        const body = await readJsonBody(req, 16 * 1024);
        db.recordEvent(card.id, String(body.type || ''), getClientIp(req), req.headers['user-agent'] || '');
        return sendJson(res, 200, { ok: true });
      }
    }

    // ---------------- Authenticated Cards CRUD & Uploads ----------------
    if (pathname.startsWith('/api/cards') || pathname === '/api/upload' || pathname.startsWith('/api/ai/')) {
      const user = getAuthUser(req);
      if (!user) return sendJson(res, 401, { error: '请先登录后再操作' });

      if (pathname === '/api/cards' && method === 'GET') {
        return sendJson(res, 200, { cards: db.listUserCards(user.id) });
      }
      if (pathname === '/api/cards' && method === 'POST') {
        const body = await readJsonBody(req);
        const card = db.createCard({
          userId: user.id,
          presetId: body.presetId || 'job',
          title: body.title,
          slug: body.slug,
          data: body.data,
        });
        return sendJson(res, 201, { card });
      }

      const cardIdMatch = pathname.match(/^\/api\/cards\/([a-zA-Z0-9_-]+)$/);
      if (cardIdMatch) {
        const cardId = cardIdMatch[1];
        if (method === 'GET') {
          const card = db.getCardById(cardId);
          if (!card || card.userId !== user.id) return sendJson(res, 404, { error: '名片不存在' });
          return sendJson(res, 200, { card });
        }
        if (method === 'PUT') {
          const body = await readJsonBody(req);
          const updated = db.updateCard(cardId, user.id, body);
          if (!updated) return sendJson(res, 404, { error: '名片不存在' });
          return sendJson(res, 200, { card: updated });
        }
        if (method === 'DELETE') {
          const ok = db.deleteCard(cardId, user.id);
          if (!ok) return sendJson(res, 404, { error: '名片不存在' });
          return sendJson(res, 200, { ok: true });
        }
      }

      if (pathname === '/api/upload' && method === 'POST') {
        const body = await readJsonBody(req, 8 * 1024 * 1024);
        const saved = saveDataUrlUpload(body.dataUrl);
        return sendJson(res, 201, saved);
      }

      if (pathname === '/api/ai/organize' && method === 'POST') {
        const body = await readJsonBody(req, 128 * 1024);
        if (!body.text || String(body.text).trim().length < 12) {
          return sendJson(res, 400, { error: '请先输入至少 12 个字的自我介绍或旧简历内容' });
        }
        const result = await ai.organizeDraft(body.text, body.currentProfile || {});
        return sendJson(res, 200, result);
      }

      if (pathname === '/api/ai/teleprompter' && method === 'POST') {
        const body = await readJsonBody(req, 128 * 1024);
        return sendJson(res, 200, ai.localTeleprompter(body.profile || {}));
      }

      if (pathname === '/api/ai/retouch' && method === 'POST') {
        const body = await readJsonBody(req, 8 * 1024 * 1024);
        const result = await ai.retouchPortrait(body);
        return sendJson(res, 200, result);
      }
    }

    // ---------------- Public Card SSR Page (/c/:slug) ----------------
    const pubPageMatch = pathname.match(/^\/c\/([a-zA-Z0-9_-]+)\/?$/);
    if (method === 'GET' && pubPageMatch) {
      return renderPublicCardPage(req, res, pubPageMatch[1]);
    }

    // ---------------- Uploaded Assets (/uploads/*) ----------------
    if (method === 'GET' && pathname.startsWith('/uploads/')) {
      const ok = serveStaticFile(res, config.UPLOAD_DIR, pathname.slice('/uploads/'.length), 'public, max-age=31536000, immutable');
      if (ok) return;
    }

    // ---------------- Studio Frontend & Static Public Files ----------------
    if (method === 'GET' && (pathname === '/' || pathname === '/studio' || pathname === '/studio/')) {
      if (serveStaticFile(res, config.PUBLIC_DIR, 'index.html', 'no-store')) return;
    }
    if (method === 'GET') {
      const rel = pathname.replace(/^\/+/, '');
      if (rel && serveStaticFile(res, config.PUBLIC_DIR, rel, rel.startsWith('demo/') ? 'public, max-age=86400' : 'no-cache')) {
        return;
      }
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
  } catch (err) {
    const code = err.statusCode || 500;
    if (code >= 500) console.error('[Server Error]', err);
    sendJson(res, code, { error: err.message || '服务器内部错误' });
  }
});

server.listen(config.PORT, config.HOST, () => {
  console.log('');
  console.log('======================================================');
  console.log('  个人互动电子名片 · 公测服务已启动');
  console.log(`  本机访问工作台 : http://127.0.0.1:${config.PORT}/`);
  console.log(`  局域网手机扫码 : ${config.LAN_BASE_URL}/`);
  console.log(`  公开示例名片页 : ${config.PUBLIC_BASE_URL || config.LAN_BASE_URL}/c/demo`);
  console.log(`  注册准入模式   : ${config.INVITE_CODE ? '邀请码内测模式' : '开放注册模式（可在 .env 配 INVITE_CODE 切换）'}`);
  console.log(`  AI 文本接口    : ${config.LLM_API_KEY ? `已接入 (${config.LLM_MODEL})` : '内置本地引擎（.env 填 LLM_API_KEY 即切真 AI）'}`);
  console.log('======================================================');
  console.log('');
});
