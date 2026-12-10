# 导航恢复与开发指导

当前以URL为视图状态来源，不依赖浏览器保存完整游客档案。React初始化解析hash；游客身份与活动库读取完成后执行访问守卫，不再固定跳转Atlas。

## 地址示例

- `#/atlas?map=sentosa&zoom=1.2`
- `#/journal`
- `#/discover?mode=explore&district=civic&q=architecture&cost=Free`
- `#/recommendations?district=sentosa&q=free+walk&cost=Free&source=match`
- `#/recommendations?district=sentosa&source=browse&activity=SE-003`

参数仅允许map/district/mode/q/cost/source/activity/zoom，以及entry页用于站内恢复的next。未知页回到Atlas；无效枚举使用默认值；q最多500字符；activity限制为活动ID格式；next只接受受控站内目标，不接受外站或循环entry。

## 历史行为

切换页面、选择地图街区、首次打开活动详情使用pushState。输入搜索条件、调整缩放与详情内切换活动用replaceState，避免每输入一个字产生历史项。返回/前进与hashchange重新解析当前URL，并关闭瞬时弹窗。

关闭活动详情时，有站内父历史项则回退；书签/直接打开没有站内父项则replace清除activity，不能把用户退出网站。刷新后仍可从history.state识别父项，历史状态仅存导航key、父hash和滚动位置。

导航key只用于区分本地历史项，由时间戳和递增序号生成，不是身份凭证。禁止依赖仅安全上下文可用的 `crypto.randomUUID()`，否则公网HTTP部署会在初始化历史状态时崩溃，只剩CSS背景。新增浏览器API时必须同时验证localhost和普通HTTP环境；HTTPS仍是正式部署的目标。

推荐由URL参数重新读取，不信任历史缓存。过期推荐请求被忽略，避免快速后退/前进时旧结果覆盖新页面。恢复过程不执行任何任务写入；完成结算仍由服务端runId幂等保护。

结算弹窗、Reset确认、笔记编辑框属于瞬时UI。刷新关闭这些弹窗；已保存笔记和完成记录在后端保留，未提交草稿不会恢复。输入探索描述会出现在搜索URL中，分享前应检查内容。

## 验证记录

自动化：6项导航测试，连同原有后端/奖励/存储测试共25项通过。覆盖参数往返、非法路径、建档恢复、外站next拒绝、敏感字段剔除、推荐身份与详情隔离。

HTTP兼容回归：移除浏览器crypto并固定时钟，同一毫秒生成1000个历史key不抛错且互不重复；此项加入后自动化共26项。

浏览器：Journal刷新/后退/前进；匹配推荐刷新；返回搜索恢复文字/街区/费用；详情刷新/后退/前进/关闭；直接链接关闭留在站内；新游客建档回到Quest详情；不存在活动提示回退。导航操作前后原有45XP保持不变。

以后新增页面先加入pages白名单，再写渲染与恢复行为；新增URL参数必须更新解析/序列化、此文档和测试。不能直接在页面组件中调用history.pushState绕过统一入口。
