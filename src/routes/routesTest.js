import Home from "../view/index/Main.vue";

export default [
    {
        path: '/tm',
        name: 'Tm',
        component: () => import('../components/Terminal.vue')
    },
]