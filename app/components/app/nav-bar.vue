<script lang="ts" setup>

</script>

<template>
	<nav class="fixed bottom-7 text-xl md:text-3xl w-full px-3 font-serif z-100 h-fit 2xl:px-0">
		<ul class="w-full flex gap-5 justify-center">
			<li>
				<NuxtLink to="/">home</NuxtLink>
			</li>
			<li>
				<NuxtLink to="/about">
					<Button>
						about
					</Button>
				</NuxtLink>
			</li>
		</ul>
	</nav>
</template>

<style></style>
