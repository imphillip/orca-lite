# Orca Lite 维护与发版手册

MacBook 用于开发和试用，Mac mini 用于验证普通用户的安装与更新。日常测试在本机完成，确认发版后再通过 GitHub Releases 推送新版本。

## MacBook 本地试用

开发机使用 Apple 芯片、Command Line Tools、Node.js 24、Corepack 管理的 pnpm 和 Rust。依赖版本以仓库的锁文件和工具链配置为准。开发环境的通用要求见[上游开发文档](https://github.com/stablyai/orca/blob/main/docs/development.md)。

目前打包脚本和签名配置保存在开发机的工作区。以下命令在该工作区根目录执行。先退出 Orca，再运行本地构建技能 `orca-lite-local-build` 使用的脚本。

```sh
bash config/scripts/desktop-distribution/macos/build-install-mac-local.sh
```

脚本用 Lite 专用证书签名，核对已有应用的标识和证书，再将新版本安装到 `/Applications/Orca.app`。本地版本带 `-local` 后缀，沿用现有用户配置。打开应用后验证本次改动，并检查已有工作区能否正常打开。

```sh
codesign --verify --deep --strict /Applications/Orca.app
/usr/libexec/PlistBuddy -c 'Print :CFBundleVersion' /Applications/Orca.app/Contents/Info.plist
```

## 确认发版后

1. 查看 [GitHub Releases](https://github.com/imphillip/orca-lite/releases/latest) 的最新版本。默认递增补丁号。记录测试过的源码提交，核对工作区改动和发布说明。
2. 以 `1.4.219` 为例，使用下面的命令打包。实际发版时替换为选定版本。
3. 检查 `dist/lite-releases/1.4.219/` 下的应用签名、版本号和 `latest-mac.yml` 中的 ZIP 大小及 SHA-512。应用标识为 `ai.aclaw.orca-lite`。开发机使用 `Orca Lite Test Signing` 证书，私钥留在开发机钥匙串中。
4. 在 `imphillip/orca-lite` 创建发布草稿，标签使用 `v` 加版本号。上传 ZIP、对应的 `.zip.blockmap` 和 `latest-mac.yml`。逐项比对 GitHub 上的 SHA-256 与本地文件，确认后发布为最新稳定版。
5. 核对[公开更新清单](https://github.com/imphillip/orca-lite/releases/latest/download/latest-mac.yml)中的版本和文件名。用上一个已签名版本的隔离副本验证在线升级。

```sh
bash config/scripts/desktop-distribution/macos/build-install-mac-local.sh --test-release 1.4.219
```

## Mac mini 更新验收

在已安装的 Orca 中直接点「检查更新」。下载完成后退出并重新打开应用，确认运行版本与发布页一致，再打开已有工作区。按住 Option 点击「检查更新」会进入本地清单选择流程，适合离线测试。

首次安装遇到开发者验证提示时，按[首页安装步骤](../README.md)处理。若系统询问是否允许 Orca 访问 `orca Safe Storage`，这是本地凭据加密使用的钥匙串项目。删除该项目可能导致已保存的凭据无法解密。

## 上游同步

`origin` 指向 `imphillip/orca-lite`，`upstream` 指向 `stablyai/orca`。同步前先检查工作区和双方提交。合入上游改动后，重点复查首次启动、默认聊天界面、macOS 应用标识、辅助进程签名和更新源，再进行本机试用。

[1.4.218](https://github.com/imphillip/orca-lite/releases/tag/v1.4.218) 是首个公开测试版，包含基于 `81bd42ccc544` 的本地改动。复现这一版时应以发布包和发布说明为准。
