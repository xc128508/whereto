# 前端开发与撰写指导

当前正式开发入口是 `client/main.tsx`，由 React 挂载 `App.tsx`；仓库中的 `src/` 保留上一版五条活动原型，便于回看，不是当前页面入口。

- `App.tsx`：游客角色、地图大厅、模式/描述/推荐、活动详情、手账、成长及徽章；新增复杂页面时应进一步拆分组件。
- `api.ts`：所有业务读写走同源 `/api`，Cookie 自动携带；浏览器只在 localStorage 保存 `whereto_guest_id`。禁止把 XP、判题结果或完整档案当作客户端可信输入。
- `types.ts`：前端响应类型；调整 API 时先同步这里。
- `reference.json`：只保留视觉元数据与素材映射，不包含 Quest 正确答案、提示配置或后台主主题。
- `atlas.css`：来自用户提供图标版 HTML 的视觉基础；`app.css` 写 React 布局、移动端和状态样式。不要把地图图片像素坐标宣传成 GPS。

用户端文案全英文。所有演示活动都标记待核验。地图为插画，角色表示上次探索街区。无外部 AI、定位或图片上传。网络失败不得显示“完成成功”；只有后端确认后才能更新记录与 XP。

## 页面导航与恢复

`navigation.ts` 定义网址字段与白名单，`useAtlasNavigation.ts` 封装 History API。页面、街区、玩法、搜索词、费用、推荐来源、活动ID和地图缩放由URL恢复；草稿输入更新当前历史项，换页/首次打开详情增加历史项，详情内切换活动替换历史项。

活动详情关闭优先回到站内父历史项；直接打开的活动链接没有父项时只清除activity参数，避免退出网站。未建档游客跳转entry并保存站内next目标；建档完成后恢复目标。未找到活动时提示并清除失效ID。

推荐刷新/历史跳转只重新读取数据，不能调用Start、Complete或任何奖励接口。判题和已保存任务继续从后端档案恢复。未提交答案、个人笔记草稿与瞬时结算弹窗不写URL；不要把token、guestId、答案或笔记放进history.state。

验证见 `tests/navigation.test.mjs` 与 `docs/engineering/NAVIGATION.md`。
