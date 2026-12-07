# 数据字段与撰写指导

先读 content/README.md。`content/candidates.json` 为20条候选索引；`content/activities/*.json` 为最新五条完整脚本的结构化草稿。内容全为 Pending Verification，内部目录不得直接当生产数据发布。

| 字段 | 怎么填写 |
| --- | --- |
| id / version | 大写街区前缀+三位数字；id永久稳定，version整数递增 |
| title / description | 用户端英文；不要直贴中文策划或编造现场事实 |
| district / area | 五街区枚举；Core或Extended，需地理核验 |
| mode / type | Discover+experience；Explore+quest |
| theme / tags | 一个主主题用于检索；tags推荐最多3个，超量展示前三个 |
| location | name/address/postalCode/coordinates；未知用UNKNOWN，非(0,0) |
| hours / durationMin | 有核验再写正式数值；否则UNKNOWN |
| cost | category 为 Free/Paid/Optional/Unknown；status 独立记录核验状态；amount未知不填0 |
| referenceNotes | 文档给出的原始线索；不是用户端正式事实 |
| xp | 当前工作基线experience15，quest30；不可让AI决定 |
| completion | experience:self_confirm；quest:rule_answer |
| quest | kind/question/options/correctOptionId/hints；最多三级，最后一级可揭示答案 |
| verification | 五门槛、状态、核验日期及来源；本次整理不能冒充现场核验 |
| image | 未获得许可写UNKNOWN；真实照片与原创概念图分开 |

状态 Draft / Pending Verification / Verified / Active / Temporarily Unavailable / Retired。UNKNOWN表示未知、PENDING_VERIFICATION表示已有线索待确认、NOT_COLLECTED尚未收集、N/A不适用，不能用空字符串替代。

正式导出应只保留用户端需要字段，过滤私有研究笔记、核验人员信息。Active 必须有精确坐标与来源、营业/费用/可达性、图片许可及独立试玩证据；不能仅改status绕过门槛。
