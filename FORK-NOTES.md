# Deep Island · Fork 说明（相对上游 fly-island 的全部差异）

本项目 fork 自 [flyl1u/fly-island](https://github.com/flyl1u/fly-island)（GPL-3.0）。此文件记录换牌时改动的一切对外契约与内部命名，供后续开发和排查使用。上游原始 README 见 `README-upstream.md` / `README-upstream.en.md`。

## 换牌对照表

| 项目 | 上游 | 本项目 |
|---|---|---|
| 应用名 / productName | fly-island | deep-island |
| Cargo 包名 / lib | focusd-island / focusd_island_lib | deep-island / deep_island_lib |
| 应用标识（=应用数据目录名） | com.focusd.island | com.deepisland.app |
| localStorage key 前缀 | focusd-island-* | deep-island-* |
| 开机自启注册表值 | FocuSD Island | Deep Island |
| 凭据管理器服务（翻译） | com.focusd.island.translation | com.deepisland.app.translation |
| 凭据管理器服务（邮箱） | com.focusd.island.qq-mail | com.deepisland.app.qq-mail |
| Agent hook 脚本 | focusd-agent-*.{cmd,ps1} | deep-agent-*.{cmd,ps1}（`src-tauri/src/agent_status/hooks/`） |
| Codex hook 块标记 | # BEGIN/END FocuSD Agent Status Hooks | # BEGIN/END Deep Island Agent Hooks |
| Claude hook 签名头 | X-FocuSD-Hook | X-Deep-Island-Hook |
| hook 签名（配置识别串） | focusd-agent- | deep-agent- |
| 会话回复标记 | `<!-- focusd-island: reply marker -->` | `<!-- deep-island: reply marker -->` |
| 回复标记规则文件 | rules/focusd-island-reply-marker.md | rules/deep-island-reply-marker.md |
| 诊断环境变量 | FOCUSD_VERIFY_NOTIFICATIONS 等 | DEEP_ISLAND_VERIFY_NOTIFICATIONS 等 |
| 窗口类名（翻译热键/审批热键等） | FocuSD* | DeepIsland* |
| 版本号 | 3.0.8 | 从 1.0.0 起（本分支自有版本线，当前见 `package.json`） |

## 有意保留的上游引用

- `PROJECT_REPO_URL`（`src/features/updater/projectLinks.ts`）、「关于」页的交流群二维码 / 打赏码 / Star 链接：指向原项目，作为 GPL 署名。后续换成你自己的仓库与二维码即可。
- `EXTENSION_ID = "tixxin.focusd-island"`（`src-tauri/src/agent_status/editor_terminal.rs`）：上游作者已发布的 VSCode 扩展 ID，用于「点击会话跳转到编辑器终端」。改名会破坏该功能，除非你同时发布自己的扩展。
- `scripts/stop-running-island.mjs` 的 `IMAGE_NAMES`：首位是本项目的 `deep-island.exe`，另保留 `focusd-island.exe` / `fly-island.exe`，用于清理上游遗留进程。
- `src/features/agent-status/sounds/player.ts` 注释、`docs/` 与 `web-demo/` 内的上游文案：历史说明，未逐一改名。

## 关闭的功能

- **自动更新**：`tauri.conf.json → plugins.updater.endpoints = []`，不会从上游仓库拉取更新。前端「检查更新」会静默失败。要启用自己的更新通道：发布时填入你自己的 latest.json 端点 + 签名公钥（流程见 `docs/updater.md`）。

## 融合 Lume 灵动岛功能（2026-12-14）

在上游功能之外，参考 [Lume Desktop](https://github.com/HloongDev/Lumedesktop)（AGPL-3.0）的灵动岛，用本项目的 React 技术栈**重新实现**了一批桌面组件。**未复制 Lume 的任何源代码**，因此这些组件不受 Lume 的 AGPL-3.0 与商标条款约束；本项目不使用 “Lume” 名称、标志或图标。

- 新增岛页面与 `features/` 目录：`clock`（时钟，六种表盘）、`countdown`（倒数日）、`pomodoro`（番茄钟）、`calendar`（日历 + 农历 / 节气 / 节日 + 天气）、`performance`（CPU / 内存 / 电量）。均默认关闭，在「设置 → 桌面组件」开启。
- 新增只读 Tauri 命令 `get_system_load`（`src-tauri/src/system/performance.rs`，底层 `win32/system_metrics.rs`）。不含 GPU。
- 新增外观项 `islandMaterial`（纯色 / 磨砂 / 亚克力）、`islandAnimationSpeed`（慢 / 正常 / 快），行为项 `revealOnPlayback`（播放时弹出）。
- `deep-island-settings` 新增字段与 `pageOrder` 新增可选项，详见 [docs/architecture/contracts.md](docs/architecture/contracts.md)。
- 新增依赖：`lunar-javascript`（MIT，农历）；天气用 Open-Meteo 免费接口（无 key）。
## 首次运行注意

- 由于应用标识变了，deep-island 的数据目录是 `%APPDATA%\com.deepisland.app`，与上游互不干扰，可以并存安装。
- AI Agent 状态灯需要在「设置 → 连接」重新安装钩子（写入 `~/.claude/settings.json` / `~/.codex/config.toml` 的块已换新标记）。
