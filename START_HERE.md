# 团队首次使用指南

技术负责人先读 README 和 docs/engineering，产品先处理 docs/product/decisions.md，美术先读 docs/design，内容先读 content/README.md。

## 第一次使用 Git

```sh
git clone https://github.com/xc128508/whereto.git
cd whereto
git fetch origin
# 按角色选一个，不要把下列四条全部执行
# git switch --track origin/feat/art-design
# git switch --track origin/content/activity-data
# git switch --track origin/docs/product-spec
# git switch --track origin/feat/frontend
```

修改前先看本目录 README；模板中的“填写指导”保留，另写实际内容。“待确认”不是“已完成”。不熟悉 Git 的成员也可在 GitHub 切到自己的分支编辑文字、上传素材，然后提交 PR。

## 每次小任务

```sh
git fetch origin
git switch develop
git pull --ff-only origin develop
git switch -c feat/your-small-task
# 编辑、校验后，只添加本次相关文件
git add path/to/changed-file
git commit -m "docs: describe this change"
git push -u origin feat/your-small-task
```

PR base 选择 develop，填写问题、修改文件、验证结果、截图/证据、待确认项。技术负责人集成后统一发布。main 不直接推送；仓库是否配置了保护规则以 GitHub Settings 为准，本文不代表保护已启用。

团队成员账号尚未提供，未发送邀请；由所有者按实际成员账号配置协作者。不要在文件里填密码、Token 或 API Key。
