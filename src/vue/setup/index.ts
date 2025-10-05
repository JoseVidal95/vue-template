import { App as VueApp, createApp } from 'vue';
import { createPinia } from 'pinia';
import { setupRouter } from '@V/router';
import { setupComponents } from './components';
import { setupConstants } from './constants';

import App from '@/vue/components/main/index.vue';

export function setupVue(containerId: string) {
    const app = createApp(App);

    /** Setup Store */
    app.use(createPinia());

    /** Setup Router */
    const router = setupRouter(app);
    app.use(router);

    /** Context */
    const vueContext = setupGlobalProps(app);

    /** Components */
    setupComponents(app);

    /** Mount the App */
    app.mount(`#${containerId}`);

    if (DEBUGMODE) {
        document.title = `Agenda: { Development }`;

        // TODO: Set App Mode
        console.log(
            `%cApp in [ MODE ] mode.`,
            'background-color:green;color:#fff;padding:.5em;margin:1em;',
        );
    } else {
        console.log(
            '%cAntención !!!, no pegue código en este lugar',
            'background-color:red;color:#fff;padding:.5em;margin:1em;',
        );
    }
}

function setupGlobalProps(app: VueApp) {
    const vueEnv = {};

    const constants = setupConstants();

    const props: any = {
        ...constants,
        ...vueEnv,

        $DEBUGMODE: DEBUGMODE,
    };

    app.config.globalProperties = {
        ...app.config.globalProperties,
        ...props,
    };

    return props;
}
