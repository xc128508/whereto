# WhereTo 城市探索协作仓库

本仓库把 2026-12-07 提供的《美术设计规范与前端开发对接方案》和修订后的《V0 内容企划》转成四人可协作的目录、规范、数据样例与填写模板。内部指导中文，面向用户的文案英文。

**本分支已实现可运行的 RPG 风格 React demo。** 运行与实现边界见 [DEMO_GUIDE](DEMO_GUIDE.md)。保留20条候选索引，以最新五条草稿演示发现、Quest、奖励、收藏与手账，Dexie本地保存；首页及Atlas接入MapLibre地理底图和明确标注的近似活动点。所有现场信息仍待核验。

## 从哪里开始

1. 阅读 [开始指南](START_HERE.md)，再切到自己的角色分支。
2. 阅读本角色的 `docs/branches/` 指导、工作目录 README，复制 `templates/` 模板填写。
3. 有冲突的业务规则先记录于 [决策清单](docs/product/decisions.md)，不要自行改成已确认。
4. 完成一小项后提交 PR 到 `develop`；集成验收后由技术负责人将 `develop` 合入 `main`。

| 分支 | 用途 | 撰写指导 |
| --- | --- | --- |
| main | 已验收基线 | [主线指导](docs/branches/main.md) |
| develop | 集成及联调 | [集成指导](docs/branches/develop.md) |
| feat/art-design | 美术规范和素材 | [美术指导](docs/branches/art.md) |
| content/activity-data | 活动内容、证据、核验 | [内容指导](docs/branches/content.md) |
| docs/product-spec | 产品规则、需求、验收 | [产品指导](docs/branches/product.md) |
| feat/frontend | 前端、任务、地图、存储 | [前端指导](docs/branches/frontend.md) |

分支是完整仓库的不同版本，不是六个文件夹；切换分支后，各目录指导仍可阅读。四个角色分支适合首轮任务，后续每项任务从最新 develop 创建短期分支，避免长期分支积累冲突。

## 目录

- `docs/`：角色指导、设计交付、数据字典、产品规则、开发架构与验收。
- `content/`：内部策划数据、20 条候选、五条脚本、核验记录；不直接打包到用户端。
- `templates/`：活动、素材、需求、核验和测试记录的填写模板。
- `public/assets/`：仅放已批准可使用的用户端素材；各子目录附说明。
- `src/`：组件/功能/数据/类型/服务/存储/样式分层；各目录说明职责和写法。
- `scripts/validate_content.py`：标准库内容检查，可直接运行。
- `.github/`：PR 及 Issue 模板、内容校验工作流。

## 当前产品约定及边界

最新修订写明候选池 20 条（15 Experience + 5 Quest），首批详情样例为四条 Experience 与一条选择题 Quest。Experience 自主确认，不强制清单；按类型首次发放 15/30 XP，取消难度字段。采用复古 RPG、羊皮纸、紫金边框与旅行手账视觉。五大街区、六主题，主题供检索，不显示在新版详情信息区。

AI 推荐比例、重复奖励、收藏移除等尚有文档冲突，见决策清单；V0 先留规则推荐接口，未接模型、账号或云同步。地图需要真实已核验坐标和服务授权，不能把装饰图当导航。

## 本地检查

```sh
python3 scripts/validate_content.py
```

本分支已有package.json与锁文件：`npm ci`、`npm run dev`；`npm run build`同时做类型检查，`npm test`验证规则。详见DEMO_GUIDE。不要用其他目录的旧demo规则覆盖新版。

所有候选保持 `Pending Verification`。样例中的店名、地址、脚本来自提供文档，未在本仓库创建时复核；无价格、时间、坐标时填 UNKNOWN，禁止默认为 Free。私有仓库不等于素材已获得使用许可。
