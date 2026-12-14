<div align="center">

# Deep Island

<p>An ultra-light Dynamic Island for Windows: AI Agent status, music with synced lyrics, clipboard history, quick translation, message alerts, a file shelf, and desktop widgets (clock / calendar / countdown / focus timer / performance). Expand it when you need it, collapse it when you're done.</p>

<p>
  <img alt="Platform" src="https://img.shields.io/badge/platform-Windows-0078D4">
  <img alt="Tauri" src="https://img.shields.io/badge/Tauri-2-24C8DB">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB">
  <img alt="License" src="https://img.shields.io/badge/license-GPL--3.0-blue">
</p>

<p><a href="README.md">简体中文</a> · English</p>

</div>

## What is it

Deep Island is a Windows-first desktop efficiency tool: a transparent, borderless, always-on-top island at the top of the screen that collects frequent actions into one collapsible, expandable capsule, cutting down window switching. It expands into a page panel when you need it and returns to a compact capsule when you're done; it can also tuck into a thin line at the screen edge.

A single front-end entry dispatches three windows by the `?window=` parameter: the island itself (`main`), the quick-translation window (`translation`), and the settings window (`settings`).

## Features

- **AI Agent status light**: Claude Code / Codex / DeepSeek Harness (DSH) sessions show live on the island; when an agent wants to run a command or edit files, allow or deny it and answer its questions right on the island; usage rings and the DSH balance ring are shown.
- **Music & lyrics**: control playback through the Windows System Media Transport Controls (SMTC), with cover art, a waveform, a progress bar and synced lyrics; the collapsed island can show the current lyric line. An optional NetEase Cloud Music progress plugin is available.
- **Clipboard history**: mixed text/image entries, search, favourites, notes, one-click copy back to the clipboard, summoned by a global shortcut.
- **Quick translation**: opened by a global shortcut; supports DeepSeek, Volcengine Ark, Tongyi Qianwen, Kimi, SiliconFlow, OpenAI and any custom OpenAI-compatible endpoint; runs as its own window or as a page of the island.
- **Tasks, notes & archive**: today's tasks, the current task, drag-to-reorder, a focus-timer countdown, a daily note, per-day archiving and Markdown export.
- **Message alerts**: pop-up cards for new QQ / WeChat messages, and multi-account mail (IMAP) with in-island reading.
- **File shelf**: drop files onto the island to park them, then drag out / copy / open them from another window; only paths are stored, files are not copied.
- **Desktop widgets** (enable under **Settings → Widgets**; all off by default):
  - **Clock**: six faces — simple / progress / digital / date / flip / pixel.
  - **Calendar**: a month grid with Chinese lunar dates, solar terms and festivals, plus today's weather for a city you choose.
  - **Countdown**: days until a target date, with a title and a due reminder.
  - **Focus timer**: a 15 / 25 / 30 / 45 / 50-minute session that keeps running while you switch pages.
  - **Performance**: whole-system CPU, memory and laptop battery.
- **Appearance**: capsule or standard corners, material (solid / frosted / acrylic), animation speed, opacity, collapsed and expanded sizes, colours, fonts (including a pixel font), and drag-to-reorder page dots.

## Stack

- Front end: React 19 + TypeScript (strict) + Vite 7; icons via lucide-react, HTML sanitised with dompurify
- Desktop shell: Tauri 2 (opener, updater, single-instance plugins)
- Native: Rust 2021 with the `windows` crate (Win32 / WinRT); all `unsafe` is confined to `src-tauri/src/win32/`
- Lunar calendar: `lunar-javascript` (MIT); weather: the free Open-Meteo API (no API key)
- Package manager: pnpm; front-end tests use Node's built-in `node:test`

## Develop

```bash
pnpm install          # install dependencies
pnpm tauri dev        # desktop dev mode
pnpm dev              # front-end dev server only
pnpm check            # typecheck + regression-page typecheck + lint + size check + unit tests
pnpm build            # typecheck and build the front end
pnpm test:regression  # browser regression pages (headless Chrome / Edge)
cargo test --manifest-path src-tauri/Cargo.toml   # Rust unit tests
pnpm tauri build --no-bundle   # build the release executable only
pnpm tauri build      # full package
```

Requirements: Node 20+ (verified on Node 24), pnpm, Rust (MSVC toolchain), Visual Studio C++ Build Tools and the WebView2 runtime.

## Project layout

```text
├── src/                 # React front end: main.tsx → windows/ → features/ → components | lib | utils | i18n | styles
├── src-tauri/           # Tauri / Rust desktop end: native commands, background services, window management; all unsafe in src/win32/
├── web-demo/            # the website's live island demo (built separately with pnpm build:web-demo)
├── tests/               # unit/ front-end unit tests, scripts/ script tests, regression/ browser regression pages
├── scripts/             # release, signing and latest.json generation, plus dev scripts (size check, regression runner, …)
└── docs/                # architecture (architecture/), design conventions (design/), and feature notes
```

For the layering and per-directory rules see [AGENTS.md](AGENTS.md), [src/AGENTS.md](src/AGENTS.md) and [src-tauri/AGENTS.md](src-tauri/AGENTS.md); the architecture overview is in [docs/architecture/overview.md](docs/architecture/overview.md).

## Acknowledgements

Deep Island stands on the shoulders of two open-source projects:

- **[fly-island](https://github.com/flyl1u/fly-island)** (formerly FocuSD Island, by [flyl1u](https://github.com/flyl1u), GPL-3.0) — the **code base** this project is forked from. The island itself and its core features (AI Agent status, media & lyrics, clipboard, translation, tasks, message alerts, file shelf, auto-update) all come from the upstream author's excellent work. Rebranding and external-contract differences are recorded in [FORK-NOTES.md](FORK-NOTES.md).
- **[Lume Desktop](https://github.com/HloongDev/Lumedesktop)** (by Lume, AGPL-3.0) — the **feature and interaction reference** for the desktop widgets (clock, calendar / lunar / weather, countdown, focus timer, performance). These were **reimplemented in Deep Island's own React stack with no Lume source code copied**, so they carry none of Lume's AGPL-3.0 or trademark terms; Deep Island does not use the "Lume" name, logo or icons.

Third-party components: the NetEase Cloud Music progress plugin (InfLink-rs, BetterNCM) is a bundled GPL-3.0 component, copyright its respective authors; lunar-calendar math uses the MIT-licensed `lunar-javascript`; weather data comes from Open-Meteo.

## License

Released under **GPL-3.0** (see [LICENSE](LICENSE)), the same license upstream fly-island uses for versions after 3.0.8.

> Auto-update endpoints are empty by default (`tauri.conf.json → plugins.updater.endpoints = []`), so the app never pulls updates from the upstream repo and the in-app "check for updates" fails silently. To enable your own update channel, fill in your own `latest.json` endpoint and signing public key; see [docs/updater.md](docs/updater.md).