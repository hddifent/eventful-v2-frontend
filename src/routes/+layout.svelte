<script lang="ts">
	import { ParaglideJS } from '@inlang/paraglide-sveltekit';
	import { i18n } from '$lib/i18n';

	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	import '@fontsource/google-sans';
	import NavBar from '$lib/components/commons/NavBar.svelte';

	let { data, children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<ParaglideJS {i18n}>
	<div class="relative flex min-h-screen flex-col bg-background text-foreground">
		<NavBar user={data.user} />

		<main class="grow">
			{@render children()}
		</main>
	</div>
</ParaglideJS>
