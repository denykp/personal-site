// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      titleTemplate: "Deny Kristianto Pamuji | %s",
      // title: "Deny Kristianto Pamuji",
      meta: [
        { name: "theme-color", content: "#0A101F" },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "icon", type: "image/png", sizes: "192x192", href: "/android-chrome-192x192.png" },
        { rel: "icon", type: "image/png", sizes: "512x512", href: "/android-chrome-512x512.png" },
        { rel: "apple-touch-icon", sizes: "192x192", href: "/android-chrome-192x192.png" },
        { rel: "manifest", href: "/site.webmanifest" },
      ],
    },
    pageTransition: { name: "page", mode: "out-in" },
  },
  site: {
    url: "https://pamuji.id",
    name: "Deny Kristianto Pamuji",
    description:
      "Deny Kristianto Pamuji, Fullstack Software Engineer, web developer, and programmer shipping production desktop and modern web applications since 2013.",
    defaultLocale: "en",
  },
  css: ["~/assets/css/main.css"],
  devtools: { enabled: false },
  modules: [
    "@nuxt/ui",
    "@nuxt/icon",
    "nuxt-aos",
    "@nuxt/image",
    "@vueuse/nuxt",
    "@nuxtjs/seo",
    "@vee-validate/nuxt",
    "nuxt-gtag",
    "@nuxt/content",
  ],
  fonts: {
    families: [
      { name: "Bricolage Grotesque", provider: "google", weights: [600, 700, 800] },
      { name: "Instrument Serif", provider: "google", weights: [400], styles: ["italic", "normal"] },
      { name: "Plus Jakarta Sans", provider: "google", weights: [400, 500, 600, 700] },
      { name: "IBM Plex Mono", provider: "google", weights: [400, 500] },
    ],
  },
  compatibilityDate: "2025-08-06",
  components: [
    "~/components",
    {
      path: "~/components/Custom",
      prefix: "C",
    },
  ],
  colorMode: {
    preference: "dark",
    fallback: "dark",
    classSuffix: "",
  },
  runtimeConfig: {
    secretKey: "",
  },
  // 🚀 Full Static Site Generation
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ["/", "/robots.txt"],
      ignore: [/\?/],
    },
  },
  routeRules: {
    // Prerender all routes
    "/**": { prerender: true },
    "/admin/**": { robots: false },
  },
  robots: {
    disallow: ["/admin"],
  },
  sitemap: {
    zeroRuntime: true,
    exclude: ["/admin/**"],
  },
  ogImage: {
    enabled: false,
  },
  aos: {
    disable: "mobile",
    once: true,
  },
  gtag: {
    id: process.env.NODE_ENV === "production" && process.env.LIGHTHOUSE !== "true" ? "G-MMFGMEV646" : undefined,
    enabled: process.env.NODE_ENV === "production" && process.env.LIGHTHOUSE !== "true",
  },
});
