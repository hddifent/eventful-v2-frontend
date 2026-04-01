import { mapErrorCode } from '$lib/utils/codemapper';
import type { PageServerLoad } from './$types';

import * as m from '$lib/paraglide/messages.js';
import { error } from '@sveltejs/kit';
import { superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { orgInviteMemberSchema } from '$lib/schemas/orgInviteMemberSchema';
import { fail } from '@sveltejs/kit';
import type { Actions } from '@sveltejs/kit';
import { message } from 'sveltekit-superforms';

interface APIUserResponse {
	username: string;
	user_display_name: string;
	pfp_url: string;
}

interface APIResponse {
	org_unique_name: string;
	org_display_name: string;
	pfp_url?: string;
	org_members_joined: APIUserResponse[];
	org_members_invited: APIUserResponse[];
	org_forms: {
		form_reference_name: string;
		form_display_name: string;
	}[];
	org_events: {
		event_name: string;
		event_safe_name: string;
		event_status_show: string;
	}[];
}

export const load: PageServerLoad = async (event) => {
	const res = await event.fetch(`/api/orgs/${event.params.org_name}/private`, {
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
	console.log(data);

	return {
		data,
		form: await superValidate(zod4(orgInviteMemberSchema()))
	};
};

export const actions: Actions = {
	inviteMember: async (event) => {
		const form = await superValidate(event, zod4(orgInviteMemberSchema()));

		if (!form.valid) {
			return fail(400, { form });
		}

		const res = await event.fetch('/api/orgs/invite', {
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

		form.data.username = '';
	}
};
