import { message, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';

import * as m from '$lib/paraglide/messages.js';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { applicationFormCreateSchema } from '$lib/schemas/applicationFormCreateSchema';
import { mapErrorCode } from '$lib/utils/codemapper';

export const load: PageServerLoad = async () => {
	return {
		form: await superValidate(zod4(applicationFormCreateSchema()))
	};
};

export const actions: Actions = {
	default: async (event) => {
		const form = await superValidate(event, zod4(applicationFormCreateSchema()));

		if (!form.valid) {
			return fail(400, { form });
		}

		const payload = {
			orgUniqueName: form.data.orgUniqueName,
			template: {
				templateName: form.data.templateName,
				questions: form.data.questions
			}
		};

		const res = await event.fetch('/api/orgs/forms/new', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(payload)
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

		throw redirect(303, `/o/manage/${event.params.org_name}`);
	}
};
