# RELAY-CN

RELAY-CN 官网，介绍维护团队与公开项目，提供铁锈战争联机服务入口和合作资源。使用 Vue 3、Vue Router、Tailwind CSS 和 Vite 开发，支持中英文切换。

![官网公开项目页面的桌面浏览器实拍](docs/images/projects-desktop.png)

[移动端画面](docs/images/projects-mobile.png) · [页面与部署说明](docs/site.md)

## 本地开发

```sh
npm ci
npm run dev
```

## 构建与预览

```sh
npm run build
npm run preview
```

构建结果在 `dist/`，部署时将前端路由回退到 `index.html`。

页面代码在 `src/view/`，通用中英文文案在 `src/i18n.js`，项目条目的仓库名和双语简介在 `src/view/index/Projects.vue`，服务链接在 `src/data/serviceLinks.js`。

## 浏览器检查

先构建，再在装有 Playwright 和 Chromium 的环境运行：

```sh
npm run build
python scripts/smoke_playwright.py
node scripts/smoke_projects.mjs
```

前者检查全站布局、导航、语言和路由恢复，后者检查公开项目、团队入口、双语切换、七种屏幕尺寸及已移除页面的 404。两者启动独立本地预览，结果写入 `.codex-run/`。

项目检查默认加载 Node 的 `playwright` 包。也可将 `PLAYWRIGHT_MODULE` 指向现有 Python Playwright 环境的 `playwright/driver/package/index.mjs`，复用其 JS 驱动；浏览器路径可通过 `PLAYWRIGHT_BROWSERS_PATH` 指定。
