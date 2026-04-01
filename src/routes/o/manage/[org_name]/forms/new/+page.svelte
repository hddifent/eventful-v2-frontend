<script lang="ts">
	import { page } from '$app/state';
	import banner from '$lib/assets/banner.png';
	import ApplicationFormCreateForm from '$lib/components/commons/forms/ApplicationFormCreateForm.svelte';
	import TopCard from '$lib/components/commons/TopCard.svelte';
	import type { PageServerData } from './$types';

	let { data }: { data: PageServerData } = $props();
</script>

<TopCard
	imgSrc={banner}
	title="Create a new Form Template"
	subtitle="This form will be linked to @{page.params.org_name} Organizer Group."
/>

<div class="px-8 py-4">
	<div class="mx-auto w-1/2 min-w-md">
		<ApplicationFormCreateForm {data} orgName={page.params.org_name} />
	</div>
</div>
