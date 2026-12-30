const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');

const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// Lightweight zero-dependency .env loader
function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = val;
  }
}

loadEnvFile(path.join(ROOT_DIR, '.env'));

function getOrCreateSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16) {
    return process.env.SESSION_SECRET.trim();
  }
  const secretPath = path.join(DATA_DIR, '.secret');
  if (fs.existsSync(secretPath)) {
    return fs.readFileSync(secretPath, 'utf8').trim();
  }
  const gen = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(secretPath, gen, { mode: 0o600 });
  return gen;
}

function detectLanIp() {
  const nets = os.networkInterfaces();
  const candidates = [];
  for (const [name, addrs] of Object.entries(nets)) {
    if (!addrs) continue;
    const lower = name.toLowerCase();
    const isVirtual = /vethernet|wsl|docker|vmware|virtualbox|loopback|hyper-v/.test(lower);
    for (const addr of addrs) {
      if (addr.family === 'IPv4' && !addr.internal) {
        const score = (isVirtual ? 0 : 10) + (addr.address.startsWith('192.168.') ? 5 : addr.address.startsWith('10.') ? 3 : 1);
        candidates.push({ ip: addr.address, score });
      }
    }
  }
  candidates.sort((a, b) => b.score - a.score);
  return candidates[0]?.ip || '127.0.0.1';
}

const PORT = Number(process.env.PORT || 3080);
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_BASE_URL = (process.env.PUBLIC_BASE_URL || '').trim().replace(/\/+$/, '');
const LAN_IP = detectLanIp();

module.exports = {
  ROOT_DIR,
  DATA_DIR,
  UPLOAD_DIR,
  PUBLIC_DIR,
  DB_PATH: path.join(DATA_DIR, 'app.db'),
  PORT,
  HOST,
  LAN_IP,
  LAN_BASE_URL: `http://${LAN_IP}:${PORT}`,
  PUBLIC_BASE_URL,
  INVITE_CODE: (process.env.INVITE_CODE || '').trim(),
  SESSION_SECRET: getOrCreateSecret(),
  LLM_BASE_URL: (process.env.LLM_BASE_URL || 'https://api.deepseek.com/v1').trim().replace(/\/+$/, ''),
  LLM_API_KEY: (process.env.LLM_API_KEY || '').trim(),
  LLM_MODEL: (process.env.LLM_MODEL || 'deepseek-chat').trim(),
  IMAGE_RETOUCH_ENDPOINT: (process.env.IMAGE_RETOUCH_ENDPOINT || '').trim(),
  IMAGE_RETOUCH_API_KEY: (process.env.IMAGE_RETOUCH_API_KEY || '').trim(),
  getShareBaseUrl(req) {
    if (PUBLIC_BASE_URL) return PUBLIC_BASE_URL;
    const hostHeader = req?.headers?.host;
    if (hostHeader && !/^localhost(?::|$)|^127\.0\.0\.1(?::|$)/i.test(hostHeader)) {
      const proto = req.headers['x-forwarded-proto'] || 'http';
      return `${proto}://${hostHeader}`;
    }
    return `http://${LAN_IP}:${PORT}`;
  },
};
