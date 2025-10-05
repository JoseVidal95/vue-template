(function () {
    const global = globalThis as any;

    const env = import.meta.env;

    global.DEBUGMODE = env.DEV;
    global.APPVERSION = env.VUE_APP_VERSION;
    global.COMPILATIONDATE = env.VUE_APP_COMPILATION_DATE;
})();
