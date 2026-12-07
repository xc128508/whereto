# React 项目初始化步骤

这份仓库当前未装 Node 依赖。由技术负责人在 feat/frontend 分支执行，记录实际 Node/npm/Vite 版本和安装后的锁文件，不要声称未运行的检查已通过。

1. 安装受当前Vite支持的Node.js LTS，并核对官方兼容要求。
2. 在仓库之外的临时空目录生成 `npm create vite@latest whereto-starter -- --template react-ts`。
3. 把生成的 package.json、index.html、Vite/TS配置及入口合并到本仓库；已有 src/types、styles 和所有 README 要保留。不要覆盖整个 src。
4. `npm install`，再 `npm install dexie maplibre-gl`；提交 package-lock.json。
5. 配置 `dev`、`build`、`typecheck`、`test` 命令；运行内容检查、类型检查、行为测试及构建，记录结果。
6. 先实现双端活动卡片和一条端到端任务，再接地图/成长/日记。内容与视觉由数据和tokens控制。

仓库当前没有package.json，所以npm run dev/build尚不可执行。初始化完成后更新本文件、README和CI，删除不再适用的说明。部署目标可另选，未创建Vercel或修改既有Sites网站。
