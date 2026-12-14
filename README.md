<div align="center">

# Deep Island

<p>Windows 超轻量的灵动岛：待办、音乐与同步歌词、剪贴板历史、快捷翻译、AI Agent 状态（含 DeepSeek Harness）、消息提醒、文件中转。需要时展开，用完收起。</p>

<p>
  <img alt="Platform" src="https://img.shields.io/badge/platform-Windows-0078D4">
  <img alt="Tauri" src="https://img.shields.io/badge/Tauri-2-24C8DB">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB">
  <img alt="License" src="https://img.shields.io/badge/license-GPL--3.0-blue">
</p>

</div>

## 这是什么

Deep Island 是一款 Windows 优先的桌面效率工具：屏幕顶部一座透明、无边框、始终置顶的小岛，把日常高频操作收进一个可折叠、可展开的悬浮岛里，减少窗口切换。

- **AI Agent 状态灯**：Claude Code / Codex / DeepSeek Harness（DSH）的会话实时显示在岛上；Agent 要运行命令、改文件时，直接在岛上允许或拒绝；显示额度环与 DSH 余额环。
- **音乐与歌词**：Windows 媒体会话控制播放，显示封面、波形、进度条和同步歌词；收起的岛也能显示当前一句歌词。
- **剪贴板历史**：图文混合记录、搜索、收藏、备注、一键复制回剪贴板，全局快捷键唤出。
- **快捷翻译**：全局快捷键打开，支持 DeepSeek、火山方舟、通义千问、Kimi、硅基流动、OpenAI 及自定义 OpenAI 兼容接口。
- **待办、笔记与日历**：当天任务、当前任务、拖动排序、倒计时提醒、Markdown 导出。
- **桌面组件**：时钟（六种表盘）、日历（农历 / 节气 / 节日 + 天气）、倒数日、番茄钟、性能（CPU / 内存 / 电量），在「设置 → 桌面组件」按需开启。
- **消息提醒**：QQ / 微信新消息弹卡提醒，多邮箱（IMAP）收信与岛内阅读。
- **文件中转**：文件拖到岛上暂存，换窗口后拖出/复制/打开，只记录路径不复制文件。

## 技术栈

- 前端：React 19 + TypeScript（strict）+ Vite 7
- 桌面壳：Tauri 2（opener、updater、single-instance 插件）
- 原生能力：Rust（`windows` crate，Win32 / WinRT）
- 包管理：pnpm；测试：Node 内置 `node:test`

## 开发

```bash
pnpm install          # 安装依赖
pnpm tauri dev        # 桌面开发模式
pnpm check            # 类型检查 + lint + 行数检查 + 单元测试
pnpm build            # 前端构建
cargo test --manifest-path src-tauri/Cargo.toml   # Rust 单元测试
pnpm tauri build      # 完整打包
```

环境要求：Node 20+、pnpm、Rust（MSVC 工具链）、Visual Studio C++ Build Tools、WebView2 运行时。

## 目录结构

```text
├── src/                 # React 前端（windows/ → features/ → components|lib|utils/i18n）
├── src-tauri/           # Tauri / Rust 桌面端（unsafe 全部收在 src/win32/）
├── web-demo/            # 官网小岛实时演示（独立构建）
├── tests/               # 单元测试与浏览器回归页
├── scripts/             # 发布、检查脚本
└── docs/                # 架构、设计约定与功能专题文档
```

## 致谢与许可

本项目基于 [fly-island](https://github.com/flyl1u/fly-island)（FocuSD Island）二次开发，感谢原作者 [flyl1u](https://github.com/flyl1u) 的杰出工作。上游原始 README 见 [README-upstream.md](README-upstream.md)。

按照上游许可要求，本项目同样以 **GPL-3.0** 协议开源（见 [LICENSE](LICENSE)）。网易云进度插件（InfLink-rs、BetterNCM）为随包附带的第三方 GPL-3.0 组件，版权归其各自作者所有。

> 注意：本仓库的自动更新端点已置空（`tauri.conf.json → plugins.updater.endpoints = []`），不会再从上游仓库拉取更新。如需启用自有更新通道，在「设置 → 关于」对应的更新流程中配置你自己的发布端点与签名公钥。
