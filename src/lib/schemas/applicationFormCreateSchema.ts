import { z } from 'zod';
import { zDisplayNameLikeField, zUsernameLikeField } from './zUtil';

export const questionTypes = [
	'short_text',
	'long_text',
	'numeric',
	'date',
	'range',
	'single_choice',
	'multi_choice',
	'simple_list',
	'compounded',
	'compounded_list'
] as const;

export type QuestionType = (typeof questionTypes)[number];

export const questionTypesLabel: Record<QuestionType, string> = {
	short_text: 'Short Answer',
	long_text: 'Long Answer',
	numeric: 'Numeric',
	date: 'Date',
	range: 'Range',
	single_choice: 'Single Choice',
	multi_choice: 'Multiple Choices',
	simple_list: 'Simple List',
	compounded: 'Compounded Question',
	compounded_list: 'Compounded List'
};

export const singleInputQuestionType = ['short_text', 'long_text', 'numeric', 'date'] as const;
export const rangeInputQuestionType = ['range'] as const;
export const optionsInputQuestionType = ['single_choice', 'multi_choice'] as const;
export const compoundedInputQuestionType = ['compounded', 'compounded_list'] as const;

export const applicationFormCreateSchema = () => {
	const baseQuestionSchema = z.object({
		id: zUsernameLikeField('Question ID'),
		label: z.string().min(1, 'Question Label cannot be empty.'),
		required: z.boolean().default(true),
		description: z.string().optional()
	});

	const singleInputQuestionSchema = baseQuestionSchema.extend({
		type: z.enum(singleInputQuestionType)
	});

	const rangeInputQuestionSchema = baseQuestionSchema
		.extend({
			type: z.enum(rangeInputQuestionType),
			min: z.number().default(0),
			max: z.number().default(1)
		})
		.superRefine((data, ctx) => {
			if (data.max <= data.min) {
				ctx.addIssue({
					code: 'custom',
					message: 'Max value must be higher than min value.',
					path: ['max']
				});
			}
		});

	const optionsInputQuestionSchema = baseQuestionSchema
		.extend({
			type: z.enum(optionsInputQuestionType),
			options: z.array(z.string().min(1, 'Option cannot be empty.')).default([])
		})
		.superRefine((data, ctx) => {
			if (data.options.length < 1) {
				ctx.addIssue({
					code: 'custom',
					message: 'Choice questions require at least one options.',
					path: ['options']
				});
			}
		});

	const simpleListQuestionSchema = baseQuestionSchema.extend({
		type: z.literal('simple_list'),
		itemType: z.enum(singleInputQuestionType)
	});

	const compoundedQuestionSchema = baseQuestionSchema.extend({
		type: z.enum(compoundedInputQuestionType),
		subQuestions: z
			.array(
				z.union([singleInputQuestionSchema, rangeInputQuestionSchema, optionsInputQuestionSchema])
			)
			.min(2, 'Compound requires at least two sub-questions.')
	});

	const formQuestionSchema = z.union([
		singleInputQuestionSchema,
		rangeInputQuestionSchema,
		optionsInputQuestionSchema,
		compoundedQuestionSchema,
		simpleListQuestionSchema
	]);

	return z.object({
		orgUniqueName: zUsernameLikeField(),
		templateName: zDisplayNameLikeField('Template Name'),
		questions: z.array(formQuestionSchema).min(1, 'You must add at least one question.')
	});
};

export interface FormQuestion {
	id: string;
	type: QuestionType;
	label: string;
	required: boolean;
	description?: string;

	// Conditional fields
	options?: string[];
	min?: number;
	max?: number;
	itemType?: QuestionType;
	subQuestions?: FormQuestion[];
}

export type ApplicationFormCreateSchema = ReturnType<typeof applicationFormCreateSchema>;
