'use server';
/**
 * @fileOverview An AI agent that analyzes lead inquiries and suggests an initial qualification status and summary.
 *
 * - leadQualificationSuggestion - A function that handles the lead qualification suggestion process.
 * - LeadQualificationSuggestionInput - The input type for the leadQualificationSuggestion function.
 * - LeadQualificationSuggestionOutput - The return type for the leadQualificationSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LeadQualificationSuggestionInputSchema = z.object({
  name: z.string().optional().describe('The name of the lead.'),
  email: z.string().optional().describe('The email of the lead.'),
  phone: z.string().optional().describe('The phone number of the lead.'),
  message: z.string().describe('The inquiry message from the lead.'),
  source: z.string().optional().describe('The source from which the lead originated (e.g., website, referral).'),
});
export type LeadQualificationSuggestionInput = z.infer<typeof LeadQualificationSuggestionInputSchema>;

const LeadQualificationSuggestionOutputSchema = z.object({
  qualificationStatus: z.enum(['new', 'contacted', 'qualified', 'won', 'lost']).describe('Suggested initial qualification status for the lead.'),
  summary: z.string().describe('A brief summary of the lead inquiry and the reasoning for the suggested status.'),
});
export type LeadQualificationSuggestionOutput = z.infer<typeof LeadQualificationSuggestionOutputSchema>;

export async function leadQualificationSuggestion(input: LeadQualificationSuggestionInput): Promise<LeadQualificationSuggestionOutput> {
  return leadQualificationSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'leadQualificationSuggestionPrompt',
  input: {schema: LeadQualificationSuggestionInputSchema},
  output: {schema: LeadQualificationSuggestionOutputSchema},
  prompt: `You are an AI assistant specialized in qualifying sales leads for a reform and construction company called ReformTrack.
Your task is to analyze an incoming lead inquiry and suggest an initial qualification status and a brief summary.

Based on the provided information, assign one of the following statuses:
- 'new': The lead has just been received and no action has been taken.
- 'contacted': ReformTrack has attempted to contact the lead.
- 'qualified': The lead meets the basic criteria and shows genuine interest.
- 'won': The lead has converted into a paying customer or active project.
- 'lost': The lead is no longer pursuing the project or is not a good fit.

Consider the details provided in the lead message and other available information to make your assessment.
If the message indicates a clear request for a quote, a specific project, or strong intent, it might be 'qualified'.
If it's a general inquiry without much detail, it might remain 'new'.

Lead Details:
{{#if name}}Name: {{{name}}}{{/if}}
{{#if email}}Email: {{{email}}}{{/if}}
{{#if phone}}Phone: {{{phone}}}{{/if}}
{{#if source}}Source: {{{source}}}{{/if}}
Message: {{{message}}}

Provide the most appropriate qualification status and a concise summary explaining your reasoning.`,
});

const leadQualificationSuggestionFlow = ai.defineFlow(
  {
    name: 'leadQualificationSuggestionFlow',
    inputSchema: LeadQualificationSuggestionInputSchema,
    outputSchema: LeadQualificationSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
