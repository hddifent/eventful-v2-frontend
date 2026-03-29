import { message, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { fail, redirect, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { loginSchema } from '$lib/schemas/loginSchema';
import { dev } from '$app/environment';

import * as m from '$lib/paraglide/messages.js';
import { mapErrorCode } from '$lib/utils/codemapper';

export const load: PageServerLoad = async () => {
	return {
		form: await superValidate(zod4(loginSchema()))
	};
};

export const actions: Actions = {
	default: async (event) => {
		const form = await superValidate(event, zod4(loginSchema()));

		if (!form.valid) {
			return fail(400, { form });
		}

		const res = await event.fetch('/api/users/login', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(form.data)
		});

		if (!res.ok) {
			const errorData = await res.json().catch(() => ({}));
			const errorCode = errorData.detail?.code || null;
			const errorMessage =
				res.status === 422
					? m.form_422_error()
					: mapErrorCode(errorCode) || errorData.detail || res.statusText || m.form_500_error();

			form.data.password = '';
			return message(form, errorMessage, {
				// @ts-ignore
				status: res.status >= 400 && res.status <= 599 ? res.status : 400
			});
		}

		const data = await res.json();
		event.cookies.set('session_token', data.access_token, {
			path: '/',
			httpOnly: true,
			secure: !dev,
			sameSite: 'lax',
			maxAge: 60 * 60 * 24 * 7 // 1 week
		});

		throw redirect(303, '/');
	}
};
