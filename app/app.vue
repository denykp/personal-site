<script setup lang="ts">
useSeoMeta({
  ogImage: "https://pamuji.id/images/og-cover.png",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: "Deny Kristianto Pamuji, Fullstack Software Engineer portfolio cover",
  twitterCard: "summary_large_image",
  twitterImage: "https://pamuji.id/images/og-cover.png",
});

useSchemaOrg([
  definePerson({
    name: "Deny Kristianto Pamuji",
    alternateName: "Deny Pamuji",
    givenName: "Deny Kristianto",
    familyName: "Pamuji",
    jobTitle: "Fullstack Software Engineer",
    description:
      "Deny Kristianto Pamuji, Fullstack Software Engineer, web developer, and programmer with 10+ years shipping Vue, Nuxt, React, Next.js, and Node.js apps.",
    url: "https://pamuji.id",
    email: "mailto:deny@pamuji.id",
    image: "https://pamuji.id/images/profile-picture-compressed.webp",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yogyakarta",
      addressCountry: "ID",
    },
    worksFor: {
      "@type": "Organization",
      name: "Mekari Qontak",
      url: "https://qontak.com/",
    },
    knowsAbout: [
      "Web Development",
      "Software Engineering",
      "Vue.js",
      "Nuxt.js",
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Nest.js",
      "PostgreSQL",
      "SQL Server",
    ],
    sameAs: [
      "https://github.com/denykp",
      "https://gitlab.com/denykp",
      "https://www.linkedin.com/in/denykpamuji/",
      "https://www.instagram.com/deny_kp/",
    ],
  }),
]);
</script>

<template>
  <NuxtLoadingIndicator />
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
