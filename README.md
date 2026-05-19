# Claudian 双模型工作台小白互动指南

这个仓库把 Obsidian 教材《Claudian 双模型工作台配置实战指南》做成一个适合 GitHub 发布的互动项目：小白可以先看网页理解整体逻辑，再按清单操作；也可以把这个项目交给 Codex，让 Codex 陪你只读检查本机环境并继续配置。

## 你会学会什么

- 为什么 Claudian 不是模型，而是 Obsidian 里的 AI 工作台入口。
- 为什么 Claude Code 和 Codex 要分别安装 CLI、登录、填写路径。
- 为什么 Codex provider 需要同时填写路径和打开开关。
- 遇到 `npm`、`claude`、`codex` 找不到时，应该按什么顺序排查。
- API Key、token、auth.json 这类敏感信息为什么不能发给网页 AI 或公开仓库。

## 怎么打开互动网页

最简单方式：

```bash
python3 -m http.server 4173
```

然后浏览器打开：

```text
http://localhost:4173
```

如果你只是想快速预览，也可以直接打开 `index.html`。

## 两种使用方式

### 方式 A：自己跟着做

1. 打开互动网页。
2. 先看“这篇文档到底在讲什么”。
3. 按“学习路线”从第 1 站走到第 6 站。
4. 做完选择题练习。
5. 用操作清单确认每一步是否真的完成。
6. 对照“原文截图”确认界面位置。

### 方式 B：把项目交给 Codex

把下面这段话复制给 Codex：

```text
请你根据这个 GitHub 项目帮我配置 Claudian 双模型工作台。先只读检查，不要修改文件，不要提交/上传/删除。请先确认：Node.js、npm、Obsidian、BRAT、Claudian、Claude Code CLI、Codex CLI、登录状态、CLI 路径、Claudian provider 开关。每一步都告诉我：为什么做、具体命令、成功标志、失败怎么排查。涉及 API Key、auth.json、token 时必须脱敏，不要输出密钥值。
```

## 仓库结构

```text
.
├── index.html
├── styles.css
├── app.js
├── assets
│   ├── illustrations     # ChatGPT 生成的 8 张手绘理解图
│   └── screenshots       # 源教材的 18 张配置截图
└── docs
    ├── beginner-guide.md
    └── codex-handoff.md
```

## 面向小白的核心解释

可以把整套东西理解成一个会诊系统：

- Obsidian 是病历系统，所有资料都在这里。
- Claudian 是会诊入口，把 AI 面板放进 Obsidian。
- Claude Code 像擅长长文理解、资料整理和课程协作的专家。
- Codex 像擅长代码、命令和工程项目的专家。
- 模型选择器就是叫不同专家会诊的按钮。

## 安全边界

- 不要把 API Key、token、auth.json 内容贴到公开仓库。
- 不要让网页 AI 或陌生表单“帮你检查密钥”。
- Codex 协助检查时，要求它先只读，不要自动修改本机配置。
- 如果要提交到 GitHub，先检查没有密钥、截图里没有隐私信息。

## 素材说明

- `assets/illustrations/`：使用 ChatGPT 生图生成的 8 张日式手绘风格解释图。
- `assets/screenshots/`：来自本地 Obsidian 教材资产，用于对照真实操作界面。
- 页面文字由本仓库维护，不依赖图片内文字，因此更适合小白阅读。

源教材来自本机 Obsidian 教学笔记《Claude完全使用手册2026：Claudian 双模型工作台配置实战指南》，原始来源标注为 @alin_zone 的 Claudian 配置分享。公开发布前请再次确认截图中没有私人信息。

## 发布到 GitHub Pages

这个项目是纯静态网页。发布到 GitHub 后，可以在仓库设置里启用 GitHub Pages：

1. Settings
2. Pages
3. Source 选择 `Deploy from a branch`
4. Branch 选择 `main`
5. Folder 选择 `/root`

保存后等待 GitHub 生成 Pages 链接即可。
