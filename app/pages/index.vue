<script setup lang="ts">
import useApiPublic from "~/composables/api/useApiPublic";
import type { PortfolioData, StackData } from "~~/shared/types";

useSeoMeta({
  title: "Fullstack Software Engineer",
  description:
    "Deny Kristianto Pamuji, Fullstack Software Engineer, web developer, and programmer with 10+ years shipping Vue, Nuxt, React, Next.js, and Node.js apps.",
});

const { getListStack, getListPortfolio } = useApiPublic();
const { onSpotlightMove, onSpotlightLeave } = useSpotlight();

const [
  { data: listStack, status: stackStatus, error: stackError, refresh: refreshStacks },
  { data: dataPortfolio, status: portfolioStatus, error: portfolioError, refresh: refreshPortfolios },
] = await Promise.all([getListStack(), getListPortfolio()]);

const coreStacks = computed(() => {
  return listStack.value?.filter((s) => s.highlight) || [];
});

const otherStacks = computed(() => {
  return listStack.value?.filter((s) => !s.highlight) || [];
});

const stackGroupDefinitions = [
  {
    key: "languages",
    title: "Languages & Platforms",
    scope: "Typed application logic, web JavaScript, and Android development.",
    ids: ["typescript", "javascript", "android"],
  },
  {
    key: "ui-state",
    title: "UI, Styling & State",
    scope: "Design systems, predictable state stores, forms, and schema validation.",
    ids: [
      "tailwind-css",
      "material-ui",
      "pinia",
      "vuex",
      "zustand",
      "tanstack",
      "react-hook-form",
      "zod",
      "yup",
      "axios",
      "angular",
    ],
  },
  {
    key: "backend-db",
    title: "Backend & Databases",
    scope: "REST services, API integration, and relational data modeling.",
    ids: ["node", "express", "nest-js", "postgresql", "mysql", "ms-sql-server"],
  },
  {
    key: "heritage",
    title: "Enterprise & Desktop Heritage",
    scope: "Retail, inventory, and manufacturing software delivered since 2013.",
    ids: ["visual-basic-net", "visual-basic-6", "crystal-reports"],
  },
];

const groupedOtherStacks = computed(() => {
  const available = otherStacks.value;
  if (available.length === 0) return [];

  const assignedIds = new Set<string>();
  const byId = new Map<string, StackData>(available.map((s) => [s.id, s]));

  const groups = stackGroupDefinitions
    .map((def) => {
      const items = def.ids
        .map((id) => {
          const match = byId.get(id);
          if (match) assignedIds.add(id);
          return match;
        })
        .filter((item): item is StackData => !!item);

      return {
        key: def.key,
        title: def.title,
        scope: def.scope,
        items,
      };
    })
    .filter((group) => group.items.length > 0);

  const leftovers = available.filter((s) => !assignedIds.has(s.id));
  if (leftovers.length > 0) {
    groups.push({
      key: "other",
      title: "Other Tools",
      scope: "Additional supporting libraries and tooling.",
      items: leftovers,
    });
  }

  return groups;
});

const featuredPortfolios = computed(() => {
  const highlighted = dataPortfolio.value?.filter((p) => p.highlight) || [];
  const qontakIndex = highlighted.findIndex((p) => p.id === "qontak-omnichannel-dashboard");
  if (qontakIndex > 0) {
    const ordered = [...highlighted];
    const [lead] = ordered.splice(qontakIndex, 1);
    if (lead) ordered.unshift(lead);
    return ordered.slice(0, 3);
  }
  return highlighted.slice(0, 3);
});

const leadProject = computed(() => featuredPortfolios.value[0] || null);
const supportingProjects = computed(() => featuredPortfolios.value.slice(1, 3));

const displayModal = ref(false);
const selectedDetail = ref<PortfolioData | null>(null);
const { isResumeOpen, openResume } = useResumeModal();

const openDetail = (item: PortfolioData) => {
  selectedDetail.value = item;
  displayModal.value = true;
};

const hasLogo = (logo: string | undefined): boolean => {
  return !!logo && logo !== "undefined" && logo.trim() !== "";
};

const localTimeWib = ref("");
let clockTimer: ReturnType<typeof setInterval> | null = null;

const updateLocalTime = () => {
  try {
    const formatted = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
    localTimeWib.value = `${formatted} WIB`;
  } catch {
    localTimeWib.value = "UTC+7 WIB";
  }
};

onMounted(() => {
  updateLocalTime();
  clockTimer = setInterval(updateLocalTime, 30000);
});

const copyStatus = ref<"idle" | "copied" | "error">("idle");
let copyTimeout: ReturnType<typeof setTimeout> | null = null;

const copyEmail = async () => {
  if (copyTimeout) clearTimeout(copyTimeout);
  try {
    await navigator.clipboard.writeText("deny@pamuji.id");
    copyStatus.value = "copied";
  } catch {
    copyStatus.value = "error";
  }
  copyTimeout = setTimeout(() => {
    copyStatus.value = "idle";
  }, 2500);
};

onUnmounted(() => {
  if (copyTimeout) clearTimeout(copyTimeout);
  if (clockTimer) clearInterval(clockTimer);
});

const listSocialMedia = [
  {
    name: "GitHub",
    url: "https://github.com/denykp",
    icon: "mdi:github",
  },
  {
    name: "GitLab",
    url: "https://gitlab.com/denykp",
    icon: "mdi:gitlab",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/denykpamuji/",
    icon: "mdi:linkedin",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/deny_kp/",
    icon: "mdi:instagram",
  },
];
</script>

<template>
  <div class="w-full">
    <!-- Band 1: Spacious Editorial Hero -->
    <section
      class="relative overflow-hidden bg-blueprint-hero"
      @pointermove="onSpotlightMove"
      @pointerleave="onSpotlightLeave"
    >
      <div class="hero-ambient-glow" aria-hidden="true" />
      <div class="blueprint-grid-overlay" aria-hidden="true" />
      <div class="hero-cursor-spotlight" aria-hidden="true" />

      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        fill="none"
        class="pointer-events-none absolute inset-0 w-full h-full text-accent/35 dark:text-accent/25"
        preserveAspectRatio="xMidYMid slice"
      >
        <foreignObject x="356" y="96" width="488" height="488" class="hero-radar-sweep">
          <div xmlns="http://www.w3.org/1999/xhtml" class="w-full h-full">
            <div class="hero-radar-disc animate-radar-sweep" />
          </div>
        </foreignObject>
        <circle cx="600" cy="340" r="245" stroke="currentColor" stroke-width="1" stroke-dasharray="4 6" opacity="0.55" class="animate-reticle-slow" />
        <circle cx="600" cy="340" r="380" stroke="currentColor" stroke-width="0.9" opacity="0.32" />
        <line x1="120" y1="340" x2="315" y2="340" stroke="currentColor" stroke-width="0.9" opacity="0.3" />
        <line x1="885" y1="340" x2="1080" y2="340" stroke="currentColor" stroke-width="0.9" opacity="0.3" />
        <line x1="600" y1="70" x2="600" y2="120" stroke="currentColor" stroke-width="0.9" opacity="0.35" />
        <line x1="600" y1="560" x2="600" y2="610" stroke="currentColor" stroke-width="0.9" opacity="0.35" />
        <path d="M110 130H136M110 130V156" stroke="currentColor" stroke-width="1.2" opacity="0.45" />
        <path d="M1090 130H1064M1090 130V156" stroke="currentColor" stroke-width="1.2" opacity="0.45" />
        <path d="M110 550H136M110 550V524" stroke="currentColor" stroke-width="1.2" opacity="0.45" />
        <path d="M1090 550H1064M1090 550V524" stroke="currentColor" stroke-width="1.2" opacity="0.45" />
      </svg>

      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 lg:min-h-[calc(100dvh-4rem)] flex flex-col justify-between">
      <div class="pb-5 border-b border-line flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider text-muted animate-hero-fade">
        <span>Yogyakarta, ID</span>
        <ClientOnly>
          <span>{{ localTimeWib || "UTC+7 WIB" }}</span>
          <template #fallback>
            <span>UTC+7 WIB</span>
          </template>
        </ClientOnly>
      </div>

      <div class="py-14 sm:py-20 lg:py-16 flex flex-col items-start lg:items-center lg:text-center">
        <p
          class="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-muted mb-5 animate-hero-fade"
          style="animation-delay: 80ms"
        >
          Deny Kristianto Pamuji
        </p>

        <h1 class="font-display text-[clamp(2.75rem,7vw,5.75rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-ink">
          <span class="block overflow-hidden pb-1">
            <span class="block animate-hero-line" style="animation-delay: 140ms">
              Fullstack
            </span>
          </span>
          <span class="block overflow-hidden pb-2">
            <span class="block animate-hero-line" style="animation-delay: 240ms">
              <span class="font-serif-accent text-accent font-normal pr-1 sm:pr-1.5">Software</span> Engineer.
            </span>
          </span>
        </h1>
      </div>

      <div
        class="border-t border-line pt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-end animate-hero-fade"
        style="animation-delay: 360ms"
      >
        <div class="md:col-span-4">
          <div class="font-mono text-xs uppercase tracking-wider text-muted">
            A / Definition
          </div>
          <p class="text-sm sm:text-base text-ink mt-2 max-w-[32ch]">
            Shipping production software since 2013, from enterprise desktop apps to modern web applications.
          </p>
        </div>

        <div class="md:col-span-4">
          <div class="font-mono text-xs uppercase tracking-wider text-muted">
            B / Practice
          </div>
          <div class="text-sm text-muted mt-2 space-y-0.5">
            <div>Vue &amp; Nuxt Architecture</div>
            <div>React &amp; Next.js Interfaces</div>
            <div>Node.js &amp; SQL Backends</div>
          </div>
        </div>

        <div class="md:col-span-4 md:flex md:flex-col md:items-end">
          <div class="font-mono text-xs uppercase tracking-wider text-muted">
            C / Action
          </div>
          <div class="mt-2 flex flex-wrap gap-2.5 md:justify-end">
            <NuxtLink
              to="/portfolio"
              class="min-h-11 px-5 rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-colors duration-200 inline-flex items-center gap-2 text-sm font-semibold group"
            >
              <span>Explore {{ dataPortfolio?.length || 18 }} Projects</span>
              <UIcon
                name="heroicons:arrow-right-20-solid"
                class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </NuxtLink>

            <button
              type="button"
              class="min-h-11 px-4 rounded-lg border border-line-strong bg-surface text-ink hover:bg-subtle transition-colors duration-200 inline-flex items-center gap-2 text-sm font-medium cursor-pointer"
              @click="openResume"
            >
              <UIcon name="heroicons:document-text" class="w-4 h-4" aria-hidden="true" />
              <span>View Resume</span>
            </button>
          </div>
        </div>
      </div>
      </div>
      <div class="hero-horizon-rule" aria-hidden="true" />
    </section>

    <!-- Band 2: About / Profile & Portrait -->
    <section id="about" class="bg-blueprint-band border-b border-line py-20 lg:py-28">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div class="lg:col-span-4">
              <div class="relative max-w-xs sm:max-w-sm mx-auto lg:mx-0 group">
                <div
                  class="pointer-events-none absolute -inset-4 rounded-xl bg-[radial-gradient(circle,var(--hero-glow-primary),transparent_70%)] blur-2xl opacity-70 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-105"
                  aria-hidden="true"
                />
                <div class="relative p-2.5 border border-line bg-surface surface-elevated rounded-lg card-lift">
                  <span class="pointer-events-none absolute -top-px -left-px w-3.5 h-3.5 border-t-2 border-l-2 border-accent rounded-tl-lg transition-[width,height] duration-500 ease-out group-hover:w-[51%] group-hover:h-[51%]" aria-hidden="true" />
                  <span class="pointer-events-none absolute -top-px -right-px w-3.5 h-3.5 border-t-2 border-r-2 border-accent rounded-tr-lg transition-[width,height] duration-500 ease-out group-hover:w-[51%] group-hover:h-[51%]" aria-hidden="true" />
                  <span class="pointer-events-none absolute -bottom-px -left-px w-3.5 h-3.5 border-b-2 border-l-2 border-accent rounded-bl-lg transition-[width,height] duration-500 ease-out group-hover:w-[51%] group-hover:h-[51%]" aria-hidden="true" />
                  <span class="pointer-events-none absolute -bottom-px -right-px w-3.5 h-3.5 border-b-2 border-r-2 border-accent rounded-br-lg transition-[width,height] duration-500 ease-out group-hover:w-[51%] group-hover:h-[51%]" aria-hidden="true" />

                  <div class="overflow-hidden rounded-md">
                    <NuxtImg
                      src="/images/profile-picture-compressed.webp"
                      alt="Portrait of Deny Kristianto Pamuji"
                      width="640"
                      height="800"
                      class="w-full aspect-4/5 object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div class="pt-3 px-1 flex items-center justify-between gap-2 text-xs font-mono text-muted">
                    <span class="transition-colors duration-300 group-hover:text-ink">DENY K. PAMUJI</span>
                    <span class="transition-colors duration-300 group-hover:text-accent">SINCE 2013</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="lg:col-span-8">
              <p class="font-mono text-xs uppercase tracking-wider text-accent">
                01 / About
              </p>
              <h2 class="font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-extrabold tracking-tight text-ink mt-2">
                10+ years shipping reliable web and enterprise software.
              </h2>

              <p class="mt-4 text-base sm:text-lg leading-relaxed text-muted max-w-[60ch]">
                Currently engineering the Qontak Omnichannel Dashboard at Mekari Qontak, including migrating legacy Nuxt 2 systems to Nuxt 4. Previously built enterprise digital signature workflows at Privy, payment dashboards at Sprint Asia, and desktop manufacturing software since 2013.
              </p>

              <div class="mt-8 pt-6 border-t border-line grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div>
                  <div class="font-mono text-xs uppercase tracking-wider text-muted">
                    Current
                  </div>
                  <div class="font-display text-sm sm:text-base font-bold text-ink mt-1">
                    Mekari Qontak
                  </div>
                </div>
                <div>
                  <div class="font-mono text-xs uppercase tracking-wider text-muted">
                    Primary
                  </div>
                  <div class="font-display text-sm sm:text-base font-bold text-ink mt-1">
                    Vue · Nuxt · React
                  </div>
                </div>
                <div>
                  <div class="font-mono text-xs uppercase tracking-wider text-muted">
                    Archive
                  </div>
                  <div class="font-display text-sm sm:text-base font-bold text-ink mt-1">
                    {{ dataPortfolio?.length || 18 }} Projects
                  </div>
                </div>
                <div>
                  <div class="font-mono text-xs uppercase tracking-wider text-muted">
                    Experience
                  </div>
                  <div class="font-display text-sm sm:text-base font-bold text-ink mt-1">
                    10+ Years
                  </div>
                </div>
              </div>

              <div class="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  class="min-h-11 px-4 rounded-lg border border-line-strong bg-surface text-ink hover:bg-subtle transition-colors duration-200 inline-flex items-center gap-2 text-sm font-mono cursor-pointer"
                  @click="copyEmail"
                >
                  <UIcon
                    :name="copyStatus === 'copied' ? 'heroicons:check' : 'heroicons:envelope'"
                    class="w-4 h-4"
                    :class="copyStatus === 'copied' ? 'text-accent' : ''"
                  />
                  <span>
                    {{
                      copyStatus === "copied"
                        ? "Copied deny@pamuji.id"
                        : copyStatus === "error"
                          ? "Copy unavailable"
                          : "deny@pamuji.id"
                    }}
                  </span>
                </button>

                <div class="flex flex-wrap items-center gap-1.5">
                  <a
                    v-for="item in listSocialMedia"
                    :key="item.name"
                    :href="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="min-h-11 px-3 inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors duration-200 rounded-lg link-sweep"
                  >
                    <UIcon :name="item.icon" class="w-5 h-5" />
                    <span>{{ item.name }}</span>
                  </a>
                </div>
              </div>

              <p class="sr-only" aria-live="polite">
                {{
                  copyStatus === "copied"
                    ? "Email address deny@pamuji.id copied to clipboard."
                    : copyStatus === "error"
                      ? "Unable to copy email automatically."
                      : ""
                }}
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>

    <!-- Band 3: Selected Work -->
    <section id="selected-work" class="py-20 lg:py-28">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p class="font-mono text-xs uppercase tracking-wider text-accent">
                02 / Selected Work
              </p>
              <h2 class="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-tight text-ink mt-2">
                Featured Projects
              </h2>
            </div>

            <NuxtLink
              to="/portfolio"
              class="min-h-11 px-1 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors duration-200 self-start sm:self-auto group"
            >
              <span>View complete archive ({{ dataPortfolio?.length || 0 }})</span>
              <UIcon
                name="heroicons:arrow-right-20-solid"
                class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </NuxtLink>
          </div>
        </RevealOnScroll>

        <!-- Loading State -->
        <div
          v-if="portfolioStatus === 'pending'"
          class="rounded-xl border border-line bg-surface p-8 text-sm text-muted"
          aria-live="polite"
        >
          Loading featured projects...
        </div>

        <!-- Error State -->
        <div
          v-else-if="portfolioError"
          class="rounded-xl border border-line bg-surface p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <h3 class="text-base font-semibold text-ink">
              Unable to load featured projects
            </h3>
            <p class="text-sm text-muted mt-1">
              Something went wrong while reading the portfolio archive.
            </p>
          </div>
          <button
            type="button"
            class="min-h-11 px-4 rounded-lg border border-line-strong text-sm font-medium text-ink hover:bg-subtle cursor-pointer"
            @click="refreshPortfolios()"
          >
            Retry
          </button>
        </div>

        <!-- Empty State -->
        <div
          v-else-if="!leadProject"
          class="rounded-xl border border-line bg-surface p-8 text-sm text-muted"
        >
          No featured projects are currently highlighted. Browse the full archive on the portfolio page.
        </div>

        <div v-else>
          <!-- Lead Viewport Card -->
          <RevealOnScroll :delay="80">
            <button
              type="button"
              class="w-full text-left grid grid-cols-1 lg:grid-cols-12 rounded-xl border border-line bg-surface surface-elevated card-spotlight card-lift hover:border-accent overflow-hidden cursor-pointer group"
              @click="openDetail(leadProject)"
              @pointermove="onSpotlightMove"
              @pointerleave="onSpotlightLeave"
            >
              <div class="lg:col-span-7 bg-subtle border-b lg:border-b-0 lg:border-r border-line flex flex-col">
                <div class="px-4 py-2.5 border-b border-line bg-band flex items-center justify-between gap-2 font-mono text-xs text-muted">
                  <span class="text-accent font-medium">01 / FEATURED</span>
                  <span class="truncate">{{ leadProject.id }}</span>
                </div>
                <div class="aspect-video w-full overflow-hidden grow">
                  <NuxtImg
                    :src="leadProject.images[0] || '/images/no-image-placeholder.svg'"
                    :alt="leadProject.name"
                    width="800"
                    height="450"
                    class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div class="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div class="font-mono text-xs uppercase tracking-wider text-muted">
                    {{ leadProject.project_type }} · {{ leadProject.role }}
                  </div>
                  <h3 class="font-display text-2xl sm:text-3xl font-bold text-ink mt-2 group-hover:text-accent transition-colors duration-200">
                    {{ leadProject.name }}
                  </h3>
                  <p class="text-base leading-relaxed text-muted mt-3 line-clamp-4">
                    {{ leadProject.description }}
                  </p>
                </div>

                <div class="space-y-4">
                  <div class="flex flex-wrap gap-2">
                    <span
                      v-for="stack in leadProject.stacks.slice(0, 4)"
                      :key="stack.id"
                      class="rounded-md border border-line bg-subtle px-2.5 py-1 text-xs font-mono text-ink"
                    >
                      {{ stack.name }}
                    </span>
                  </div>

                  <div class="inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-accent transition-colors duration-200">
                    <span>Inspect case study</span>
                    <UIcon
                      name="heroicons:arrow-right-20-solid"
                      class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </div>
            </button>
          </RevealOnScroll>

          <!-- Supporting Editorial Rows (02, 03) -->
          <div
            v-if="supportingProjects.length > 0"
            class="mt-10 border-t border-line divide-y divide-line"
          >
            <RevealOnScroll
              v-for="(item, index) in supportingProjects"
              :key="item.id"
              :delay="100 + index * 80"
            >
              <button
                type="button"
                class="w-full text-left py-7 px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-lg hover:bg-band hover:translate-x-1 transition-all duration-200 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center cursor-pointer group"
                @click="openDetail(item)"
              >
                <div class="lg:col-span-1 font-mono text-sm font-semibold text-accent">
                  0{{ index + 2 }}
                </div>

                <div class="lg:col-span-4 aspect-video rounded-lg border border-line bg-subtle overflow-hidden">
                  <NuxtImg
                    :src="item.images[0] || '/images/no-image-placeholder.svg'"
                    :alt="item.name"
                    width="640"
                    height="360"
                    loading="lazy"
                    class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div class="lg:col-span-5">
                  <div class="font-mono text-xs uppercase tracking-wider text-muted">
                    {{ item.project_type }} · {{ item.role }}
                  </div>
                  <h3 class="font-display text-xl sm:text-2xl font-bold text-ink mt-1.5 group-hover:text-accent transition-colors duration-200">
                    {{ item.name }}
                  </h3>
                  <p class="text-sm sm:text-base leading-relaxed text-muted mt-2 line-clamp-2">
                    {{ item.description }}
                  </p>
                  <div class="flex flex-wrap items-center gap-1.5 mt-3">
                    <span
                      v-for="stack in item.stacks.slice(0, 3)"
                      :key="stack.id"
                      class="rounded-md border border-line bg-surface px-2 py-0.5 text-xs font-mono text-ink"
                    >
                      {{ stack.name }}
                    </span>
                    <span
                      v-if="item.stacks.length > 3"
                      class="text-xs font-mono text-muted pl-1"
                    >
                      +{{ item.stacks.length - 3 }} more
                    </span>
                  </div>
                </div>

                <div class="lg:col-span-2 lg:text-right">
                  <span class="inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-accent transition-colors duration-200">
                    <span>Inspect</span>
                    <UIcon
                      name="heroicons:arrow-right-20-solid"
                      class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </button>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>

    <!-- Band 4: Technical Matrix -->
    <section id="tech-stack-section" class="relative overflow-hidden bg-blueprint-band border-t border-line py-20 lg:py-28">
      <div class="blueprint-grid-overlay-soft opacity-70" aria-hidden="true" />
      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div class="mb-10">
            <p class="font-mono text-xs uppercase tracking-wider text-accent">
              03 / Technical Matrix
            </p>
            <h2 class="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-tight text-ink mt-2">
              Stack &amp; Architecture
            </h2>
            <p class="text-base leading-relaxed text-muted mt-2 max-w-[58ch]">
              Core frontend frameworks paired with the backend runtimes, state libraries, and relational databases used across production systems.
            </p>
          </div>
        </RevealOnScroll>

        <div
          v-if="stackStatus === 'pending'"
          class="rounded-xl border border-line bg-surface p-6 text-sm text-muted"
          aria-live="polite"
        >
          Loading technology stack...
        </div>

        <div
          v-else-if="stackError"
          class="rounded-xl border border-line bg-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <span class="text-sm text-muted">Unable to load technology stack.</span>
          <button
            type="button"
            class="min-h-11 px-4 rounded-lg border border-line-strong text-sm font-medium text-ink hover:bg-subtle cursor-pointer"
            @click="refreshStacks()"
          >
            Retry
          </button>
        </div>

        <div
          v-else-if="coreStacks.length === 0 && otherStacks.length === 0"
          class="rounded-xl border border-line bg-surface p-6 text-sm text-muted"
        >
          No technology entries found.
        </div>

        <template v-else>
          <RevealOnScroll :delay="60">
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              <a
                v-for="item in coreStacks"
                :key="item.id"
                :href="item.url"
                target="_blank"
                rel="noopener noreferrer"
                class="rounded-lg border border-line border-t-2 border-t-accent bg-surface surface-elevated card-spotlight card-lift hover:bg-subtle p-4 sm:p-5 flex items-center gap-3.5"
                @pointermove="onSpotlightMove"
                @pointerleave="onSpotlightLeave"
              >
                <div
                  v-if="hasLogo(item.logo)"
                  class="w-10 h-10 rounded-md bg-white border border-line p-1.5 flex items-center justify-center shrink-0"
                >
                  <NuxtImg
                    :src="item.logo"
                    :alt="item.name"
                    width="32"
                    height="32"
                    loading="lazy"
                    class="w-full h-full object-contain"
                  />
                </div>
                <div
                  v-else
                  class="w-10 h-10 rounded-md bg-subtle border border-line flex items-center justify-center font-mono text-xs font-bold text-ink shrink-0"
                >
                  {{ item.name.slice(0, 3).toUpperCase() }}
                </div>
                <div class="min-w-0">
                  <div class="font-display text-base font-bold text-ink truncate">
                    {{ item.name }}
                  </div>
                  <div class="font-mono text-xs text-accent">
                    CORE
                  </div>
                </div>
              </a>
            </div>
          </RevealOnScroll>

          <div class="border-t border-line divide-y divide-line">
            <RevealOnScroll
              v-for="(group, idx) in groupedOtherStacks"
              :key="group.key"
              :delay="80 + idx * 60"
            >
              <div class="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                <div class="lg:col-span-4">
                  <h3 class="font-mono text-xs uppercase tracking-wider text-accent">
                    {{ group.title }}
                  </h3>
                  <p class="text-sm text-muted mt-1 max-w-[34ch]">
                    {{ group.scope }}
                  </p>
                </div>

                <div class="lg:col-span-8 flex flex-wrap gap-2.5">
                  <a
                    v-for="item in group.items"
                    :key="item.id"
                    :href="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="min-h-11 px-3 py-2 rounded-md border border-line bg-surface hover:border-line-strong hover:bg-subtle transition-colors duration-200 inline-flex items-center gap-2 text-sm font-medium text-ink"
                  >
                    <span
                      v-if="hasLogo(item.logo)"
                      class="w-5 h-5 rounded-md bg-white border border-line p-0.5 flex items-center justify-center shrink-0"
                    >
                      <NuxtImg
                        :src="item.logo"
                        :alt="item.name"
                        width="16"
                        height="16"
                        loading="lazy"
                        class="w-full h-full object-contain"
                      />
                    </span>
                    <span>{{ item.name }}</span>
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </template>
      </div>
    </section>

    <!-- Band 5: Experience & Inquiries -->
    <section class="border-t border-line py-20 lg:py-24">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div
            class="relative overflow-hidden rounded-xl border border-line bg-cta-atmosphere surface-elevated card-spotlight p-8 sm:p-10 lg:p-12"
            @pointermove="onSpotlightMove"
            @pointerleave="onSpotlightLeave"
          >
            <div class="blueprint-grid-overlay-soft opacity-80" aria-hidden="true" />
            <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div class="lg:col-span-8">
                <p class="font-mono text-xs uppercase tracking-wider text-accent">
                  04 / Experience &amp; Inquiries
                </p>
                <h2 class="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold tracking-tight text-ink leading-tight mt-2">
                  Need a Senior Fullstack Software Engineer?
                </h2>
                <p class="text-base text-muted mt-3 max-w-[58ch]">
                  Review my career timeline across Mekari Qontak, Privy, and Sprint Asia, or start a conversation directly by email.
                </p>
              </div>

              <div class="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                <NuxtLink
                  to="/experience"
                  class="min-h-11 px-5 rounded-lg border border-line-strong bg-surface text-ink hover:bg-subtle transition-colors duration-200 inline-flex items-center gap-2 text-sm font-medium"
                >
                  <span>View Career Timeline</span>
                </NuxtLink>

                <a
                  href="mailto:deny@pamuji.id"
                  class="min-h-11 px-5 rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-colors duration-200 inline-flex items-center gap-2 text-sm font-semibold"
                >
                  <UIcon name="heroicons:envelope" class="w-4 h-4" />
                  <span>Email deny@pamuji.id</span>
                </a>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>

    <ProjectDetailModal v-model:open="displayModal" :project="selectedDetail" />
    <ResumePreviewModal v-model:open="isResumeOpen" />
  </div>
</template>
