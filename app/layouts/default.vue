<script setup lang="ts">
const listMenu = [
  {
    index: "01",
    label: "Home",
    path: "/",
    icon: "heroicons:home",
  },
  {
    index: "02",
    label: "Experience",
    path: "/experience",
    icon: "heroicons:briefcase",
  },
  {
    index: "03",
    label: "Portfolio",
    path: "/portfolio",
    icon: "heroicons:folder",
  },
];

const route = useRoute();
const colorMode = useColorMode();

const isActiveMenu = (path: string) => {
  if (path === "/") return route.path === "/";
  return route.path === path || route.path.startsWith(`${path}/`);
};

const isDark = computed(() => colorMode.value === "dark");

const toggleColorMode = () => {
  colorMode.preference = isDark.value ? "light" : "dark";
};

const scrollProgress = ref(0);
let progressRaf = 0;

const updateScrollProgress = () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.value = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
};

const scheduleScrollProgress = () => {
  if (progressRaf) return;
  progressRaf = window.requestAnimationFrame(() => {
    progressRaf = 0;
    updateScrollProgress();
  });
};

watch(
  () => route.fullPath,
  () => {
    nextTick(updateScrollProgress);
  }
);

onMounted(() => {
  updateScrollProgress();
  window.addEventListener("scroll", scheduleScrollProgress, { passive: true });
  window.addEventListener("resize", scheduleScrollProgress, { passive: true });
});

onUnmounted(() => {
  if (progressRaf) window.cancelAnimationFrame(progressRaf);
  window.removeEventListener("scroll", scheduleScrollProgress);
  window.removeEventListener("resize", scheduleScrollProgress);
});
</script>

<template>
  <div class="min-h-screen w-full bg-canvas text-ink flex flex-col overflow-x-clip pb-16 sm:pb-0">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-fg"
    >
      Skip to main content
    </a>

    <header class="sticky top-0 z-30 border-b border-line bg-canvas/90 backdrop-blur-md">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <NuxtLink
          to="/"
          class="font-display font-extrabold tracking-tight text-lg text-ink inline-flex items-center gap-2 min-h-11 px-1 rounded-lg transition-colors duration-200 hover:text-accent"
        >
          <span class="w-2 h-2 rounded-[2px] bg-accent shrink-0" aria-hidden="true" />
          <span>pamuji<span class="text-accent">.id</span></span>
        </NuxtLink>

        <div class="flex items-center gap-2 sm:gap-4">
          <nav aria-label="Primary navigation" class="hidden sm:flex items-center gap-1.5">
            <NuxtLink
              v-for="menu in listMenu"
              :key="menu.path"
              :to="menu.path"
              :aria-current="isActiveMenu(menu.path) ? 'page' : undefined"
              class="min-h-11 px-3.5 inline-flex items-center gap-1.5 text-sm rounded-lg transition-colors duration-200 border-b-2"
              :class="
                isActiveMenu(menu.path)
                  ? 'text-accent font-semibold bg-accent-tint border-accent'
                  : 'text-muted font-medium border-transparent hover:text-ink hover:bg-subtle'
              "
            >
              <span class="font-mono text-xs opacity-75" aria-hidden="true">{{ menu.index }}</span>
              <span>{{ menu.label }}</span>
            </NuxtLink>
          </nav>

          <ClientOnly>
            <button
              type="button"
              :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
              class="inline-flex items-center justify-center gap-2 min-h-11 min-w-11 px-3 rounded-lg border border-line-strong bg-surface text-ink hover:bg-subtle transition-colors duration-200 cursor-pointer"
              @click="toggleColorMode"
            >
              <UIcon :name="isDark ? 'heroicons:sun' : 'heroicons:moon'" class="w-5 h-5" />
              <span class="hidden md:inline text-xs font-mono">
                {{ isDark ? "Light" : "Dark" }}
              </span>
            </button>

            <template #fallback>
              <button
                type="button"
                aria-label="Toggle color mode"
                class="inline-flex items-center justify-center gap-2 min-h-11 min-w-11 px-3 rounded-lg border border-line-strong bg-surface text-ink cursor-pointer"
              >
                <span class="w-5 h-5" />
                <span class="hidden md:inline text-xs font-mono">Theme</span>
              </button>
            </template>
          </ClientOnly>
        </div>
      </div>
      <div
        class="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-accent origin-left transition-transform duration-150 ease-out"
        :style="{ transform: `scaleX(${scrollProgress})` }"
        aria-hidden="true"
      />
    </header>

    <main id="main-content" class="grow w-full flex flex-col">
      <slot />
    </main>

    <c-footer />

    <nav
      aria-label="Mobile navigation"
      class="sm:hidden fixed bottom-0 inset-x-0 z-30 border-t border-line bg-canvas pb-[env(safe-area-inset-bottom)]"
    >
      <div class="grid grid-cols-3">
        <NuxtLink
          v-for="menu in listMenu"
          :key="menu.path"
          :to="menu.path"
          :aria-current="isActiveMenu(menu.path) ? 'page' : undefined"
          class="min-h-14 flex flex-col items-center justify-center gap-1 text-xs border-t-2 transition-colors duration-200"
          :class="
            isActiveMenu(menu.path)
              ? 'text-accent font-semibold border-accent bg-accent-tint'
              : 'text-muted font-medium border-transparent hover:text-ink'
          "
        >
          <UIcon :name="menu.icon" class="w-5 h-5" />
          <span>{{ menu.label }}</span>
        </NuxtLink>
      </div>
    </nav>
  </div>
</template>
