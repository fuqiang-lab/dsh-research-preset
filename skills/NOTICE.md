# 技能来源与许可

本目录下的技能均为第三方作品，原样或按目录改名复制，**版权归原作者**。本仓库的 MIT 许可只覆盖预设配置本身，不覆盖这些文件。

| 目录 | 上游仓库 | 提交 | 许可 |
|---|---|---|---|
| `natural-chinese` | [garden-cosmos/natural-chinese-protocol](https://github.com/garden-cosmos/natural-chinese-protocol) | `a6d4819` | MIT（见该目录 `LICENSE`，Copyright (c) 2026 garden.cosmos） |
| `nature-academic-search` | [Yuan1z0825/nature-skills](https://github.com/Yuan1z0825/nature-skills) | `8488081` | Apache License 2.0 |
| `nature-paper-card` | 同上 | `8488081` | Apache License 2.0 |
| `nature-ref-verifier` | 同上 | `8488081` | Apache License 2.0 |
| `nature-reviewer` | 同上 | `8488081` | Apache License 2.0 |
| `nature-shared` | 同上 | `8488081` | Apache License 2.0 |
| `nature-writing` | 同上 | `8488081` | Apache License 2.0 |
| `matplotlib` | [holtzy/dataviz-skills](https://github.com/holtzy/dataviz-skills) | `4a3b72b` | MIT |
| `ggplot2` | 同上 | `4a3b72b` | MIT |
| `roast-my-chart` | 同上 | `4a3b72b` | MIT（该目录另含 `LICENSE.txt`） |
| `inspiration` | 同上 | `4a3b72b` | MIT |
| `stop-slop` | [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | `8da1f03` | MIT（见该目录 `LICENSE`，Copyright (c) 2025 Hardik Pandya） |
| `stop-ai-slop-zh` | [VincentOld/stop-slop-zh](https://github.com/VincentOld/stop-slop-zh) | `42305b6` | MIT（见该目录 `LICENSE`，Copyright (c) 2026 文森 (Wen Sen)） |
| `cn-humanizer-academic` | [ranranrannervous/cn-humanizer-academic](https://github.com/ranranrannervous/cn-humanizer-academic) | `55636fb` | MIT（上游 `.claude-plugin/plugin.json` 声明 license: MIT；上游未附 LICENSE 文件，本目录仅含 SKILL.md） |

说明：

- `natural-chinese` 原目录名为 `natural-chinese-protocol`，复制时按 `SKILL.md` 的 `name` 字段改为 `natural-chinese`；内容未改，复制时带来的嵌套 `.git` 已移除。
- `stop-ai-slop-zh` 上游仓库名为 `VincentOld/stop-slop-zh`，复制时按 `SKILL.md` 的 `name` 字段（`stop-ai-slop-zh`）改为现目录名；内容未改，嵌套 `.git` 已移除。
- `stop-slop` 与 `stop-ai-slop-zh` 是两套独立规则：前者针对英文 AI 写作痕迹，后者明确声明不是前者的翻译，为中文重写。中文场景优先用 `stop-ai-slop-zh`。
- `cn-humanizer-academic` 按上游目录名原样复制，内容未改。它与 `stop-ai-slop-zh` 目标不同：后者修的是「像 AI 写的」文风，前者改的是 BERT 语义分类器抓的结构指纹，两者可配合使用。
- `cn-humanizer-academic` 的 `SKILL.md` 声明 `allowed-tools: Read/Write/Edit`（Claude Code 工具名），在 DSH 下对应文件读取与 `str_replace_editor`，不额外声明 MCP 依赖。
- `nature-skills` 系列技能彼此通过 `../nature-shared/...` 相对路径引用，`nature-shared` 因此一并预置。
- `nature-academic-search` 的搜索工具清单面向 MCP 工具（`search_papers`、`search_scopus` 等）。本仓库不附带这些 MCP 服务；未接入时该技能可用的是检索策略、MeSH 检索式、去重与引文核对方论部分。

- `dataviz-skills` 的四个技能按上游目录名原样复制，未改名；`inspiration/tests/` 是上游自带测试，一并保留。
- `inspiration` 需要联网：`scripts/search_viz.py` 读取 `dataviz-inspiration.com/viz-list.json` 与 `datavizindex.fr/api/blocks` 两个公开端点，缓存 24 小时。经验证本机到 datavizindex.fr 返回 HTTP 403，此时脚本降级为只用单源并打 warning，不报错退出。
- `inspiration` 上游测试在非 UTF-8 locale 的 Windows 上有 2 项失败：`test_markdown_credits_each_source_used` 是控制台编码问题（输出串里的右单引号被按本地代码页解码成乱码），`test_dvi_items_are_normalized` 依赖被 403 的 datavizindex 语义。其余 32 项通过。此为用户环境缺陷，不是本仓库引入。
- `matplotlib`、`ggplot2`、`roast-my-chart` 为纯 Markdown 规则集，无运行时依赖，无需联网。

如需更新技能，请回到上游仓库拉取，不要只在本仓库内修改。