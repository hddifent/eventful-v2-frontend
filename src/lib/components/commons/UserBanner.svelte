<script lang="ts">
	import * as Avatar from '$lib/components/ui/avatar';
	import * as Card from '$lib/components/ui/card';
	import ProfileAvatar from './ProfileAvatar.svelte';

	let { top, bottom, imgSrc, alt } = $props<{
		top: string;
		bottom: string;
		imgSrc?: string;
		alt?: string;
	}>();
</script>

<Card.Root class="flex h-full flex-col gap-y-4">
	<Card.Content>
		<div class="flex items-center gap-x-4">
			<ProfileAvatar size="banner" {imgSrc} {alt} />
			<div class="flex flex-col gap-y-2">
				<div class="text-5xl font-black">{top}</div>
				<div class="text-2xl">@{bottom}</div>
			</div>
		</div>
	</Card.Content>
</Card.Root>
