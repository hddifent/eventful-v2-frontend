<script lang="ts">
	import * as Form from '$lib/components/ui/form';
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';

	import * as m from '$lib/paraglide/messages.js';

	import { Input } from '$lib/components/ui/input';
	import { loginSchema, type LoginSchema } from '$lib/schemas/loginSchema';
	import { type SuperValidated, type Infer, superForm } from 'sveltekit-superforms';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import IconedLabel from '../IconedLabel.svelte';

	let { data }: { data: { form: SuperValidated<Infer<LoginSchema>> } } = $props();

	const form = superForm(data.form, {
		validators: zod4Client(loginSchema())
	});

	const { form: formData, enhance, message, delayed } = form;
</script>

<form method="POST" use:enhance>
	<Card.Root>
		<Card.Content class="space-y-4">
			<Form.Field {form} name="username">
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>
							<IconedLabel icon="mdi:account" label={m.page_login_label_username()} />
						</Form.Label>
						<Input {...props} bind:value={$formData.username} />
					{/snippet}
				</Form.Control>
				<Form.FieldErrors />
			</Form.Field>

			<Form.Field {form} name="password">
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>
							<IconedLabel icon="mdi:lock" label={m.page_login_label_password()} />
						</Form.Label>
						<Input {...props} bind:value={$formData.password} type="password" />
					{/snippet}
				</Form.Control>
				<Form.FieldErrors />
			</Form.Field>
		</Card.Content>
		<Card.Footer class="flex-col space-y-2">
			{#if $message}
				<div class="rounded-full bg-destructive/10 px-4 py-2 text-sm text-destructive">
					{$message}
				</div>
			{/if}

			<Form.Button disabled={$delayed} class="w-full" type="submit">
				{#if $delayed}
					{m.page_login_wait()}
				{:else}
					{m.nav_login()}
				{/if}
			</Form.Button>

			<div>
				<span>{m.page_login_to_register()}</span>
				<Button variant="link" type="button" href="/register">{m.topcard_register_title()}</Button>
			</div>
		</Card.Footer>
	</Card.Root>
</form>
