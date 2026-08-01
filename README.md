<div align="center">
  <img src="https://raw.githubusercontent.com/iv-org/invidious/master/assets/invidious-colored-vector.svg" width="192" height="192" alt="Invidious logo">
  <h1>Invidious</h1>

  <a href="https://www.gnu.org/licenses/agpl-3.0.en.html">
    <img alt="许可证: AGPLv3" src="https://shields.io/badge/License-AGPL%20v3-blue.svg">
  </a>
  <a href="https://github.com/iv-org/invidious/actions">
    <img alt="构建状态" src="https://github.com/iv-org/invidious/workflows/Invidious%20CI/badge.svg">
  </a>
  <a href="https://github.com/iv-org/invidious/commits/master">
    <img alt="GitHub 提交" src="https://img.shields.io/github/commit-activity/y/iv-org/invidious?color=red&label=commits">
  </a>
  <a href="https://github.com/iv-org/invidious/issues">
    <img alt="GitHub 议题" src="https://img.shields.io/github/issues/iv-org/invidious?color=important">
  </a>
  <a href="https://github.com/iv-org/invidious/pulls">
    <img alt="GitHub 拉取请求" src="https://img.shields.io/github/issues-pr/iv-org/invidious?color=blueviolet">
  </a>
  <a href="https://hosted.weblate.org/engage/invidious/">
    <img alt="翻译状态" src="https://hosted.weblate.org/widgets/invidious/-/translations/svg-badge.svg">
  </a>

  <a href="https://github.com/humanetech-community/awesome-humane-tech">
    <img alt="Awesome Humane Tech" src="https://raw.githubusercontent.com/humanetech-community/awesome-humane-tech/main/humane-tech-badge.svg?sanitize=true">
  </a>

  <h3>一个开源的 YouTube 替代前端</h3>

  <a href="https://invidious.io/">官网</a>
  &nbsp;•&nbsp;
  <a href="https://instances.invidious.io/">实例列表</a>
  &nbsp;•&nbsp;
  <a href="https://docs.invidious.io/faq/">常见问题</a>
  &nbsp;•&nbsp;
  <a href="https://docs.invidious.io/">文档</a>
  &nbsp;•&nbsp;
  <a href="#贡献">贡献</a>
  &nbsp;•&nbsp;
  <a href="https://invidious.io/donate/">捐赠</a>

  <h5>与我们交流：</h5>
  <a href="https://matrix.to/#/#invidious:matrix.org">
    <img alt="Matrix" src="https://img.shields.io/matrix/invidious:matrix.org?label=Matrix&color=darkgreen">
  </a>
  <a href="https://web.libera.chat/?channel=#invidious">
    <img alt="Libera.chat (IRC)" src="https://img.shields.io/badge/IRC%20%28Libera.chat%29-%23invidious-darkgreen">
  </a>
  <br>
  <a rel="me" href="https://social.tchncs.de/@invidious">
  <img alt="Fediverse: @invidious@social.tchncs.de" src="https://img.shields.io/badge/Fediverse-%40invidious%40social.tchncs.de-darkgreen">
  </a>
  <br>
  <a href="https://invidious.io/contact/">
  <img alt="电子邮件" src="https://img.shields.io/badge/E%2d%2dmail-darkgreen">
  </a>
</div>


## 截图

| 播放器                              | 偏好设置                         | 订阅                         |
|-------------------------------------|-------------------------------------|---------------------------------------|
| ![](https://raw.githubusercontent.com/iv-org/invidious/master/screenshots/01_player.png)      | ![](https://raw.githubusercontent.com/iv-org/invidious/master/screenshots/02_preferences.png) | ![](https://raw.githubusercontent.com/iv-org/invidious/master/screenshots/03_subscriptions.png) |
| ![](https://raw.githubusercontent.com/iv-org/invidious/master/screenshots/04_description.png) | ![](https://raw.githubusercontent.com/iv-org/invidious/master/screenshots/05_preferences.png) | ![](https://raw.githubusercontent.com/iv-org/invidious/master/screenshots/06_subscriptions.png) |


## 功能特性

**用户功能**
- 轻量级
- 无广告
- 无追踪
- 无需 JavaScript
- 明亮/暗黑主题
- 可自定义主页
- 独立于 Google 的订阅系统
- 所有已订阅频道的通知
- 纯音频模式（移动端支持后台播放）
- 支持 Reddit 评论
- [支持多种语言](https://github.com/iv-org/invidious/tree/master/locales)，感谢[我们的翻译者](#贡献)

**数据导入/导出**
- 从 YouTube、NewPipe 和 FreeTube 导入订阅
- 从 YouTube 和 NewPipe 导入观看历史
- 导出订阅到 NewPipe 和 FreeTube
- 导入/导出 Invidious 用户数据

**技术特性**
- 嵌入式视频支持
- [开发者 API](https://docs.invidious.io/api/)
- 不使用 YouTube 官方 API
- 无贡献者许可协议 (CLA)


## 快速开始

**使用 Invidious：**

- [从列表中选择一个公共实例](https://instances.invidious.io)，立即开始观看视频！

**托管 Invidious：**

- [按照安装说明进行操作](https://docs.invidious.io/installation/)


## 文档

完整文档可在线访问：https://docs.invidious.io/

文档源代码位于此仓库：
https://github.com/iv-org/documentation

### 浏览器扩展

我们强烈推荐使用 [Privacy Redirect](https://github.com/SimonBrazell/privacy-redirect#get)，
这是一个浏览器扩展，可自动将 YouTube 链接重定向到任何 Invidious 实例，并将其他网站上嵌入的 YouTube 视频替换为 Invidious。

文档中包含了我们推荐与 Invidious 配合使用的浏览器扩展列表。

更多信息请参阅：https://docs.invidious.io/applications/


## 贡献

### 代码

1.  Fork 本项目 ( https://github.com/iv-org/invidious/fork )。
1.  创建你的功能分支 (`git checkout -b my-new-feature`)。
1.  暂存你的文件 (`git add .`)。
1.  提交你的更改 (`git commit -m 'Add some feature'`)。
1.  推送到分支 (`git push origin my-new-feature`)。
1.  创建一个新的拉取请求 ( https://github.com/iv-org/invidious/compare )。

### 翻译

我们使用 [Weblate](https://weblate.org) 来管理 Invidious 的翻译。

你可以在这里建议新的翻译和/或更正：https://hosted.weblate.org/engage/invidious/。

创建账户不是必须的，但如果你想定期贡献，我们建议你注册一个。
Weblate 还允许你使用主流 SSO 提供商登录，如 GitHub、GitLab、BitBucket、Google 等。


## 使用 Invidious 的项目

使用或基于 Invidious 的项目和扩展列表可以在文档中找到：https://docs.invidious.io/applications/

## 免责声明

我们对本工具的使用或第三方提供的外部实例不承担任何责任。
我们强烈建议你遵守所在国家/地区的有效官方法规。
此外，我们拒绝对 Invidious 的任何不当使用承担责任，例如非法下载。
本工具以自由开源软件的精神提供给你。

你可以在[此处](https://github.com/iv-org/invidious/blob/master/LICENSE)查看本软件提供给你的许可证。

>   16. 责任限制。
>
> 除非适用法律要求或书面同意，否则在任何情况下，任何版权持有人或按上述许可修改和/或传播本程序的任何其他方，
均不对你承担损害赔偿责任，包括因使用或无法使用本程序而产生的任何一般性、特殊性、偶然性或后果性损害
（包括但不限于数据丢失、数据不准确、你或第三方遭受的损失，或本程序无法与任何其他程序配合运行），
即使该持有人或其他方已被告知此类损害的可能性。
