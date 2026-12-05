<script setup lang="ts">
import type { PDFDocumentProxy } from "pdfjs-dist";

const props = defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  (e: "update:open", value: boolean): void;
}>();

const resumeHref = "/files/resume-deny-kristianto-pamuji.pdf";
const resumeDownloadName = "Resume - Deny Kristianto Pamuji.pdf";

const scrollContainerRef = ref<HTMLElement | null>(null);
const pagesContainerRef = ref<HTMLElement | null>(null);

const loading = ref(false);
const loadError = ref(false);
const pageCount = ref(0);
const zoom = ref(1);

let cachedPdfDoc: PDFDocumentProxy | null = null;
let workerConfigured = false;
let renderToken = 0;
let lastRenderedWidth = 0;
let resizeTimer: ReturnType<typeof setTimeout> | null = null;

const canZoomOut = computed(() => zoom.value > 0.75);
const canZoomIn = computed(() => zoom.value < 1.75);

const zoomOut = () => {
  if (!canZoomOut.value) return;
  zoom.value = Math.max(0.75, Number((zoom.value - 0.25).toFixed(2)));
};

const zoomIn = () => {
  if (!canZoomIn.value) return;
  zoom.value = Math.min(1.75, Number((zoom.value + 0.25).toFixed(2)));
};

const closeModal = () => {
  emit("update:open", false);
};

const ensurePdfLoaded = async (): Promise<PDFDocumentProxy> => {
  if (cachedPdfDoc) return cachedPdfDoc;

  const pdfjs = await import("pdfjs-dist");
  if (!workerConfigured) {
    const workerModule = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
    pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default;
    workerConfigured = true;
  }

  const loadingTask = pdfjs.getDocument({ url: resumeHref });
  cachedPdfDoc = await loadingTask.promise;
  return cachedPdfDoc;
};

const renderPages = async () => {
  if (!import.meta.client || !props.open) return;

  const token = ++renderToken;
  loading.value = !pagesContainerRef.value?.children.length;
  loadError.value = false;

  try {
    const pdfDoc = await ensurePdfLoaded();
    if (token !== renderToken || !props.open) return;

    pageCount.value = pdfDoc.numPages;

    await nextTick();
    if (token !== renderToken || !props.open) return;

    const scrollEl = scrollContainerRef.value;
    const pagesEl = pagesContainerRef.value;
    if (!scrollEl || !pagesEl) return;

    const containerWidth = scrollEl.clientWidth || window.innerWidth;
    lastRenderedWidth = containerWidth;

    const isDesktop = window.innerWidth >= 640;
    const horizontalPadding = isDesktop ? 48 : 24;
    const availWidth = Math.max(280, containerWidth - horizontalPadding);
    const baseWidth = isDesktop ? Math.min(availWidth, 794) : availWidth;
    const targetWidth = baseWidth * zoom.value;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const renderedCanvases: HTMLCanvasElement[] = [];

    for (let pageNumber = 1; pageNumber <= pdfDoc.numPages; pageNumber++) {
      const page = await pdfDoc.getPage(pageNumber);
      if (token !== renderToken || !props.open) return;

      const baseViewport = page.getViewport({ scale: 1 });
      const scale = targetWidth / baseViewport.width;
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (!context) continue;

      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;
      canvas.className = "block bg-white rounded-sm shadow-md max-w-none";
      canvas.setAttribute("aria-label", `Resume page ${pageNumber} of ${pdfDoc.numPages}`);

      await page.render({
        canvas,
        canvasContext: context,
        viewport,
        transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
      }).promise;

      if (token !== renderToken || !props.open) return;
      renderedCanvases.push(canvas);
    }

    pagesEl.replaceChildren(...renderedCanvases);
  } catch {
    if (token === renderToken) {
      loadError.value = true;
    }
  } finally {
    if (token === renderToken) {
      loading.value = false;
    }
  }
};

watch(
  () => props.open,
  async (isOpen) => {
    if (!import.meta.client) return;
    if (isOpen) {
      await nextTick();
      renderPages();
    } else {
      renderToken++;
    }
  }
);

watch(zoom, () => {
  if (props.open) {
    renderPages();
  }
});

const onWindowResize = () => {
  if (!props.open) return;
  if (resizeTimer) clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const currentWidth = scrollContainerRef.value?.clientWidth || window.innerWidth;
    if (Math.abs(currentWidth - lastRenderedWidth) >= 2) {
      renderPages();
    }
  }, 150);
};

onMounted(async () => {
  window.addEventListener("resize", onWindowResize, { passive: true });
  if (props.open) {
    await nextTick();
    renderPages();
  }
});

onUnmounted(() => {
  if (resizeTimer) clearTimeout(resizeTimer);
  window.removeEventListener("resize", onWindowResize);
  renderToken++;
});
</script>

<template>
  <UModal
    :open="props.open"
    title="Resume Preview"
    description="Preview or download the resume of Deny Kristianto Pamuji"
    :ui="{
      content:
        'w-screen h-dvh max-w-none max-h-none rounded-none border-0 sm:w-[min(92vw,920px)] sm:h-[90dvh] sm:max-w-[920px] sm:max-h-[90dvh] sm:rounded-xl sm:border sm:border-line bg-surface text-ink overflow-hidden flex flex-col p-0',
    }"
    @update:open="emit('update:open', $event)"
  >
    <template #content>
      <div class="flex flex-col w-full h-full overflow-hidden">
        <div class="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 h-16 border-b border-line bg-surface">
          <div class="min-w-0">
            <div class="hidden sm:block font-mono text-[11px] uppercase tracking-wider text-accent leading-none">
              Curriculum Vitae · {{ pageCount > 0 ? `${pageCount} Pages` : "PDF" }}
            </div>
            <h2 class="font-display text-sm sm:text-lg font-bold text-ink truncate sm:mt-1">
              Deny Kristianto Pamuji
            </h2>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <div class="hidden sm:inline-flex items-center gap-1 rounded-lg border border-line bg-band p-1">
              <button
                type="button"
                aria-label="Zoom out"
                :disabled="!canZoomOut"
                class="min-h-9 min-w-9 rounded-md text-sm font-mono text-ink hover:bg-subtle disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 inline-flex items-center justify-center cursor-pointer"
                @click="zoomOut"
              >
                -
              </button>
              <span class="px-2 font-mono text-xs text-muted min-w-12 text-center select-none">
                {{ Math.round(zoom * 100) }}%
              </span>
              <button
                type="button"
                aria-label="Zoom in"
                :disabled="!canZoomIn"
                class="min-h-9 min-w-9 rounded-md text-sm font-mono text-ink hover:bg-subtle disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 inline-flex items-center justify-center cursor-pointer"
                @click="zoomIn"
              >
                +
              </button>
            </div>

            <a
              :href="resumeHref"
              :download="resumeDownloadName"
              class="min-h-11 px-3.5 sm:px-4 rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-colors duration-200 inline-flex items-center gap-1.5 text-sm font-semibold"
            >
              <UIcon name="heroicons:arrow-down-tray" class="w-4 h-4" aria-hidden="true" />
              <span class="sm:hidden">Download</span>
              <span class="hidden sm:inline">Download PDF</span>
            </a>

            <button
              type="button"
              aria-label="Close resume preview"
              class="min-h-11 min-w-11 rounded-lg border border-line-strong bg-surface text-ink hover:bg-subtle transition-colors duration-200 inline-flex items-center justify-center cursor-pointer"
              @click="closeModal"
            >
              <UIcon name="heroicons:x-mark" class="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref="scrollContainerRef"
          class="flex-1 min-h-0 w-full overflow-y-auto overflow-x-auto bg-band"
        >
          <div
            v-if="loading"
            class="h-full min-h-48 flex items-center justify-center font-mono text-xs text-muted p-6"
          >
            Loading resume preview...
          </div>

          <div
            v-else-if="loadError"
            class="h-full min-h-48 flex flex-col items-center justify-center gap-3 text-center p-6"
          >
            <p class="text-sm text-muted">
              Unable to render preview right now.
            </p>
            <a
              :href="resumeHref"
              :download="resumeDownloadName"
              class="min-h-11 px-4 rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-colors duration-200 inline-flex items-center gap-2 text-sm font-semibold"
            >
              <UIcon name="heroicons:arrow-down-tray" class="w-4 h-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>

          <div
            v-show="!loadError"
            ref="pagesContainerRef"
            class="flex flex-col items-center gap-4 p-3 sm:p-6 min-h-full"
          />
        </div>
      </div>
    </template>
  </UModal>
</template>
