# TideCove × TideGleam

**Your own private AI chat — phone to your PC, no third-party IM.**
**One interface, chat with multiple AIs — Claude, Gemini, ChatGPT, Kimi, DeepSeek, GLM.**

Chat 1-on-1 from your phone. Everything stays on your computer: no cloud, no account, no third-party messaging service.

> **一个只属于你自己的 AI 私聊。**
> 手机和电脑一对一聊天，数据全在你电脑上，不经过任何第三方 IM。
> 一个界面同时和多个 AI 聊天 —— Claude、Gemini、ChatGPT、Kimi、DeepSeek、GLM。

Current version / 当前版本: **1.3.37**

---

## The two parts · 两个东西

| | What it is | Where |
|---|---|---|
| **TideGleam** | Desktop server — talks to the AIs, manages sessions, stores everything | `TideGleam.exe` (Windows, double-click to run) |
| **TideCove** | Phone chat client | `TideCove.apk` (Android 8.0+) |

In one sentence: **TideGleam is the brain, TideCove is the mouth and ears.**

一句话：**TideGleam 是大脑，TideCove 是嘴和耳朵。**

---

## What's new in 1.3.37 · 1.3.37 更新了什么

### Chat UX overhaul · 聊天体验大修
Three rounds of fixes from a full UX audit:

- Switching AI while a message is pending no longer sends it to the wrong AI
- Sending feels instant: merge window 10s → 2.5s, "typing…" indicator, failed messages can be retried
- Offline state is shown; you're no longer kicked back to the pairing page
- Sending from history view auto-scrolls to bottom; timestamps align under bubbles
- Chinese IME Enter no longer sends accidentally
- Android back button closes sheets
- History loads incrementally with a status hint; "jump to bottom / new message" pill
- Repeated sends are no longer swallowed
- Voice bubbles appear immediately on release (upload spinner)
- Empty states, keyboard/emoji panel handling, light-theme contrast, profile entry

### Visual refresh · 界面视觉优化
Frosted-glass header & input bar, line SVG icons, new bubble shapes, calibrated dark/light palettes (#111118 / #191924), card-based profile & diary, unified login/offline/empty states.

---

## What's new in 1.3.32 (history) · 1.3.32 更新（历史）

### GLM support · 接入智谱 GLM
GLM is now in the AI list — put your key in `config.json` as `glmApiKey` and it joins the chat.

AI 列表里多了 GLM，在 `config.json` 填上 `glmApiKey` 就能一起聊。

### No more "typing" bubble · 去掉「思考中」气泡
Replies appear the moment they arrive — no empty bubble hanging around first. Same for private chats and group chats.

回复到了直接出现，不再先挂一个空泡泡等半天；群聊和私聊都一样。

### Group replies land in arrival order · 群聊按先后落盘
Whoever replies first shows up first — the others no longer have to finish before anything appears.

谁先回谁先显示，不再等所有 AI 都跑完才一起冒出来。

### Fixed the history scroll jump · 修复翻聊天记录被滚回底部
Scrolling back through history no longer yanks you to the newest message.

往上翻历史时，不会被强制拉回最新一条。

---

## What's new in 1.3.24 (history) · 1.3.24 更新（历史）

### Group chat · 聚合聊天（群聊）
Put several AIs in the same chat room: you say one thing, they answer individually and can see each other.

把几个 AI 拉进同一个群，你发一句，它们各自回应，也能看到彼此说了什么。

### New icon · 换新图标
A new wave-pattern app icon — home screen, in-app and the settings corner all updated together.

App 图标换成了新的波纹图案——手机桌面、App 内、配置页左上角都同步更新了。

---

## What's new in 1.3.0 (history) · 1.3.0 更新（历史）

### Multi-AI conversations · 多 AI 对话
Switch between AIs inside one app. Each one is a **separate conversation**: its own history, its own settings, no crosstalk.

一个 App 里切换多个 AI，每个都是**独立对话**：历史分开、设置分开、互不干扰。

**DSH (DeepSeek Harness) is no longer required.** On startup it scans your PC for supported clients/CLIs — connects whichever ones are installed, skips the rest.

**不再需要 DSH（DeepSeek Harness）。** 启动时会自动扫描你电脑上装了哪些受支持的客户端/CLI，**有哪个连哪个，没有就跳过**：

| AI | Command | Notes |
|---|---|---|
| Claude Code | `claude` | Terminal tool (CLI), not a desktop app |
| Gemini CLI | `gemini` | Terminal tool (CLI), not a desktop app |
| Codex (ChatGPT) | `codex` | OpenAI Codex CLI |
| Kimi | `kimi` | Kimi Code CLI |
| DeepSeek Harness | optional | Connect if installed; not required |

| AI | 需要的命令 | 说明 |
|---|---|---|
| Claude Code | `claude` | **终端版本**（命令行工具，不是客户端） |
| Gemini CLI | `gemini` | **终端版本**（命令行工具，不是客户端） |
| Codex (ChatGPT) | `codex` | OpenAI Codex CLI |
| Kimi | `kimi` | Kimi Code CLI |
| DeepSeek Harness | 可选 | 装了就连，不装也不影响 |

> ⚠ **Claude Code and Gemini CLI are terminal tools** — no desktop icon, not an app. Install, log in and use them from a terminal.
> ⚠ **Claude Code 和 Gemini CLI 是终端版本**，没有桌面图标、不是 App。安装、登录、使用都在「命令提示符 / PowerShell」里完成。

Install and log in to any one of them on your PC and it shows up in the phone's AI list. You can start with none — the list will just be empty.

你只要在电脑上装好其中任意一个并登录，它就会出现在手机端的 AI 列表里。一个都没装也能启动，只是列表里没东西可聊。

### Per-AI settings · 每个 AI 独立设置
Tap the gear icon: changes apply to **the AI you're currently on** — avatar, nickname, bubble color, font size, chat background. Switch AI and the whole look switches with it.

点右上角齿轮，改的是**当前这个 AI** 的：头像、昵称、气泡颜色、字体大小、聊天背景。切到别的 AI，外观跟着整套换。

### Public access moved to Tailscale · 公网访问改用 Tailscale
The previous version used a free Cloudflare tunnel, which is often blocked on Chinese mobile networks. Now it uses **Tailscale**: peer-to-peer, fixed address, hard for carriers to block.

上一版用 Cloudflare 免费隧道，国内手机网络经常打不开，所以换成了 **Tailscale**：点对点直连、地址固定、运营商拦不住。

The cost: install Tailscale once on both the PC and the phone. After that the address is permanent (`100.x.x.x`).

代价是电脑和手机都要装一次，装完地址就永久固定了（`100.x.x.x`）。

### Other · 其他
- Chat images can be saved to the phone gallery (written into `Pictures/TideCove`)
- Fixed history mixing between AIs

- 聊天图片可以点开大图后**保存到手机相册**（App 内直接写进 `Pictures/TideCove`）
- 修复了切换 AI 时历史串台的问题

---

## What's in the download · 下载包里有什么

| File | Purpose |
|---|---|
| `启动.bat` | Double-click to start the desktop server |
| `使用说明.txt` | Detailed step-by-step guide (which button to press) |
| `TideCove.apk` | Phone app |
| `Tailscale-1.104.7.apk` | Phone Tailscale (required) |
| `Tailscale-setup-1.104.7-amd64.msi` | PC Tailscale (required) |
| `TideGleam\TideGleam.exe` | Desktop server (~90 MB, bundles Node — no dependencies) |
| `check-tools.ps1` | Optional: check speech-to-text / TTS tools |

| 文件 | 用途 |
|---|---|
| `启动.bat` | 双击启动电脑端服务 |
| `使用说明.txt` | **详细步骤，具体到按哪个按钮** |
| `TideCove.apk` | 手机端 App |
| `Tailscale-1.104.7.apk` | 手机端 Tailscale（必装） |
| `Tailscale-setup-1.104.7-amd64.msi` | 电脑端 Tailscale（必装） |
| `TideGleam\TideGleam.exe` | 电脑端服务（约 90 MB，自带 Node 运行时，**不用装任何依赖**） |
| `check-tools.ps1` | 可选工具检测（语音转文字/合成） |

---

## Quick start · 上手总览

1. **PC**: install `Tailscale-setup-1.104.7-amd64.msi` → tray icon → `Log in` → sign in in the browser
2. **PC**: double-click `启动.bat`, note the **pairing code** in the window and the PC's Tailscale IP (`100.x.x.x`)
3. **Phone**: install `Tailscale-1.104.7.apk` → sign in with an **auth key** (not "Log in"; see section 3.2 of the guide)
4. **Phone**: install `TideCove.apk` → address `http://100.x.x.x:8080` → pairing code → bind
5. Switch AIs with the capsule at the top; the gear icon edits the current AI

1. **电脑**：装 `Tailscale-setup-1.104.7-amd64.msi` → 托盘右键 `Log in` → 浏览器登录
2. **电脑**：双击 `启动.bat`，记下窗口里的**配对码**，以及 Tailscale 控制台里电脑的 `100.x.x.x`
3. **手机**：装 `Tailscale-1.104.7.apk` → 用 **auth key** 登录（别点 Log in，见说明第 3.2 节）
4. **手机**：装 `TideCove.apk` → 地址填 `http://100.x.x.x:8080` → 填配对码 → 绑定
5. 顶部胶囊切换 AI，右上角齿轮改当前 AI 的设置

The black console window must stay open — closing it stops the server.

启动后的黑色窗口**不能关**，关掉就等于停止服务。

---

## Why Tailscale · 为什么要 Tailscale

Your phone needs an address to reach your home PC. Cloudflare's free tunnel domains are widely blocked on Chinese networks, so TideCove uses Tailscale instead:

- Fixed address: `100.x.x.x`, survives reboots
- Peer-to-peer encryption: your chat never passes through a third-party relay
- No domain: carriers can't block it

It only provides the route to port 8080 — it stores nothing.

手机在外网要访问你家电脑，需要一个地址。Cloudflare 的免费隧道域名在国内被大量拦截，所以改用 Tailscale：

- 地址固定：`100.x.x.x`，电脑重启也不变
- 点对点加密：不经第三方服务器中转你的聊天内容
- 不依赖域名，运营商拦不到

它只负责「让手机能连到电脑的 8080 端口」，不存任何数据。

---

## What it doesn't do · 不做什么

- **No account required**, no cloud service
- **Never uploads your chats** — everything lives in `data\` on your PC
- **No public ports opened** — reachable only through the Tailscale private network
- **No models included** — it uses the AI CLIs already logged in on your PC

- **不需要注册账号**，没有云端服务
- **不上传聊天记录**，全部存在电脑的 `data\` 目录
- **不开放外网端口**，只通过 Tailscale 私有网络访问
- **不带模型**，AI 用你电脑上已经登录好的 CLI

---

## Requirements · 前置要求

- Windows 10 / 11 (x64)
- Android 8.0+
- At least one supported AI CLI installed and logged in on the PC
- A Tailscale account (the free plan is enough; GitHub / Google / Microsoft / email all work)

- Windows 10 / 11（x64）
- Android 8.0 以上
- 电脑上至少装一个受支持的 AI CLI 并完成登录
- Tailscale 账号（免费版够用，GitHub / Google / 微软 / 邮箱都能登）

---

## Known limitations · 已知限制

- CLI-based AIs take 5–20 s per reply (a process is spawned each time) and answer in one block, no token streaming
- CLI-based AIs cannot take images — text only
- Voice input needs a local whisper model (optional, not bundled)
- The PC server must keep running

- 切到 CLI 类 AI 时，回复要等 5~20 秒（每次起一个进程），且是整段返回、没有逐字流式
- CLI 类 AI 接不了图片，选它们时只发文字
- 语音输入需要本地 whisper 模型（可选，默认不带）
- 电脑端必须保持运行，黑色窗口不能关

---

## Security note · 安全说明

**`TideGleam.exe` is not code signed** (a personal project — certificates are too expensive). Windows shows an "unknown publisher" warning on first run:

→ click **More info** → **Run anyway**

Verify the file with the SHA256 published in the release notes.

**TideGleam.exe 没有代码签名**（个人项目，证书成本太高）。Windows 首次运行会提示「未知发布者」：

→ 点 **更多信息** → **仍要运行**

想确认文件没被篡改，用发行说明里给出的 SHA256 校验。

---

## About the source · 关于源码

Not open source — the repository ships runnable builds and docs only, no source code.

不开源。仓库里只放可运行的成品和文档，不放源码。

---

## License · 许可

See [LICENSE](LICENSE). / 见 [LICENSE](LICENSE)。
