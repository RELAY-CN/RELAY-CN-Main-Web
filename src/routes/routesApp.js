import Home from "../view/index/Main.vue";

export default [
    {
        path: '/',  // 重定向到home页面
        name: 'Index',
        component: Home,
    },
    {
        path: '/About',
        name: 'Index-About',
        component: () => import('../view/index/About.vue')
    },
    {
        path: '/FriendlyLinks',  // 重定向到home页面
        name: 'Index-FriendlyLinks',
        component: () => import('../view/index/FriendlyLinks.vue')
    },
    {
        path: '/Tos',
        name: 'Index-Tos',
        component: () => import('../view/index/Tos.vue')
    }
]