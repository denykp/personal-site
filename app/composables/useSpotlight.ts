export const useSpotlight = () => {
  const onSpotlightMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const el = event.currentTarget as HTMLElement | null;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    el.style.setProperty("--spot-opacity", "1");
  };

  const onSpotlightLeave = (event: PointerEvent) => {
    const el = event.currentTarget as HTMLElement | null;
    if (!el) return;

    el.style.setProperty("--spot-opacity", "0");
  };

  return {
    onSpotlightMove,
    onSpotlightLeave,
  };
};
