<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const profileAvatarVariants = tv({
		slots: {
			root: '',
			fallback: 'bg-secondary text-secondary-foreground',
			icon: 'shrink-0'
		},
		variants: {
			size: {
				nav: { root: 'size-10', icon: 'size-6' },
				banner: { root: 'size-24', icon: 'size-16' },
				itemized: { root: 'size-16', icon: 'size-10' }
			},
			shape: {
				circle: {},
				square: { root: 'rounded-lg after:rounded-lg', fallback: 'rounded-lg' }
			}
		},
		defaultVariants: {
			size: 'nav',
			shape: 'circle'
		}
	});

	export type ProfileAvatarSize = VariantProps<typeof profileAvatarVariants>['size'];
	export type ProfileAvatarShape = VariantProps<typeof profileAvatarVariants>['shape'];
</script>

<script lang="ts">
	import * as Avatar from '$lib/components/ui/avatar';
	import Icon from '@iconify/svelte';

	let {
		alt,
		imgSrc: src,
		size = 'nav',
		shape = 'circle',
		fallbackIcon = 'mdi:account',
		class: className
	} = $props<{
		alt?: string;
		imgSrc?: string;
		size?: ProfileAvatarSize;
		shape?: ProfileAvatarShape;
		fallbackIcon?: string;
		class?: string;
	}>();

	const slots = $derived(profileAvatarVariants({ size, shape }));
</script>

<Avatar.Root class={slots.root({ class: className })}>
	<Avatar.Image {src} {alt} class="object-cover" />
	<Avatar.Fallback class={slots.fallback()}>
		<Icon icon={fallbackIcon} class={slots.icon()} />
	</Avatar.Fallback>
</Avatar.Root>
