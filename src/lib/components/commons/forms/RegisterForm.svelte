<script lang="ts">
	import * as Form from '$lib/components/ui/form';
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';

	import * as m from '$lib/paraglide/messages.js';

	import { Input } from '$lib/components/ui/input';
	import { registerSchema, type RegisterSchema } from '$lib/schemas/registerSchema';
	import { type SuperValidated, type Infer, superForm } from 'sveltekit-superforms';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import IconedLabel from '../IconedLabel.svelte';

	let { data }: { data: { form: SuperValidated<Infer<RegisterSchema>> } } = $props();

	const form = superForm(data.form, {
		validators: zod4Client(registerSchema())
	});

	const { form: formData, enhance, message, delayed } = form;
</script>

<form method="POST" use:enhance>
	<Card.Root>
		<Card.Content class="space-y-4">
			<Form.Field {form} name="email">
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>
							<IconedLabel icon="mdi:email" label={m.page_register_label_email()} />
						</Form.Label>
						<Input {...props} bind:value={$formData.email} />
					{/snippet}
				</Form.Control>
				<Form.FieldErrors />
			</Form.Field>

			<Form.Field {form} name="username">
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>
							<IconedLabel icon="mdi:account" label={m.page_login_label_username()} />
						</Form.Label>
						<Input {...props} bind:value={$formData.username} />
					{/snippet}
				</Form.Control>
				<Form.Description>{m.page_register_username_desc()}</Form.Description>
				<Form.FieldErrors />
			</Form.Field>

			<Form.Field {form} name="displayName">
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>
							<IconedLabel
								icon="mdi:account-arrow-right"
								label={m.page_register_label_display_name()}
							/>
						</Form.Label>
						<Input {...props} bind:value={$formData.displayName} />
					{/snippet}
				</Form.Control>
				<Form.Description>{m.page_register_display_name_desc()}</Form.Description>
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

			<Form.Field {form} name="confirmPassword">
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>
							<IconedLabel icon="mdi:lock-check" label={m.page_register_label_confirm_password()} />
						</Form.Label>
						<Input {...props} bind:value={$formData.confirmPassword} type="password" />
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
					{m.topcard_register_title()}
				{/if}
			</Form.Button>

			<div>
				<span>{m.page_register_to_login()}</span>
				<Button variant="link" type="button" href="/login">{m.nav_login()}</Button>
			</div>
		</Card.Footer>
	</Card.Root>
</form>
