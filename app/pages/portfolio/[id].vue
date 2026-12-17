<script setup lang="ts">
import useApiPublic from "~/composables/api/useApiPublic";

const route = useRoute();
const router = useRouter();
const { getListPortfolio } = useApiPublic();
const { data: dataPortfolio } = await getListPortfolio();

const projects = computed(() => dataPortfolio.value || []);
const currentId = computed(() => String(route.params.id || ""));
const projectIndex = computed(() =>
  projects.value.findIndex((item) => item.id === currentId.value)
);
const project = computed(() =>
  projectIndex.value >= 0 ? projects.value[projectIndex.value] : null
);

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Project not found",
  });
}

const companyNames: Record<string, string> = {
  "mekari-qontak": "Mekari Qontak",
  "pt-kita-semua-satu": "Meda Technology",
  "pt-privy-identitas-digital": "Privy",
  "pt-sprint-asia-technology": "Sprint Asia Technology",
  "3pm-solution": "3PM Solution",
};

const companyName = computed(() => {
  const companyId = project.value?.company;
  return companyId ? companyNames[companyId] || companyId : "";
});

const hasLogo = (logo: string | undefined): boolean => {
  return !!logo && logo !== "undefined" && logo.trim() !== "";
};

const buildMetaDescription = (text: string) => {
  const normalized = text.trim().replace(/\s+/g, " ");
  if (normalized.length <= 158) return normalized;
  const sliced = normalized.slice(0, 155);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trimEnd()}...`;
};

const metaDescription = computed(() =>
  buildMetaDescription(project.value?.description || "")
);

const projectOgImage = computed(() => {
  const firstImage = project.value?.images?.[0];
  return firstImage ? `https://pamuji.id${firstImage}` : "https://pamuji.id/images/og-cover.png";
});

useSeoMeta({
  title: () => project.value?.name || "Project Case Study",
  description: () => metaDescription.value,
  ogDescription: () => metaDescription.value,
  ogImage: () => projectOgImage.value,
  ogImageAlt: () => `${project.value?.name || "Project"} preview screenshot`,
  twitterCard: "summary_large_image",
  twitterImage: () => projectOgImage.value,
});

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: () => [
      { name: "Home", item: "/" },
      { name: "Portfolio", item: "/portfolio" },
      { name: project.value?.name || "Case Study" },
    ],
  }),
  defineSoftwareApp({
    name: () => project.value?.name || "",
    description: () => project.value?.description || "",
    applicationCategory: () =>
      project.value?.role.toLowerCase().includes("desktop")
        ? "BusinessApplication"
        : "WebApplication",
    operatingSystem: () =>
      project.value?.role.toLowerCase().includes("desktop") ? "Windows" : "Web",
    url: () =>
      project.value?.url || `https://pamuji.id/portfolio/${project.value?.id}`,
    image: () => projectOgImage.value,
    author: { "@id": "https://pamuji.id/#identity" },
  }),
]);

const activeImageIndex = ref(0);

const images = computed(() => {
  if (project.value?.images && project.value.images.length > 0) {
    return project.value.images;
  }
  return ["/images/no-image-placeholder.svg"];
});

const hasRealImages = computed(() => {
  return !!project.value?.images && project.value.images.length > 0;
});

const activeImage = computed(() => {
  return images.value[activeImageIndex.value] || images.value[0];
});

watch(currentId, () => {
  activeImageIndex.value = 0;
});

const prevImage = () => {
  if (images.value.length <= 1) return;
  activeImageIndex.value =
    (activeImageIndex.value - 1 + images.value.length) % images.value.length;
};

const nextImage = () => {
  if (images.value.length <= 1) return;
  activeImageIndex.value = (activeImageIndex.value + 1) % images.value.length;
};

const prevProject = computed(() => {
  if (projectIndex.value <= 0) return null;
  return projects.value[projectIndex.value - 1] || null;
});

const nextProject = computed(() => {
  if (projectIndex.value < 0 || projectIndex.value >= projects.value.length - 1) {
    return null;
  }
  return projects.value[projectIndex.value + 1] || null;
});

const isMounted = ref(false);
const canGoBack = ref(false);

const hasSafeBackTarget = (): boolean => {
  const backTarget = router.options.history.state?.back;
  return (
    typeof backTarget === "string" &&
    backTarget.startsWith("/") &&
    !backTarget.startsWith("//")
  );
};

const isPortfolioDetailRoute = () =>
  route.path.startsWith("/portfolio/") && Boolean(route.params.id);

const syncBackAvailability = () => {
  if (!isMounted.value || !isPortfolioDetailRoute()) return;
  canGoBack.value = hasSafeBackTarget();
};

const backButtonLabel = computed(() => (canGoBack.value ? "Back" : "All Projects"));

onMounted(() => {
  isMounted.value = true;
  syncBackAvailability();
});

watch(
  () => route.fullPath,
  () => {
    syncBackAvailability();
  }
);

const goBack = () => {
  if (hasSafeBackTarget()) {
    router.back();
    return;
  }
  router.push("/portfolio");
};
</script>

<template>
  <div v-if="project" class="w-full">
    <header class="relative overflow-hidden bg-blueprint-band border-b border-line">
      <div class="blueprint-grid-overlay-soft" aria-hidden="true" />
      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 lg:pt-14 lg:pb-10 animate-hero-fade">
        <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 font-mono text-xs text-muted mb-5">
          <NuxtLink to="/" class="hover:text-ink transition-colors duration-200">
            Home
          </NuxtLink>
          <span class="text-line-strong" aria-hidden="true">/</span>
          <NuxtLink to="/portfolio" class="hover:text-ink transition-colors duration-200">
            Portfolio
          </NuxtLink>
          <span class="text-line-strong" aria-hidden="true">/</span>
          <span class="text-accent truncate max-w-[28ch] sm:max-w-none">{{ project.name }}</span>
        </nav>

        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="min-w-0">
            <p class="font-mono text-xs uppercase tracking-wider text-accent">
              {{ String(projectIndex + 1).padStart(2, "0") }} / {{ project.project_type }} · {{ project.role }}
            </p>
            <h1 class="font-display text-[clamp(1.85rem,4vw,3rem)] font-extrabold tracking-tight text-ink leading-tight mt-2">
              {{ project.name }}
            </h1>
          </div>

          <div class="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              class="min-h-11 px-4 rounded-lg border border-line-strong bg-surface text-ink hover:bg-subtle transition-colors duration-200 inline-flex items-center gap-2 text-sm font-medium cursor-pointer"
              @click="goBack"
            >
              <UIcon name="heroicons:arrow-left-20-solid" class="w-4 h-4" aria-hidden="true" />
              <span>{{ backButtonLabel }}</span>
            </button>

            <a
              v-if="project.url"
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="min-h-11 px-5 rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-colors duration-200 inline-flex items-center gap-2 text-sm font-semibold"
            >
              <span>Visit live site</span>
              <UIcon name="heroicons:arrow-top-right-on-square" class="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </header>

    <article class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 w-full">
      <div class="rounded-xl border border-line bg-surface surface-elevated p-4 sm:p-5">
        <div class="relative aspect-video w-full rounded-lg border border-line bg-subtle overflow-hidden flex items-center justify-center">
          <Transition name="img-fade" mode="out-in">
            <img
              :key="activeImage"
              :src="activeImage"
              :alt="`${project.name} screenshot ${activeImageIndex + 1}`"
              decoding="async"
              class="w-full h-full object-contain"
            >
          </Transition>

          <template v-if="images.length > 1">
            <button
              type="button"
              aria-label="Previous screenshot"
              class="absolute left-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 rounded-lg border border-line-strong bg-surface/95 text-ink hover:bg-subtle transition-colors duration-200 inline-flex items-center justify-center cursor-pointer"
              @click="prevImage"
            >
              <UIcon name="heroicons:chevron-left" class="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next screenshot"
              class="absolute right-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 rounded-lg border border-line-strong bg-surface/95 text-ink hover:bg-subtle transition-colors duration-200 inline-flex items-center justify-center cursor-pointer"
              @click="nextImage"
            >
              <UIcon name="heroicons:chevron-right" class="w-5 h-5" />
            </button>
          </template>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 mt-3 px-1">
          <div class="font-mono text-xs text-muted">
            Screenshot {{ activeImageIndex + 1 }} / {{ images.length }}
          </div>

          <a
            v-if="hasRealImages && activeImage"
            :href="activeImage"
            target="_blank"
            rel="noopener noreferrer"
            class="min-h-11 px-2 inline-flex items-center gap-1.5 text-xs font-mono text-accent hover:text-accent-hover transition-colors duration-200"
          >
            <span>Open full image</span>
            <UIcon name="heroicons:arrow-top-right-on-square" class="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div
          v-if="images.length > 1"
          class="flex gap-2.5 overflow-x-auto pt-2 pb-1 px-1"
        >
          <button
            v-for="(img, idx) in images"
            :key="`${img}-${idx}`"
            type="button"
            :aria-label="`View screenshot ${idx + 1}`"
            :aria-pressed="activeImageIndex === idx"
            class="shrink-0 w-24 h-16 rounded-lg border overflow-hidden bg-subtle transition-colors duration-200 cursor-pointer"
            :class="
              activeImageIndex === idx
                ? 'border-accent ring-1 ring-accent'
                : 'border-line hover:border-line-strong'
            "
            @click="activeImageIndex = idx"
          >
            <img
              :src="img"
              :alt="`${project.name} thumbnail ${idx + 1}`"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover object-top"
            >
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10 items-start">
        <div class="lg:col-span-8 space-y-8">
          <section aria-labelledby="overview-heading">
            <p id="overview-heading" class="font-mono text-xs uppercase tracking-wider text-accent">
              01 / Overview
            </p>
            <p class="text-base sm:text-lg leading-relaxed text-ink max-w-[65ch] mt-3">
              {{ project.description }}
            </p>
          </section>

          <section aria-labelledby="stacks-heading" class="pt-6 border-t border-line">
            <p id="stacks-heading" class="font-mono text-xs uppercase tracking-wider text-accent">
              02 / Stack &amp; Technologies ({{ project.stacks.length }})
            </p>
            <div class="flex flex-wrap gap-2.5 mt-4">
              <template v-for="stack in project.stacks" :key="stack.id">
                <a
                  v-if="stack.url"
                  :href="stack.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="min-h-11 px-3.5 py-2 rounded-lg border border-line bg-surface hover:border-line-strong hover:bg-subtle transition-colors duration-200 inline-flex items-center gap-2 text-sm font-medium text-ink"
                >
                  <span
                    v-if="hasLogo(stack.logo)"
                    class="w-5 h-5 rounded-md bg-white border border-line p-0.5 flex items-center justify-center shrink-0"
                  >
                    <NuxtImg
                      :src="stack.logo"
                      :alt="stack.name"
                      width="16"
                      height="16"
                      loading="lazy"
                      class="w-full h-full object-contain"
                    />
                  </span>
                  <span>{{ stack.name }}</span>
                </a>
                <span
                  v-else
                  class="min-h-11 px-3.5 py-2 rounded-lg border border-line bg-subtle inline-flex items-center gap-2 text-sm font-medium text-ink"
                >
                  <span>{{ stack.name }}</span>
                </span>
              </template>
            </div>
          </section>
        </div>

        <aside class="lg:col-span-4 rounded-xl border border-line bg-surface surface-elevated p-6 space-y-5">
          <div class="font-mono text-xs uppercase tracking-wider text-muted pb-3 border-b border-line">
            Project Specifications
          </div>

          <dl class="space-y-4 text-sm">
            <div>
              <dt class="font-mono text-xs uppercase tracking-wider text-muted">
                Role
              </dt>
              <dd class="font-semibold text-ink mt-1">
                {{ project.role }}
              </dd>
            </div>

            <div>
              <dt class="font-mono text-xs uppercase tracking-wider text-muted">
                Category
              </dt>
              <dd class="font-semibold text-ink mt-1">
                {{ project.project_type }}
              </dd>
            </div>

            <div>
              <dt class="font-mono text-xs uppercase tracking-wider text-muted">
                Context
              </dt>
              <dd class="mt-1">
                <NuxtLink
                  v-if="companyName"
                  to="/experience"
                  class="font-semibold text-accent hover:text-accent-hover transition-colors duration-200 inline-flex items-center gap-1"
                >
                  <span>{{ companyName }}</span>
                  <UIcon name="heroicons:arrow-right-20-solid" class="w-4 h-4" aria-hidden="true" />
                </NuxtLink>
                <span v-else class="font-semibold text-ink">
                  Personal Project
                </span>
              </dd>
            </div>

            <div v-if="project.url">
              <dt class="font-mono text-xs uppercase tracking-wider text-muted">
                Live URL
              </dt>
              <dd class="mt-1">
                <a
                  :href="project.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-mono text-xs text-accent hover:text-accent-hover break-all inline-flex items-center gap-1"
                >
                  <span>{{ project.url }}</span>
                  <UIcon name="heroicons:arrow-top-right-on-square" class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <nav
        v-if="prevProject || nextProject"
        aria-label="Adjacent projects"
        class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-10 mt-12 border-t border-line"
      >
        <NuxtLink
          v-if="prevProject"
          :to="`/portfolio/${prevProject.id}`"
          class="rounded-xl border border-line bg-surface surface-elevated hover:border-accent p-5 transition-colors duration-200 group flex flex-col justify-between gap-2"
        >
          <span class="font-mono text-xs uppercase tracking-wider text-muted inline-flex items-center gap-1.5">
            <UIcon name="heroicons:arrow-left-20-solid" class="w-4 h-4 text-accent transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
            <span>Previous Project</span>
          </span>
          <span class="font-display text-lg font-bold text-ink group-hover:text-accent transition-colors duration-200">
            {{ prevProject.name }}
          </span>
        </NuxtLink>
        <div v-else class="hidden sm:block" />

        <NuxtLink
          v-if="nextProject"
          :to="`/portfolio/${nextProject.id}`"
          class="rounded-xl border border-line bg-surface surface-elevated hover:border-accent p-5 transition-colors duration-200 group flex flex-col justify-between gap-2 sm:text-right sm:items-end"
        >
          <span class="font-mono text-xs uppercase tracking-wider text-muted inline-flex items-center gap-1.5">
            <span>Next Project</span>
            <UIcon name="heroicons:arrow-right-20-solid" class="w-4 h-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
          <span class="font-display text-lg font-bold text-ink group-hover:text-accent transition-colors duration-200">
            {{ nextProject.name }}
          </span>
        </NuxtLink>
      </nav>
    </article>
  </div>
</template>
