<script lang="ts">
	import IconedLabel from '$lib/components/commons/IconedLabel.svelte';
	import UserBanner from '$lib/components/commons/UserBanner.svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Tabs from '$lib/components/ui/tabs';
	import * as m from '$lib/paraglide/messages.js';
	import type { PageServerData } from './$types';

	// TODO: i18n this
	const browseTabs = ['General', 'Group Members', 'Organized Events', 'Settings'] as const;
	type TabId = (typeof browseTabs)[number];

	let activeTab: TabId = $state(browseTabs[0]);

	const { data }: { data: PageServerData } = $props();
</script>

<div class="px-8 py-4">
	<div class="flex flex-col gap-y-4">
		<UserBanner
			top={data.org_display_name}
			bottom={data.org_unique_name}
			imgSrc={data.pfp_url}
			alt={data.org_unique_name}
		/>

		<hr class="border" />

		<Tabs.Root value={activeTab} orientation="vertical" class="gap-x-4">
			<Tabs.List class="gap-y-2">
				{#each browseTabs as tab (tab)}
					<Tabs.Trigger value={tab} class="px-4">{tab}</Tabs.Trigger>
				{/each}
			</Tabs.List>

			<div class="flex h-auto w-0 border"></div>
		</Tabs.Root>
	</div>
</div>
