import { z } from 'zod';

import * as m from '$lib/paraglide/messages.js';
import { zDisplayNameLikeField, zPasswordLikeField, zUsernameLikeField } from './zUtil';

export const registerSchema = () =>
	z
		.object({
			email: z.email({ message: m.form_zod_invalid_email() }),
			username: zUsernameLikeField(),
			displayName: zDisplayNameLikeField(),
			password: zPasswordLikeField(),
			confirmPassword: z.string()
		})
		.refine((data) => data.password === data.confirmPassword, {
			message: m.form_zod_password_mismatch(),
			path: ['confirmPassword']
		});

export type RegisterSchema = ReturnType<typeof registerSchema>;
