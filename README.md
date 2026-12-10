# WhereTo — The Singapore Atlas

移动端优先的新加坡城市探索游戏。当前分支实现 React + Vite 前端、Express 后端和 SQLite 持久化，视觉沿用用户提供的图标版 HTML。

## 运行

需要 Node **24.13+（24.x）**。无需额外安装 SQLite 或申请 AI 密钥。

```sh
npm ci
npm run dev
```

打开 Vite 输出的本地地址（默认 http://127.0.0.1:5173）。前端代理 `/api` 到本机 3001。配置可复制 `.env.example` 到 `.env`，切勿提交真实环境文件。

生产构建与本地完整运行：

```sh
npm test
npm run build
npm start
```

打开 http://127.0.0.1:3001。Express 同时提供 dist 与 API；默认数据库 `.data/whereto.sqlite`，重启后保留。`npm run db:seed` 可初始化种子，不覆盖现有数据。

## 已实现

- 游客会话、三种预设角色的随机/手动选择与昵称；无正式注册、跨设备恢复。
- 手绘地图大厅、五区交互标记、缩放/重置、街区活动入口与当前任务入口。角色标记为上次探索街区，非 GPS。
- 15 Experience + 5 Quest；主题/词、街区及费用规则推荐；无匹配回退；无实时 AI。
- URL导航恢复：刷新保留页面、搜索条件与活动详情；支持浏览器前进/后退和新游客建档后的原链接恢复。
- 单任务锁；Start / Pause / Resume / Abandon；四道简答题、一组三选一单选题；最多三级免费提示，后端判题。
- Experience 首次15 XP、Quest首次30 XP；跨日重复3/6 XP，每日重复总上限10（剩余额度截断）；同活动每天最多一次有分奖励。
- 后端事务和 runId 幂等；主题/街区徽章、里程碑、等级、边框/徽记外观原型。
- 私人手账与可编辑笔记、收藏、二次确认 Reset Progress。
- SQLite 档案、活动版本表、历史快照及独立奖励账本；Cookie 权属校验、同源写入与基础请求限流。

## 演示与正式发布

20 条活动均为 **Pending Verification 演示候选**。演示环境种子的可见性为 Active，独立保留 verification 字段；这不代表现场、费用或图片许可核验完成。`DEMO_MODE=false` 时当前未核验活动不会公开或接取。

原型换装只展示边框与徽记，不包含六套完整服装素材。定位、AI 补充推荐、照片上传和社交分享不在本次版本范围。原有静态 Sites 演示网址不会自动成为 Express + SQLite 服务；本次交付以 GitHub 可运行代码为准。

## 部署

后端需要 Node 进程和持久化磁盘；不能只上传 dist。生产在 HTTPS 反向代理后运行，设置 `NODE_ENV=production COOKIE_SECURE=true HOST=0.0.0.0 DB_PATH=/data/whereto.sqlite`，持久挂载数据库目录并定期备份（运行中使用 SQLite backup API，不直接只复制主文件）。不要在多个无共享数据的实例各建一份本地库。

提供 Dockerfile；本地 HTTP 容器试玩：

```sh
docker build -t whereto .
docker run --rm -p 3001:3001 -e COOKIE_SECURE=false -v whereto-data:/data whereto
```

生产 HTTPS 必须使用默认 Secure Cookie。Docker 配置已提供，当前环境未进行容器构建验证。

## 结构与协作

- `client/`：当前 React 应用，每个新模块目录附开发指导。
- `server/`：接口、SQLite、判题、推荐与奖励。
- `server/data/`：原型与企划来源数据；`public/assets/atlas/`：提取素材。
- `tests/server/`：真实 SQLite 和 HTTP 自动化测试。
- `REQUIREMENTS.md`：本次实施口径；`docs/engineering/API.md`：接口约定。
- `src/` 和原有 `tests/*.test.mjs`：保留上一版五条原型及回归测试；不作为当前页面入口。

原有角色分支和目录指导保持；本次工作在 `feat/atlas-fullstack`，以 PR 审阅后合入 develop。原始企划中的旧口径不覆盖本次 REQUIREMENTS。
