const { DatabaseSync } = require('node:sqlite');
const crypto = require('node:crypto');
const config = require('./config');
const { hashPassword } = require('./auth');
const { buildDefaultCardData } = require('./presets');

const db = new DatabaseSync(config.DB_PATH);
db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    account TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    display_name TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS cards (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    is_published INTEGER NOT NULL DEFAULT 1,
    data_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS card_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    card_id TEXT NOT NULL,
    event_type TEXT NOT NULL,
    ip_hash TEXT NOT NULL DEFAULT '',
    user_agent TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_cards_user ON cards(user_id);
  CREATE INDEX IF NOT EXISTS idx_cards_slug ON cards(slug);
  CREATE INDEX IF NOT EXISTS idx_events_card ON card_events(card_id, created_at);
`);

function nowIso() {
  return new Date().toISOString();
}

function todayPrefix() {
  // Local China day prefix YYYY-MM-DD (UTC+8)
  const d = new Date(Date.now() + 8 * 3600 * 1000);
  return d.toISOString().slice(0, 10);
}

// Seed one showcase public card (/c/demo) on initial clean database
function ensureShowcaseSeed() {
  const existing = db.prepare('SELECT id FROM cards WHERE slug = ?').get('demo');
  if (existing) return;
  let sysUser = db.prepare('SELECT id FROM users WHERE account = ?').get('demo');
  if (!sysUser) {
    const uid = 'usr_demo_showcase';
    db.prepare('INSERT INTO users (id, account, password_hash, display_name, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(uid, 'demo', hashPassword('demo123456'), '示例账号', nowIso());
    sysUser = { id: uid };
  }
  const cardData = buildDefaultCardData('designer');
  const now = nowIso();
  db.prepare('INSERT INTO cards (id, user_id, slug, title, is_published, data_json, created_at, updated_at) VALUES (?, ?, ?, ?, 1, ?, ?, ?)')
    .run('card_demo_public', sysUser.id, 'demo', '陈敏 · 室内设计师示例名片', JSON.stringify(cardData), now, now);
}

ensureShowcaseSeed();

function createUser({ account, password, displayName }) {
  const id = 'usr_' + crypto.randomBytes(8).toString('hex');
  const now = nowIso();
  db.prepare('INSERT INTO users (id, account, password_hash, display_name, created_at) VALUES (?, ?, ?, ?, ?)')
    .run(id, account.trim().toLowerCase(), hashPassword(password), (displayName || account).trim(), now);
  return { id, account: account.trim().toLowerCase(), displayName: (displayName || account).trim(), createdAt: now };
}

function findUserByAccount(account) {
  return db.prepare('SELECT * FROM users WHERE account = ?').get(String(account || '').trim().toLowerCase()) || null;
}

function findUserById(id) {
  return db.prepare('SELECT id, account, display_name, created_at FROM users WHERE id = ?').get(id) || null;
}

function sanitizeSlug(raw) {
  const clean = String(raw || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 32);
  return clean.length >= 2 ? clean : ('card-' + crypto.randomBytes(3).toString('hex'));
}

function generateUniqueSlug(preferred) {
  let base = sanitizeSlug(preferred);
  let candidate = base;
  let n = 1;
  while (db.prepare('SELECT id FROM cards WHERE slug = ?').get(candidate)) {
    candidate = `${base}-${n++}`;
  }
  return candidate;
}

function getCardStats(cardId) {
  const totalViews = db.prepare("SELECT COUNT(*) AS c FROM card_events WHERE card_id = ? AND event_type = 'view'").get(cardId)?.c || 0;
  const todayViews = db.prepare("SELECT COUNT(*) AS c FROM card_events WHERE card_id = ? AND event_type = 'view' AND substr(datetime(created_at, '+8 hours'), 1, 10) = ?").get(cardId, todayPrefix())?.c || 0;
  const contactClicks = db.prepare("SELECT COUNT(*) AS c FROM card_events WHERE card_id = ? AND event_type IN ('wechat','phone','vcard','address','tool')").get(cardId)?.c || 0;
  return { totalViews, todayViews, contactClicks };
}

function hydrateCard(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    slug: row.slug,
    title: row.title,
    isPublished: Boolean(row.is_published),
    data: JSON.parse(row.data_json),
    stats: getCardStats(row.id),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function listUserCards(userId) {
  const rows = db.prepare('SELECT * FROM cards WHERE user_id = ? ORDER BY updated_at DESC').all(userId);
  return rows.map(hydrateCard);
}

function getCardById(id) {
  return hydrateCard(db.prepare('SELECT * FROM cards WHERE id = ?').get(id));
}

function getCardBySlug(slug) {
  return hydrateCard(db.prepare('SELECT * FROM cards WHERE slug = ? AND is_published = 1').get(String(slug || '').trim().toLowerCase()));
}

function createCard({ userId, presetId = 'job', title, slug, data }) {
  const id = 'card_' + crypto.randomBytes(8).toString('hex');
  const cardData = data || buildDefaultCardData(presetId);
  const finalSlug = generateUniqueSlug(slug || `${presetId}-${crypto.randomBytes(2).toString('hex')}`);
  const finalTitle = (title || `${cardData.profile?.name || '我的'}的名片`).trim().slice(0, 60);
  const now = nowIso();
  db.prepare('INSERT INTO cards (id, user_id, slug, title, is_published, data_json, created_at, updated_at) VALUES (?, ?, ?, ?, 1, ?, ?, ?)')
    .run(id, userId, finalSlug, finalTitle, JSON.stringify(cardData), now, now);
  return getCardById(id);
}

function updateCard(id, userId, patch) {
  const existing = db.prepare('SELECT * FROM cards WHERE id = ? AND user_id = ?').get(id, userId);
  if (!existing) return null;

  let nextSlug = existing.slug;
  if (patch.slug && patch.slug !== existing.slug) {
    const clean = sanitizeSlug(patch.slug);
    const conflict = db.prepare('SELECT id FROM cards WHERE slug = ? AND id != ?').get(clean, id);
    if (conflict) throw Object.assign(new Error('该短链标识已被占用，请换一个英文或数字组合'), { statusCode: 409 });
    nextSlug = clean;
  }

  const nextTitle = patch.title !== undefined ? String(patch.title).trim().slice(0, 60) : existing.title;
  const nextPublished = patch.isPublished !== undefined ? (patch.isPublished ? 1 : 0) : existing.is_published;
  const nextData = patch.data !== undefined ? JSON.stringify(patch.data) : existing.data_json;
  const now = nowIso();

  db.prepare('UPDATE cards SET slug = ?, title = ?, is_published = ?, data_json = ?, updated_at = ? WHERE id = ? AND user_id = ?')
    .run(nextSlug, nextTitle, nextPublished, nextData, now, id, userId);
  return getCardById(id);
}

function deleteCard(id, userId) {
  const res = db.prepare('DELETE FROM cards WHERE id = ? AND user_id = ?').run(id, userId);
  return res.changes > 0;
}

function recordEvent(cardId, eventType, ip = '', ua = '') {
  const allowed = new Set(['view', 'wechat', 'phone', 'vcard', 'address', 'tool']);
  if (!allowed.has(eventType)) return;
  const ipHash = ip ? crypto.createHash('sha256').update(ip + config.SESSION_SECRET).digest('hex').slice(0, 16) : '';
  db.prepare('INSERT INTO card_events (card_id, event_type, ip_hash, user_agent, created_at) VALUES (?, ?, ?, ?, ?)')
    .run(cardId, eventType, ipHash, String(ua || '').slice(0, 180), nowIso());
}

module.exports = {
  createUser,
  findUserByAccount,
  findUserById,
  listUserCards,
  getCardById,
  getCardBySlug,
  createCard,
  updateCard,
  deleteCard,
  recordEvent,
  getCardStats,
};
