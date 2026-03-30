<script lang="ts">
	import IconedLabel from '$lib/components/commons/IconedLabel.svelte';
	import UserBanner from '$lib/components/commons/UserBanner.svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Tabs from '$lib/components/ui/tabs';
	import * as m from '$lib/paraglide/messages.js';
	import type { PageServerData } from './$types';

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

	const { data }: { data: PageServerData } = $props();
</script>

{#snippet renderOrgList(
	orgList: {
		org_unique_name: string;
		org_display_name: string;
		pfp_url: string;
	}[],
	hrefPath: string
)}
	{#if orgList.length > 0}
		{#each orgList as org (org.org_unique_name)}
			<UserBanner
				top={org.org_display_name}
				bottom={org.org_unique_name}
				imgSrc={org.pfp_url}
				alt={org.org_unique_name}
				href="/orgs/{hrefPath}/{org.org_unique_name}"
				size="itemized"
			/>
		{/each}
	{:else}
		<span class="text-foreground/75 italic">None</span>
	{/if}
{/snippet}

<div class="p-8">
	<div class="flex flex-col gap-y-4">
		<UserBanner
			top={data.user_display_name ?? ''}
			bottom={data.username ?? ''}
			imgSrc={data.pfp_url}
			alt={data.username}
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

				<div class="flex flex-col gap-y-4">
					<div class="text-2xl font-bold">
						My Groups ({data.user_orgs_joined.length})
					</div>
					{@render renderOrgList(data.user_orgs_joined, 'manage')}
				</div>

				<hr class="border" />

				<div class="flex flex-col gap-y-4">
					<div class="text-2xl font-bold">
						Invited ({data.user_orgs_invited.length})
					</div>
					{@render renderOrgList(data.user_orgs_invited, 'manage')}
				</div>
			</Tabs.Content>
		</Tabs.Root>
	</div>
</div>
