# 内容负责人的工作区

在 content/activity-data 分支工作。先从 candidates.json 选稳定 ID，复制 templates/activity.example.json 到 activities/，按照 docs/content/README.md 填字段。五条样例已经填入新版脚本的主要结构，不代表店铺、价格或任务已核验。

1. 文档候选 → 官方/商家资料核对 → 脚本 → 精确坐标 → 现场核验 → 独立试玩 → 版权/费用审核 → 发布审批。
2. 用 templates/verification.md 记录每项观察点、访问规则、可见线索及备用点，不在仓库记录私人联系方式或个人出行轨迹。
3. 地址、时间、价格冲突保留在 referenceNotes；核验成功后才填正式字段及日期。
4. 同一 ID 不改成另一活动。12月7日版本的 LI-002 已是新内容，旧12月5日原型不能直接合并；如迁移旧用户成绩需单独方案。
5. 每条活动提交变更日志：字段/原因/证据/核验日期/受影响任务版本。
6. 运行 python3 scripts/validate_content.py；PR 附检查输出和缺失项。

只有获得发布批准的素材才进入 public/assets。内部Excel、Word、核验原始材料可存团队私有共享位置，仓库只保存必要摘录和脱敏证据引用。
