# 当前 Demo 运行与撰写指导

当前版本为完整前后端 Atlas，运行方法以根目录 README 为准：Node 24，`npm ci`，`npm run dev`；生产构建 `npm run build` 后 `npm start`。

新入口为 `client/main.tsx`，React 页面在 `client/App.tsx`；后端在 `server/`。用户端全英文。地图、角色、模式图与活动封面复用用户提供的图标版 HTML，素材已提取为独立文件。20条活动内容以 Proposal (2) 第3节为准。

五条旧原型代码仍保留在 `src/`，对应的旧 Dexie 测试继续作为回归检查；其 IndexedDB 存档不隐式迁移到新后端游客档案。不要将旧原型说明里的“五条/只本地/首次奖励”当作新版本规则。

新增模块须写对应目录 README，明确字段、入口、验证方式和未完成边界。规则修改先更新 REQUIREMENTS.md 和真实 SQLite 测试，再同步 API.md 与客户端类型。内容未核验、素材许可未核验、完整服装素材未制作等状态必须对交接人清楚说明。
