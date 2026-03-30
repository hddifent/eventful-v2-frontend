// file initialized by the Paraglide-SvelteKit CLI - Feel free to edit it
import { sequence } from '@sveltejs/kit/hooks';
import { i18n } from '$lib/i18n';
import { redirect, type Handle } from '@sveltejs/kit';
import { BACKEND_API_URL } from '$env/static/private';
import { languageTag } from '$lib/paraglide/runtime';

const handlepath: Handle = async ({ event, resolve }) => {
	// Catch API fetch
	if (event.url.pathname.startsWith('/api')) {
		const targetUrl = `${BACKEND_API_URL}${event.url.pathname}${event.url.search}`;

		const response = await fetch(targetUrl, {
			method: event.request.method,
			headers: event.request.headers,
			body: event.request.body,
			// @ts-expect-error - Node.js requires duplex for streaming bodies
			duplex: 'half'
		});

		return response;
	}

	event.locals.user = null;
	const sessionToken = event.cookies.get('session_token');

	if (sessionToken) {
		try {
			const verifyRes = await fetch(`${BACKEND_API_URL}/api/users/profile`, {
				method: 'GET',
				headers: {
					Cookie: `session_token=${sessionToken}`
				}
			});

			if (verifyRes.ok) {
				const userData = await verifyRes.json();
				event.locals.user = {
					username: userData.username,
					displayName: userData.user_display_name,
					pfpUrl: userData.pfp_url
				};
			} else {
				event.cookies.delete('session_token', { path: '/' });
			}
		} catch (e) {
			console.error('Failed to validate session in hooks:', e);
		}
	}

	const protectedRoutes: RegExp[] = [
		/^\/account/,
		/^\/orgs\/create/,
		/^\/orgs\/manage/,
		/^\/events\/[^/]+\/booth\/[^/]+\/manage/
	];

	const baseUrlPath = i18n.route(event.url.pathname);
	const accessingProtected = protectedRoutes.some((regex) => regex.test(baseUrlPath));

	if (accessingProtected && !event.locals.user) {
		throw redirect(303, i18n.resolveRoute('/login', languageTag()));
	}

	const response = await resolve(event);

	if (accessingProtected) {
		response.headers.set('Cache-Control', 'no-cache, no-store');
		response.headers.set('Pragma', 'no-store');
		response.headers.set('Expires', '0');
	}

	return response;
};

// add your own hooks as part of the sequence here
export const handle = sequence(i18n.handle(), handlepath);
