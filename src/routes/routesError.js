import Home from "../view/index/Main.vue";

export default [
    {
        path: '/:pathMatch(.*)',
        name: '404',
        component:() => import('../view/code/404.vue')
    }
]