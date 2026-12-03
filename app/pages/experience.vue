<script setup lang="ts">
useSeoMeta({
  title: "Experience",
  description:
    "Career timeline of Deny Kristianto Pamuji, Fullstack Software Engineer with 10+ years across Mekari Qontak, Meda Technology, Privy, Sprint Asia, and 3PM Solution.",
});

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: "Home", item: "/" },
      { name: "Experience" },
    ],
  }),
]);
</script>

<template>
  <SectionExperience />
</template>
