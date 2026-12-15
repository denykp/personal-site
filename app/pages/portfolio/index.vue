<script setup lang="ts">
import type { LocationQuery, LocationQueryRaw, LocationQueryValue } from "vue-router";
import useApiPublic from "~/composables/api/useApiPublic";
import type { PortfolioData } from "~~/shared/types";

interface FilterOptionItem {
  type?: "label" | "separator";
  value?: string;
  label: string;
  count?: number;
  disabled?: boolean;
  disabledReason?: string;
  selected?: boolean;
}

useSeoMeta({
  title: "Portfolio",
  description:
    "Selected web and desktop applications built by Deny Kristianto Pamuji across enterprise dashboards, payment platforms, digital signatures, and personal tools.",
});

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: "Home", item: "/" },
      { name: "Portfolio" },
    ],
  }),
]);

const roleNames = ["Frontend", "Backend", "Fullstack", "Fullstack Desktop"];

const { getListStack, getListPortfolio } = useApiPublic();
const { onSpotlightMove, onSpotlightLeave } = useSpotlight();

const [
  { data: dataStack },
  { data: dataPortfolio, status: portfolioStatus, error: portfolioError, refresh: refreshPortfolios },
] = await Promise.all([getListStack(), getListPortfolio()]);

const listPortfolio = computed(() => dataPortfolio.value || []);

const stackNameMap = computed(() => {
  const map = new Map<string, string>();
  for (const stack of dataStack.value || []) {
    map.set(stack.id, stack.name);
  }
  return map;
});

const stackIdByLower = computed(() => {
  const map = new Map<string, string>();
  for (const stack of dataStack.value || []) {
    map.set(stack.id.toLowerCase(), stack.id);
  }
  return map;
});

const route = useRoute();
const router = useRouter();
const nuxtApp = useNuxtApp();

const isPortfolioRoute = () => route.path === "/portfolio" || route.path === "/portfolio/";

const areStringArraysEqual = (a: string[], b: string[]) =>
  a.length === b.length && a.every((value, index) => value === b[index]);

const parseRole = (raw: LocationQueryValue | LocationQueryValue[] | undefined): string => {
  const candidates = Array.isArray(raw) ? raw : [raw];
  const first = candidates.find(
    (item): item is string => typeof item === "string" && item.trim() !== ""
  );
  if (!first) return "All";
  const normalized = first.trim().toLowerCase();
  const matched = roleNames.find((role) => role.toLowerCase() === normalized);
  return matched || "All";
};

const parseStacks = (raw: LocationQueryValue | LocationQueryValue[] | undefined): string[] => {
  const list = Array.isArray(raw) ? raw : typeof raw === "string" ? [raw] : [];
  const seen = new Set<string>();
  const valid: string[] = [];

  for (const item of list) {
    if (typeof item !== "string") continue;
    const trimmed = item.trim();
    if (!trimmed || trimmed.toLowerCase() === "all") continue;

    let canonical = trimmed;
    if (stackIdByLower.value.size > 0) {
      const matched = stackIdByLower.value.get(trimmed.toLowerCase());
      if (!matched) continue;
      canonical = matched;
    }

    if (!seen.has(canonical)) {
      seen.add(canonical);
      valid.push(canonical);
    }
  }

  return valid.length > 0 ? valid : ["All"];
};

const parseFilterQuery = (query: LocationQuery) => ({
  role: parseRole(query.role),
  stacks: parseStacks(query.stack),
});

const buildFilterQuery = (
  currentQuery: LocationQuery,
  state: { role: string; stacks: string[] }
): LocationQueryRaw => {
  const nextQuery: LocationQueryRaw = { ...currentQuery };
  if (state.role === "All") {
    delete nextQuery.role;
  } else {
    nextQuery.role = state.role;
  }

  delete nextQuery.stack;
  const stacks = state.stacks.filter((item) => item !== "All");
  const [firstStack] = stacks;
  if (stacks.length === 1 && firstStack) {
    nextQuery.stack = firstStack;
  } else if (stacks.length > 1) {
    nextQuery.stack = stacks;
  }

  return nextQuery;
};

const isFilterQueryInSync = (
  currentQuery: LocationQuery,
  state: { role: string; stacks: string[] }
): boolean => {
  const roleInSync =
    state.role === "All"
      ? currentQuery.role === undefined
      : currentQuery.role === state.role;
  if (!roleInSync) return false;

  const stacks = state.stacks.filter((item) => item !== "All");
  const [firstStack] = stacks;
  if (stacks.length === 0) {
    return currentQuery.stack === undefined;
  }
  if (stacks.length === 1 && firstStack) {
    return currentQuery.stack === firstStack;
  }
  return (
    Array.isArray(currentQuery.stack) &&
    currentQuery.stack.every((item): item is string => typeof item === "string") &&
    areStringArraysEqual(currentQuery.stack, stacks)
  );
};

const filter = ref<{ role: string; stacks: string[] }>(
  import.meta.server || nuxtApp.isHydrating
    ? { role: "All", stacks: ["All"] }
    : parseFilterQuery(route.query)
);
let previousStacks = [...filter.value.stacks];

const activeStacks = computed(() => {
  return filter.value.stacks.filter((s) => s !== "All");
});

const activeStackNames = computed(() => {
  return activeStacks.value.map((id) => stackNameMap.value.get(id) || id).join(" + ");
});

const matchesRole = (item: PortfolioData, role: string) => {
  if (role === "All") return true;
  return item.role.toLowerCase() === role.toLowerCase();
};

const matchesStacks = (item: PortfolioData, stackIds: string[]) => {
  if (stackIds.length === 0) return true;
  const itemStackIds = item.stacks.map((s) => s.id);
  return stackIds.every((id) => itemStackIds.includes(id));
};

const listRole = computed<FilterOptionItem[][]>(() => {
  const allCount = listPortfolio.value.filter((item) =>
    matchesStacks(item, activeStacks.value)
  ).length;

  const allOption: FilterOptionItem = {
    value: "All",
    label: "All",
    count: allCount,
    disabled: false,
    selected: filter.value.role === "All",
  };

  const roleEntries = roleNames.map((val, order) => {
    const count = listPortfolio.value.filter(
      (item) => matchesRole(item, val) && matchesStacks(item, activeStacks.value)
    ).length;
    const isSelected = filter.value.role === val;
    const disabled = !isSelected && count === 0;
    const disabledReason = disabled
      ? activeStacks.value.length > 0
        ? `No ${val} projects use ${activeStackNames.value}`
        : `No ${val} projects available`
      : undefined;

    return {
      order,
      item: {
        value: val,
        label: val,
        count,
        disabled,
        disabledReason,
        selected: isSelected,
      } as FilterOptionItem,
    };
  });

  const available = roleEntries
    .filter((entry) => !entry.item.disabled)
    .sort((a, b) => (b.item.count || 0) - (a.item.count || 0) || a.order - b.order)
    .map((entry) => entry.item);

  const disabled = roleEntries
    .filter((entry) => entry.item.disabled)
    .map((entry) => entry.item);

  const groups: FilterOptionItem[][] = [[allOption, ...available]];

  if (disabled.length > 0) {
    groups.push([
      {
        type: "label",
        label:
          activeStacks.value.length > 0 ? "No match for selected stack" : "Unavailable",
      },
      ...disabled,
    ]);
  }

  return groups;
});

const listStack = computed<FilterOptionItem[][]>(() => {
  const allCount = listPortfolio.value.filter((item) =>
    matchesRole(item, filter.value.role)
  ).length;

  const allOption: FilterOptionItem = {
    value: "All",
    label: "All",
    count: allCount,
    disabled: false,
    selected: activeStacks.value.length === 0,
  };

  const stackEntries = (dataStack.value || []).map((val) => {
    const isSelected = activeStacks.value.includes(val.id);
    const requiredStacks = isSelected
      ? activeStacks.value
      : [...activeStacks.value, val.id];
    const count = listPortfolio.value.filter(
      (item) =>
        matchesRole(item, filter.value.role) && matchesStacks(item, requiredStacks)
    ).length;
    const disabled = !isSelected && count === 0;

    let disabledReason: string | undefined;
    if (disabled) {
      if (filter.value.role !== "All" && activeStacks.value.length > 0) {
        disabledReason = `No ${filter.value.role} projects combine ${activeStackNames.value} with ${val.name}`;
      } else if (filter.value.role !== "All") {
        disabledReason = `No ${filter.value.role} projects use ${val.name}`;
      } else if (activeStacks.value.length > 0) {
        disabledReason = `No projects combine ${activeStackNames.value} with ${val.name}`;
      } else {
        disabledReason = `No projects use ${val.name}`;
      }
    }

    return {
      value: val.id,
      label: val.name,
      count,
      disabled,
      disabledReason,
      selected: isSelected,
    } as FilterOptionItem;
  });

  const available = stackEntries
    .filter((item) => !item.disabled)
    .sort((a, b) => {
      if (a.selected !== b.selected) return a.selected ? -1 : 1;
      const countDiff = (b.count || 0) - (a.count || 0);
      if (countDiff !== 0) return countDiff;
      return a.label.localeCompare(b.label);
    });

  const disabled = stackEntries
    .filter((item) => item.disabled)
    .sort((a, b) => a.label.localeCompare(b.label));

  const groups: FilterOptionItem[][] = [[allOption, ...available]];

  if (disabled.length > 0) {
    const disabledLabel =
      filter.value.role !== "All" && activeStacks.value.length === 0
        ? `Unavailable for ${filter.value.role}`
        : "No match with current filter";
    groups.push([{ type: "label", label: disabledLabel }, ...disabled]);
  }

  return groups;
});

const displayedPortfolio = computed(() => {
  return listPortfolio.value.filter(
    (val) => matchesRole(val, filter.value.role) && matchesStacks(val, activeStacks.value)
  );
});

const hasActiveFilters = computed(() => {
  return filter.value.role !== "All" || activeStacks.value.length > 0;
});

const resetFilters = () => {
  filter.value.role = "All";
  filter.value.stacks = ["All"];
};

const normalizeStacksSelection = (newVal: string[], prevVal: string[]): string[] => {
  if (newVal.length === 0) {
    return ["All"];
  }
  if (newVal.includes("All") && !prevVal.includes("All")) {
    return ["All"];
  }
  if (newVal.includes("All") && newVal.length > 1) {
    return newVal.filter((item) => item !== "All");
  }
  return newVal;
};

const applyRouteQueryToFilter = (query: LocationQuery) => {
  const parsed = parseFilterQuery(query);
  if (filter.value.role !== parsed.role) {
    filter.value.role = parsed.role;
  }
  if (!areStringArraysEqual(filter.value.stacks, parsed.stacks)) {
    previousStacks = [...parsed.stacks];
    filter.value.stacks = parsed.stacks;
  }
};

const syncFilterToRoute = () => {
  if (!isPortfolioRoute()) return;
  if (isFilterQueryInSync(route.query, filter.value)) return;
  router.replace({ query: buildFilterQuery(route.query, filter.value) });
};

onMounted(() => {
  if (!isPortfolioRoute()) return;
  applyRouteQueryToFilter(route.query);
  syncFilterToRoute();
});

watch(
  [() => filter.value.role, () => filter.value.stacks],
  ([, newStacks]) => {
    const normalized = normalizeStacksSelection(newStacks, previousStacks);
    previousStacks = [...normalized];
    if (!areStringArraysEqual(normalized, newStacks)) {
      filter.value.stacks = normalized;
      return;
    }
    syncFilterToRoute();
  },
  { deep: true }
);

watch(
  () => route.query,
  (query) => {
    if (!isPortfolioRoute()) return;
    applyRouteQueryToFilter(query);
    syncFilterToRoute();
  },
  { deep: true }
);

const selectUi = {
  content: "bg-surface border border-line-strong rounded-lg shadow-lg min-w-64 max-h-72",
  label: "px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider text-muted",
  item: "min-h-10 px-2.5 py-1.5 rounded-md text-sm text-ink data-highlighted:not-data-disabled:bg-subtle data-disabled:opacity-55 data-disabled:cursor-not-allowed",
};
</script>

<template>
  <div class="w-full">
    <header class="relative overflow-hidden bg-blueprint-band border-b border-line">
      <div class="blueprint-grid-overlay-soft" aria-hidden="true" />
      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 lg:pt-16 lg:pb-10 animate-hero-fade">
        <p class="font-mono text-xs uppercase tracking-wider text-accent">
          01 / Archive
        </p>
        <h1 class="font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold tracking-tight text-ink mt-2">
          Projects &amp; Case Studies
        </h1>
        <p class="text-base leading-relaxed text-muted max-w-[60ch] mt-3">
          Production web and desktop applications shipped for enterprise teams and personal tools. Select any project to inspect screenshots and stack details.
        </p>
      </div>
    </header>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 w-full">
      <!-- Filter Bar -->
      <div
        class="pb-6 border-b border-line flex flex-col sm:flex-row sm:items-end justify-between gap-4 animate-hero-fade"
        style="animation-delay: 100ms"
      >
      <div class="flex flex-col sm:flex-row sm:items-end gap-4 flex-wrap">
        <div class="flex flex-col gap-1.5">
          <label for="role" class="font-mono text-xs uppercase tracking-wider text-muted">
            Role
          </label>
          <USelect
            id="role"
            v-model="filter.role"
            :items="listRole"
            size="lg"
            :ui="{
              ...selectUi,
              base: 'w-full sm:w-56 min-h-11 bg-surface border border-line-strong text-ink rounded-lg',
            }"
          >
            <template #item="{ item }">
              <UTooltip
                :text="(item as FilterOptionItem).disabledReason"
                :disabled="!(item as FilterOptionItem).disabled || !(item as FilterOptionItem).disabledReason"
                :delay-duration="120"
                :content="{ side: 'right', sideOffset: 10 }"
                :ui="{
                  content: 'z-60 max-w-64 px-3 py-2 text-xs leading-snug bg-surface text-ink border border-line-strong rounded-lg shadow-lg',
                }"
              >
                <div
                  class="flex items-center justify-between gap-3 w-full"
                  :title="(item as FilterOptionItem).disabled ? (item as FilterOptionItem).disabledReason : undefined"
                >
                  <span class="truncate">{{ (item as FilterOptionItem).label }}</span>
                  <span class="inline-flex items-center gap-1.5 shrink-0">
                    <span class="font-mono text-xs text-muted">
                      {{ (item as FilterOptionItem).count }}
                    </span>
                    <UIcon
                      v-if="(item as FilterOptionItem).disabled"
                      name="heroicons:information-circle"
                      class="w-4 h-4 text-muted"
                      aria-hidden="true"
                    />
                    <UIcon
                      v-else-if="(item as FilterOptionItem).selected"
                      name="heroicons:check"
                      class="w-4 h-4 text-accent"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </UTooltip>
            </template>
          </USelect>
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="stacks" class="font-mono text-xs uppercase tracking-wider text-muted">
            Tech Stack
          </label>
          <USelect
            id="stacks"
            v-model="filter.stacks"
            multiple
            :items="listStack"
            size="lg"
            :ui="{
              ...selectUi,
              base: 'w-full sm:w-64 min-h-11 bg-surface border border-line-strong text-ink rounded-lg',
            }"
          >
            <template #item="{ item }">
              <UTooltip
                :text="(item as FilterOptionItem).disabledReason"
                :disabled="!(item as FilterOptionItem).disabled || !(item as FilterOptionItem).disabledReason"
                :delay-duration="120"
                :content="{ side: 'right', sideOffset: 10 }"
                :ui="{
                  content: 'z-60 max-w-64 px-3 py-2 text-xs leading-snug bg-surface text-ink border border-line-strong rounded-lg shadow-lg',
                }"
              >
                <div
                  class="flex items-center justify-between gap-3 w-full"
                  :title="(item as FilterOptionItem).disabled ? (item as FilterOptionItem).disabledReason : undefined"
                >
                  <span class="truncate">{{ (item as FilterOptionItem).label }}</span>
                  <span class="inline-flex items-center gap-1.5 shrink-0">
                    <span class="font-mono text-xs text-muted">
                      {{ (item as FilterOptionItem).count }}
                    </span>
                    <UIcon
                      v-if="(item as FilterOptionItem).disabled"
                      name="heroicons:information-circle"
                      class="w-4 h-4 text-muted"
                      aria-hidden="true"
                    />
                    <UIcon
                      v-else-if="(item as FilterOptionItem).selected"
                      name="heroicons:check"
                      class="w-4 h-4 text-accent"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </UTooltip>
            </template>
          </USelect>
        </div>

        <button
          v-if="hasActiveFilters"
          type="button"
          class="min-h-11 px-4 rounded-lg border border-line-strong bg-surface text-ink hover:bg-subtle transition-colors duration-200 text-sm font-medium cursor-pointer self-start sm:self-auto"
          @click="resetFilters"
        >
          Reset filters
        </button>
      </div>

      <div class="font-mono text-xs text-muted" aria-live="polite">
        Showing {{ displayedPortfolio.length }} of {{ listPortfolio.length }} projects
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="portfolioStatus === 'pending'" class="mt-8 space-y-4" aria-live="polite">
      <p class="text-sm text-muted">Loading projects...</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          v-for="n in 4"
          :key="n"
          class="rounded-xl border border-line bg-surface p-6 space-y-4"
        >
          <div class="aspect-video w-full rounded-lg bg-subtle" />
          <div class="h-5 w-2/3 rounded bg-subtle" />
          <div class="h-4 w-full rounded bg-subtle" />
        </div>
      </div>
    </div>

    <!-- Error State -->
    <div
      v-else-if="portfolioError"
      class="mt-8 rounded-xl border border-line bg-surface p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div>
        <h2 class="text-lg font-bold text-ink">
          Unable to load portfolio projects
        </h2>
        <p class="text-sm text-muted mt-1">
          An error occurred while reading the project list.
        </p>
      </div>
      <button
        type="button"
        class="min-h-11 px-5 rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-colors duration-200 text-sm font-semibold cursor-pointer"
        @click="refreshPortfolios()"
      >
        Try again
      </button>
    </div>

    <!-- Empty State -->
    <div
      v-else-if="displayedPortfolio.length === 0"
      class="mt-8 rounded-xl border border-line bg-surface p-8 sm:p-10 text-center"
    >
      <h2 class="text-lg font-bold text-ink">
        No projects match the selected filters
      </h2>
      <p class="text-base text-muted mt-2 max-w-[48ch] mx-auto">
        No portfolio items combine the selected role and tech stack filters. Reset the filters to view all {{ listPortfolio.length }} projects.
      </p>
      <button
        type="button"
        class="mt-5 min-h-11 px-5 rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-colors duration-200 text-sm font-semibold cursor-pointer"
        @click="resetFilters"
      >
        Reset filters
      </button>
    </div>

    <!-- Portfolio Grid -->
    <TransitionGroup
      v-else
      name="list"
      tag="div"
      class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8"
    >
      <article
        v-for="(item, index) in displayedPortfolio"
        :key="item.id"
        class="relative group rounded-xl border border-line bg-surface surface-elevated card-spotlight card-lift hover:border-accent overflow-hidden flex flex-col"
        @pointermove="onSpotlightMove"
        @pointerleave="onSpotlightLeave"
      >
        <div class="flex flex-col grow">
          <div class="w-full px-5 py-2.5 border-b border-line bg-band flex items-center justify-between gap-2 font-mono text-xs text-muted">
            <span class="text-accent font-medium">{{ String(index + 1).padStart(2, "0") }}</span>
            <span>{{ item.project_type }} · {{ item.role }}</span>
          </div>

          <div class="aspect-video w-full bg-subtle overflow-hidden border-b border-line">
            <NuxtImg
              :src="item.images[0] || '/images/no-image-placeholder.svg'"
              alt=""
              width="640"
              height="360"
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>

          <div class="p-6 pb-4 flex flex-col grow w-full">
            <h2 class="font-display text-lg sm:text-xl font-bold text-ink group-hover:text-accent transition-colors duration-200">
              <NuxtLink
                :to="`/portfolio/${item.id}`"
                class="after:absolute after:inset-0 after:z-10 after:rounded-xl focus-visible:outline-hidden! focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-accent"
              >
                {{ item.name }}
              </NuxtLink>
            </h2>
            <p class="text-sm sm:text-base leading-relaxed text-muted mt-2 line-clamp-2">
              {{ item.description }}
            </p>
          </div>
        </div>

        <div class="px-6 pb-5 pt-3 mt-auto border-t border-line flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-1.5">
            <span
              v-for="stack in item.stacks.slice(0, 4)"
              :key="stack.id"
              class="rounded-md border border-line bg-subtle px-2 py-0.5 text-xs font-mono text-ink"
            >
              {{ stack.name }}
            </span>
            <span
              v-if="item.stacks.length > 4"
              class="text-xs font-mono text-muted pl-1"
            >
              +{{ item.stacks.length - 4 }}
            </span>
          </div>

          <div class="flex items-center gap-3 shrink-0">
            <span
              aria-hidden="true"
              class="min-h-11 px-2 inline-flex items-center gap-1 text-sm font-semibold text-accent group-hover:text-accent-hover transition-colors duration-200"
            >
              <span>Case study</span>
              <UIcon
                name="heroicons:arrow-right-20-solid"
                class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>

            <a
              v-if="item.url"
              :href="item.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`Visit ${item.name} live site (opens in new tab)`"
              class="relative z-20 min-h-11 px-2 inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink transition-colors duration-200"
            >
              <span>Live site</span>
              <UIcon name="heroicons:arrow-top-right-on-square" class="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </TransitionGroup>

    </div>
  </div>
</template>
