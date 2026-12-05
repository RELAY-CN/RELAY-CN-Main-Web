# 页面与部署

[返回 README](../README.md)

## 页面与源码入口

| 路径 | 内容 | 源码 |
| --- | --- | --- |
| `/` | 服务介绍与控制台、接入文档入口 | [`Main.vue`](../src/view/index/Main.vue) |
| `/About` | 维护团队、服务范围与节点 | [`About.vue`](../src/view/index/About.vue) |
| `/Projects` | 公开项目 | [`Projects.vue`](../src/view/index/Projects.vue) |
| `/FriendlyLinks` | 合作资源 | [`FriendlyLinks.vue`](../src/view/index/FriendlyLinks.vue) |
| `/Tos` | 服务条款 | [`Tos.vue`](../src/view/index/Tos.vue) |
| 未匹配路径 | 客户端 404 页面 | [`404.vue`](../src/view/code/404.vue) |

[`src/main.js`](../src/main.js) 装配 Vue 应用，常规页面注册在 [`routesApp.js`](../src/routes/routesApp.js)，未知路径由 [`routesError.js`](../src/routes/routesError.js) 处理。常规页面的页头与页脚提供导航和语言入口；404 页面使用独立布局，不包含常规页头页脚。

语言状态由 [`src/i18n.js`](../src/i18n.js) 管理。`localStorage` 可用时保存用户选择，刷新后继续使用；存储被禁用或读写失败时，本次访问仍能切换语言，但不能保证刷新后保持选择。

## 页面实拍

README 的[首页首屏](images/home-desktop.png)来自当前构建产物在 Chromium 中的真实画面，保留导航、完整副标题、控制台与接入文档按钮。复现时运行 `scripts/smoke_playwright.py`，从 `.codex-run/smoke-playwright/home-desktop.png` 裁取顶部 `1440 × 768` 像素；脚本不会自动覆盖文档图片。

![1440 像素宽浏览器中的公开项目页面](images/projects-desktop.png)

公开项目页从联机服务、地图与客户端、引擎与开发工具三个方面介绍仓库。项目描述和入口在 `src/view/index/Projects.vue` 维护；站点公共文案在 `src/i18n.js`，服务地址在 `src/data/serviceLinks.js`。

[375 像素宽移动端完整截图](images/projects-mobile.png)采用相同内容顺序，导航折叠后仍可访问语言和服务入口。两张 PNG 是页面截图，不是架构图。`scripts/smoke_projects.mjs` 从构建产物生成截图到 `.codex-run/projects-smoke/`；文档中的图片是从该输出目录选取并复制到 `docs/images/` 的版本，重新运行脚本不会自动更新文档图片。

## 部署与检查

部署 `npm run build` 生成的 `dist/`。Vue Router 使用浏览器 history，服务器需要将前端路由回退至 `index.html`；JS、CSS、图片等静态资源按原路径提供，缺失时保留服务器的 HTTP 404，不能返回 HTML 冒充资源。

部署后直接打开并刷新 `/Projects`、`/Tos`，再访问一个未知页面路径。SPA 回退后显示的 404 是 Vue Router 渲染的页面，HTTP 状态可能仍为 200；需要真正的页面 HTTP 404 时，由部署服务器另行决定状态。预览脚本中的 [`SpaStaticHandler`](../scripts/smoke_playwright.py) 演示了页面回退与静态文件请求的区分。

`node --test` 覆盖路由竞态、语言输入与存储异常、旋转边界和入场动画资源清理。`scripts/smoke_playwright.py` 覆盖全站布局和导航。`scripts/smoke_projects.mjs` 检查七个视口的两种语言、项目链接、菜单可达性与语言持久化。`scripts/smoke_motion.mjs` 检查打字布局、键盘焦点和地球多指拖动、手势取消与切页清理。`scripts/smoke_navigation.mjs` 检查加载失败后的目标页重试、历史导航竞争、成功页的自定义历史状态恢复和等价路径的菜单状态。浏览器测试使用独立本地预览。
