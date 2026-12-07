# content/activity-data 从这里开始

本分支的专属撰写指导见 [完整指导](docs/branches/content.md)。


使用者：内容。主要工作路径：content/、docs/content/、templates/activity.example.json、templates/verification.md。

## 首次交付

先核对20条候选，再完成新五条的英文卡片、地点、营业、费用、预约、来源；核验后递增版本。

## 每个文件怎么写

先读工作目录README，复制templates对应模板。文件内写目的、字段/插槽解释、填写示例、未知项、来源/版本和验收；中文指导配英文用户文案。不要只交空文件夹。JSON注释写旁边README，TS/CSS在文件顶部简述契约。

## 完成标准

所有ID唯一，UNKNOWN不冒充免费，source/status/license可追踪；运行内容检查。

## 提交与交接

首轮可在content/activity-data提交；后续从最新develop开短期任务分支。PR说明问题、变更路径、验证证据、未决项与需要谁评审。角色工作提交develop；集成通过才进main。不要未经沟通覆盖其他角色共享文件，不提交密钥或私人数据。
