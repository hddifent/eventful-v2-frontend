<script lang="ts">
	import * as Form from '$lib/components/ui/form';
	import * as Card from '$lib/components/ui/card';
	import * as Popover from '$lib/components/ui/popover';
	import * as Select from '$lib/components/ui/select';
	import { Button } from '$lib/components/ui/button';

	import * as m from '$lib/paraglide/messages.js';

	import { Input } from '$lib/components/ui/input';
	import { eventCreateSchema, type EventCreateSchema } from '$lib/schemas/eventCreateSchema';
	import { type SuperValidated, type Infer, superForm } from 'sveltekit-superforms';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import IconedLabel from '../IconedLabel.svelte';
	import { Textarea } from '$lib/components/ui/textarea';
	import { Calendar } from '$lib/components/ui/calendar';
	import type { DateValue } from '@internationalized/date';

	let {
		data,
		orgName,
		orgForms
	}: {
		data: { form: SuperValidated<Infer<EventCreateSchema>> };
		orgName: string;
		orgForms: {
			form_reference_name: string;
			form_display_name: string;
		}[];
	} = $props();

	const form = superForm(data.form, {
		validators: zod4Client(eventCreateSchema()),
		dataType: 'json'
	});

	const { form: formData, enhance, message, delayed } = form;

	$formData.orgUniqueName = orgName;
	$formData.eventTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

	let selectedApplicationStartDate = $state<DateValue | undefined>();
	let selectedApplicationStartTime = $state<string>('00:00');
	let selectedApplicationEndDate = $state<DateValue | undefined>();
	let selectedApplicationEndTime = $state<string>('00:00');

	let selectedEventStartDate = $state<DateValue | undefined>();
	let selectedEventEndDate = $state<DateValue | undefined>();
	let selectedEventStartTime = $state<string>('00:00');
	let selectedEventEndTime = $state<string>('00:00');

	$effect(() => {
		if (selectedApplicationStartDate) {
			const [hours, minutes] = selectedApplicationStartTime.split(':').map(Number);

			const combinedDate = new Date(
				selectedApplicationStartDate.year,
				selectedApplicationStartDate.month - 1,
				selectedApplicationStartDate.day,
				hours || 0,
				minutes || 0,
				0
			);

			$formData.applicationPeriodStart = combinedDate;
		}

		if (selectedApplicationEndDate) {
			const [hours, minutes] = selectedApplicationEndTime.split(':').map(Number);

			const combinedDate = new Date(
				selectedApplicationEndDate.year,
				selectedApplicationEndDate.month - 1,
				selectedApplicationEndDate.day,
				hours || 0,
				minutes || 0,
				0
			);

			$formData.applicationPeriodEnd = combinedDate;
		}

		if (selectedEventStartDate) {
			const [hours, minutes] = selectedEventStartTime.split(':').map(Number);

			const combinedDate = new Date(
				selectedEventStartDate.year,
				selectedEventStartDate.month - 1,
				selectedEventStartDate.day,
				hours || 0,
				minutes || 0,
				0
			);

			$formData.eventDaysStart = combinedDate;
		}

		if (selectedEventEndDate) {
			const [hours, minutes] = selectedEventEndTime.split(':').map(Number);

			const combinedDate = new Date(
				selectedEventEndDate.year,
				selectedEventEndDate.month - 1,
				selectedEventEndDate.day,
				hours || 0,
				minutes || 0,
				0
			);

			$formData.eventDaysEnd = combinedDate;
		}
	});
</script>

<form method="POST" use:enhance>
	<Form.Field {form} name="orgUniqueName">
		<Form.Control>
			{#snippet children({ props })}
				<Input {...props} value={$formData.orgUniqueName} type="hidden" />
			{/snippet}
		</Form.Control>
	</Form.Field>

	<Form.Field {form} name="eventTimeZone">
		<Form.Control>
			{#snippet children({ props })}
				<Input {...props} value={$formData.eventTimeZone} type="hidden" />
			{/snippet}
		</Form.Control>
	</Form.Field>

	<Card.Root>
		<Card.Content class="flex flex-col gap-y-2">
			<Form.Field {form} name="eventName">
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>Event Name</Form.Label>
						<Input {...props} bind:value={$formData.eventName} />
					{/snippet}
				</Form.Control>
				<Form.FieldErrors />
			</Form.Field>

			<Form.Field {form} name="eventDesc">
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>Description</Form.Label>
						<Textarea {...props} bind:value={$formData.eventDesc} rows={5} />
					{/snippet}
				</Form.Control>
				<Form.FieldErrors />
			</Form.Field>

			<Form.Field {form} name="eventLoc">
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>Location</Form.Label>
						<Input {...props} bind:value={$formData.eventLoc} />
					{/snippet}
				</Form.Control>
				<Form.FieldErrors />
			</Form.Field>

			<Form.Field {form} name="eventApplicationForm">
				<Form.Control>
					{#snippet children({ props })}
						<Form.Label>Application Form</Form.Label>
						<Select.Root {...props} type="single" bind:value={$formData.eventApplicationForm}>
							<Select.Trigger>
								{$formData.eventApplicationForm
									? orgForms.filter(
											(d) => d.form_reference_name === $formData.eventApplicationForm
										)[0].form_display_name
									: 'Select a form'}
							</Select.Trigger>
							<Select.Content>
								{#each orgForms as f}
									<Select.Item value={f.form_reference_name} label={f.form_display_name}>
										{f.form_display_name}
									</Select.Item>
								{/each}
							</Select.Content>
						</Select.Root>
					{/snippet}
				</Form.Control>
				<Form.FieldErrors />
			</Form.Field>

			<div>Application Period</div>
			<Form.Field {form} name="applicationPeriodStart" class="flex-1">
				<Form.Control>
					{#snippet children({ props })}
						<div class="flex gap-x-4">
							<Form.Label>Start</Form.Label>
							<Popover.Root>
								<Popover.Trigger>
									{#snippet child({ props: triggerProps })}
										<Button
											{...props}
											{...triggerProps}
											variant="outline"
											class="w-48 justify-between font-normal"
										>
											{selectedApplicationStartDate
												? selectedApplicationStartDate.toString()
												: 'Select date'}
										</Button>
									{/snippet}
								</Popover.Trigger>
								<Popover.Content class="w-auto overflow-hidden p-0" align="start">
									<Calendar
										type="single"
										bind:value={selectedApplicationStartDate}
										captionLayout="dropdown"
									/>
								</Popover.Content>
							</Popover.Root>
							<Input type="time" step={60} bind:value={selectedApplicationStartTime} />
						</div>
						<Form.FieldErrors />
					{/snippet}
				</Form.Control>
			</Form.Field>

			<Form.Field {form} name="applicationPeriodEnd" class="flex-1">
				<Form.Control>
					{#snippet children({ props })}
						<div class="flex gap-x-4">
							<Form.Label>End</Form.Label>
							<Popover.Root>
								<Popover.Trigger>
									{#snippet child({ props: triggerProps })}
										<Button
											{...props}
											{...triggerProps}
											variant="outline"
											class="w-48 justify-between font-normal"
										>
											{selectedApplicationEndDate
												? selectedApplicationEndDate.toString()
												: 'Select date'}
										</Button>
									{/snippet}
								</Popover.Trigger>
								<Popover.Content class="w-auto overflow-hidden p-0" align="start">
									<Calendar
										type="single"
										bind:value={selectedApplicationEndDate}
										captionLayout="dropdown"
									/>
								</Popover.Content>
							</Popover.Root>
							<Input type="time" step={60} bind:value={selectedApplicationEndTime} />
						</div>
						<Form.FieldErrors />
					{/snippet}
				</Form.Control>
			</Form.Field>

			<div>Event Period</div>
			<div class="flex gap-x-8">
				<Form.Field {form} name="eventDaysStart" class="flex-1">
					<Form.Control>
						{#snippet children({ props })}
							<Form.Label>Start Date</Form.Label>
							<Popover.Root>
								<Popover.Trigger>
									{#snippet child({ props: triggerProps })}
										<Button
											{...props}
											{...triggerProps}
											variant="outline"
											class="w-48 justify-between font-normal"
										>
											{selectedEventStartDate ? selectedEventStartDate.toString() : 'Select date'}
										</Button>
									{/snippet}
								</Popover.Trigger>
								<Popover.Content class="w-auto overflow-hidden p-0" align="start">
									<Calendar
										type="single"
										bind:value={selectedEventStartDate}
										captionLayout="dropdown"
									/>
								</Popover.Content>
							</Popover.Root>
							<Form.FieldErrors />
						{/snippet}
					</Form.Control>
				</Form.Field>

				<Form.Field {form} name="eventDaysEnd" class="flex-1">
					<Form.Control>
						{#snippet children({ props })}
							<Form.Label>End Date</Form.Label>
							<Popover.Root>
								<Popover.Trigger>
									{#snippet child({ props: triggerProps })}
										<Button
											{...props}
											{...triggerProps}
											variant="outline"
											class="w-48 justify-between font-normal"
										>
											{selectedEventEndDate ? selectedEventEndDate.toString() : 'Select date'}
										</Button>
									{/snippet}
								</Popover.Trigger>
								<Popover.Content class="w-auto overflow-hidden p-0" align="start">
									<Calendar
										type="single"
										bind:value={selectedEventEndDate}
										captionLayout="dropdown"
									/>
								</Popover.Content>
							</Popover.Root>
							<Form.FieldErrors />
						{/snippet}
					</Form.Control>
				</Form.Field>
			</div>

			<div>Event Time (Local)</div>
			<div class="flex gap-x-8">
				<Form.Field {form} name="eventDaysStart" class="flex-1">
					<Form.Control>
						{#snippet children({ props })}
							<Form.Label>From</Form.Label>
							<Input {...props} type="time" step={60} bind:value={selectedEventStartTime} />
						{/snippet}
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				<Form.Field {form} name="eventDaysEnd" class="flex-1">
					<Form.Control>
						{#snippet children({ props })}
							<Form.Label>To</Form.Label>
							<Input {...props} type="time" step={60} bind:value={selectedEventEndTime} />
						{/snippet}
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>
			</div>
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
					Create Event
				{/if}
			</Form.Button>
		</Card.Footer>
	</Card.Root>
</form>
