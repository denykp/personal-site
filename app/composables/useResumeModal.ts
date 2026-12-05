/** Syncs the resume preview modal state with the ?resume=1 query parameter so browser Back closes it. */
export function useResumeModal() {
  const route = useRoute();
  const router = useRouter();
  const openedInApp = useState("resume-modal-opened-in-app", () => false);

  const openResume = () => {
    if (route.query.resume === "1") return;
    openedInApp.value = true;
    router.push({ query: { ...route.query, resume: "1" }, hash: route.hash });
  };

  const closeResume = () => {
    if (route.query.resume !== "1") return;
    if (openedInApp.value) {
      openedInApp.value = false;
      router.back();
      return;
    }
    const query = { ...route.query };
    delete query.resume;
    router.replace({ query, hash: route.hash });
  };

  const isResumeOpen = computed({
    get: () => route.query.resume === "1",
    set: (open: boolean) => {
      if (open) {
        openResume();
      } else {
        closeResume();
      }
    },
  });

  watch(
    () => route.query.resume,
    (val) => {
      if (val !== "1") {
        openedInApp.value = false;
      }
    },
  );

  return {
    isResumeOpen,
    openResume,
    closeResume,
  };
}
