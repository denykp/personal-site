<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    delay?: number;
    as?: string;
    y?: number;
  }>(),
  {
    delay: 0,
    as: "div",
    y: 24,
  }
);

const targetRef = ref<HTMLElement | null>(null);
const isMounted = ref(false);
const isVisible = ref(false);
let observer: IntersectionObserver | null = null;

onMounted(() => {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    typeof IntersectionObserver === "undefined"
  ) {
    isVisible.value = true;
    return;
  }

  const el = targetRef.value;
  if (!el) {
    isVisible.value = true;
    return;
  }

  const rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.95) {
    isVisible.value = true;
    return;
  }

  isMounted.value = true;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          isVisible.value = true;
          observer?.disconnect();
          observer = null;
          break;
        }
      }
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -32px 0px",
    }
  );

  observer.observe(el);
});

onUnmounted(() => {
  observer?.disconnect();
  observer = null;
});

const revealStyle = computed(() => {
  const hidden = isMounted.value && !isVisible.value;
  return {
    opacity: hidden ? 0 : 1,
    transform: hidden ? `translate3d(0, ${props.y}px, 0)` : "translate3d(0, 0, 0)",
    transition: `opacity 650ms cubic-bezier(0.22, 1, 0.36, 1) ${props.delay}ms, transform 650ms cubic-bezier(0.22, 1, 0.36, 1) ${props.delay}ms`,
  };
});
</script>

<template>
  <component :is="as" ref="targetRef" :style="revealStyle">
    <slot />
  </component>
</template>
