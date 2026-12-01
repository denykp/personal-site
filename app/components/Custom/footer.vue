<script setup lang="ts">
const pageLinks = [
  { label: "Home", to: "/" },
  { label: "Experience", to: "/experience" },
  { label: "Portfolio", to: "/portfolio" },
];

const externalLinks = [
  { label: "GitHub", href: "https://github.com/denykp" },
  { label: "GitLab", href: "https://gitlab.com/denykp" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/denykpamuji/" },
  { label: "Instagram", href: "https://www.instagram.com/deny_kp/" },
];
</script>

<template>
  <footer class="border-t border-line bg-blueprint-band">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <div>
        <div class="font-display text-base font-bold text-ink">
          Deny Kristianto Pamuji
        </div>
        <div class="text-xs font-mono text-muted mt-1">
          Yogyakarta, Indonesia · Built with Nuxt · © {{ new Date().getFullYear() }}
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
        <NuxtLink
          v-for="item in pageLinks"
          :key="item.to"
          :to="item.to"
          class="min-h-11 inline-flex items-center px-2.5 text-sm text-muted hover:text-ink transition-colors duration-200 rounded-lg link-sweep"
        >
          {{ item.label }}
        </NuxtLink>

        <span class="text-line-strong px-1 select-none" aria-hidden="true">/</span>

        <a
          href="mailto:deny@pamuji.id"
          class="min-h-11 inline-flex items-center px-2.5 text-sm font-mono text-accent hover:text-accent-hover transition-colors duration-200 rounded-lg link-sweep"
        >
          deny@pamuji.id
        </a>

        <a
          v-for="item in externalLinks"
          :key="item.href"
          :href="item.href"
          target="_blank"
          rel="noopener noreferrer"
          class="min-h-11 inline-flex items-center px-2.5 text-sm text-muted hover:text-ink transition-colors duration-200 rounded-lg link-sweep"
        >
          {{ item.label }}
        </a>
      </div>
    </div>
  </footer>
</template>
