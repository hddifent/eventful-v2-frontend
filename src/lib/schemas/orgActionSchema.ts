import { z } from 'zod';

import * as m from '$lib/paraglide/messages.js';
import { zUsernameLikeField } from './zUtil';

export const orgActionSchema = () =>
	z.object({
		orgUniqueName: zUsernameLikeField()
	});

export type OrgActionSchema = ReturnType<typeof orgActionSchema>;
