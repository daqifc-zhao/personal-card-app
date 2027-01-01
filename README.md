# 互动电子名片 · Personal Interactive Card

> **像发微信一样说一句话，10 秒生成克制耐看、隐私优先的个人电子名片与转发海报。**  
> **MIT 开源 · 零第三方 npm 依赖 · 支持「GitHub Pages 0 元纯前端免登录版」+「Docker/Node 自部署全栈版」双形态。**

---

## 实机界面预览

| 1. 免登录一句话 / 语音口述生成 | 2. 工作台实时微调与预览 |
| :---: | :---: |
| ![免登录一句话生成](./docs/screenshots/01-landing.png) | ![工作台与实时预览](./docs/screenshots/02-studio.png) |

| 3. 4 种交付物料（海报直印个人微信码） | 4. 手机端默认亮码隐私页 |
| :---: | :---: |
| ![3:4微信转发海报与交付中心](./docs/screenshots/03-delivery-poster.png) | ![手机端隐私联系页](./docs/screenshots/04-mobile-privacy.png) |

---

## 核心特性

- **免登录一句话 / 语音直出**：支持电脑端免费中文语音口述与 4 枚可选增强胶囊（一次传 1–3 张作品实拍、补见面礼/体验券、补抖音/小红书/视频号、补硬数据战绩），自动清零所有示例假人名与假联系方式，支持生成后「再补一句微调」。
- **6 大类 19 套细分行业模板**：覆盖实体门店（服装/餐饮/美业/健身）、销售顾问（汽车/房产/保险/律师/财税）、设计摄影教培、工厂批发与开发、以及 3 套求职交互简历（含点击展开明细的 4 战绩卡、6 维能力雷达与 A4 简历导出）。
- **克制审美与免费本地修图**：仅保留 4 套干净亮色纸感底色 + 3 种封面构图（没有大片也能用「场景+头像」或「留白装裱」），内置免费前端浅色底换底、调色、柔光与原图/处理后拖动对比。
- **隐私优先（默认不公开手机号）**：默认仅展示微信二维码与微信号；自部署公开页与单文件 HTML 导出均彻底剔除隐藏手机号与本人私有提词数据，防止被抓包扒号。
- **4 种真实谈单交付方式**：
  1. **3:4 微信转发海报 PNG**（支持直接印本人个人微信二维码——免域名、0 费用、微信长按识别永不失效）；
  2. **行业定制微信开场话术** + **单文件离线互动名片（`.html`）** + **`.vcf` 通讯录** + **A4 正式单页简历 PDF**；
  3. **面对面全屏亮码模式** + **9:16 手机锁屏亮码壁纸 PNG**；
  4. **720×900 线下高清桌牌 / 纸质名片背面印刷码 PNG**。
- **本人后台私有讲解提词卡**：根据当前名片实时生成 1 分钟完整版、被打断 30 秒版与高频追问应对表，仅本人可见，绝不出现在对外名片里。

---

## 两种使用形态对比（按需选择，一套代码库通用）

| 形态 | 成本 | 适合谁 | 核心能力 |
|---|---|---|---|
| **A. GitHub Pages 纯静态在线版（`./docs`）** | **0 元（免域名免服务器）** | 想直接发朋友圈让朋友免登录试玩、生成微信转发海报/壁纸/桌牌/简历/离线 HTML 名片 | 全功能在线制作、本地浏览器保存草稿、海报/壁纸/桌牌**直印本人微信二维码**、导出单文件离线 `.html`、`.vcf`、A4 简历、提词卡 |
| **B. Docker / Node 自部署全栈版（`./src`）** | 本地 0 元 / 公网约 100 元/年 | 需要固定在线短链 `/c/你的名字`（改内容码不变）、多用户注册、微信扫码统计、或接入 DeepSeek 等大模型 | 含静态版全部能力 + 多账号体系（支持 `INVITE_CODE` 邀请码切换）+ SQLite 持久化 + `/c/:slug` 服务端直出 + 浏览/联系点击统计 |

---

## 一、0 元开启 GitHub Pages 在线免登录版（3 步上线）

本仓库已经通过 `npm run build:static` 预生成了可直接部署的 `./docs` 静态目录（含 `./docs/.nojekyll`，自动适配子目录路径）：

1. 将本项目推送到你的 GitHub 仓库（公开仓库免费启用 GitHub Pages）。
2. 在仓库页面打开 **`Settings` → `Pages`**：
   - **Source** 选择 **`Deploy from a branch`**
   - **Branch** 选择 **`master`**（或 `main`），目录选择 **`/docs`**，点击 **`Save`**。
3. 等待约 1 分钟，即可获得免费 HTTPS 在线地址：`https://<你的GitHub用户名>.github.io/<仓库名>/`。

> 若你二次修改了 `src/presets/`、`src/ai.js` 或 `public/`，只需执行 `npm run build:static` 即可 1 秒重新同步生成 `./docs`。

---

## 二、Windows 本地运行 / 局域网手机微信真机扫码（自部署全栈版）

1. 确认已安装 `Node.js 22.13+`（使用 Node 原生 `node:sqlite`，**无需 `npm install`**）。
2. Windows 直接双击 **`start.bat`**（或在终端执行 `node src/server.js`）。
3. 终端会打印本机工作台（`http://127.0.0.1:3080/`）与同 Wi-Fi 手机扫码地址（`http://你的局域网IP:3080/c/demo`）。
4. 示例账号：`demo` / `demo123456`（也可免登录直接体验一句话生成）。

---

## 三、公网服务器 5 分钟 Docker 部署（腾讯云 / 阿里云）

如需向外部客户直接发放 `/c/你的名字` 在线互动页且微信内秒开不拦截，建议搭配国内轻量服务器 + 已 ICP 备案域名 + 自动 HTTPS：

```bash
cp .env.example .env
# 编辑 .env，填入 PUBLIC_BASE_URL=https://card.yourdomain.com
# 可选：填 INVITE_CODE 切换邀请码内测，填 LLM_API_KEY 接入 DeepSeek/OpenAI 兼容模型

docker compose up -d --build
```

配合 Caddy 一键自动 HTTPS（`/etc/caddy/Caddyfile`）：
```caddyfile
card.yourdomain.com {
    reverse_proxy 127.0.0.1:3080
}
```

---

## 四、项目目录结构

```text
personal-card-app/
├── docs/                  # GitHub Pages 0 元纯静态在线版（由 scripts/build-static.js 自动生成）
│   ├── index.html         # 纯前端免登录入口（相对路径，兼容子目录托管）
│   ├── static-bundle.js   # 19 套行业模板 + 本地整理/微调引擎 + localStorage 适配器
│   └── screenshots/       # README 展示截图
├── src/                   # 零第三方依赖 Node 全栈后端
│   ├── server.js          # HTTP 服务、REST API、图片魔数校验、/c/:slug SSR 渲染
│   ├── db.js              # 原生 node:sqlite (WAL) 数据库层
│   ├── auth.js            # scrypt 加盐哈希 + HMAC-SHA256 会话（支持 Cookie & Bearer）
│   ├── ai.js              # 19 行业自动识别 + 零假资料清洗 + 增量微调 + 私有提词
│   ├── presets.js         # 6 大类 19 套细分行业模板汇总
│   └── presets/           # 行业模板数据与向导选项配置
├── public/                # 全栈版前端源码（工作台、独立扫码页 /c/:slug、共享渲染器与示范图）
├── scripts/
│   └── build-static.js    # 一键将最新源码同步打包为 GitHub Pages 静态版 ./docs
├── Dockerfile / docker-compose.yml / start.bat
├── .env.example
└── LICENSE                # MIT 开源协议
```

---

## 开源协议

本项目基于 [MIT License](./LICENSE) 开源，欢迎自部署、二次开发与分享。
