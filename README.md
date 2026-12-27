# Orca Lite

Orca Lite 是 [Orca](https://github.com/stablyai/orca) 的个人 fork。我用它研究如何让日常编程更接近在 Claude Desktop 或 ChatGPT Desktop 里对话的体验。Lite 指的是更简单的操作流程。工作区、终端、Git 和代码审查等功能都保留在桌面端。

首次打开时，Orca Lite 会创建一个 Home 工作区，跳过初始设置向导，直接进入聊天。你可以先和编程助手对话，需要时再打开终端或查看代码改动。

[下载 Orca Lite](https://github.com/imphillip/orca-lite/releases/latest) · [维护与发版手册](docs/orca-lite.md) · [上游文档](https://orca.dev/docs) · [MIT 许可证](LICENSE)

## 安装和更新

目前提供 Apple 芯片 Mac 的安装包，要求 macOS 13.4 或更高版本。

1. 在 [GitHub Releases](https://github.com/imphillip/orca-lite/releases/latest) 下载以 `-arm64-mac.zip` 结尾的文件。解压后将 `Orca.app` 拖到「应用程序」。
2. 首次启动时，macOS 可能会提示无法验证开发者。试用版使用自签证书，尚未经过 Apple 公证。确认下载来源后，可以在「系统设置 → 隐私与安全性」中选择「仍要打开」。[Apple 官方说明](https://support.apple.com/zh-cn/102445)
3. 后续直接在 Orca 中点击「检查更新」。下载完成后退出并重新打开应用，核对版本号。

如果你安装过早期的 `com.imphillip.orca-lite` 测试版，需要手动换装一次。当前版本使用 `ai.aclaw.orca-lite`，内置更新器会核对应用标识和签名。

## About Orca Lite

Orca Lite is a personal fork of [Orca](https://github.com/stablyai/orca) that starts with an agent chat in a Home workspace. The shorter first-run flow keeps the full desktop toolset available, including terminals, Git, worktrees and code review.

For Apple silicon Macs running macOS 13.4 or later, download the `-arm64-mac.zip` from the [latest release](https://github.com/imphillip/orca-lite/releases/latest). Extract it and move `Orca.app` to Applications. The builds are self-signed and have yet to be notarized by Apple. If macOS blocks the first launch, check the download source and follow [Apple’s instructions](https://support.apple.com/en-us/102445). For later updates, choose **Check for Updates** in Orca and restart after the download finishes.

[Upstream project and features](https://github.com/stablyai/orca) · [Architecture](docs/ARCHITECTURE.md) · [MIT license](LICENSE)
