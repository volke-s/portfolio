'use server';

/**
 * @fileOverview Generates a summary of key skills from uploaded PDFs using AI.
 *
 * - generateSkillsSummary - A function that generates the skills summary.
 * - SkillsSummaryInput - The input type for the generateSkillsSummary function.
 * - SkillsSummaryOutput - The return type for the generateSkillsSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillsSummaryInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      'The resume PDF document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
});
export type SkillsSummaryInput = z.infer<typeof SkillsSummaryInputSchema>;

const SkillsSummaryOutputSchema = z.object({
  skillsSummary: z
    .string()
    .describe('A summary of the key skills extracted from the PDF document.'),
});
export type SkillsSummaryOutput = z.infer<typeof SkillsSummaryOutputSchema>;

export async function generateSkillsSummary(
  input: SkillsSummaryInput
): Promise<SkillsSummaryOutput> {
  return skillsSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillsSummaryPrompt',
  input: {schema: SkillsSummaryInputSchema},
  output: {schema: SkillsSummaryOutputSchema},
  prompt: `You are an expert resume analyzer. Generate a summary of the key skills of the user.

  Consider their experiences and skills when generating the summary.

  Use the following resume as the primary source of information about the user.

  Resume: {{media url=pdfDataUri}}`,
});

const skillsSummaryFlow = ai.defineFlow(
  {
    name: 'skillsSummaryFlow',
    inputSchema: SkillsSummaryInputSchema,
    outputSchema: SkillsSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
