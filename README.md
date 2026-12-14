# 渡鸦 · Raven Next 站点插件

> **Android 版**请前往[Android 站点插件通道和开源入口](android/README.md)。下文仅适用于 Raven Next。

这里存放 Raven Next 自托管服务可加载的官方站点插件。客户端通过服务使用这些插件，无需在手机上安装脚本。这里不提供 Android 安装包或媒体内容。

| 站点 | 功能 |
|---|---|
| `books` | 读取服务管理员指定的 UTF-8 文本目录，提供书目、章节和正文 |
| `linovelib` | 哔哩轻小说的公开最近更新榜、章节目录和纯文本阅读 |

## 更新与校验

[GitHub 主清单](https://raw.githubusercontent.com/ywclgl258/Raven-Plugins/main/v1/index.json) · [VPS 备用清单](https://ywclgl258.us.ci/assets/raven-plugins/v1/index.json)

每个制品位于 `v1/objects/<sha256>.cjs`。清单和各制品均使用 ECDSA P-256 与 SHA-256 签名。清单签名覆盖 `JSON.stringify(envelope.catalog)` 的 UTF-8 字节，各插件签名覆盖原始文件字节，均以 DER 编码后转为 Base64。

稳定的 `id` 标识插件，`version` 是站点版本，`addedAt` 是首次收录日期。`active` 可以安装或更新，`deprecated` 只保留历史、弃用原因和可选的替代插件，不再分发新制品。未列出的本地插件不会自动卸载。

校验以 Raven Next 宿主随附的公钥为准。仓库的 [公钥副本](channel-public.pem) 仅供比对。不要自动信任和插件一同下载的新公钥。请仅通过可信的 Raven Next 服务加载制品，并遵守各来源的授权范围。

[项目许可证](LICENSE) · [第三方组件声明](THIRD_PARTY_NOTICES.txt)
