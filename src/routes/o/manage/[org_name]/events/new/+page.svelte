<script lang="ts">
	import { page } from '$app/state';
	import banner from '$lib/assets/banner.png';
	import EventCreateForm from '$lib/components/commons/forms/EventCreateForm.svelte';
	import TopCard from '$lib/components/commons/TopCard.svelte';
	import type { PageServerData } from './$types';

	let { data }: { data: PageServerData } = $props();
</script>

<TopCard
	imgSrc={banner}
	title="Create a new Event"
	subtitle="This event will be linked to @{page.params.org_name} Organizer Group."
/>

<div class="px-8 py-4">
	<div class="mx-auto w-1/2 min-w-md">
		<EventCreateForm
			data={{ form: data.form }}
			orgName={page.params.org_name}
			orgForms={data.orgForms}
		/>
	</div>
</div>
