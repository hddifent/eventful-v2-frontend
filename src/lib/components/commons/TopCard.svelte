<script lang="ts">
	let {
		imgSrc,
		title,
		subtitle,
		height = 48
	} = $props<{
		imgSrc: string;
		title: string;
		subtitle?: string;
		height?: number;
	}>();
</script>

<div class="top-card relative w-full" style="--set-h: {height}">
	<!-- Splash Image -->
	<img src={imgSrc} alt={title} class="absolute inset-0 h-full w-full object-cover" />

	<!-- Overlay -->
	<div class="absolute inset-0 bg-linear-to-b from-transparent to-background"></div>

	<!-- Texts -->
	<div class="relative z-10 flex h-full flex-col items-center justify-center space-y-2">
		<h1 class="text-5xl font-black">{title}</h1>
		{#if subtitle}
			<p>{subtitle}</p>
		{/if}
	</div>
</div>

<style>
	.top-card {
		height: calc(var(--spacing) * var(--set-h));
	}
</style>
