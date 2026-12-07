# 技术开发指导

技术主分支 feat/frontend。先统一 src/types/activity.ts，再开发可复用卡片与任务引擎。不要同时重写所有页面。业务规则未决项在 docs/product/decisions.md，不通过代码悄悄决定。

计划使用 React + TypeScript + Vite、MapLibre、Dexie；本提交仅建立协作文件、类型和tokens，未安装或构建依赖。详细初始化见 setup.md。

## 模块边界

components负责展示；features负责用户操作；services负责读数据和规则推荐；storage负责本地事务；rewards统一发奖；styles维护设计变量。内容数据先校验再导出src/data，不能把content整个复制进public。

Experience自主确认；Quest按规则比对。完成记录、XP账本、徽章及Journal在同一IndexedDB事务提交，用唯一奖励键防止双击、刷新、多标签重复发奖。采用业务层接口，UI不能直接随意加XP。

地图只绘制已核验坐标；未知坐标不上图。服务授权、署名和费用单独配置。无地图或拒绝定位仍可用列表；AI装饰图不能作为可导航底图。

未来AI只能返回候选ID+理由，服务端校验ID、长度和权限，失败回退规则。API Key 不在前端或GitHub。V0不做账号、云同步、支付或社交。

## 测试写什么

奖励双击/刷新/多标签；错误答案重试不扣分；暂停恢复；同一ID版本变更；UNKNOWN费用与坐标；长文/无图/无结果；清理数据二次确认；手机与键盘。不是只断言按钮存在。
