# 互动电子名片 · 公测版独立 Web 应用

零第三方依赖的轻量全栈 Web 应用（`Node.js 24+` 内置 `node:sqlite` + 原生 REST API + 独立手机扫码页 `/c/:slug`）。  
既支持**本机双击启动 → 同 Wi-Fi 手机微信直接扫码真机体验**，也支持 **5 分钟 Docker 一键部署到腾讯云 / 阿里云**上线公测。

---

## 一、快速上手（Windows 本机 & 手机微信真机扫码）

### 1. 启动服务
1. 确认已安装 `Node.js 22.5+`（本机已安装 `v26.13.1`，开箱即用，无需 `npm install`）。
2. 双击目录里的 **`start.bat`**（或在终端执行 `node src/server.js`）。
3. 命令行窗口会打印三个地址：
   - **本机工作台**：`http://127.0.0.1:3080/`
   - **局域网手机访问 / 扫码基准**：`http://你的局域网IP:3080/`
   - **公开示例名片**：`http://你的局域网IP:3080/c/demo`

### 2. 免登录一句话直出 & 领永久二维码
- **免登录直接试**：打开首页直接写一句大白话介绍自己（或点示例句、顺手传头像/个人微信码）→ 点 **「立即生成我的名片」** 10 秒看实时成品（自动识别 19 个行业、清零示例假人名与假联系方式、默认不公开手机号只亮二维码）。
- **满意再保存领码**：点 **「满意！免费保存并领永久二维码」**，设账号密码即刻落库并直接弹出永久可扫二维码；老用户登录直进专业工作台，随时改内容二维码永不变。
- **上传个人微信二维码**：首屏或工作台「照片与修图」上传个人微信码截图，客户在微信内扫你的名片即可长按直接加好友。

### 3. 手机微信真机扫码（同 Wi-Fi）
1. 确保手机与运行程序的电脑连在**同一个 Wi-Fi** 下。
2. 在工作台点右上角「扫码与交付」，用手机微信「扫一扫」直接扫屏幕上的二维码。
3. 如果手机打不开局域网地址，请检查 Windows 防火墙是否放行了 Node.js 的 `3080` 端口（专用网络）。

---

## 二、常用配置（`.env` 文件）

复制 `.env.example` 为 `.env` 后修改并重启服务：

```env
# 服务端口
PORT=3080

# 上线公网后填你的已备案 HTTPS 域名（不填则自动使用本机局域网 IP）
PUBLIC_BASE_URL=https://card.yourdomain.com

# 留空 = 开放注册；填入任意口令（如 CARD2026）= 切换为邀请码内测模式
INVITE_CODE=

# 可选：接入 OpenAI 兼容文本大模型（如 DeepSeek），用于「旧简历 / 大白话一键整理」
# 不填时自动使用内置零成本本地规则引擎，完全免费可用
LLM_BASE_URL=https://api.deepseek.com/v1
LLM_API_KEY=
LLM_MODEL=deepseek-chat

# 可选：接入云端锁脸人像精修接口（用于祛深痘坑 / 光头自然配发型）
IMAGE_RETOUCH_ENDPOINT=
IMAGE_RETOUCH_API_KEY=
```

---

## 三、5 分钟部署到公网服务器（腾讯云 / 阿里云）

> **微信内直开重要提醒**：如果发给外部客户在微信里直接扫码打开且不弹安全警告，需要准备一台国内轻量应用服务器（约 50–100 元/年）+ 一个**已完成 ICP 备案并配置 HTTPS** 的域名。

### 方式 A：Docker Compose 一键部署（推荐）
```bash
# 1. 上传本项目到服务器 /opt/personal-card-app
cd /opt/personal-card-app

# 2. 复制并编辑 .env（务必填写 PUBLIC_BASE_URL=https://你的域名）
cp .env.example .env
nano .env

# 3. 后台启动（SQLite 数据库和用户上传图片自动持久化在 ./data 目录）
docker compose up -d --build
```

### 方式 B：Caddy 一键自动申请 HTTPS（极简反代）
在服务器安装 Caddy 后，写入 `/etc/caddy/Caddyfile`：
```caddyfile
card.yourdomain.com {
    reverse_proxy 127.0.0.1:3080
}
```
重载 Caddy 即可自动签发 Let's Encrypt SSL 证书，微信扫码秒开不拦截。

---

## 四、目录结构与数据安全

```text
D:\personal-card-app\
├── src/
│   ├── server.js          # HTTP 服务、REST API、图片魔数校验上传、/c/:slug SSR 渲染
│   ├── db.js              # SQLite (WAL) 数据层（users / cards / card_events）
│   ├── auth.js            # scrypt 加盐密码哈希 + HMAC-SHA256 会话签名（支持 Cookie & Bearer）
│   ├── presets.js         # 6 大类 19 套细分行业纯 JSON 模板（含全屏行业向导与 18 张场景示范图）
│   ├── ai.js              # 旧简历/大白话整理（LLM/本地双引擎）+ 本人私有提词卡 + 精修槽位
│   └── config.js          # .env 加载、持久化密钥、局域网 IP 自动探测
├── public/
│   ├── index.html         # 创作工作台（登录/注册/多名片切换/4步编辑/实时预览）
│   ├── card.html          # 独立手机扫码页 /c/:slug（服务端直出首屏数据 + 微信环境适配）
│   ├── studio.css / .js   # 工作台样式与交互逻辑
│   ├── shared/            # 工作台预览与公网扫码页 100% 共享的渲染器与二维码库
│   └── demo/              # 6 张合规实拍示范图
├── data/                  # 运行时自动生成：SQLite 数据库、签名密钥与用户上传图片（已入 .gitignore）
├── Dockerfile             # 容器构建文件
├── docker-compose.yml     # 一键编排文件
├── start.bat              # Windows 双击启动脚本
└── SPEC.md                # 产品定位与交互规格书
```

### 隐私与隔离设计
- **默认隐私优先（先亮微信二维码，不公开手机号）**：新建名片默认开启「不公开手机号，优先亮二维码」，服务端 `/c/:slug` HTML 与 `/api/c/:slug` 接口均会彻底剔除手机号字段（`.vcf` 通讯录与 A4 简历同步隐藏），防止被抓包或扒号；用户仍可在工作台自由切换为「隐藏中间 4 位」或「直接公开」。
- **私有讲解提词卡严格隔离**：`/c/:slug` 服务端直出 HTML 与 `/api/c/:slug` 接口均强制剔除 `qaPrep` 字段，客户永远无法通过抓包或查看源码看到本人后台提词话术。
- **上传图片校验**：`/api/upload` 校验文件魔数（仅允许 JPG / PNG / WebP，单图上限 6MB）并压缩存盘，避免数据库膨胀。
- **后续微信小程序复用**：所有鉴权接口同时支持浏览器 `HttpOnly Cookie` 与 `Authorization: Bearer <token>` 请求头，未来接微信小程序只需套壳调用同一套 API，无需重写后端。
