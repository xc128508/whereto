# 美术交付指导

主分支 feat/art-design。先交一个桌面1440×900和手机390×844的活动详情页，再做公共组件。Figma 按 Design System、Components、Assets、Desktop、Mobile、Prototype 分页，提供可查看设计信息的链接，不填写个人账号密码。

## 每个设计文件写什么

写用途、组件名称、尺寸、断点、默认/悬停/选中/禁用状态、图层及素材路径、字体许可、未知项。模板见 templates/design-handoff.md；素材逐项登记 templates/asset-manifest.csv。

视觉方向：复古 RPG、羊皮纸、紫金边框、花卉、旅行手账。颜色和间距见 src/styles/tokens.css，属于初始建议。标题古典衬线、正文优先易读；装饰背景与文字独立。

六插槽：3:4 图片、最多两行标题、最多三标签、简短介绍、时间/费用/地点/XP、Start/收藏。桌面约40/60，手机纵向；详情可 Read More。缺失显示 To be confirmed，不能补成 Free。点击目标至少44px，装饰 pointer-events:none；测试长标题、无图、长介绍、无结果、键盘访问。

图片优先 WebP/JPG；边角花卉透明PNG/SVG；图标SVG；按钮文字由代码渲染。命名英文小写连字符。不能只交整页截图，不用AI图冒充现场照片。字体和素材无许可先留内部清单，不放 public。
