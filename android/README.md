# 渡鸦 Android 站点插件

这个目录是渡鸦 Android 应用的 GitHub 主插件更新通道（自 1.1.4 起）；仓库根目录的 [`v1/`](../v1/) 是 Raven Next 通道，二者不共用清单、产物或签名。

- [39 个站点的 Kotlin 源码](https://github.com/ywclgl258/Raven/tree/main/sites)
- [开源许可证](https://github.com/ywclgl258/Raven/blob/main/LICENSE) · [站点插件开发指南](https://github.com/ywclgl258/Raven/blob/main/docs/SITE_PLUGIN_GUIDE.md)
- [VPS 备用 v2 清单](https://ywclgl258.us.ci:8443/raven/sites/index.json) · [GitHub v2 签名清单](https://raw.githubusercontent.com/ywclgl258/Raven-Plugins/main/android/v1/index.json)

Android 10 及以上的 1.1.4 起优先检查 [GitHub v3 清单](https://raw.githubusercontent.com/ywclgl258/Raven-Plugins/main/android/v1/v3/index.json)，并保留 [VPS v3 备用清单](https://ywclgl258.us.ci:8443/raven/sites/v3/index.json)。v3 在自己的目录下保存签名和包。旧客户端仍可使用 v2，1.1.3 的默认顺序为 VPS 优先。

`v1/index.json` 是签名的原始清单，`v1/signatures/` 和 `v1/packages/` 以 SHA-256 摘要命名。取自现有 Android 发布通道的文件必须按原始字节保留。客户端使用 APK 内置的公钥、版本规则和包摘要验证更新；单独分发的基础包另由 APK 内置摘要固定。

维护时将已验证的清单、签名、完整依赖包放进同一次 Git 提交。已有摘要路径不得换内容或删除，以兼容正在下载或仍使用旧 APK 的客户端。只发布已经签好的文件，不把私钥放进仓库。这里只分发插件，不分发媒体内容或 Android APK。
