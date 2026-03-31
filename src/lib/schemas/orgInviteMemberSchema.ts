import { z } from 'zod';

import * as m from '$lib/paraglide/messages.js';
import { zUsernameLikeField } from './zUtil';

export const orgInviteMemberSchema = () =>
	z.object({
		orgUniqueName: zUsernameLikeField('Group Unique Name'),
		username: zUsernameLikeField()
	});

export type OrgInviteMemberSchema = ReturnType<typeof orgInviteMemberSchema>;
