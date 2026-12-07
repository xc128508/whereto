# docs/product-spec 从这里开始

本分支的专属撰写指导见 [完整指导](docs/branches/product.md)。


使用者：产品。主要工作路径：docs/product/、templates/requirement.md、templates/test-record.md。

## 首次交付

先逐项处理D01–D12，再写Discover/Explore、Experience确认、Quest判题、XP、收藏/暂停/重置的验收条件。

## 每个文件怎么写

先读工作目录README，复制templates对应模板。文件内写目的、字段/插槽解释、填写示例、未知项、来源/版本和验收；中文指导配英文用户文案。不要只交空文件夹。JSON注释写旁边README，TS/CSS在文件顶部简述契约。

## 完成标准

每项规则有触发、结果、错误分支和验收；建议与已确认分开，日期与审批角色完整。

## 提交与交接

首轮可在docs/product-spec提交；后续从最新develop开短期任务分支。PR说明问题、变更路径、验证证据、未决项与需要谁评审。角色工作提交develop；集成通过才进main。不要未经沟通覆盖其他角色共享文件，不提交密钥或私人数据。
