<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import AspectRatio from '$lib/components/ui/aspect-ratio/aspect-ratio.svelte';
	import IconedLabel from './IconedLabel.svelte';

	let { title, subtitle, description, imgSrc } = $props<{
		title: string;
		subtitle: string;
		description: string;
		imgSrc?: string;
	}>();
</script>

<Card.Root class="flex h-full flex-col gap-y-4 py-4">
	<Card.Header class="px-4">
		<Card.Title class="truncate text-xl font-bold">{title}</Card.Title>
		<Card.Description class="line-clamp-2 text-primary">{subtitle}</Card.Description>
	</Card.Header>

	<Card.Content class="px-0">
		<div class="h-40 shrink-0 bg-muted">
			{#if imgSrc}
				<img src={imgSrc} alt={title} class="h-full w-full object-cover" />
			{:else}
				<div class="flex h-full items-center justify-center">
					<IconedLabel
						icon="mdi:image-off-outline"
						label="NO IMAGE"
						iconSize="4xl"
						orientation="vertical"
						class="text-muted-foreground"
					/>
				</div>
			{/if}
		</div>
	</Card.Content>

	<Card.Footer class="line-clamp-3 px-4">{description}</Card.Footer>
</Card.Root>
