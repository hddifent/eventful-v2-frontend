<script lang="ts">
	import Icon from '@iconify/svelte';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';

	import * as m from '$lib/paraglide/messages.js';

	import { invalidateAll } from '$app/navigation';
	import { page } from '$app/state';
	import { i18n } from '$lib/i18n';
	import IconedLabel from './IconedLabel.svelte';
	import { languageTag } from '$lib/paraglide/runtime';
	import ProfileAvatar from './ProfileAvatar.svelte';

	let { user, minimalInfoMode = false } = $props<{
		user: App.Locals['user'];
		minimalInfoMode?: boolean;
	}>();

	let searchQuery = $state('');

	interface MenuItem {
		icon?: string;
		label: string;
		href?: string;
		onclick?: () => void;

		logout?: boolean;
	}
</script>

{#snippet langItem(lang: 'en' | 'th', label: string)}
	<DropdownMenu.Item>
		{#snippet child({ props })}
			<a
				href={i18n.route(page.url.pathname)}
				hreflang={lang}
				data-sveltekit-reload={languageTag() !== lang}
				class="w-full"
				{...props}
			>
				<div class="w-full text-start">{label}</div>
			</a>
		{/snippet}
	</DropdownMenu.Item>
{/snippet}

{#snippet menuItem(data: MenuItem)}
	{#snippet label()}
		{#if data.icon}
			<IconedLabel icon={data.icon} label={data.label} iconSize="lg" labelSize="sm" />
		{:else}
			{data.label}
		{/if}
	{/snippet}
	<DropdownMenu.Item class={data.logout ? 'focus:bg-destructive/10' : ''}>
		{#snippet child({ props })}
			{#if data.logout}
				<form action="/logout" method="POST" {...props}>
					<button type="submit" onclick={data.onclick} class="flex w-full items-center">
						{@render label()}
					</button>
				</form>
			{:else}
				<a href={data.href} onclick={data.onclick} {...props}>
					{@render label()}
				</a>
			{/if}
		{/snippet}
	</DropdownMenu.Item>
{/snippet}

<nav
	class="sticky top-0 z-50 flex h-16 items-center justify-between bg-primary text-primary-foreground shadow-md"
>
	<!-- LEFT SIDE -->
	<div class="flex h-full w-fit items-center pr-4 text-lg">
		<a
			href="/"
			class="flex h-full w-16 items-center justify-center transition-all hover:bg-accent/10"
		>
			<Icon icon="mdi:home" class="text-2xl" />
		</a>
		<a
			href="/events"
			class="flex h-full items-center justify-center px-4 transition-all hover:bg-accent/10"
		>
			{m.nav_events()}
		</a>
	</div>

	<!-- MIDDLE -->
	<div class="flex w-full items-center px-8 text-foreground">
		<Icon icon="mdi:magnify" class="text-2xl text-primary-foreground" />
		<Input
			type="text"
			placeholder={m.nav_search()}
			bind:value={searchQuery}
			class="ml-4 h-10 w-full border-none bg-background px-4 focus-visible:ring-4 focus-visible:ring-secondary/25"
		/>
	</div>

	<!-- RIGHT -->
	<div class="flex h-full w-fit shrink-0 items-center gap-x-2 px-4">
		<!-- Commons -->
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				{#snippet child({ props })}
					<Button variant="secondary" size="icon-lg" {...props}>
						<Icon icon="mdi:translate" />
					</Button>
				{/snippet}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content class="w-fit min-w-0" align="end">
				{@render langItem('en', 'English')}
				{@render langItem('th', 'ภาษาไทย')}
			</DropdownMenu.Content>
		</DropdownMenu.Root>

		<!-- Users -->
		{#if user}
			<!-- Logged IN -->
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet child({ props })}
						<Button
							size="icon-lg"
							class="p-0 ring-4 ring-transparent hover:ring-secondary/25"
							{...props}
						>
							<ProfileAvatar imgSrc={user.pfpUrl} alt={user.username} />
						</Button>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content class="w-fit min-w-0" align="end">
					{@render menuItem({
						icon: 'mdi:account',
						label: m.nav_account(),
						href: '/account'
					})}

					<DropdownMenu.Separator />

					{@render menuItem({
						icon: 'mdi:logout',
						label: m.nav_logout(),
						onclick: async () => {
							await invalidateAll();
						},
						logout: true
					})}
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		{:else}
			<!-- Logged OUT -->
			<Button variant="secondary" size="lg" href="/login">
				<IconedLabel icon="mdi:login" label={m.nav_login()} />
			</Button>
		{/if}
	</div>
</nav>
