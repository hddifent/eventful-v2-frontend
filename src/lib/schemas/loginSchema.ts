import { z } from 'zod';

import * as m from '$lib/paraglide/messages.js';

export const loginSchema = () =>
	z.object({
		username: z.string().min(1, { message: m.form_please_fill() }),
		password: z.string().min(1, { message: m.form_please_fill() })
	});

export type LoginSchema = ReturnType<typeof loginSchema>;
