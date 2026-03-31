<script lang="ts">
	import * as Form from '$lib/components/ui/form';

	import * as m from '$lib/paraglide/messages.js';

	import { Input } from '$lib/components/ui/input';
	import { orgActionSchema, type OrgActionSchema } from '$lib/schemas/orgActionSchema';
	import { type SuperValidated, type Infer, superForm } from 'sveltekit-superforms';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import Icon from '@iconify/svelte';

	let {
		data,
		orgName
	}: {
		data: { form: SuperValidated<Infer<OrgActionSchema>> };
		orgName: string;
	} = $props();

	const form = superForm(data.form, {
		validators: zod4Client(orgActionSchema())
	});

	const { form: formData, enhance, message, delayed } = form;

	$formData.orgUniqueName = orgName;
</script>

<form method="POST" use:enhance>
	<Form.Field {form} name="orgUniqueName">
		<Form.Control>
			{#snippet children({ props })}
				<Input {...props} value={$formData.orgUniqueName} type="hidden" />
			{/snippet}
		</Form.Control>
	</Form.Field>

	<div class="flex flex-col gap-y-4">
		<div class="flex gap-x-4">
			<Form.Button disabled={$delayed} formaction="?/acceptInvite" size="icon-lg" type="submit">
				<Icon icon="mdi:check" />
			</Form.Button>

			<Form.Button
				disabled={$delayed}
				formaction="?/rejectInvite"
				variant="destructive"
				size="icon-lg"
				type="submit"
			>
				<Icon icon="mdi:close" />
			</Form.Button>
		</div>

		{#if $message}
			<div class="mx-auto w-fit rounded-full bg-destructive/10 px-4 py-2 text-sm text-destructive">
				{$message}
			</div>
		{/if}
	</div>
</form>
