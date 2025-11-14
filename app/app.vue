<script setup lang="ts">
useHead({
	title: "Home Page",
	titleTemplate: (titleChunk) => {
		return titleChunk ? `${titleChunk} %separator %siteName` : "%siteName";
	},
	templateParams: {
		siteName: "Maca",
		separator: "-",
	},
	meta: [
		{ name: "description", content: "Learn Japanese by Singing." },
	],
});

useSeoMeta({
	ogTitle: "Maca",
	description: "Learn Japanese by Singing.",
	ogDescription: "Learn Japanese by Singing.",
	ogImage: "https://example.com/image.png",
	twitterCard: "summary_large_image",
});
</script>

<template>
	<div>
		<NuxtLoadingIndicator />
		<NuxtLayout>
			<NuxtPage />
		</NuxtLayout>
	</div>
</template>

<style>
.page-enter-active,
.page-leave-active {
  /* transition: all 0.4s; */

  /* Cool we can use tilwind here too! */
  @apply transition-all duration-300
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}

/* this is a different transition */
.layout-enter-active,
.layout-leave-active {
  transition: all 0.4s;
}

.layout-enter-from,
.layout-leave-to {
  filter: grayscale(1);
}
</style>
