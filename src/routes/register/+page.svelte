<script lang="ts">
	import banner from '$lib/assets/banner.png';
	import LoginForm from '$lib/components/commons/forms/LoginForm.svelte';
	import RegisterForm from '$lib/components/commons/forms/RegisterForm.svelte';
	import TopCard from '$lib/components/commons/TopCard.svelte';

	import * as m from '$lib/paraglide/messages.js';
	import type { PageServerData } from './$types';

	let { data }: { data: PageServerData } = $props();
</script>

<TopCard imgSrc={banner} title={m.nav_login()} />

<div class="px-8 py-4">
	<div class="mx-auto w-1/2 min-w-md">
		<RegisterForm {data} />
	</div>
</div>
