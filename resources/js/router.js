import { createWebHistory, createRouter } from 'vue-router'

const routes = [
    {
        path: '/',
        name: 'Container',
        component: () => import('./views/layouts/container.vue')
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router
