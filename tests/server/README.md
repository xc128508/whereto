# 后端测试撰写指导

使用 Node test runner、真实内存/临时文件 SQLite 和真实 Express HTTP，不用 mock 代替奖励事务。`store.test.mjs` 验证状态、判题、并发幂等、SGT 日期、重复额度、版本重玩、历史快照、门槛和持久化；`api.test.mjs` 验证 Cookie 权属和 API 边界。

新增规则至少给出一条成功路径和关键拒绝路径。测试时间使用 Store 的 clock 注入，禁止依赖实际日期或睡眠。临时文件只写系统 tmp 并关闭数据库后清理。不要访问生产游客，不记录 Cookie/token。
