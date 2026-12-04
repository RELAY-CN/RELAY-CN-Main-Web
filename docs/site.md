# 页面与部署

[返回 README](../README.md)

官网按首页、维护团队、公开项目与合作资源组织内容。页头与页脚均提供站点导航和语言入口，用户选择的中英文语言保存在浏览器中，刷新后继续使用。

![1440 像素宽浏览器中的公开项目页面](images/projects-desktop.png)

公开项目页从联机服务、地图与客户端、引擎与开发工具三个方面介绍仓库。项目描述和入口在 `src/view/index/Projects.vue` 维护；站点公共文案在 `src/i18n.js`，服务地址在 `src/data/serviceLinks.js`。

[375 像素宽移动端完整截图](images/projects-mobile.png)采用相同内容顺序，导航折叠后仍可访问语言和服务入口。两张 PNG 是页面截图，不是架构图。`scripts/smoke_projects.mjs` 从构建产物生成截图到 `.codex-run/projects-smoke/`；文档中的图片是从该输出目录选取并复制到 `docs/images/` 的版本，重新运行脚本不会自动更新文档图片。

部署 `npm run build` 生成的 `dist/`。Vue Router 使用浏览器 history，服务器需要将前端路由回退至 `index.html`；静态资源仍按原路径提供。部署后检查直接打开 `/Projects`、刷新子页面和未知路径的 404 页面。

`node --test` 覆盖路由竞态、语言输入与存储异常、旋转边界和入场动画资源清理。`scripts/smoke_playwright.py` 覆盖全站布局和导航。`scripts/smoke_projects.mjs` 检查七个视口的两种语言、项目链接、菜单可达性与语言持久化。`scripts/smoke_motion.mjs` 检查打字布局、键盘焦点和地球多指拖动、手势取消与切页清理。`scripts/smoke_navigation.mjs` 检查加载失败后的目标页重试、历史导航竞争、成功页的自定义历史状态恢复和等价路径的菜单状态。浏览器测试使用独立本地预览。
