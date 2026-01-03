'use server';

/**
 * @fileOverview This file generates descriptions of AI tools used in the incubation center.
 *
 * - generateAiToolDescriptions - Generates AI tool descriptions.
 * - GenerateAiToolDescriptionsInput - Input type for the generateAiToolDescriptions function.
 * - GenerateAiToolDescriptionsOutput - Output type for the generateAiToolDescriptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAiToolDescriptionsInputSchema = z.object({
  incubationProcessDescription: z
    .string()
    .describe('A description of the incubation process at the center.'),
});

export type GenerateAiToolDescriptionsInput = z.infer<
  typeof GenerateAiToolDescriptionsInputSchema
>;

const GenerateAiToolDescriptionsOutputSchema = z.object({
  aiToolDescriptions: z
    .string()
    .describe(
      'A list of descriptions of AI tools that support the incubation process, including how they are used and what benefits they provide.'
    ),
});

export type GenerateAiToolDescriptionsOutput = z.infer<
  typeof GenerateAiToolDescriptionsOutputSchema
>;

export async function generateAiToolDescriptions(
  input: GenerateAiToolDescriptionsInput
): Promise<GenerateAiToolDescriptionsOutput> {
  return generateAiToolDescriptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAiToolDescriptionsPrompt',
  input: {schema: GenerateAiToolDescriptionsInputSchema},
  output: {schema: GenerateAiToolDescriptionsOutputSchema},
  prompt: `You are an expert in explaining the practical applications of AI tools in an innovation and incubation center.

  Based on the description of the incubation process provided, generate descriptions of AI tools that would be helpful in each stage of the process.

  Incubation Process Description: {{{incubationProcessDescription}}}

  The AI tool descriptions should focus on how the tools support the students and faculty and what specific benefits they offer.
  Provide a detailed overview of how AI serves as a support tool during the incubation, clarifying which AI "tools" are most likely to be engaged with by students.
  The descriptions should be clear, professional, and easy to understand for prospective students and faculty members.
  Do not assume the user has any prior knowledge of AI or related technologies. Do not use technical jargon.
`,
});

const generateAiToolDescriptionsFlow = ai.defineFlow(
  {
    name: 'generateAiToolDescriptionsFlow',
    inputSchema: GenerateAiToolDescriptionsInputSchema,
    outputSchema: GenerateAiToolDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
