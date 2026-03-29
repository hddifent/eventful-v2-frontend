<script lang="ts">
	import UserBanner from '$lib/components/commons/UserBanner.svelte';
	import * as Tabs from '$lib/components/ui/tabs';
	import * as m from '$lib/paraglide/messages.js';

	// TODO: i18n this
	const browseTabs = [
		'General',
		'My Organizer Groups',
		'My Events',
		'My Shopping List',
		'Settings'
	] as const;
	type TabId = (typeof browseTabs)[number];

	let activeTab: TabId = $state(browseTabs[0]);

	const { data } = $props();
</script>

<div class="px-8 py-4">
	<div class="flex flex-col gap-y-2">
		<UserBanner
			top={data.user?.displayName ?? ''}
			bottom={data.user?.username ?? ''}
			imgSrc={data.user?.pfpUrl}
			alt={data.user?.username}
		/>

		<div class="py-2">
			<hr class="border" />
		</div>

		<Tabs.Root value={activeTab} orientation="vertical">
			<Tabs.List class="gap-y-2">
				{#each browseTabs as tab (tab)}
					<Tabs.Trigger value={tab} class="px-4">{tab}</Tabs.Trigger>
				{/each}
			</Tabs.List>

			<!-- <Tabs.Content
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
		></Tabs.Content> -->
		</Tabs.Root>
	</div>
</div>
