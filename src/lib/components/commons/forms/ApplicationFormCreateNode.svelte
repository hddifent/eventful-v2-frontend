<script lang="ts">
	import * as Form from '$lib/components/ui/form';
	import * as Card from '$lib/components/ui/card';
	import * as Select from '$lib/components/ui/select';
	import { Input } from '$lib/components/ui/input';
	import { Button } from '$lib/components/ui/button';
	import type { SuperForm } from 'sveltekit-superforms';
	import {
		compoundedInputQuestionType,
		optionsInputQuestionType,
		questionTypes,
		questionTypesLabel,
		rangeInputQuestionType,
		singleInputQuestionType,
		type FormQuestion,
		type QuestionType
	} from '$lib/schemas/applicationFormCreateSchema';

	import { v4 as uuidv4 } from 'uuid';
	import Icon from '@iconify/svelte';
	import IconedLabel from '../IconedLabel.svelte';

	import ApplicationFormCreateNode from './ApplicationFormCreateNode.svelte';
	import { Toggle } from '$lib/components/ui/toggle';

	let {
		form,
		question = $bindable(),
		questionIndex,
		path,
		context = 'root',
		onRemove,
		onUpdate
	}: {
		form: SuperForm<any>;
		question: FormQuestion;
		questionIndex: number;
		path: string;
		context?: 'root' | 'compounded';
		onRemove?: () => void;
		onUpdate?: () => void;
	} = $props();

	const availableTypes = $derived.by(() => {
		if (context === 'compounded') {
			return questionTypes.filter(
				(t) => !['simple_list', 'compounded', 'compounded_list'].includes(t)
			);
		}
		return questionTypes;
	});

	function triggerUpdate() {
		question = question;
		if (onUpdate) onUpdate();
	}

	function generateDefault() {
		return {
			id: `q_${uuidv4().replaceAll('-', '').substring(0, 16)}`,
			type: 'short_text',
			label: '',
			required: true
		} as FormQuestion;
	}

	function addSubQuestion() {
		if (!question.subQuestions) return;
		question.subQuestions = [...question.subQuestions, generateDefault()];
		triggerUpdate();
	}

	function removeSubQuestion(index: number) {
		if (!question.subQuestions) return;
		question.subQuestions = question.subQuestions.filter((_, idx) => idx !== index);
		triggerUpdate();
	}

	function addOption() {
		if (!question.options) return;
		question.options = [...question.options, ''];
		triggerUpdate();
	}

	function onQuestionTypeChange(value: string) {
		const newType = value as QuestionType;
		const base = {
			id: question.id,
			type: newType,
			label: question.label,
			required: question.required,
			description: question.description
		} as FormQuestion;

		if ((rangeInputQuestionType as readonly QuestionType[]).includes(newType)) {
			question = { ...base, min: 0, max: 1 };
		} else if ((optionsInputQuestionType as readonly QuestionType[]).includes(newType)) {
			question = { ...base, options: [''] };
		} else if ((compoundedInputQuestionType as readonly QuestionType[]).includes(newType)) {
			question = { ...base, subQuestions: [generateDefault(), generateDefault()] };
		} else if (newType === 'simple_list') {
			question = { ...base, itemType: 'short_text' };
		} else {
			question = { ...base };
		}

		triggerUpdate();
	}
</script>

<div>
	<!-- Question ID (hidden) -->
	<Form.Field {form} name={`${path}.id`}>
		<Form.Control>
			{#snippet children({ props })}
				<Input {...props} value={question.id} type="hidden" />
			{/snippet}
		</Form.Control>
		<Form.FieldErrors />
	</Form.Field>

	<Card.Root>
		<Card.Header>
			<div class="flex items-center justify-between">
				<div class="text-lg font-bold">
					{#if context === 'root'}
						Question {questionIndex + 1}
					{:else}
						Compounded Item {questionIndex + 1}
					{/if}
				</div>
				{#if onRemove}
					<!-- Delete Question -->
					<Button variant="destructive" size="icon" onclick={onRemove}>
						<Icon icon="mdi:close" />
					</Button>
				{/if}
			</div>
		</Card.Header>

		<Card.Content class="flex flex-col gap-y-2">
			<div class="flex items-end justify-between">
				<!-- Question Type -->
				<Form.Field {form} name={`${path}.type`}>
					<Form.Control>
						{#snippet children({ props })}
							<Form.Label>Type</Form.Label>
							<Select.Root
								{...props}
								type="single"
								value={question.type}
								onValueChange={(v) => {
									onQuestionTypeChange(v);
								}}
							>
								<Select.Trigger>{questionTypesLabel[question.type]}</Select.Trigger>
								<Select.Content>
									{#each availableTypes as qType}
										<Select.Item value={qType}>
											{questionTypesLabel[qType]}
										</Select.Item>
									{/each}
								</Select.Content>
							</Select.Root>
						{/snippet}
					</Form.Control>
				</Form.Field>

				<!-- Question Required -->
				<Form.Field {form} name={`${path}.required`}>
					<Form.Control>
						{#snippet children({ props })}
							<Toggle
								{...props}
								aria-label="Toggle Required"
								class="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
								pressed={question.required}
								onPressedChange={(v) => {
									question.required = v;
									triggerUpdate();
								}}
							>
								<IconedLabel
									icon="mdi:exclamation-thick"
									label="{question.required ? '' : 'Not '} Required"
								/>
							</Toggle>
						{/snippet}
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>
			</div>

			<!-- Question Label -->
			<Form.Field {form} name={`${path}.label`}>
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>Question Label</Form.Label>
						<Input
							{...props}
							value={question.label}
							oninput={(e) => {
								question.label = e.currentTarget.value;
								triggerUpdate();
							}}
						/>
					{/snippet}
				</Form.Control>
				<Form.FieldErrors />
			</Form.Field>

			<!-- Question Description -->
			<Form.Field {form} name={`${path}.description`}>
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>Question Description</Form.Label>
						<Input
							{...props}
							value={question.description}
							oninput={(e) => {
								question.description = e.currentTarget.value;
								triggerUpdate();
							}}
						/>
					{/snippet}
				</Form.Control>
				<Form.Description>Optional description for this question.</Form.Description>
				<Form.FieldErrors />
			</Form.Field>

			{#if question.type === 'single_choice' || question.type === 'multi_choice'}
				<!-- Question Options -->
				<Form.Field {form} name={`${path}.options`}>
					<Form.Control>
						<Form.Label>Options</Form.Label>
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				{#each question.options as _, optIndex}
					<Form.Field {form} name={`${path}.options[${optIndex}]`}>
						<Form.Control>
							{#snippet children({ props })}
								<div class="flex gap-x-2">
									<Input
										{...props}
										value={question.options[optIndex]}
										oninput={(e) => {
											question.options[optIndex] = e.currentTarget.value;
											triggerUpdate();
										}}
										placeholder={`Option ${optIndex + 1}`}
									/>
									{#if question.options?.length > 1}
										<Button
											variant="outline"
											size="icon"
											onclick={() => {
												question.options = question.options.filter((_, idx) => idx !== optIndex);
												triggerUpdate();
											}}
										>
											<Icon icon="mdi:minus" />
										</Button>
									{/if}
								</div>
							{/snippet}
						</Form.Control>
						<Form.FieldErrors />
					</Form.Field>
				{/each}
				<Button variant="outline" class="w-fit" onclick={addOption}>
					<IconedLabel icon="mdi:add" label="Add Option" />
				</Button>
			{:else if question.type === 'range'}
				<!-- Question Range -->
				<div class="flex gap-x-8">
					<Form.Field {form} name={`${path}.min`} class="flex-1">
						<Form.Control>
							{#snippet children({ props })}
								<div class="flex gap-x-4">
									<Form.Label>Min</Form.Label>
									<Input
										{...props}
										type="number"
										value={question.min ?? ''}
										oninput={(e) => {
											const val = e.currentTarget.value;
											question.min = val === '' ? undefined : Number(val);
											triggerUpdate();
										}}
									/>
								</div>
							{/snippet}
						</Form.Control>
						<Form.FieldErrors />
					</Form.Field>

					<Form.Field {form} name={`${path}.max`} class="flex-1">
						<Form.Control>
							{#snippet children({ props })}
								<div class="flex gap-x-4">
									<Form.Label>Max</Form.Label>
									<Input
										{...props}
										type="number"
										value={question.max ?? ''}
										oninput={(e) => {
											const val = e.currentTarget.value;
											question.max = val === '' ? undefined : Number(val);
											triggerUpdate();
										}}
									/>
								</div>
							{/snippet}
						</Form.Control>
						<Form.FieldErrors />
					</Form.Field>
				</div>
			{:else if question.type === 'simple_list'}
				<!-- Question List -->
				<Form.Field {form} name={`${path}.itemTemplate`}>
					<Form.Control>
						{#snippet children({ props })}
							<Form.Label>Input Type</Form.Label>
							<Select.Root
								{...props}
								type="single"
								value={question.itemType}
								onValueChange={(v) => {
									question.itemType = v as QuestionType;
									triggerUpdate();
								}}
							>
								<Select.Trigger>{questionTypesLabel[question.itemType]}</Select.Trigger>
								<Select.Content>
									{#each singleInputQuestionType as qType}
										<Select.Item value={qType}>
											{questionTypesLabel[qType]}
										</Select.Item>
									{/each}
								</Select.Content>
							</Select.Root>
						{/snippet}
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>
			{:else if question.type === 'compounded' || question.type === 'compounded_list'}
				<Form.Field {form} name={`${path}.subQuestions`}>
					<Form.Control>
						<Form.Label>Compounded Item</Form.Label>
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				{#if question.subQuestions}
					<div class="ml-2 flex flex-col gap-y-4 border-l-4 pl-4">
						{#each question.subQuestions as _, subIdx}
							<ApplicationFormCreateNode
								{form}
								bind:question={question.subQuestions[subIdx]}
								questionIndex={subIdx}
								path={`${path}.subQuestions[${subIdx}]`}
								context="compounded"
								onUpdate={triggerUpdate}
								onRemove={question.subQuestions.length > 2
									? () => removeSubQuestion(subIdx)
									: undefined}
							/>
						{/each}

						<Button variant="outline" class="w-fit" onclick={addSubQuestion}>
							<IconedLabel icon="mdi:add" label="Add Field" />
						</Button>
					</div>
				{/if}
			{/if}
		</Card.Content>
	</Card.Root>
</div>
