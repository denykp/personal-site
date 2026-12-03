<script setup lang="ts">
import type { PortfolioData } from "~~/shared/types";

const props = defineProps<{
  open: boolean;
  project: PortfolioData | null;
}>();

const emit = defineEmits<{
  (e: "update:open", value: boolean): void;
}>();

const activeImageIndex = ref(0);

const images = computed(() => {
  if (props.project?.images && props.project.images.length > 0) {
    return props.project.images;
  }
  return ["/images/no-image-placeholder.svg"];
});

const hasRealImages = computed(() => {
  return !!props.project?.images && props.project.images.length > 0;
});

const activeImage = computed(() => {
  return images.value[activeImageIndex.value] || images.value[0];
});

watch(
  () => props.project?.id,
  () => {
    activeImageIndex.value = 0;
  }
);

const prevImage = () => {
  if (images.value.length <= 1) return;
  activeImageIndex.value =
    (activeImageIndex.value - 1 + images.value.length) % images.value.length;
};

const nextImage = () => {
  if (images.value.length <= 1) return;
  activeImageIndex.value = (activeImageIndex.value + 1) % images.value.length;
};

const closeModal = () => {
  emit("update:open", false);
};
</script>

<template>
  <UModal
    :open="open"
    :title="project?.name || 'Project details'"
    :description="
      project
        ? `${project.project_type} project, ${project.role} role`
        : 'Project details'
    "
    :ui="{
      content: 'sm:max-w-3xl bg-surface border border-line rounded-xl text-ink overflow-hidden',
    }"
    @update:open="emit('update:open', $event)"
  >
    <template #content>
      <div v-if="project" class="flex flex-col max-h-[90vh]">
        <div class="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-line">
          <div class="min-w-0">
            <div class="font-mono text-xs uppercase tracking-wider text-accent">
              {{ project.project_type }} · {{ project.role }}
            </div>
            <h2 class="font-display text-xl sm:text-2xl font-bold text-ink mt-1">
              {{ project.name }}
            </h2>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <a
              v-if="project.url"
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="min-h-11 px-4 rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-colors duration-200 inline-flex items-center gap-1.5 text-sm font-semibold"
            >
              <span>Visit live site</span>
              <UIcon name="heroicons:arrow-top-right-on-square" class="w-4 h-4" />
            </a>

            <button
              type="button"
              aria-label="Close project details"
              class="min-h-11 min-w-11 rounded-lg border border-line-strong bg-surface text-ink hover:bg-subtle transition-colors duration-200 inline-flex items-center justify-center cursor-pointer"
              @click="closeModal"
            >
              <UIcon name="heroicons:x-mark" class="w-5 h-5" />
            </button>
          </div>
        </div>

        <div class="p-5 sm:p-6 overflow-y-auto space-y-6">
          <div>
            <div class="relative aspect-video w-full rounded-xl border border-line bg-subtle overflow-hidden flex items-center justify-center">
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

            <div class="flex flex-wrap items-center justify-between gap-3 mt-3">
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
                <UIcon name="heroicons:arrow-top-right-on-square" class="w-3.5 h-3.5" />
              </a>
            </div>

            <div
              v-if="images.length > 1"
              class="flex gap-2.5 overflow-x-auto pt-2 pb-1"
            >
              <button
                v-for="(img, idx) in images"
                :key="`${img}-${idx}`"
                type="button"
                :aria-label="`View screenshot ${idx + 1}`"
                :aria-pressed="activeImageIndex === idx"
                class="shrink-0 w-20 h-14 rounded-lg border overflow-hidden bg-subtle transition-colors duration-200 cursor-pointer"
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

          <div class="space-y-4">
            <p class="text-base leading-relaxed text-ink max-w-[65ch]">
              {{ project.description }}
            </p>

            <div class="flex flex-wrap gap-2 pt-1">
              <span
                v-for="stack in project.stacks"
                :key="stack.id"
                class="rounded-md border border-line bg-subtle px-2.5 py-1 text-xs font-mono text-ink"
              >
                {{ stack.name }}
              </span>
            </div>
          </div>
        </div>

        <div class="p-4 sm:px-6 border-t border-line flex flex-wrap items-center justify-between gap-3">
          <NuxtLink
            :to="`/portfolio/${project.id}`"
            class="min-h-11 px-4 rounded-lg border border-line-strong bg-surface text-accent hover:bg-subtle transition-colors duration-200 inline-flex items-center gap-1.5 text-sm font-semibold"
            @click="closeModal"
          >
            <span>Open full page</span>
            <UIcon name="heroicons:arrow-right-20-solid" class="w-4 h-4" aria-hidden="true" />
          </NuxtLink>

          <button
            type="button"
            class="min-h-11 px-5 rounded-lg border border-line-strong bg-surface text-ink hover:bg-subtle transition-colors duration-200 text-sm font-medium cursor-pointer"
            @click="closeModal"
          >
            Close
          </button>
        </div>
      </div>
    </template>
  </UModal>
</template>
