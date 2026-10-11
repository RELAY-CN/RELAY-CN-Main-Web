import { createRouter, createWebHistory } from "vue-router";
import {createRouterGuard} from "./guard/index.js";
import routesApp from "./routesApp.js";
import routesError from "./routesError.js";

// 应用路由在此集中组装：业务路由在前，兜底 404 保持在最后。
// 显式导入路由表，避免将路由实例或 guard 工具误当成路由数组。
const router = createRouter({
    history: createWebHistory(),
    routes: [...routesApp, ...routesError],
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        }

        if (to.hash) {
            // 支持 matchMedia 时读取动态效果偏好，缺失时保持默认的平滑滚动。
            const reduceMotion = typeof window.matchMedia === 'function'
                && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            return {
                el: to.hash,
                top: 68,
                behavior: reduceMotion ? 'auto' : 'smooth',
            };
        }

        return { top: 0, left: 0 };
    },
});
createRouterGuard(router)

export default router
