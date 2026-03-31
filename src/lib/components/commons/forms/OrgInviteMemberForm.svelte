<script lang="ts">
	import * as Form from '$lib/components/ui/form';
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';

	import * as m from '$lib/paraglide/messages.js';

	import { Input } from '$lib/components/ui/input';
	import {
		orgInviteMemberSchema,
		type OrgInviteMemberSchema
	} from '$lib/schemas/orgInviteMemberSchema';
	import { type SuperValidated, type Infer, superForm } from 'sveltekit-superforms';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import IconedLabel from '../IconedLabel.svelte';
	import UserBanner from '../UserBanner.svelte';

	import { Debounced } from 'runed';

	let {
		data,
		orgName
	}: {
		data: { form: SuperValidated<Infer<OrgInviteMemberSchema>> };
		orgName: string;
	} = $props();

	const form = superForm(data.form, {
		validators: zod4Client(orgInviteMemberSchema())
	});

	const { form: formData, enhance, message, delayed } = form;

	$formData.orgUniqueName = orgName;

	const debouncedUsername = new Debounced(() => $formData.username);
	let fetchedUser: { username: string; user_display_name: string; pfp_url?: string } | null =
		$state(null);

	$effect(() => {
		const username = debouncedUsername.current;

		$message = '';

		if (!username || username.trim() === '') {
			fetchedUser = null;
			return;
		}

		const controller = new AbortController();

		async function fetchPreview() {
			try {
				const res = await fetch(`/api/users/profile/${username}`, {
					method: 'GET',
					signal: controller.signal
				});

				if (res.ok) {
					fetchedUser = await res.json();
				} else {
					fetchedUser = null;
				}
			} catch (e: any) {
				if (e.name !== 'AbortError') {
					fetchedUser = null;
					console.error('Preview fetch failed:', e);
				}
			}
		}

		fetchPreview();

		return () => {
			controller.abort();
		};
	});
</script>

<form method="POST" action="?/inviteMember" use:enhance>
	<Form.Field {form} name="orgUniqueName">
		<Form.Control>
			{#snippet children({ props })}
				<Input {...props} value={$formData.orgUniqueName} type="hidden" />
			{/snippet}
		</Form.Control>
	</Form.Field>

	<div class="flex flex-col gap-y-4">
		<Form.Field {form} name="username">
			<Form.Control>
				{#snippet children({ props })}
					<Form.Label>
						<IconedLabel icon="mdi:account" label="Username" />
					</Form.Label>
					<Input {...props} bind:value={$formData.username} />
				{/snippet}
			</Form.Control>
			<Form.FieldErrors />
		</Form.Field>

		<UserBanner
			top={fetchedUser?.user_display_name ?? '???'}
			bottom={fetchedUser?.username ?? '???'}
			imgSrc={fetchedUser?.pfp_url ?? ''}
			alt={fetchedUser?.username ?? '???'}
			size="itemized"
		/>

		{#if $message}
			<div class="mx-auto w-fit rounded-full bg-destructive/10 px-4 py-2 text-sm text-destructive">
				{$message}
			</div>
		{/if}

		<Form.Button disabled={$delayed || !fetchedUser} class="w-full" type="submit">
			{#if $delayed}
				{m.page_login_wait()}
			{:else}
				Invite
			{/if}
		</Form.Button>
	</div>
</form>
