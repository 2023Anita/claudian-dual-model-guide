# 交给 Codex 的协作提示词

如果你希望 Codex 帮你继续操作，请复制下面这段提示词。

```text
请你根据这个 GitHub 项目帮我配置 Claudian 双模型工作台。

要求：
1. 先只读检查，不要修改文件，不要提交/上传/删除。
2. 不要输出 API Key、token、auth.json、浏览器 Cookie 或任何密钥值。
3. 先确认 Node.js、npm、Obsidian、BRAT、Claudian、Claude Code CLI、Codex CLI 是否存在。
4. 分别检查 claude 和 codex 的真实路径。
5. 如果需要我在 Obsidian UI 里操作，请告诉我具体路径，不要假装已经点过。
6. 每一步都告诉我：为什么做、具体命令、成功标志、失败怎么排查。
7. 如果涉及 git commit、push、删除文件、修改系统配置，必须先停下来问我确认。

目标：
让我在 Obsidian 的 Claudian 面板里能切换 Claude 和 Codex 两组模型，并分别发送“你好”得到回复。
```

## 推荐检查顺序

```text
Node.js / npm
  -> Obsidian 与第三方插件
  -> BRAT
  -> Claudian
  -> Claude Code CLI
  -> Claude CLI path
  -> Codex CLI
  -> Codex login
  -> Codex CLI path
  -> Claudian provider 开关
  -> 双模型回复验证
```
