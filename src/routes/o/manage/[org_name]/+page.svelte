<script lang="ts">
	import OrgInviteMemberForm from '$lib/components/commons/forms/OrgInviteMemberForm.svelte';
	import IconedLabel from '$lib/components/commons/IconedLabel.svelte';
	import UserBanner from '$lib/components/commons/UserBanner.svelte';
	import { Button, buttonVariants } from '$lib/components/ui/button';
	import * as Dialog from '$lib/components/ui/dialog';
	import { Input } from '$lib/components/ui/input';
	import * as Tabs from '$lib/components/ui/tabs';
	import * as m from '$lib/paraglide/messages.js';
	import type { PageServerData } from './$types';

	// TODO: i18n this
	const browseTabs = [
		'General',
		'Group Members',
		'Organized Events',
		'Form Templates',
		'Settings'
	] as const;
	type TabId = (typeof browseTabs)[number];

	let activeTab: TabId = $state(browseTabs[0]);

	const { data }: { data: PageServerData } = $props();
</script>

{#snippet renderUserList(
	userList: {
		username: string;
		user_display_name: string;
		pfp_url: string;
	}[]
)}
	{#if userList.length > 0}
		{#each userList as user (user.username)}
			<UserBanner
				top={user.user_display_name}
				bottom={user.username}
				imgSrc={user.pfp_url}
				alt={user.username}
				href="/profile/{user.username}"
				size="itemized"
			/>
		{/each}
	{:else}
		<span class="text-foreground/75 italic">None</span>
	{/if}
{/snippet}

{#snippet renderEventList(
	eventList: {
		event_name: string;
		event_safe_name: string;
		event_status_show: string;
	}[]
)}
	{#if eventList.length > 0}
		{#each eventList as e (e.event_safe_name)}
			<div class="relative flex flex-col">
				<UserBanner
					top={e.event_name}
					bottom={e.event_safe_name}
					alt={e.event_safe_name}
					size="itemized"
					type="item"
					href="/o/manage/{data.data.org_unique_name}/events/edit/{e.event_safe_name}"
					showAvatar={false}
				/>
				<div
					class="absolute top-1/2 right-4 w-fit -translate-y-1/2 rounded-full bg-secondary px-4 py-2 text-secondary-foreground"
				>
					{e.event_status_show}
				</div>
			</div>
		{/each}
	{:else}
		<span class="text-foreground/75 italic">None</span>
	{/if}
{/snippet}

{#snippet renderFormList(
	formList: {
		form_reference_name: string;
		form_display_name: string;
	}[]
)}
	{#if formList.length > 0}
		{#each formList as f (f.form_reference_name)}
			<UserBanner
				top={f.form_display_name}
				bottom={f.form_reference_name}
				alt={f.form_reference_name}
				size="itemized"
				type="item"
				showAvatar={false}
			/>
		{/each}
	{:else}
		<span class="text-foreground/75 italic">None</span>
	{/if}
{/snippet}

<div class="p-8">
	<div class="flex flex-col gap-y-4">
		<UserBanner
			top={data.data.org_display_name}
			bottom={data.data.org_unique_name}
			imgSrc={data.data.pfp_url}
			alt={data.data.org_unique_name}
		/>

		<hr class="border" />

		<Tabs.Root value={activeTab} orientation="vertical" class="gap-x-4">
			<Tabs.List class="gap-y-2">
				{#each browseTabs as tab (tab)}
					<Tabs.Trigger value={tab} class="px-4">{tab}</Tabs.Trigger>
				{/each}
			</Tabs.List>

			<div class="flex h-auto w-0 border"></div>

			<Tabs.Content value="Group Members" class="flex flex-col gap-y-4">
				<Dialog.Root>
					<Dialog.Trigger class="{buttonVariants({ variant: 'default' })} w-fit">
						<IconedLabel icon="mdi:add" label="Invite users" />
					</Dialog.Trigger>

					<Dialog.Content>
						<Dialog.Header>
							<Dialog.Title>
								<IconedLabel icon="mdi:add" label="Invite users" class="w-fit font-bold" />
							</Dialog.Title>
						</Dialog.Header>

						<OrgInviteMemberForm data={{ form: data.form }} orgName={data.data.org_unique_name} />
					</Dialog.Content>
				</Dialog.Root>

				<hr class="border" />

				<div class="flex flex-col gap-y-4">
					<div class="text-2xl font-bold">
						Members ({data.data.org_members_joined.length})
					</div>
					{@render renderUserList(data.data.org_members_joined)}
				</div>

				<hr class="border" />

				<div class="flex flex-col gap-y-4">
					<div class="text-2xl font-bold">
						Invited ({data.data.org_members_invited.length})
					</div>
					{@render renderUserList(data.data.org_members_invited)}
				</div>
			</Tabs.Content>

			<Tabs.Content value="Organized Events" class="flex flex-col gap-y-4">
				<Button href="/o/manage/{data.data.org_unique_name}/events/new" class="w-fit">
					<IconedLabel icon="mdi:add" label="Create a new Event" />
				</Button>

				<hr class="border" />

				<div class="flex flex-col gap-y-4">
					<div class="text-2xl font-bold">
						Events ({data.data.org_events.length})
					</div>
					{@render renderEventList(data.data.org_events)}
				</div>
			</Tabs.Content>

			<Tabs.Content value="Form Templates" class="flex flex-col gap-y-4">
				<Button href="/o/manage/{data.data.org_unique_name}/forms/new" class="w-fit">
					<IconedLabel icon="mdi:add" label="Create a new Form Template" />
				</Button>

				<hr class="border" />

				<div class="flex flex-col gap-y-4">
					<div class="text-2xl font-bold">
						Forms ({data.data.org_forms.length})
					</div>
					{@render renderFormList(data.data.org_forms)}
				</div>
			</Tabs.Content>
		</Tabs.Root>
	</div>
</div>
