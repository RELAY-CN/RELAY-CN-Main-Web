import Home from "../view/index/Main.vue";

export default [
    {
        path: '/',
        name: 'Index',
        component: Home,
    },
    {
        path: '/About',
        name: 'Index-About',
        component: () => import('../view/index/About.vue')
    },
    {
        path: '/Projects',
        name: 'Index-Projects',
        component: () => import('../view/index/Projects.vue')
    },
    {
        path: '/FriendlyLinks',
        name: 'Index-FriendlyLinks',
        component: () => import('../view/index/FriendlyLinks.vue')
    },
    {
        path: '/Tos',
        name: 'Index-Tos',
        component: () => import('../view/index/Tos.vue')
    }
]
