<script lang="ts">
	import IconedLabel from '$lib/components/commons/IconedLabel.svelte';
	import UserBanner from '$lib/components/commons/UserBanner.svelte';
	import { Button } from '$lib/components/ui/button';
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
	<div class="flex flex-col gap-y-4">
		<UserBanner
			top={data.user?.displayName ?? ''}
			bottom={data.user?.username ?? ''}
			imgSrc={data.user?.pfpUrl}
			alt={data.user?.username}
		/>

		<hr class="border" />

		<Tabs.Root value={activeTab} orientation="vertical" class="gap-x-4">
			<Tabs.List class="gap-y-2">
				{#each browseTabs as tab (tab)}
					<Tabs.Trigger value={tab} class="px-4">{tab}</Tabs.Trigger>
				{/each}
			</Tabs.List>

			<div class="flex h-auto w-0 border"></div>

			<Tabs.Content value="My Organizer Groups" class="flex flex-col gap-y-4">
				<Button href="/orgs/create" class="w-fit">
					<IconedLabel icon="mdi:add" label="Create new Organizer Group" />
				</Button>

				<hr class="border" />

				<div class="text-2xl font-bold">My Groups (0)</div>
			</Tabs.Content>
		</Tabs.Root>
	</div>
</div>
