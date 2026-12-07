# WhereTo RPG Demo 运行与撰写指导

本分支是基于四人协作框架实现的 React + TypeScript + Vite 演示应用。入口 src/main.tsx，页面组合 src/App.tsx；ActivityCard 六插槽可复用，内容由 src/data/demo.ts 显式白名单读取新版五条草稿。

## 本地运行

安装当前Vite支持的Node LTS，然后运行：

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run build
python3 scripts/validate_content.py
```

build输出dist。当前五条样例来自12月7日文档：LI-001、SE-001、CT-001、KG-003、CD-004。所有活动维持Pending Verification，未假装已核验；本分支只为demo允许试玩，不能把这一例外直接移入生产发布流程。

## 业务边界

- Discover：4条Experience，规则关键词匹配，支持英文/少量中文兴趣词、街区及费用状态筛选；无匹配有反馈。未接大模型或真实商家推荐。
- Explore：1条选择题Quest，三级提示、答错重试，不扣XP。
- Experience自主确认，首次+15XP；Quest答对首次+30XP。总90XP达LV2；无重复/徽章奖励。
- 活动、奖励唯一键、Journal和进度删除使用Dexie同一事务；同一活动跨标签重复提交也只能发一次奖励。
- 同时保留一个未结束活动（包含暂停），可继续或放弃；放弃二次确认。收藏与完成状态独立。
- IndexedDB保存当前任务、完成、奖励、收藏、笔记；没有云同步。旧版绿色demo存储键不同，不迁移旧成绩。
- 首页首屏与Atlas使用MapLibre真实地理底图（OpenFreeMap Positron），显示五条活动的近似场馆位置，支持标记选择、类型过滤、适配范围、卡片定位和详情联动。数据单独存src/data/map-points.mjs，保留来源和approximate状态，不覆盖content中UNKNOWN坐标；不请求定位，不做导航。地图加载失败时保留活动选择列表与重试入口。
- 正式费用、营业和时长一律显示待确认；原始研究笔记不在UI中展示。
- SVG为原创概念插图，不是真实地点或照片。Google Fonts加载失败时回退本机字体。

## 如何继续写

美术改 src/styles/tokens.css / demo.css 和组件Art；内容改content后更新五条白名单；新增真实上线活动必须完成核验和导出白名单。类型见src/types/activity.ts，服务规则见src/services/rules.mjs，事务见src/storage/demo-db.ts。所有目录原有README继续适用。

生产前需处理docs/product/decisions.md，接真实授权地图，补完核验、版本迁移、完整徽章及正式内容发布门槛。不要将demo完成当成真实到场证明。

## 地图资料与边界

底图接入参考 https://openfreemap.org/quick_start/ ，MapLibre接口参考 https://maplibre.org/maplibre-gl-js/docs/API/classes/Marker/ 。始终显示底图署名。近似位置来源分别记录于map-points.mjs，Smith Street点是依据候选地址推定的街道区域，非核验坐标。其它点也只是建筑级公开资料参考，不能当作入口或任务观察点。原活动状态、奖励、收藏和存储结构不变。
