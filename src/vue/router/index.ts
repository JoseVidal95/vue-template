import { App as VueApp } from 'vue';
import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router';

// Views --------------------------------------------
import HomeView from '@V/views/home/index.vue';
// --------------------------------------------------

const routes: Array<RouteRecordRaw> = [
    {
        path: '/',
        name: 'Home',
        component: HomeView,
    },
];

export function setupRouter(app: VueApp) {
    const router = createRouter({
        history: createWebHashHistory(import.meta.env.BASE_URL),
        routes,
    });

    app.config.globalProperties = {
        ...app.config.globalProperties,
        $router: router,
    };

    return router;
}
