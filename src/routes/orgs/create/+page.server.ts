import { message, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { fail, redirect, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { orgCreateSchema } from '$lib/schemas/orgCreateSchema';

import * as m from '$lib/paraglide/messages.js';
import { mapErrorCode } from '$lib/utils/codemapper';

export const load: PageServerLoad = async () => {
	return {
		form: await superValidate(zod4(orgCreateSchema()))
	};
};

export const actions: Actions = {
	default: async (event) => {
		const form = await superValidate(event, zod4(orgCreateSchema()));

		if (!form.valid) {
			return fail(400, { form });
		}

		const res = await event.fetch('/api/orgs/new', {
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

			return message(form, errorMessage, {
				// @ts-ignore
				status: res.status >= 400 && res.status <= 599 ? res.status : 400
			});
		}

		const data = await res.json();

		throw redirect(303, `/orgs/manage/${data.org_unique_name}`);
	}
};
