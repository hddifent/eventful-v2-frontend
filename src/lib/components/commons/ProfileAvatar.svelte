<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const profileAvatarVariants = tv({
		slots: {
			root: '',
			icon: 'shrink-0'
		},
		variants: {
			size: {
				nav: { root: 'size-10', icon: 'size-6' },
				banner: { root: 'size-24', icon: 'size-16' }
			}
		},
		defaultVariants: {
			size: 'nav'
		}
	});

	export type ProfileAvatarSize = VariantProps<typeof profileAvatarVariants>['size'];
</script>

<script lang="ts">
	import * as Avatar from '$lib/components/ui/avatar';
	import Icon from '@iconify/svelte';

	let {
		alt,
		imgSrc: src,
		size = 'nav',
		class: className
	} = $props<{
		alt?: string;
		imgSrc?: string;
		size?: ProfileAvatarSize;
		class?: string;
	}>();

	const slots = $derived(profileAvatarVariants({ size }));
</script>

<Avatar.Root class={slots.root({ class: className })}>
	<Avatar.Image {src} {alt} class="object-cover" />
	<Avatar.Fallback class="bg-secondary text-secondary-foreground">
		<Icon icon="mdi:account" class={slots.icon()} />
	</Avatar.Fallback>
</Avatar.Root>
