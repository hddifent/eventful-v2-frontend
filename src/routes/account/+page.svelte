<script lang="ts">
	import OrgActionForm from '$lib/components/commons/forms/OrgActionForm.svelte';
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
	hrefPath: string,
	invite: boolean = false
)}
	{#snippet orgItem(
		o: {
			org_unique_name: string;
			org_display_name: string;
			pfp_url: string;
		},
		hrefPath: string
	)}
		<UserBanner
			top={o.org_display_name}
			bottom={o.org_unique_name}
			imgSrc={o.pfp_url}
			alt={o.org_unique_name}
			href="{hrefPath}/{o.org_unique_name}"
			size="itemized"
		/>
	{/snippet}
	{#snippet renderInviteAction(org_unique_name: string)}
		<OrgActionForm data={{ form: data.form }} orgName={org_unique_name} />
	{/snippet}
	{#if orgList.length > 0}
		{#each orgList as org (org.org_unique_name)}
			{#if invite}
				<div class="flex items-center gap-x-4">
					<div class="w-full">{@render orgItem(org, hrefPath)}</div>
					{@render renderInviteAction(org.org_unique_name)}
				</div>
			{:else}
				{@render orgItem(org, hrefPath)}
			{/if}
		{/each}
	{:else}
		<span class="text-foreground/75 italic">None</span>
	{/if}
{/snippet}

<div class="p-8">
	<div class="flex flex-col gap-y-4">
		<UserBanner
			top={data.data.user_display_name ?? ''}
			bottom={data.data.username ?? ''}
			imgSrc={data.data.pfp_url}
			alt={data.data.username}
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
				<Button href="/o/create" class="w-fit">
					<IconedLabel icon="mdi:add" label="Create a new Organizer Group" />
				</Button>

				<hr class="border" />

				<div class="flex flex-col gap-y-4">
					<div class="text-2xl font-bold">
						My Groups ({data.data.user_orgs_joined.length})
					</div>
					{@render renderOrgList(data.data.user_orgs_joined, '/o/manage')}
				</div>

				<hr class="border" />

				<div class="flex flex-col gap-y-4">
					<div class="text-2xl font-bold">
						Invited ({data.data.user_orgs_invited.length})
					</div>
					{@render renderOrgList(data.data.user_orgs_invited, '/orgs', true)}
				</div>
			</Tabs.Content>
		</Tabs.Root>
	</div>
</div>
