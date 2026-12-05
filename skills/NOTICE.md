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

说明：

- `natural-chinese` 原目录名为 `natural-chinese-protocol`，复制时按 `SKILL.md` 的 `name` 字段改为 `natural-chinese`；内容未改，复制时带来的嵌套 `.git` 已移除。
- `nature-skills` 系列技能彼此通过 `../nature-shared/...` 相对路径引用，`nature-shared` 因此一并预置。
- `nature-academic-search` 的搜索工具清单面向 MCP 工具（`search_papers`、`search_scopus` 等）。本仓库不附带这些 MCP 服务；未接入时该技能可用的是检索策略、MeSH 检索式、去重与引文核对方论部分。

如需更新技能，请回到上游仓库拉取，不要只在本仓库内修改。