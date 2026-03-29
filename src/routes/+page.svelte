<script lang="ts">
	import banner from '$lib/assets/banner.png';
	import EventCard from '$lib/components/commons/EventCard.svelte';

	import TopCard from '$lib/components/commons/TopCard.svelte';
	import * as Tabs from '$lib/components/ui/tabs';
	import * as m from '$lib/paraglide/messages.js';

	const browseTabs = [
		m.page_home_recommended(),
		m.page_home_upcoming(),
		m.page_home_apply()
	] as const;
	type TabId = (typeof browseTabs)[number];

	let activeTab: TabId = $state(browseTabs[0]);
</script>

<TopCard imgSrc={banner} title={m.topcard_home_title()} subtitle={m.topcard_home_subtitle()} />

<div class="px-8 py-4">
	<Tabs.Root value={activeTab}>
		<Tabs.List class="mx-auto space-x-4">
			{#each browseTabs as tab (tab)}
				<Tabs.Trigger value={tab} class="px-4">{tab}</Tabs.Trigger>
			{/each}
		</Tabs.List>

		<div class="py-2">
			<hr class="border" />
		</div>

		<Tabs.Content
			value="Recommended"
			class="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-4"
		></Tabs.Content>
		<Tabs.Content
			value="Upcoming"
			class="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-4"
		></Tabs.Content>
		<Tabs.Content
			value="Apply for Booth"
			class="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-4"
		></Tabs.Content>
	</Tabs.Root>
</div>
