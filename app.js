const routeSteps = [
  {
    kicker: "第 1 站",
    title: "准备环境",
    image: "./assets/illustrations/concept-02.png",
    why: "先确认电脑能安装命令行工具，也能打开 Obsidian 和终端。",
    actions: ["安装或确认 Node.js", "运行 node -v 和 npm -v", "准备 ChatGPT 账号、Claude 或 provider 来源"],
    check: "成功标志：node 和 npm 都能输出版本号。"
  },
  {
    kicker: "第 2 站",
    title: "安装 Claudian",
    image: "./assets/illustrations/concept-03.png",
    why: "Claudian 是 Obsidian 里的 AI 工作台外壳，BRAT 用来安装这个 beta 插件。",
    actions: ["启用 Obsidian 第三方插件", "安装并启用 BRAT", "用 BRAT 添加 YishenTu/claudian"],
    check: "成功标志：Obsidian 左侧出现 Claudian 机器人入口。"
  },
  {
    kicker: "第 3 站",
    title: "接入 Claude Code",
    image: "./assets/illustrations/concept-04.png",
    why: "Claudian 要调用 Claude，需要知道 claude 命令装在哪里。",
    actions: ["安装 Claude Code CLI", "完成 Claude 或 Anthropic 登录", "用 which claude / where.exe claude 获取路径", "把路径粘贴到 Claudian 的 Claude tab"],
    check: "成功标志：在 Claudian 里切到 Claude 后发送“你好”能回复。"
  },
  {
    kicker: "第 4 站",
    title: "可选 provider",
    image: "./assets/illustrations/concept-06.png",
    why: "没有官方订阅时，可以理解 provider 是模型服务来源，但 API Key 必须只在可信工具中使用。",
    actions: ["确认 provider 当前是否可用和收费", "只按官方或可信工具文档配置", "不要把 API Key 贴给网页 AI 或公开笔记"],
    check: "成功标志：替代 provider 能在 Claude Code 链路里正常回复。"
  },
  {
    kicker: "第 5 站",
    title: "接入 Codex",
    image: "./assets/illustrations/concept-05.png",
    why: "Codex 通道通常走 ChatGPT 登录授权，关键是同时填路径和打开 provider 开关。",
    actions: ["安装 Codex CLI", "运行 codex login 并选择 ChatGPT 登录", "用 which codex / where.exe codex 获取路径", "在 Codex tab 打开 Enable Codex provider"],
    check: "成功标志：模型菜单里出现 Codex 组，发送“你好”能回复。"
  },
  {
    kicker: "第 6 站",
    title: "最终验证与排错",
    image: "./assets/illustrations/concept-07.png",
    why: "最后不要只看“装过了”，要确认两条通道都真的能在 Claudian 里切换和回复。",
    actions: ["检查 Claude 组和 Codex 组是否都出现", "分别发送一句测试消息", "失败时按 npm、CLI 路径、插件版本、provider 开关顺序排查"],
    check: "成功标志：同一个 Obsidian 面板里能按任务切换 Claude 和 Codex。"
  }
];

const quizItems = [
  {
    question: "Claudian 在这套系统里最像什么？",
    options: ["Obsidian 里的 AI 工作台入口", "一个新的云端笔记软件", "用来替代 Node.js 的工具"],
    answer: 0,
    feedback: "对。Claudian 本身不是模型，它负责把 Claude Code / Codex 这类工具接进 Obsidian。"
  },
  {
    question: "为什么不能直接照抄截图里的 CLI 路径？",
    options: ["因为每台电脑安装位置可能不同", "因为截图里的路径一定过期", "因为 Obsidian 不接受路径"],
    answer: 0,
    feedback: "对。路径必须来自你自己电脑的 which claude / which codex 或 where.exe 输出。"
  },
  {
    question: "Codex provider 看不到时，最容易漏掉哪一步？",
    options: ["打开 Enable Codex provider 开关", "给电脑换壁纸", "把 README 改成英文"],
    answer: 0,
    feedback: "对。只填 Codex CLI path 不够，总开关也必须打开。"
  },
  {
    question: "API Key 最安全的处理方式是什么？",
    options: ["只放在可信本地工具或官方后台，不发给陌生网页", "截图发给朋友帮忙看", "贴到公开 GitHub issue 里"],
    answer: 0,
    feedback: "对。API Key、token、auth.json 内容都要脱敏，不能公开。"
  },
  {
    question: "Claude 和 Codex 应该怎么选？",
    options: ["按任务选择：长文理解偏 Claude，工程执行偏 Codex", "永远只用一个", "看哪个按钮颜色更好看"],
    answer: 0,
    feedback: "对。双模型工作台的价值就是按任务切换，而不是争一个绝对最强。"
  },
  {
    question: "配置完成后，最可靠的验收方式是什么？",
    options: ["在 Claudian 里分别切 Claude 和 Codex，发送测试消息", "只看 npm install 没报错", "只看插件列表有名字"],
    answer: 0,
    feedback: "对。真正验收要看两条通道在 Obsidian 里都能回复。"
  }
];

const checklistItems = [
  "node -v 能输出版本号",
  "npm -v 能输出版本号",
  "Obsidian 已允许第三方插件",
  "BRAT 已安装并启用",
  "BRAT 已添加 Claudian 仓库",
  "Obsidian 左侧出现 Claudian 入口",
  "Claude Code CLI 已安装并可登录",
  "已复制自己电脑的 Claude CLI 路径",
  "Claudian 的 Claude tab 已填路径",
  "Codex CLI 已安装并完成 ChatGPT 登录",
  "Claudian 的 Codex tab 已填路径并打开 provider",
  "模型菜单能切换 Claude 和 Codex"
];

const screenshots = [
  ["01", "整体工作台结构"],
  ["02", "Node.js / npm 验证"],
  ["03", "通过 BRAT 更新 Claudian"],
  ["04", "打开第三方插件入口"],
  ["05", "安装 BRAT"],
  ["06", "BRAT 添加 beta 插件入口"],
  ["07", "输入 Claudian 仓库地址"],
  ["08", "启用 Claudian"],
  ["09", "获取 Claude CLI 路径"],
  ["10", "填写 Claude CLI 路径"],
  ["11", "OpenRouter API Key 页面"],
  ["12", "查找模型 ID"],
  ["13", "CC Switch 添加 provider"],
  ["14", "启用 OpenRouter provider"],
  ["15", "Claude provider 验证"],
  ["16", "获取 Codex CLI 路径"],
  ["17", "打开 Codex provider"],
  ["18", "双模型菜单验证"]
];

const $ = (selector) => document.querySelector(selector);

function renderRoute(index) {
  const step = routeSteps[index];
  $("#route-image").src = step.image;
  $("#route-kicker").textContent = step.kicker;
  $("#route-title").textContent = step.title;
  $("#route-why").textContent = step.why;
  $("#route-actions").innerHTML = step.actions.map((item) => `<li>${item}</li>`).join("");
  $("#route-check").textContent = step.check;

  document.querySelectorAll(".route-tab").forEach((tab, tabIndex) => {
    tab.classList.toggle("active", tabIndex === index);
  });
}

let quizIndex = 0;

function renderQuiz() {
  const item = quizItems[quizIndex];
  $("#quiz-progress").textContent = `题目 ${quizIndex + 1} / ${quizItems.length}`;
  $("#quiz-question").textContent = item.question;
  $("#quiz-feedback").textContent = "";
  $("#quiz-options").innerHTML = item.options
    .map((option, index) => `<button class="quiz-option" type="button" data-answer="${index}">${option}</button>`)
    .join("");
}

function renderChecklist() {
  const saved = JSON.parse(localStorage.getItem("claudianChecklist") || "[]");
  $("#checklist").innerHTML = checklistItems
    .map((item, index) => {
      const checked = saved.includes(index) ? "checked" : "";
      return `<label class="check-item"><input type="checkbox" data-check="${index}" ${checked} /><span>${item}</span></label>`;
    })
    .join("");
  updateProgress();
}

function updateProgress() {
  const checked = [...document.querySelectorAll("[data-check]:checked")].map((input) => Number(input.dataset.check));
  localStorage.setItem("claudianChecklist", JSON.stringify(checked));
  const percent = Math.round((checked.length / checklistItems.length) * 100);
  $("#progress-fill").style.width = `${percent}%`;
  $("#progress-text").textContent = `${checked.length} / ${checklistItems.length} 已完成`;
}

function renderScreenshots() {
  $("#shot-controls").innerHTML = screenshots
    .map(([num, title], index) => `<button class="shot-button ${index === 0 ? "active" : ""}" type="button" data-shot="${num}" data-title="${title}">${num}. ${title}</button>`)
    .join("");
}

document.querySelectorAll(".route-tab").forEach((tab) => {
  tab.addEventListener("click", () => renderRoute(Number(tab.dataset.step)));
});

$("#quiz-options").addEventListener("click", (event) => {
  const option = event.target.closest(".quiz-option");
  if (!option) return;
  const item = quizItems[quizIndex];
  const selected = Number(option.dataset.answer);
  document.querySelectorAll(".quiz-option").forEach((button, index) => {
    button.classList.toggle("correct", index === item.answer);
    button.classList.toggle("wrong", index === selected && selected !== item.answer);
  });
  $("#quiz-feedback").textContent = selected === item.answer ? item.feedback : `再想想：${item.feedback}`;
});

$("#quiz-prev").addEventListener("click", () => {
  quizIndex = (quizIndex - 1 + quizItems.length) % quizItems.length;
  renderQuiz();
});

$("#quiz-next").addEventListener("click", () => {
  quizIndex = (quizIndex + 1) % quizItems.length;
  renderQuiz();
});

$("#checklist").addEventListener("change", updateProgress);

$("#shot-controls").addEventListener("click", (event) => {
  const button = event.target.closest(".shot-button");
  if (!button) return;
  document.querySelectorAll(".shot-button").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  $("#shot-image").src = `./assets/screenshots/claudian-dual-model-${button.dataset.shot}.jpg`;
  $("#shot-caption").textContent = button.dataset.title;
});

$("#copy-prompt").addEventListener("click", async () => {
  const prompt = $("#codex-prompt").textContent;
  try {
    await navigator.clipboard.writeText(prompt);
    $("#copy-status").textContent = "已复制。";
  } catch {
    $("#copy-status").textContent = "浏览器不允许自动复制时，请手动选中文本复制。";
  }
});

renderRoute(0);
renderQuiz();
renderChecklist();
renderScreenshots();
