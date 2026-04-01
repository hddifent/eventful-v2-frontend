<script lang="ts">
	import * as Form from '$lib/components/ui/form';
	import * as Card from '$lib/components/ui/card';
	import * as Select from '$lib/components/ui/select';
	import { Button } from '$lib/components/ui/button';

	import * as m from '$lib/paraglide/messages.js';

	import { Input } from '$lib/components/ui/input';
	import {
		applicationFormCreateSchema,
		type ApplicationFormCreateSchema
	} from '$lib/schemas/applicationFormCreateSchema';
	import { type SuperValidated, type Infer, superForm } from 'sveltekit-superforms';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import IconedLabel from '../IconedLabel.svelte';

	import { v4 as uuidv4 } from 'uuid';
	import Icon from '@iconify/svelte';
	import ApplicationFormCreateNode from './ApplicationFormCreateNode.svelte';

	let {
		data,
		orgName
	}: { data: { form: SuperValidated<Infer<ApplicationFormCreateSchema>> }; orgName: string } =
		$props();

	const form = superForm(data.form, {
		validators: zod4Client(applicationFormCreateSchema()),
		dataType: 'json'
	});

	const { form: formData, enhance, message, delayed } = form;

	$formData.orgUniqueName = orgName;

	function addQuestion() {
		$formData.questions = [
			...$formData.questions,
			{
				id: `q_${uuidv4().replaceAll('-', '').substring(0, 16)}`,
				type: 'short_text',
				label: '',
				required: true
			}
		];
	}

	function removeQuestion(index: number) {
		$formData.questions = $formData.questions.filter((_, i) => i !== index);
	}
</script>

<form method="POST" use:enhance>
	<Form.Field {form} name="orgUniqueName">
		<Form.Control>
			{#snippet children({ props })}
				<Input {...props} value={$formData.orgUniqueName} type="hidden" />
			{/snippet}
		</Form.Control>
	</Form.Field>

	<Card.Root>
		<Card.Content class="flex flex-col gap-y-4">
			<Form.Field {form} name="templateName">
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>Template Name</Form.Label>
						<Input {...props} bind:value={$formData.templateName} />
					{/snippet}
				</Form.Control>
				<Form.FieldErrors />
			</Form.Field>

			<hr class="border" />

			<div>
				<Form.Field {form} name="questions">
					<Form.Control>
						<Form.Label>Questions</Form.Label>
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				{#if $formData.questions.length > 0}
					<div class="space-y-4">
						{#each $formData.questions as question, i (question.id)}
							<ApplicationFormCreateNode
								{form}
								bind:question={$formData.questions[i]}
								questionIndex={i}
								path="questions[{i}]"
								onRemove={() => removeQuestion(i)}
							/>
						{/each}
					</div>
				{:else}
					<div class="text-foreground/75 italic">None</div>
				{/if}
			</div>

			<Button variant="outline" type="button" onclick={addQuestion}>
				<IconedLabel icon="mdi:plus-circle-outline" label="Add new question" />
			</Button>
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
					Create template
				{/if}
			</Form.Button>
		</Card.Footer>
	</Card.Root>
</form>
