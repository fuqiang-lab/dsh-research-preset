# 科研模式 · DSH Agent Preset

DeepSeek Harness 的 agent 预设「科研模式」（preset id: `research`）：证据优先的科研 agent，用于文献检索与梳理、实验设计、论文撰写与引用核验。

## 组成

- **工具面**：与 DSH 内置 `standard` 预设逐条一致（常规工具挂载），差异只有两处：
  1. `persona` 换成科研助理设定：用 XML 标签分节（角色、约束、问题澄清、术语、写作、批判性反馈、不可核验处理、输出格式、示例），含真实性、可追溯、权限、原稿保护四条不可协商约束，并要求新研究问题先与用户澄清再动手。
  2. `skill-filesystem` 增加 `customSkillDirs`，指向本包随附的 `skills/`。
- **刻意不挂 `tool-plugin-manager`**：该行的 `!!js` 条件依赖 `ctx.get('profileContext')`，在 preset 作用域内取不到实例，只会失活并留下诊断噪音。

## 预置技能

| 目录 | 作用 |
|---|---|
| `natural-chinese` | 中文写作去 AI 痕迹 |
| `nature-academic-search` | 文献检索：多源检索策略、MeSH 检索式、去重、引文核对 |
| `nature-paper-card` | 论文解读：证据链精读卡 |
| `nature-reviewer` | 模拟同行评审与稿件一致性审计 |
| `nature-writing` | 论文撰写与论证重构（含综述） |
| `nature-ref-verifier` | 参考文献逐字段多源核验 |
| `nature-shared` | 上两者的共享参考依赖，不独立触发 |
| `matplotlib` | 科研配图：出版级 Python 绘图规范（Matplotlib / Seaborn） |
| `ggplot2` | 科研配图：出版级 R 绘图规范 |
| `roast-my-chart` | 投稿前配图自检：61 条图错清单逐条核查 |
| `inspiration` | 绘图前找参考：检索已发布图表并给出出处（需联网） |
| `stop-slop` | 英文写作去 AI 痕迹：删虚词套路、拆固定句式、评分自检 |
| `stop-ai-slop-zh` | 中文写作去 AI 痕迹：八条改写规则 + 五维评分（非英文版翻译） |
| `cn-humanizer-academic` | 中文学术论文降 AIGC 检测率：7 条硬性约束 + 5 大语义级重写策略（针对知网/维普/PaperPass 的 BERT 分类器） |

技能来源见 [`skills/NOTICE.md`](skills/NOTICE.md)。

## 安装

已发布到 npm 的包名为 `dsh-research-preset`。

在 DSH 会话里用 `plugin_manager` 直接安装：

```
plugin_manager { "action": "install_bundle", "target": "dsh-research-preset" }
```

或开发时用本地路径安装：

```
plugin_manager { "action": "install_bundle", "target": "<本目录绝对路径>" }
```

或用依赖声明挂到 profile：

```json
"dependencies": { "dsh-research-preset": "^1.0.0" }
```

本地开发时可改为 `"link:<本目录绝对路径>"`。

修改 `cordis.patch.yml` 后，用 `plugin_manager` 对该 bundle 做一次 disable/enable 即可重新加载；已开启的会话保持启动时的插件版本，新行为要在新会话里验证。

## 目录

- `package.json` — bundle 清单，`dsh.bundle.patch` 指向 `cordis.patch.yml`
- `cordis.patch.yml` — 预设声明（`insert` 一条 `preset-research`）
- `skills/` — 随包预置的技能
- `src/skill-filesystem-importer.js` — 备用侧车，当前未被 `cordis.patch.yml` 引用，见文件头注释

## 已知状态

- 当前版本面向 DSH 0.3.0-rc.1，已按 0.2.3-alpha.2 的改名迁移 Office 工具行：`@deepseek-ai/dsh-tool-office` → `@deepseek-ai/dsh-tool-document`（工具名 `office_*` → `document_*`）。
- `nature-reviewer`、`nature-shared` 的正文会路由到 `nature-response`、`nature-polishing`、`nature-reader`，这些技能本仓库未预置，路由目标会落空。

## 许可

本仓库的预设配置为 MIT。`skills/` 下的第三方技能遵循各自原始许可，见 [`skills/NOTICE.md`](skills/NOTICE.md)。
