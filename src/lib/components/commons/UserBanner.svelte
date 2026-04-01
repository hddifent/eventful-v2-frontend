<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const userBannerVariants = tv({
		slots: {
			profileAvatarSize: '',
			profileAvatarShape: '',
			top: '',
			bottom: ''
		},
		variants: {
			size: {
				banner: { profileAvatarSize: 'banner', top: 'text-5xl font-black', bottom: 'text-2xl' },
				itemized: { profileAvatarSize: 'itemized', top: 'text-2xl font-bold', bottom: 'text-base' }
			},
			type: {
				user: { profileAvatarShape: 'circle' },
				item: { profileAvatarShape: 'square' }
			}
		},
		defaultVariants: {
			size: 'banner',
			type: 'user'
		}
	});

	export type UserBannerSize = VariantProps<typeof userBannerVariants>['size'];
	export type UserBannerType = VariantProps<typeof userBannerVariants>['type'];
</script>

<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import ProfileAvatar from './ProfileAvatar.svelte';

	let {
		top,
		bottom,
		imgSrc,
		alt,
		href,
		size = 'banner',
		type = 'user',
		showAvatar = true
	} = $props<{
		top: string;
		bottom?: string;
		imgSrc?: string;
		alt?: string;
		href?: string;
		size?: UserBannerSize;
		type?: UserBannerType;
		showAvatar?: boolean;
	}>();

	const slots = $derived(userBannerVariants({ size, type }));
</script>

<!-- TODO: Clean this mess up! -->
{#snippet card()}
	<Card.Root class="flex h-full flex-col gap-y-4 {size === 'itemized' ? 'py-4' : ''}">
		<Card.Content class={size === 'itemized' ? 'px-4' : ''}>
			<div class="flex items-center gap-x-4">
				{#if showAvatar}
					<ProfileAvatar
						size={slots.profileAvatarSize()}
						shape={slots.profileAvatarShape()}
						fallbackIcon={type === 'user' ? 'mdi:account' : 'mdi:image-off-outline'}
						{imgSrc}
						{alt}
					/>
				{/if}

				<div class="flex flex-col {size === 'itemized' ? '' : 'gap-y-2'}">
					<div class={slots.top()}>{top}</div>
					{#if bottom}
						<div class={slots.bottom()}>
							{type === 'user' ? '@' : ''}{bottom}
						</div>
					{/if}
				</div>
			</div>
		</Card.Content>
	</Card.Root>
{/snippet}

{#if href}
	<a {href}>
		{@render card()}
	</a>
{:else}
	{@render card()}
{/if}
