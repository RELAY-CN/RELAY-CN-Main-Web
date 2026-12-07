# RELAY-CN

RELAY-CN 官网，介绍维护团队与公开项目，提供铁锈战争联机服务入口和合作资源。使用 Vue 3、Vue Router、Tailwind CSS 和 Vite 开发，支持中英文切换。

![官网首页实拍：站点导航、RELAY-CN 介绍、控制台与接入文档入口](docs/images/home-desktop.png)

[项目页与移动端画面](docs/site.md#页面实拍) · [分享预览](docs/site.md#分享预览) · [样式与可访问性](docs/site.md#样式与可访问性) · [页面与部署说明](docs/site.md)

## 本地开发

使用 Node.js 20，或 22 及以上版本，按锁文件安装依赖：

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

构建使用 Vite 6、Vue 插件 5 和 Tailwind CSS 3。依赖维护及产物压缩方式见[依赖与构建维护](docs/site.md#依赖与构建维护)。

页面代码在 `src/view/`，通用中英文文案在 `src/i18n.js`，项目条目的仓库名和双语简介在 `src/view/index/Projects.vue`，服务链接在 `src/data/serviceLinks.js`。

## 自动化检查

先按上述 Node.js 版本要求安装站点依赖，再使用 Node 内置测试框架运行单元测试：

```sh
node --test
```

单元测试直接调用 Vue Router、语言 API、旋转计算和入场动画指令，覆盖导航竞态、失败后保留重试地址、焦点归属、非法语言输入、存储异常与资源清理。浏览器检查另行覆盖点击重试、真实历史状态、布局与交互。

### 浏览器检查

`npm ci` 只安装站点依赖，不包含 Playwright。浏览器检查需要 Python 的 `playwright` 包，以及 Node 可加载的 Playwright 驱动和 Chromium。可在独立 Python 环境准备驱动：

```sh
python -m pip install playwright
python -m playwright install chromium
```

三个 Node 脚本都支持 `PLAYWRIGHT_MODULE`：将它设为上述 Python 环境的 `playwright/driver/package/index.mjs` 绝对路径即可复用 JS 驱动；若环境本来就能解析 Node 的 `playwright` 包，可不设置该变量。Bash 中可用以下命令定位并设置，避免为浏览器检查改动站点依赖：

```sh
export PLAYWRIGHT_MODULE="$(python -c 'from pathlib import Path; import playwright; print(Path(playwright.__file__).parent / "driver/package/index.mjs")')"
```

准备好后运行；必须等构建完成再启动 smoke，避免预览过程中替换 `dist/`：

```sh
npm run build
python scripts/smoke_playwright.py
node scripts/smoke_projects.mjs
node scripts/smoke_motion.mjs
node scripts/smoke_navigation.mjs
```

Python 脚本检查全站布局、导航、语言和路由恢复，页面实拍前逐项滚动触发入场动画，复位顶部并等待完整副标题。项目检查覆盖公开项目、团队入口、双语切换、七种屏幕尺寸及已移除页面的 404，截图前等待顶栏动画结束。动态检查覆盖打字布局、键盘焦点、地球多指拖动、手势取消及切页清理。导航检查模拟资源加载失败、目标页重试和历史导航竞争。脚本各自启动独立本地预览；前两项结果写入 `.codex-run/`，后两项直接输出验证结果。

浏览器缓存路径可通过 `PLAYWRIGHT_BROWSERS_PATH` 指定，安装浏览器和运行检查时应使用相同路径。
