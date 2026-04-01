import { message, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';

import * as m from '$lib/paraglide/messages.js';
import { error, fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { eventCreateSchema } from '$lib/schemas/eventCreateSchema';
import { mapErrorCode } from '$lib/utils/codemapper';

interface APIResponse {
	org_forms: {
		form_reference_name: string;
		form_display_name: string;
	}[];
}

export const load: PageServerLoad = async (event) => {
	const res = await event.fetch(`/api/orgs/${event.params.org_name}/private/forms`, {
		method: 'GET'
	});

	if (!res.ok) {
		const errorData = await res.json().catch(() => ({}));
		const errorCode = errorData.detail?.code || null;
		const errorMessage =
			mapErrorCode(errorCode) || errorData.detail || res.statusText || m.form_500_error();
		throw error(res.status, errorMessage);
	}

	const data = (await res.json()) as APIResponse;

	return {
		orgForms: data.org_forms,
		form: await superValidate(zod4(eventCreateSchema()))
	};
};

export const actions: Actions = {
	default: async (event) => {
		const form = await superValidate(event, zod4(eventCreateSchema()));

		if (!form.valid) {
			return fail(400, { form });
		}

		console.log(JSON.stringify(form.data));

		// const res = await event.fetch('/api/orgs/forms/new', {
		// 	method: 'POST',
		// 	headers: {
		// 		'Content-Type': 'application/json'
		// 	},
		// 	body: JSON.stringify(payload)
		// });

		// if (!res.ok) {
		// 	const errorData = await res.json().catch(() => ({}));
		// 	const errorCode = errorData.detail?.code || null;
		// 	const errorMessage =
		// 		res.status === 422
		// 			? m.form_422_error()
		// 			: mapErrorCode(errorCode) || errorData.detail || res.statusText || m.form_500_error();

		// 	return message(form, errorMessage, {
		// 		// @ts-ignore
		// 		status: res.status >= 400 && res.status <= 599 ? res.status : 400
		// 	});
		// }

		// throw redirect(303, `/o/manage/${event.params.org_name}`);
	}
};
