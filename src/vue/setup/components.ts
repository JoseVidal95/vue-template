import { App as VueApp, defineAsyncComponent } from 'vue';
import { registerComponents } from '@V/components';

export function setupComponents(app: VueApp) {
    const components = registerComponents();

    Object.entries(components).forEach(([name, importer]) => {
        app.component(name, defineAsyncComponent(importer as any));
    });
}
