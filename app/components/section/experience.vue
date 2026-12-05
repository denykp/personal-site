<script setup lang="ts">
import useApiPublic from "~/composables/api/useApiPublic";
import type { PortfolioData, StackData } from "~~/shared/types";

interface CompanyExperience {
  id: string;
  name: string;
  url: string;
  role: string;
  location: string;
  years: string;
  current?: boolean;
  description: string[];
}

const listCompany: CompanyExperience[] = [
  {
    id: "mekari-qontak",
    name: "Mekari Qontak",
    url: "https://qontak.com/",
    role: "Software Engineer",
    location: "Sleman, D.I. Yogyakarta · Hybrid",
    years: "Oct 2025 - Present",
    current: true,
    description: [
      "Contributed to migrating the Qontak Omnichannel Dashboard from legacy Nuxt 2 to Nuxt 4, driving a 40% improvement in Lighthouse performance score.",
      "Develop end-to-end features, maintain core modules, and resolve production bugs across the omnichannel workspace using Vue.js, Nuxt.js, TypeScript, and Pinia.",
      "Serve in a weekly on-call rotation to investigate live production incidents, provide rapid technical support, and deploy urgent hotfixes.",
      "Coordinate bi-weekly production deployments as part of the scheduled release lead (PIC) rotation.",
      "Use AI-assisted workflows (Claude Code and GitHub Copilot) to speed up feature delivery, code reviews, and refactoring.",
    ],
  },
  {
    id: "pt-kita-semua-satu",
    name: "Meda Technology",
    url: "https://www.meda.technology/",
    role: "Frontend Developer",
    location: "Sleman, D.I. Yogyakarta",
    years: "Dec 2024 - Jul 2025",
    description: [
      "Built and maintained the AHM Loyalty Management System (serving 1,600+ dealers) using React.js, Next.js, TypeScript, Material UI, TanStack, React Hook Form, Zod, and Zustand.",
      "Maintained and enhanced 10+ reusable dynamic table and form components with schema validation across voucher, point, promotion, and reporting workflows.",
      "Partnered with UI/UX designers and backend engineers to build responsive interfaces and streamline API data integration.",
    ],
  },
  {
    id: "pt-privy-identitas-digital",
    name: "Privy",
    url: "https://privy.id/",
    role: "Frontend Engineer",
    location: "Sleman, D.I. Yogyakarta",
    years: "Oct 2022 - Nov 2024",
    description: [
      "Built enterprise digital signature and online onboarding web applications for clients including Bank BNI (Credit Card), CIMB Niaga (Mortgage), and Trakindo (Digital Document Center) using Vue.js, Nuxt.js, TypeScript, Vuex, and Pinia.",
      "Developed unified Nuxt.js applications serving both customer-facing application portals and internal officer review dashboards from a single codebase.",
      "Implemented end-to-end document upload, inter-branch e-signature, and download workflows in close collaboration with UI/UX designers and backend API teams.",
    ],
  },
  {
    id: "pt-sprint-asia-technology",
    name: "Sprint Asia Technology",
    url: "https://www.sprintasia.co.id/",
    role: "Frontend Developer",
    location: "Malang, East Java",
    years: "Nov 2019 - Oct 2022",
    description: [
      "Developed and maintained Bayarind Single Dashboard, an internal and merchant-facing payment gateway platform for transaction reconciliation, disbursement workflows, and adjustment requests using Vue.js, TypeScript, Vuex, and Yup.",
      "Built the public Bayarind Payment Gateway company profile website in Nuxt.js, presenting product information, fee structures, job vacancies, and company news for merchants.",
      "Translated product manager designs into responsive UI modules and integrated financial transaction and reporting APIs with backend teams.",
    ],
  },
  {
    id: "3pm-solution",
    name: "3PM Solution",
    url: "https://www.3pm-solution.com/",
    role: "Software Engineer",
    location: "Malang, East Java",
    years: "Oct 2013 - Nov 2019",
    description: [
      "Designed and built desktop retail, inventory, manufacturing, and contractor accounting software using VB6, VB.NET, MS SQL Server, and Crystal Reports.",
      "Built backend web services (VB.NET) for store order/sales reporting (Inez Cosmetics) and an Angular frontend web app for field sales feedback (HM Sampoerna).",
      "Handled on-site client PC deployments, user training, and ongoing production technical support.",
    ],
  },
];

const { getListPortfolio } = useApiPublic();
const { data: dataPortfolio } = await getListPortfolio();

const projectsByCompany = computed(() => {
  const grouped = new Map<string, PortfolioData[]>();
  for (const item of dataPortfolio.value || []) {
    if (!item.company) continue;
    const list = grouped.get(item.company);
    if (list) {
      list.push(item);
    } else {
      grouped.set(item.company, [item]);
    }
  }
  return grouped;
});

const getCompanyProjects = (companyId: string): PortfolioData[] => {
  return projectsByCompany.value.get(companyId) || [];
};

const getCompanyStacks = (companyId: string): StackData[] => {
  const seen = new Map<string, StackData>();
  for (const project of getCompanyProjects(companyId)) {
    for (const stack of project.stacks) {
      if (!seen.has(stack.id)) {
        seen.set(stack.id, stack);
      }
    }
  }
  return Array.from(seen.values());
};

const displayModal = ref(false);
const selectedDetail = ref<PortfolioData | null>(null);
const { isResumeOpen, openResume } = useResumeModal();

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
            Over 10 years shipping production software, from enterprise desktop apps and payment platforms to digital signature, loyalty, and omnichannel web applications.
          </p>
        </div>

        <button
          type="button"
          class="min-h-11 px-5 rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-colors duration-200 inline-flex items-center gap-2 text-sm font-semibold shrink-0 self-start sm:self-auto cursor-pointer"
          @click="openResume"
        >
          <UIcon name="heroicons:document-text" class="w-4 h-4" aria-hidden="true" />
          <span>View Resume</span>
        </button>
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

          <div
            v-if="getCompanyStacks(item.id).length > 0"
            class="flex flex-wrap gap-2 mt-4"
          >
            <span
              v-for="stack in getCompanyStacks(item.id)"
              :key="stack.id"
              class="rounded-md border border-line bg-subtle px-2.5 py-1 text-xs font-mono text-ink"
            >
              {{ stack.name }}
            </span>
          </div>

          <ul class="list-disc pl-5 space-y-2.5 text-base leading-relaxed text-ink mt-5 max-w-[65ch]">
            <li v-for="(desc, idx) in item.description" :key="idx">
              {{ desc }}
            </li>
          </ul>

          <div
            v-if="getCompanyProjects(item.id).length > 0"
            class="mt-6 pt-5 border-t border-line/70 space-y-2.5"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-xs uppercase tracking-wider text-muted">
                Related Work ({{ getCompanyProjects(item.id).length }})
              </span>
              <span class="font-mono text-xs text-muted">
                Inspect case study
              </span>
            </div>

            <div class="rounded-lg border border-line bg-surface surface-elevated divide-y divide-line overflow-hidden">
              <button
                v-for="(project, pIdx) in getCompanyProjects(item.id)"
                :key="project.id"
                type="button"
                class="w-full min-h-12 px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-subtle transition-colors duration-200 cursor-pointer group"
                @click="openDetail(project)"
              >
                <span class="flex items-center gap-3 min-w-0">
                  <span class="font-mono text-xs text-accent shrink-0">
                    {{ String(pIdx + 1).padStart(2, "0") }}
                  </span>
                  <span class="text-sm font-medium leading-snug text-ink group-hover:text-accent transition-colors duration-200">
                    {{ project.name }}
                  </span>
                </span>

                <span class="flex items-center gap-3 shrink-0">
                  <span class="hidden sm:inline font-mono text-xs text-muted">
                    {{ project.role }}
                  </span>
                  <UIcon
                    name="heroicons:arrow-up-right-20-solid"
                    class="w-4 h-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </div>

    <ProjectDetailModal v-model:open="displayModal" :project="selectedDetail" />
    <ResumePreviewModal v-model:open="isResumeOpen" />
  </div>
</template>
