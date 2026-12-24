# 界面模板库 · 小组协作

首次使用：接受仓库邀请后，克隆仓库或下载 ZIP 并解压，保留原目录结构。只看模板不需要安装 Skill 或 Node.js。

打开 index.html → 点图查看演示 → 切换长标题与指标数量 → 返回目录选用并复制指令 → 在已打开目标项目的开发助手中发送。浏览器不允许复制时，手动复制底部指令。选图不会自行写项目。

目录缩略图打开 examples 中的两套原版单文件大屏。templates 下是供开发接入的简化 CSS 皮肤和贴图，不等同于完整原版。通用字号与间距见 foundation.css，大屏专用布局见 dashboard.css，模拟数据示例见 demo.html。脚本只负责取包，接入业务由 Coding 助手完成。

## 开发安装

使用 Node.js 18 以上。将单独交付的 apply-ui-template 文件夹放入项目 .agents/skills/ 或个人技能目录。为开发助手进程设置 UI_LIBRARY 为本库绝对路径。仅本机试点已设默认路径。重新打开任务，输入“$apply-ui-template 先看可用模板”。

## 版本发布与远程接入

发布者以 编号@版本 打标签，如 jade@1.0.0。每个标签必须包含同版 foundation.css、dashboard.css 与对应 templates 子目录。不要重用或移动已发布标签。

开发端只需同步 catalog.json、catalog.js、hashes.json、index.html、规范.md 和 previews。想看在线演示时在 catalog.json 的 demo 字段配置获准的内网演示链接并重新构建；否则需本地完整库。设置 UI_GIT_REMOTE 为内网 SSH 或 HTTPS 仓库地址，通过系统 Git 认证。未设置时读 UI_LIBRARY 内的本地模板。

缓存命中按版本与清单校验，不自动升级。未命中时按标签浅取，使用 blob:none；不支持过滤的 Git 服务可能传输更多对象，目标目录仅写所选模板。哈希清单须通过可信渠道同步。每次更换版本请在新目录导入，保留旧版便于切回。

## 新增模板

在 templates 下新增编号目录，放 skin.css 及其引用的同级静态文件（英文字母、数字、下划线或短横线）。按 catalog.json 现有条目登记唯一编号与版本，提供 previews/编号.jpg，在库根目录运行 node build.mjs 更新目录与校验清单。发布前对照规范.md 逐项验收。禁止把业务数据、令牌或原项目整体带入模板。
