# Claudian 双模型工作台配置：小白版操作指南

这份指南来自 Obsidian 教材《Claudian 双模型工作台配置实战指南》。原文很完整，但信息量大；这个版本只保留你真正需要先理解和执行的主线。

## 1. 先理解：你到底要搭什么

你要搭的是：

```text
Obsidian 笔记库
  -> Claudian 插件
  -> Claude Code 通道
  -> Codex 通道
```

意思是：你以后可以在 Obsidian 里直接切换不同 AI 工具。需要整理长文、改课程、读资料时，可以用 Claude；需要写代码、跑命令、处理项目时，可以用 Codex。

## 2. 开始前准备

先确认你有这些东西：

- Obsidian。
- Node.js 和 npm。
- 终端：Mac 用 Terminal，Windows 用 PowerShell。
- ChatGPT 账号，用于 Codex 登录。
- Claude / Anthropic 订阅，或你信任的 Claude provider。

验证 Node.js：

```bash
node -v
npm -v
```

看到版本号才继续。

## 3. 安装 Claudian

Claudian 通过 BRAT 安装：

1. 在 Obsidian 里打开第三方插件。
2. 安装并启用 BRAT。
3. 进入 BRAT 设置。
4. 添加 beta plugin：

```text
https://github.com/YishenTu/claudian
```

完成后，Obsidian 左侧应该出现 Claudian 机器人入口。

## 4. 接入 Claude Code

安装：

```bash
npm install -g @anthropic-ai/claude-code
```

登录：

```bash
claude
```

找到路径：

```bash
which claude
```

Windows 用：

```powershell
where.exe claude
```

把你自己电脑输出的路径填到 Claudian 的 Claude tab。不要照抄截图里的路径。

## 5. 可选：第三方 provider

如果你没有 Claude 官方订阅，可以用 provider 试跑，但要注意：

- 免费活动会过期。
- 模型兼容性会变化。
- API Key 不能公开。
- 不要把 Key 发给网页 AI 或陌生工具。

这一节适合已经理解基础链路后再做。完全小白可以先跳过。

## 6. 接入 Codex

安装：

```bash
npm install -g @openai/codex
```

登录：

```bash
codex login
```

选择 ChatGPT 登录。

找到路径：

```bash
which codex
```

Windows 用：

```powershell
where.exe codex
```

回到 Claudian 的 Codex tab：

1. 打开 `Enable Codex provider`。
2. 粘贴你自己电脑输出的 Codex CLI 路径。

这两个动作缺一不可。

## 7. 最终验证

在 Claudian 面板里分别测试：

```text
你好
```

你需要确认：

- Claude 组能回复。
- Codex 组能回复。
- 左下角模型选择器能切换两组模型。

## 8. 最常见问题

| 现象 | 最可能原因 | 怎么办 |
|---|---|---|
| `npm` 找不到 | Node.js 没装好 | 重新安装 Node.js，重启终端 |
| `claude` 找不到 | Claude Code CLI 没装成功 | 重装 Claude Code CLI |
| `codex` 找不到 | Codex CLI 没装成功 | 重装 Codex CLI |
| 没有 Codex tab | Claudian 版本太旧 | 用 BRAT 更新 Claudian |
| 只有 Claude 没 Codex | Codex provider 开关没开 | 打开 `Enable Codex provider` |
| 填路径还是失败 | 路径复制错 | 重新运行 `which` 或 `where.exe` |

## 9. 完成后的能力

配置成功后，你的 Obsidian 就不是单纯写笔记，而是一个本地 AI 工作站。你可以把资料放在 vault 里，让不同 AI 根据任务分工协作。
