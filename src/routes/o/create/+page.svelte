<script lang="ts">
	import banner from '$lib/assets/banner.png';
	import OrgCreateForm from '$lib/components/commons/forms/OrgCreateForm.svelte';
	import TopCard from '$lib/components/commons/TopCard.svelte';
	import type { PageServerData } from './$types';

	let { data }: { data: PageServerData } = $props();
</script>

<TopCard imgSrc={banner} title="Create a new Organizer Group" />

<div class="px-8 py-4">
	<div class="mx-auto w-1/2 min-w-md">
		<OrgCreateForm {data} />
	</div>
</div>
