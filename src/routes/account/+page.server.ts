import { mapErrorCode } from '$lib/utils/codemapper';
import type { PageServerLoad } from './$types';

import * as m from '$lib/paraglide/messages.js';
import { error, fail, type Actions } from '@sveltejs/kit';
import { orgActionSchema } from '$lib/schemas/orgActionSchema';
import { superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';

interface APIOrgResponse {
	org_unique_name: string;
	org_display_name: string;
	pfp_url: string;
}

interface APIResponse {
	username: string;
	user_display_name: string;
	pfp_url?: string;
	user_orgs_joined: APIOrgResponse[];
	user_orgs_invited: APIOrgResponse[];
}

export const load: PageServerLoad = async (event) => {
	const res = await event.fetch(`/api/users/profilefull`, {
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
		data,
		form: await superValidate(zod4(orgActionSchema()))
	};
};

export const actions: Actions = {
	acceptInvite: async (event) => {
		const form = await superValidate(event, zod4(orgActionSchema()));

		if (!form.valid) {
			return fail(400, { form });
		}

		const res = await event.fetch(`/api/orgs/${form.data.orgUniqueName}/accept`, {
			method: 'PATCH',
			headers: {
				'Content-Type': 'application/json'
			}
		});

		if (!res.ok) {
			const errorData = await res.json().catch(() => ({}));
			const errorCode = errorData.detail?.code || null;
			const errorMessage =
				res.status === 422
					? m.form_422_error()
					: mapErrorCode(errorCode) || errorData.detail || res.statusText || m.form_500_error();

			return fail(res.status, errorMessage);
		}
	},

	rejectInvite: async (event) => {
		const form = await superValidate(event, zod4(orgActionSchema()));

		if (!form.valid) {
			return fail(400, { form });
		}

		const res = await event.fetch(`/api/orgs/${form.data.orgUniqueName}/reject`, {
			method: 'DELETE',
			headers: {
				'Content-Type': 'application/json'
			}
		});

		if (!res.ok) {
			const errorData = await res.json().catch(() => ({}));
			const errorCode = errorData.detail?.code || null;
			const errorMessage =
				res.status === 422
					? m.form_422_error()
					: mapErrorCode(errorCode) || errorData.detail || res.statusText || m.form_500_error();

			return fail(res.status, errorMessage);
		}
	}
};
