<div align="center">

# Deep Island

<p>Windows 超轻量的灵动岛：AI Agent 状态、音乐与同步歌词、剪贴板历史、快捷翻译、消息提醒、文件中转，以及时钟 / 日历 / 倒数日 / 番茄钟 / 性能等桌面组件。需要时展开，用完收起。</p>

<p>
  <img alt="Platform" src="https://img.shields.io/badge/platform-Windows-0078D4">
  <img alt="Tauri" src="https://img.shields.io/badge/Tauri-2-24C8DB">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB">
  <img alt="License" src="https://img.shields.io/badge/license-GPL--3.0-blue">
</p>

<p><a href="#english">English</a> · 简体中文</p>

</div>

## 这是什么

Deep Island 是一款 Windows 优先的桌面效率工具：屏幕顶部一座透明、无边框、始终置顶的小岛，把日常高频操作收进一个可折叠、可展开的悬浮岛里，减少窗口切换。它在需要时展开成一页面板，用完回到紧凑的胶囊形态；也可以贴边收成一条细线。

应用通过同一前端入口的 `?window=` 参数分发三个窗口：悬浮岛本体（`main`）、快捷翻译窗口（`translation`）、设置窗口（`settings`）。

## 功能

- **AI Agent 状态灯**：Claude Code / Codex / DeepSeek Harness（DSH）的会话实时显示在岛上；Agent 要运行命令或改文件时，直接在岛上允许或拒绝、回答它的提问；显示额度环与 DSH 余额环。
- **音乐与歌词**：通过 Windows 系统媒体会话（SMTC）控制播放，显示封面、波形、进度条和同步歌词；收起的岛也能显示当前一句歌词。可选安装网易云精准进度插件。
- **剪贴板历史**：图文混合记录、搜索、收藏、备注、一键复制回剪贴板，全局快捷键唤出。
- **快捷翻译**：全局快捷键打开，支持 DeepSeek、火山方舟、通义千问、Kimi、硅基流动、OpenAI 及自定义 OpenAI 兼容接口；可作为独立窗口或岛内页面。
- **待办、笔记与归档**：当天任务、当前任务、拖动排序、番茄钟倒计时、每日笔记、按日归档、Markdown 导出。
- **消息提醒**：QQ / 微信新消息弹卡提醒，多邮箱（IMAP）收信与岛内阅读。
- **文件中转**：文件拖到岛上暂存，换窗口后拖出 / 复制 / 打开，只记录路径不复制文件。
- **桌面组件**（在「设置 → 桌面组件」按需开启，默认全部关闭）：
  - **时钟**：简约 / 进度 / 数字 / 日期 / 翻页 / 像素 六种表盘。
  - **日历**：月历配农历、节气与节日，并显示所选城市的今日天气。
  - **倒数日**：距目标日期的天数，带标题与到期提醒。
  - **番茄钟**：15 / 25 / 30 / 45 / 50 分钟专注计时，换页仍继续走。
  - **性能**：整机 CPU、内存与笔记本电量。
- **外观**：胶囊 / 标准圆角、材质（纯色 / 磨砂 / 亚克力）、动画速度、透明度、折叠与展开大小、颜色、字体（含像素字体）、页面圆点拖动排序。

## 技术栈

- 前端：React 19 + TypeScript（strict）+ Vite 7，图标用 lucide-react，HTML 清理用 dompurify
- 桌面壳：Tauri 2（opener、updater、single-instance 插件）
- 原生能力：Rust 2021，`windows` crate（Win32 / WinRT）；`unsafe` 全部收在 `src-tauri/src/win32/`
- 农历：`lunar-javascript`（MIT）；天气：Open-Meteo 免费接口（无需 API key）
- 包管理：pnpm；前端测试：Node 内置 `node:test`

## 开发

```bash
pnpm install          # 安装依赖
pnpm tauri dev        # 桌面开发模式
pnpm dev              # 仅前端开发服务器
pnpm check            # 类型检查 + 回归页类型检查 + lint + 行数检查 + 单元测试
pnpm build            # 类型检查并构建前端
pnpm test:regression  # 浏览器回归页（无头 Chrome / Edge）
cargo test --manifest-path src-tauri/Cargo.toml   # Rust 单元测试
pnpm tauri build --no-bundle   # 仅生成 release 可执行文件
pnpm tauri build      # 完整打包
```

环境要求：Node 20+（仓库在 Node 24 下验证）、pnpm、Rust（MSVC 工具链）、Visual Studio C++ Build Tools、WebView2 运行时。

## 目录结构

```text
├── src/                 # React 前端：main.tsx → windows/ → features/ → components | lib | utils | i18n | styles
├── src-tauri/           # Tauri / Rust 桌面端：原生命令、后台服务、窗口管理；unsafe 全部收在 src/win32/
├── web-demo/            # 官网小岛实时演示（pnpm build:web-demo 独立构建）
├── tests/               # unit/ 前端单元测试、scripts/ 脚本测试、regression/ 浏览器回归页
├── scripts/             # 发布、签名、latest.json 生成，以及行数检查、回归页运行器等开发脚本
└── docs/                # 架构（architecture/）、设计约定（design/）、功能专题与排查记录
```

更详细的分层与子目录规则见 [AGENTS.md](AGENTS.md)、[src/AGENTS.md](src/AGENTS.md)、[src-tauri/AGENTS.md](src-tauri/AGENTS.md)，架构总览见 [docs/architecture/overview.md](docs/architecture/overview.md)。

## 致谢

Deep Island 站在两个开源项目的肩膀上，特此致谢：

- **[fly-island](https://github.com/flyl1u/fly-island)（原名 FocuSD Island，作者 [flyl1u](https://github.com/flyl1u)，GPL-3.0）** — 本项目的**代码基础**，fork 自该项目。灵动岛本体、AI Agent 状态、媒体与歌词、剪贴板、翻译、待办、消息提醒、文件中转、自动更新等核心功能都来自上游的出色工作。换牌改动与对外契约差异记录在 [FORK-NOTES.md](FORK-NOTES.md)，上游原始说明保留在 [README-upstream.md](README-upstream.md) / [README-upstream.en.md](README-upstream.en.md)。
- **[Lume Desktop](https://github.com/HloongDev/Lumedesktop)（作者 Lume，AGPL-3.0）** — 桌面组件（时钟、日历 / 农历 / 天气、倒数日、番茄钟、性能）的**功能与交互参考**。这些组件是用 Deep Island 自己的 React 技术栈**重新实现**的，**未复制 Lume 的任何源代码**，因此不受 Lume 的 AGPL-3.0 与商标条款约束；Deep Island 不使用 “Lume” 名称、标志或图标。

第三方组件：网易云进度插件（InfLink-rs、BetterNCM）为随包附带的 GPL-3.0 组件，版权归各自作者；农历计算用 MIT 许可的 `lunar-javascript`；天气数据来自 Open-Meteo。

## 许可

本项目以 **GPL-3.0** 协议开源，见 [LICENSE](LICENSE)。这与上游 fly-island 对 3.0.8 之后版本的许可一致。

> 自动更新端点默认置空（`tauri.conf.json → plugins.updater.endpoints = []`），不会从上游仓库拉取更新，应用内「检查更新」会静默失败。要启用自有更新通道，填入你自己的 `latest.json` 端点与签名公钥，流程见 [docs/updater.md](docs/updater.md)。「设置 → 关于」里的仓库、交流群二维码等链接仍指向上游，作为 GPL 署名；换成自己的渠道时一并替换。

---

<div align="center"><a id="english"></a>

## Deep Island (English)

</div>

Deep Island is a Windows-first desktop efficiency tool: a transparent, borderless, always-on-top island at the top of the screen that collects frequent actions into one collapsible, expandable capsule, cutting down window switching. It expands into a page panel when you need it and returns to a compact capsule when you are done; it can also tuck into a thin line at the screen edge.

A single front-end entry dispatches three windows by the `?window=` parameter: the island itself (`main`), the quick-translation window (`translation`), and the settings window (`settings`).

**Features:** an AI Agent status light (Claude Code / Codex / DeepSeek Harness sessions, with on-island approvals and usage rings), media control with synced lyrics, clipboard history, quick translation, tasks / notes / archive, QQ / WeChat / mail alerts, a file shelf, and desktop widgets you enable under **Settings → Widgets** (all off by default): a clock with six faces, a calendar with Chinese lunar dates / solar terms / festivals and today's weather, a countdown, a focus timer, and a performance monitor (CPU / memory / battery). Appearance covers capsule or standard corners, material (solid / frosted / acrylic), animation speed, opacity, sizes, colours and fonts.

**Stack:** React 19 + TypeScript (strict) + Vite 7; Tauri 2; Rust 2021 with the `windows` crate (all `unsafe` confined to `src-tauri/src/win32/`); `lunar-javascript` (MIT) for lunar dates and Open-Meteo for weather; pnpm, with `node:test` for front-end unit tests.

**Develop:** `pnpm install`, then `pnpm tauri dev` (desktop), `pnpm check` (typecheck + lint + size + unit tests), `pnpm build` (front end), `cargo test --manifest-path src-tauri/Cargo.toml` (Rust), `pnpm tauri build` (full package). Requires Node 20+, pnpm, the Rust MSVC toolchain, Visual Studio C++ Build Tools and the WebView2 runtime.

**Acknowledgements:** Deep Island builds on two open-source projects. It is **forked from [fly-island](https://github.com/flyl1u/fly-island)** (formerly FocuSD Island, by [flyl1u](https://github.com/flyl1u), GPL-3.0), which provides the island and all of its core features; rebranding differences are in [FORK-NOTES.md](FORK-NOTES.md) and the upstream READMEs are kept verbatim. The desktop widgets (clock, calendar/lunar/weather, countdown, focus timer, performance) are a **feature reference** from **[Lume Desktop](https://github.com/HloongDev/Lumedesktop)** (by Lume, AGPL-3.0); they were **reimplemented in Deep Island's own React stack with no Lume source code copied**, so they carry none of Lume's AGPL-3.0 or trademark terms, and Deep Island does not use the "Lume" name, logo or icons.

**License:** GPL-3.0 (see [LICENSE](LICENSE)). Auto-update endpoints are empty by default; see [docs/updater.md](docs/updater.md) to wire your own channel.