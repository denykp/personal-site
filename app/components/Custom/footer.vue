<script setup lang="ts">
const pageLinks = [
  { index: "01", label: "Home", to: "/" },
  { index: "02", label: "Experience", to: "/experience" },
  { index: "03", label: "Portfolio", to: "/portfolio" },
];

const externalLinks = [
  { label: "GitHub", href: "https://github.com/denykp", icon: "mdi:github" },
  { label: "GitLab", href: "https://gitlab.com/denykp", icon: "mdi:gitlab" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/denykpamuji/",
    icon: "mdi:linkedin",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/deny_kp/",
    icon: "mdi:instagram",
  },
];

const currentYear = new Date().getFullYear();

const scrollToTop = () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
};
</script>

<template>
  <footer class="relative overflow-hidden border-t border-line bg-blueprint-band">
    <div class="blueprint-grid-overlay-soft opacity-45" aria-hidden="true" />

    <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="py-12 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
        <div class="md:col-span-5 space-y-3">
          <NuxtLink
            to="/"
            class="font-display font-extrabold tracking-tight text-lg text-ink inline-flex items-center gap-2 min-h-11 -ml-1 px-1 rounded-lg transition-colors duration-200 hover:text-accent"
          >
            <span class="w-2 h-2 rounded-[2px] bg-accent shrink-0" aria-hidden="true" />
            <span>pamuji<span class="text-accent">.id</span></span>
          </NuxtLink>

          <div>
            <div class="font-display text-base font-bold text-ink">
              Deny Kristianto Pamuji
            </div>
            <p class="text-sm leading-relaxed text-muted mt-1 max-w-[38ch]">
              Fullstack Software Engineer based in Yogyakarta, Indonesia.
            </p>
          </div>

          <div class="pt-1">
            <a
              href="mailto:deny@pamuji.id"
              class="min-h-11 -mx-2.5 px-2.5 inline-flex items-center gap-2 text-sm font-mono text-accent hover:text-accent-hover transition-colors duration-200 rounded-lg link-sweep"
            >
              <UIcon name="heroicons:envelope" class="w-4 h-4 shrink-0" />
              <span>deny@pamuji.id</span>
            </a>
          </div>
        </div>

        <div class="md:col-span-3">
          <div class="font-mono text-xs uppercase tracking-wider text-muted mb-2">
            01 / Navigation
          </div>
          <nav aria-label="Footer navigation" class="flex flex-col items-start">
            <NuxtLink
              v-for="item in pageLinks"
              :key="item.to"
              :to="item.to"
              class="min-h-11 -mx-2.5 px-2.5 inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors duration-200 rounded-lg link-sweep"
            >
              <span class="font-mono text-xs text-accent/80" aria-hidden="true">{{ item.index }}</span>
              <span>{{ item.label }}</span>
            </NuxtLink>
          </nav>
        </div>

        <div class="md:col-span-4">
          <div class="font-mono text-xs uppercase tracking-wider text-muted mb-2">
            02 / Connect
          </div>
          <div class="grid grid-cols-2 gap-x-4 gap-y-0.5">
            <a
              v-for="item in externalLinks"
              :key="item.href"
              :href="item.href"
              target="_blank"
              rel="noopener noreferrer"
              class="min-h-11 -mx-2.5 px-2.5 inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors duration-200 rounded-lg link-sweep w-fit"
            >
              <UIcon :name="item.icon" class="w-4 h-4 shrink-0" />
              <span>{{ item.label }}</span>
            </a>
          </div>
        </div>
      </div>

      <div class="border-t border-line py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-muted">
        <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span class="whitespace-nowrap">&copy;&nbsp;{{ currentYear }} Deny Kristianto Pamuji</span>
          <span class="text-line-strong select-none" aria-hidden="true">&middot;</span>
          <span class="whitespace-nowrap">Built with Nuxt</span>
        </div>

        <button
          type="button"
          class="min-h-11 -mx-2.5 px-2.5 inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-ink transition-colors duration-200 rounded-lg cursor-pointer self-start sm:self-auto"
          @click="scrollToTop"
        >
          <span>Back to top</span>
          <UIcon name="heroicons:arrow-up-20-solid" class="w-4 h-4 text-accent" />
        </button>
      </div>
    </div>
  </footer>
</template>
