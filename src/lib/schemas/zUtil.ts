import z from 'zod';

import * as m from '$lib/paraglide/messages.js';

export const zUsernameLikeField = (fieldName: string = m.page_login_label_username()) =>
	z
		.string()
		.min(3, { message: m.form_zod_min({ name: fieldName, num: 3 }) })
		.max(32, { message: m.form_zod_max({ name: fieldName, num: 32 }) })
		.regex(/^[a-zA-Z]/, { message: m.form_zod_uname_start({ name: fieldName }) })
		.regex(/^(?!.*[_.]{2})/, {
			message: m.form_zod_uname_consec({ name: fieldName })
		})
		.regex(/^[a-zA-Z0-9_.]+$/, {
			message: m.form_zod_uname_invalid_char({ name: fieldName })
		});

export const zDisplayNameLikeField = (fieldName: string = m.page_register_label_display_name()) =>
	z
		.string()
		.trim()
		.min(1, { message: m.form_zod_not_empty({ name: fieldName }) })
		.max(100, { message: m.form_zod_max({ name: fieldName, num: 100 }) })
		.regex(/^[\p{L}\p{M}\p{N}\s\-_.(\)\[\]]+$/u, {
			message: m.form_zod_invalid_char({ name: fieldName })
		});

export const zPasswordLikeField = (fieldName: string = m.page_login_label_password()) =>
	z
		.string()
		.min(8, { message: m.form_zod_min({ name: fieldName, num: 8 }) })
		.max(64, { message: m.form_zod_max({ name: fieldName, num: 64 }) });
