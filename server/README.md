# 后端开发与撰写指导

Node 24 + Express 5 + Node 内置 SQLite。`index.mjs` 启动，`app.mjs` 负责 HTTP 边界，`store.mjs` 负责数据库与领域事务，`catalog.mjs` 负责种子与公开字段裁剪，`recommend.mjs` 负责确定性推荐。

新增功能顺序：先写业务规则/状态变化 → 更新 schema 和 Store → 写真实 SQLite 行为测试 → 接 HTTP → 接前端。参数始终使用绑定查询，新增完成相关写操作放入同一 `BEGIN IMMEDIATE` 事务。

游客 ID 不是权限凭证。每个私有接口同时校验 guestId 和 HttpOnly Cookie 对应的 token 哈希。不把令牌写入 URL、日志或仓库。生产必须 HTTPS 和 Secure Cookie；API 禁止跨 Origin 写入，不开放任意 CORS。

新加坡日期由服务器生成；同一活动每天最多一笔有分奖励。runId 即完成幂等键，同一 run 不能产生第二条 Journal。独立重玩可产生新的零分 Journal。活动 XP 与徽章 XP 分开记录在 reward_ledger。

活动更版请通过显式数据迁移，同时维护 activities 和 activity_versions；不能直接修改旧 Journal snapshot。启动种子 `INSERT OR IGNORE` 不覆盖已有记录。正式内容必须人工核验，`DEMO_MODE=false` 会屏蔽当前未核验种子。禁止将 `Active` 演示可见性视为核验通过。
