import { z } from 'zod';

import * as m from '$lib/paraglide/messages.js';
import { zDisplayNameLikeField, zUsernameLikeField } from './zUtil';

export const orgCreateSchema = () =>
	z.object({
		uniqueName: zUsernameLikeField('Group Unique Name'),
		displayName: zDisplayNameLikeField('Group Display Name')
	});

export type OrgCreateSchema = ReturnType<typeof orgCreateSchema>;
