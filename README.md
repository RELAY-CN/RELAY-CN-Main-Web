# RELAY-CN

RELAY-CN 官网，提供铁锈战争联机服务入口、合作资源和社区资助信息。使用 Vue 3、Vue Router、Tailwind CSS 和 Vite 开发，支持中英文切换。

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

页面代码在 `src/view/`，中英文文案在 `src/i18n.js`，服务链接在 `src/data/serviceLinks.js`。
