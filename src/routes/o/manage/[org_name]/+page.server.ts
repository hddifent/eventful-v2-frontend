import { mapErrorCode } from '$lib/utils/codemapper';
import type { PageServerLoad } from './$types';

import * as m from '$lib/paraglide/messages.js';
import { error } from '@sveltejs/kit';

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

	return data;
};
