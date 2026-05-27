export function createProgressGuard(router) {
    // 在每次路由切换前执行的钩子函数
    router.beforeEach((_to, _from, next) => {
        // 启动 NProgress 进度条
        window.NProgress?.start?.();
        // 继续导航
        next();
    });

    // 在每次路由切换后执行的钩子函数
    router.afterEach(_to => {
        // 结束 NProgress 进度条
        window.NProgress?.done?.();
    });
}
