# API 接口与撰写指导

同源 `/api` JSON。私有接口均验证 HttpOnly Cookie 对应游客；路径guestId不是凭证。失败结构 `{error,code}`，使用400输入错误、401身份缺失、404不存在、409任务冲突/不可用、429限流、500内部错误。前端不得把HTTP失败当成功。

## 公共接口

| 方法 | 路径 | 输入与返回 |
| --- | --- | --- |
| GET | /health | `{ok,demo}` |
| GET | /config | 版本、等级、外观配置 |
| GET | /districts | `{items}` 五区与示意坐标 |
| GET | /activities | 可选mode=discover/explore、district；`{items}` |
| GET | /activities/:id | 公开活动，不返回主主题/答案/未揭示提示 |
| POST | /discover | `{query,district?,cost?}` → `{items,status,degraded}` |
| GET | /explore | query/district/cost → Quest列表 |
| POST | /recommend | `{query,mode,district?,cost?}`，统一推荐兼容接口 |
| POST | /guests | `{name?,avatar?}`，设置Cookie，返回档案 |

## 游客接口（前缀 /guests/:guestId）

| 方法 | 后缀 | 输入与行为 |
| --- | --- | --- |
| GET | 空 | 完整游客快照 |
| PATCH | 空 | `{name?,avatar?,outfit?}`；外观等级服务器校验 |
| POST | /session/start | `{activityId}`；返回快照含active.id(runId) |
| PATCH | /session/pause | 保留答案与提示 |
| PATCH | /session/resume | 恢复；若内容更版，清答案/提示并加载新版本 |
| PATCH | /session/hint | 最多3级，返回已揭示hintsList |
| POST | /session/answer | `{answer}`；单选传A/B/C，简答传文字；返回correct/feedback及快照 |
| DELETE | /session/abandon | 清本次执行 |
| POST | /activities/:id/complete | `{runId}`；服务端结算，返回record/unlocked/duplicate及快照 |
| GET | /journal | `{items}`历史快照 |
| PATCH | /journal/:entryId | `{note}`，最多1500字符，空串删除笔记 |
| GET | /favorites | `{items}` 活动ID列表 |
| POST | /favorites | `{activityId}` |
| DELETE | /favorites/:id | 取消收藏 |
| POST | /reset | `{confirm:true}` 清空成长和记录 |

快照包含guestId/profile/xp/level/active/records/favorites/badges。active含id/activity_id/version/status/hints/hintsList/answer/solved。金额、XP、判题和状态不接受客户端覆盖。

扩展时更新client/types.ts及本表，给出错误/空结果/并发语义。推荐不能确认预算、无障碍或实时营业等条件时，明确返回无匹配说明；不编造实时可用性。SQLite事务与唯一约束是正确性的边界，浏览器按钮disabled只是体验辅助。
