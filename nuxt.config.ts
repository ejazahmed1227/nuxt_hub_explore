// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    // https://nuxt.com/modules
    modules: [
        '@nuxthub/core',
        '@nuxt/eslint',
        '@nuxt/content',
        // '@nuxt/hints',
        '@nuxt/image',
        '@nuxt/scripts',
        '@nuxt/test-utils',
        '@nuxt/ui'
    ],
    hub: {
        // NuxtHub options
        blob:true,
        database:true,
        kv:true,
    },

    // https://devtools.nuxt.com
    devtools: {enabled: true},

    // Env variables - https://nuxt.com/docs/getting-started/configuration#environment-variables-and-private-tokens
    runtimeConfig: {
        public: {
            // Can be overridden by NUXT_PUBLIC_HELLO_TEXT environment variable
            helloText: 'Hello from the Edge 👋'
        }
    },
    // https://nuxt.com/docs/getting-started/upgrade#testing-nuxt-4
    future: {compatibilityVersion: 4},
    compatibilityDate: '2025-03-01',

    // Development config
    eslint: {
        config: {
            stylistic: {
                quotes: 'single',
                commaDangle: 'never'
            }
        }
    },

})