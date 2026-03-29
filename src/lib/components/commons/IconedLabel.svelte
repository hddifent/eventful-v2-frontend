<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const iconLabelVariants = tv({
		slots: {
			base: 'inline-flex items-center justify-center',
			icon: 'shrink-0',
			label: ''
		},
		variants: {
			orientation: {
				horizontal: { base: 'flex-row gap-2' },
				vertical: { base: 'flex-col text-center' }
			},
			iconSize: {
				sm: { icon: 'text-sm' },
				default: { icon: 'text-base' },
				lg: { icon: 'text-lg' },
				xl: { icon: 'text-xl' },
				'2xl': { icon: 'text-2xl' },
				'3xl': { icon: 'text-3xl' },
				'4xl': { icon: 'text-4xl' }
			},
			labelSize: {
				sm: { label: 'text-sm' },
				default: { label: 'text-base' },
				lg: { label: 'text-lg' },
				xl: { label: 'text-xl' },
				'2xl': { label: 'text-2xl' }
			}
		},
		defaultVariants: {
			orientation: 'horizontal',
			iconSize: 'default',
			labelSize: 'default'
		}
	});

	export type IconLabelOrientation = VariantProps<typeof iconLabelVariants>['orientation'];
	export type IconLabelIconSize = VariantProps<typeof iconLabelVariants>['iconSize'];
	export type IconLabelTextSize = VariantProps<typeof iconLabelVariants>['labelSize'];
</script>

<script lang="ts">
	import Icon from '@iconify/svelte';

	let {
		icon,
		label,
		orientation = 'horizontal',
		iconSize = 'default',
		labelSize = 'default',
		class: className
	} = $props<{
		icon: string;
		label: string;
		orientation?: IconLabelOrientation;
		iconSize?: IconLabelIconSize;
		labelSize?: IconLabelTextSize;
		class?: string;
	}>();

	const slots = $derived(iconLabelVariants({ orientation, iconSize, labelSize }));
</script>

<div class={slots.base({ class: className })}>
	<Icon {icon} class={slots.icon()} />
	<span class={slots.label()}>{label}</span>
</div>
