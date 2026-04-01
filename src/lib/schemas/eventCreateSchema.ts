import { z } from 'zod';

import * as m from '$lib/paraglide/messages.js';
import { zDisplayNameLikeField, zUsernameLikeField } from './zUtil';

export const eventCreateSchema = () =>
	z
		.object({
			orgUniqueName: zUsernameLikeField(),

			eventName: zDisplayNameLikeField('Event Name'),
			eventDesc: z.string().optional(),
			eventLoc: z
				.string()
				.min(1, 'Location must not be empty.')
				.max(256, 'Location must not exceed 256 chracters.'),
			eventApplicationForm: z.string(),
			applicationPeriodStart: z.coerce.date('Invalid date.'),
			applicationPeriodEnd: z.coerce.date('Invalid date.'),
			eventDaysStart: z.coerce.date('Invalid date.'),
			eventDaysEnd: z.coerce.date('Invalid date.'),
			eventTimeZone: z.string().min(1, 'Timezone is required.')
		})
		.superRefine((data, ctx) => {
			if (data.applicationPeriodStart >= data.applicationPeriodEnd) {
				ctx.addIssue({
					code: 'custom',
					message: 'Application End Date must be after the Start Date.',
					path: ['applicationPeriodEnd']
				});
			}

			if (data.eventDaysStart >= data.eventDaysEnd) {
				ctx.addIssue({
					code: 'custom',
					message: 'Event End Date must be after the Start Date.',
					path: ['eventDaysEnd']
				});
			}
		});

export type EventCreateSchema = ReturnType<typeof eventCreateSchema>;
