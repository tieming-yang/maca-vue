import { AppNavBar } from '../../.nuxt/components';
<script lang="ts" setup>
const route = useRoute();

useHead({
	meta: [{ property: "og:title", content: `TieMingYang - ${route.meta.title}` }],
});
</script>

<template>
	<div class="p-1 md:p-1.5">
		<header>
			<NuxtImg
				src="/img/logo-binary.png"
				alt="image"
				width="33"
				height="33"
				class="rounded-full m-1"
			/>
		</header>
		<main class="container">
			<slot />
		</main>
		<AppNavBar />
	</div>
</template>

<style></style>
