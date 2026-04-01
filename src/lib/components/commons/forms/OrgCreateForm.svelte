<script lang="ts">
	import * as Form from '$lib/components/ui/form';
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';

	import * as m from '$lib/paraglide/messages.js';

	import { Input } from '$lib/components/ui/input';
	import { orgCreateSchema, type OrgCreateSchema } from '$lib/schemas/orgCreateSchema';
	import { type SuperValidated, type Infer, superForm } from 'sveltekit-superforms';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import IconedLabel from '../IconedLabel.svelte';

	let { data }: { data: { form: SuperValidated<Infer<OrgCreateSchema>> } } = $props();

	const form = superForm(data.form, {
		validators: zod4Client(orgCreateSchema())
	});

	const { form: formData, enhance, message, delayed } = form;
</script>

<form method="POST" use:enhance>
	<Card.Root>
		<Card.Content class="gap-y-4">
			<Form.Field {form} name="uniqueName">
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>
							<IconedLabel icon="mdi:account-group" label="Group Unique Name" />
						</Form.Label>
						<Input {...props} bind:value={$formData.uniqueName} />
					{/snippet}
				</Form.Control>
				<Form.FieldErrors />
			</Form.Field>

			<Form.Field {form} name="displayName">
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>
							<IconedLabel icon="mdi:account-group" label="Group Display Name" />
						</Form.Label>
						<Input {...props} bind:value={$formData.displayName} />
					{/snippet}
				</Form.Control>
				<Form.Description>
					For security and integrity reasons, we require the display name to also be unique.
				</Form.Description>
				<Form.FieldErrors />
			</Form.Field>
		</Card.Content>
		<Card.Footer class="flex-col gap-y-2">
			{#if $message}
				<div class="rounded-full bg-destructive/10 px-4 py-2 text-sm text-destructive">
					{$message}
				</div>
			{/if}

			<Form.Button disabled={$delayed} class="w-full" type="submit">
				{#if $delayed}
					{m.page_login_wait()}
				{:else}
					Create new Group
				{/if}
			</Form.Button>
		</Card.Footer>
	</Card.Root>
</form>
