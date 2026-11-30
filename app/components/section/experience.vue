<script setup lang="ts">
import useApiPublic from "~/composables/api/useApiPublic";
import type { PortfolioData } from "~~/shared/types";

interface CompanyExperience {
  name: string;
  url: string;
  role: string;
  location: string;
  years: string;
  current?: boolean;
  stacks: string[];
  description: string[];
  relatedProjectIds: string[];
}

const listCompany: CompanyExperience[] = [
  {
    name: "Mekari Qontak",
    url: "https://qontak.com/",
    role: "Software Engineer",
    location: "Yogyakarta, Indonesia (Hybrid)",
    years: "Oct 2025 - Present",
    current: true,
    stacks: ["Vue.js", "Nuxt.js", "TypeScript", "Pinia", "REST API Integration", "Tailwind CSS"],
    description: [
      "Contributed to the end-to-end feature development, system maintenance, and bug resolution for the Qontak Omnichannel Dashboard.",
      "Serve in a weekly on-call rotation to provide rapid technical support, handle live confirmations, and deploy urgent hotfixes, ensuring high system availability.",
      "Coordinate bi-weekly production deployments as part of a scheduled PIC release rotation.",
      "Actively contributed to a major architectural migration from legacy Nuxt 2 to a modern Nuxt 4 ecosystem, driving a 40% improvement in the platform's Lighthouse performance score.",
      "Leverage AI-assisted development tools (Claude Code and GitHub Copilot) to accelerate feature delivery, optimize code quality, and maintain the Qontak Omnichannel Dashboard.",
    ],
    relatedProjectIds: ["qontak-omnichannel-dashboard"],
  },
  {
    name: "PT Kita Semua Satu",
    url: "https://www.meda.technology/",
    role: "Frontend Developer",
    location: "Sleman, D.I Yogyakarta",
    years: "Dec 2024 - Jul 2025",
    stacks: ["Vue.js", "Nuxt.js", "JavaScript", "TypeScript", "Tailwind CSS"],
    description: [
      "Maintained and enhanced 10+ dynamic components for tables and forms.",
      "Developed interfaces based on UI/UX team designs, resulting in a 15% improvement in user satisfaction.",
      "Collaborated with the backend team to optimize data structures and facilitate data integration, leading to a 20% reduction in data processing time.",
    ],
    relatedProjectIds: [],
  },
  {
    name: "PT Privy Identitas Digital",
    url: "https://privy.id/",
    role: "Frontend Engineer",
    location: "Sleman, D.I Yogyakarta",
    years: "Oct 2022 - Nov 2024",
    stacks: ["Vue.js", "Nuxt.js", "JavaScript", "TypeScript", "Vuex"],
    description: [
      "Collaborated with the project team to develop applications for various companies, integrating Privy digital signatures for enterprise users.",
      "Partnered with the UI/UX team to design optimal applications based on user requirements.",
      "Teamed up with the backend team to integrate API data into the web application interface.",
    ],
    relatedProjectIds: ["trakindo-digital-document-center", "ahm-loyalty-management-system"],
  },
  {
    name: "PT Sprint Asia Technology",
    url: "https://www.sprintasia.co.id/",
    role: "Frontend Developer",
    location: "Malang, East Java",
    years: "Nov 2019 - Oct 2022",
    stacks: ["Vue.js", "Nuxt.js", "JavaScript", "TypeScript", "Axios"],
    description: [
      "Managed reconciliation and disbursement systems.",
      "Developed user interfaces according to PM designs.",
      "Collaborated with backend teams for API integration.",
      "Built a company profile website for Bayarind, a subsidiary.",
    ],
    relatedProjectIds: ["bayarind-payment-gateway-company-profile", "bayarind-single-dashboard"],
  },
  {
    name: "3PM Solution",
    url: "https://www.3pm-solution.com/",
    role: "Software Engineer",
    location: "Malang, East Java",
    years: "Oct 2013 - Nov 2019",
    stacks: ["VB6", "VB.Net", "Crystal Report", "MS SQL Server", "PostgreSQL", "Angular 4", "TypeScript"],
    description: [
      "Designed the interfaces for the desktop applications based on user requirements.",
      "Wrote robust code based on UI designs, tested code logic, and verified software execution flows.",
      "Deployed systems directly to client PCs, provided hands-on training, troubleshooting, and direct technical support.",
    ],
    relatedProjectIds: ["retail-and-inventory", "paper-factory-manufacture"],
  },
];

const { getListPortfolio } = useApiPublic();
const { data: dataPortfolio } = await getListPortfolio();

const portfolioById = computed(() => {
  const map = new Map<string, PortfolioData>();
  for (const item of dataPortfolio.value || []) {
    map.set(item.id, item);
  }
  return map;
});

const getRelatedProjects = (ids: string[]): PortfolioData[] => {
  return ids
    .map((id) => portfolioById.value.get(id))
    .filter((item): item is PortfolioData => !!item);
};

const displayModal = ref(false);
const selectedDetail = ref<PortfolioData | null>(null);

const openDetail = (item: PortfolioData) => {
  selectedDetail.value = item;
  displayModal.value = true;
};
</script>

<template>
  <div class="w-full">
    <header class="relative overflow-hidden bg-blueprint-band border-b border-line">
      <div class="blueprint-grid-overlay-soft" aria-hidden="true" />
      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 lg:pt-16 lg:pb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6 animate-hero-fade">
        <div>
          <p class="font-mono text-xs uppercase tracking-wider text-accent">
            01 / Career Timeline
          </p>
          <h1 class="font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold tracking-tight text-ink mt-2">
            Professional Experience
          </h1>
          <p class="text-base leading-relaxed text-muted max-w-[58ch] mt-3">
            Over 10 years shipping enterprise desktop systems, digital signature workflows, payment platforms, and omnichannel dashboards.
          </p>
        </div>

        <a
          href="/files/Resume - Deny Kristianto Pamuji.pdf"
          download="Resume - Deny Kristianto Pamuji.pdf"
          target="_blank"
          rel="noopener noreferrer"
          class="min-h-11 px-5 rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-colors duration-200 inline-flex items-center gap-2 text-sm font-semibold shrink-0 self-start sm:self-auto"
        >
          <UIcon name="heroicons:arrow-down-tray" class="w-4 h-4" />
          <span>Download Resume</span>
        </a>
      </div>
    </header>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 lg:pb-16 w-full">
      <RevealOnScroll
        v-for="(item, index) in listCompany"
        :key="`${item.name}-${index}`"
        as="article"
        :delay="index * 70"
        class="border-b border-line last:border-b-0 py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
      >
        <div class="lg:col-span-4 text-left space-y-2">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="font-mono text-xs text-muted">
              {{ String(index + 1).padStart(2, "0") }}
            </span>
            <span
              class="font-mono text-xs uppercase tracking-wider"
              :class="
                item.current
                  ? 'bg-accent-tint text-accent border border-accent/30 px-2.5 py-1 rounded-md font-medium'
                  : 'text-muted'
              "
            >
              {{ item.years }}
            </span>
          </div>
          <div class="text-sm text-muted">
            {{ item.location }}
          </div>
        </div>

        <div class="lg:col-span-8">
          <div>
            <a
              :href="item.url"
              target="_blank"
              rel="noopener noreferrer"
              class="font-display text-xl sm:text-2xl font-bold text-ink hover:text-accent transition-colors duration-200 inline-flex items-center gap-1.5 min-h-11"
            >
              <span>{{ item.name }}</span>
              <UIcon name="heroicons:arrow-top-right-on-square" class="w-4 h-4 text-muted shrink-0" />
            </a>
            <div class="text-base font-medium text-muted">
              {{ item.role }}
            </div>
          </div>

          <div class="flex flex-wrap gap-2 mt-4">
            <span
              v-for="stack in item.stacks"
              :key="stack"
              class="rounded-md border border-line bg-subtle px-2.5 py-1 text-xs font-mono text-ink"
            >
              {{ stack }}
            </span>
          </div>

          <ul class="list-disc pl-5 space-y-2.5 text-base leading-relaxed text-ink mt-5 max-w-[65ch]">
            <li v-for="(desc, idx) in item.description" :key="idx">
              {{ desc }}
            </li>
          </ul>

          <div
            v-if="getRelatedProjects(item.relatedProjectIds).length > 0"
            class="mt-6 pt-4 border-t border-line/70 flex flex-wrap items-center gap-2.5"
          >
            <span class="font-mono text-xs uppercase tracking-wider text-muted mr-1">
              Related Work:
            </span>
            <button
              v-for="project in getRelatedProjects(item.relatedProjectIds)"
              :key="project.id"
              type="button"
              class="min-h-11 px-3.5 rounded-lg border border-line-strong bg-surface text-ink hover:bg-subtle hover:border-accent transition-colors duration-200 inline-flex items-center gap-1.5 text-sm font-medium cursor-pointer"
              @click="openDetail(project)"
            >
              <span>{{ project.name }}</span>
              <UIcon name="heroicons:arrow-up-right-20-solid" class="w-4 h-4 text-accent" />
            </button>
          </div>
        </div>
      </RevealOnScroll>
    </div>

    <ProjectDetailModal v-model:open="displayModal" :project="selectedDetail" />
  </div>
</template>
