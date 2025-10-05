import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';

import { version } from './package.json';

process.env.VUE_APP_VERSION = version;
process.env.VUE_APP_COMPILATION_DATE = new Date().toLocaleDateString();

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue(), vueDevTools()],
    resolve: {
        alias: {
            '@': getPath('./src'),
            '@V': getPath('./src/vue'),
        },
    },
});

function getPath(url: string) {
    return fileURLToPath(new URL(url, import.meta.url));
}
