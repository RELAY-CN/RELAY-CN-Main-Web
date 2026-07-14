import { createRouter, createWebHistory } from "vue-router";
import * as pathUtils from "../utils/strings.js";
import {createRouterGuard} from "./guard/index.js";

const routes = []

// 动态导入根路由与目录路由模块，集中生成应用路由表。
const coreRoutes = import.meta.glob("./*.js", { eager: true })
const modules = import.meta.glob('./*/index.js', { eager: true });
const childModules = import.meta.glob('./*/!(index).js', { eager: true });

const utilsNames = ["guard"]

for (const routeModulePath in coreRoutes) {
    const routeModule = coreRoutes[routeModulePath].default
    if (Array.isArray(routeModule)) {
        routes.push(...routeModule)
    } else {
        console.error(`The route module at ${routeModulePath} does not export an array`)
    }
}

for (const parentModulePath in modules) {
    const indexRoutePath = pathUtils.dirname(parentModulePath);
    if (!utilsNames.includes(indexRoutePath)) {
        const fileDefault = modules[parentModulePath].default[0];

        const route = {
            path: fileDefault.path,
            name: fileDefault.name,
            component: fileDefault.component,
            children: []
        }

        // 查找并添加子路由
        for (const childPath in childModules) {
            const childFileDefault = childModules[childPath].default;
            const parentRoutePath = pathUtils.dirname(childPath);

            // 判断子路由是否属于当前父路由
            if (parentRoutePath.startsWith(indexRoutePath)) {
                route.children.push(childFileDefault[0]);
            }
        }
        routes.push(route)
    }
}

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        }

        if (to.hash) {
            const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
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
