export default defineAppConfig({
  // https://ui.nuxt.com/getting-started/theme#design-system
  ui: {
    colors: {
      primary: "sky",
      neutral: "slate",
    },
    button: {
      base: "cursor-pointer",
      defaultVariants: {
        color: "primary",
      },
    },
    carousel: {
      variants: {
        active: {
          true: {
            dot: "sky",
          },
        },
      },
    },
    table: {
      variants: {
        sticky: {
          true: {
            thead: "bg-slate-950",
          },
        },
        pinned: {
          true: {
            th: "bg-slate-950",
            td: "bg-slate-900",
          },
        },
      },
    },
  },
});
