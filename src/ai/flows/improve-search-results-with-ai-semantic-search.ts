'use server';

/**
 * @fileOverview Implements a Genkit flow for semantic property search using natural language.
 *
 * - improveSearchResultsWithAISemanticSearch - A function that enhances property search results using AI semantic understanding.
 * - ImproveSearchResultsWithAISemanticSearchInput - The input type for the improveSearchResultsWithAISemanticSearch function.
 * - ImproveSearchResultsWithAISemanticSearchOutput - The return type for the improveSearchResultsWithAISemanticSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveSearchResultsWithAISemanticSearchInputSchema = z.object({
  query: z.string().describe('The natural language search query.'),
  propertyFeatures: z.string().describe('List of property features extracted from property listings'),
});

export type ImproveSearchResultsWithAISemanticSearchInput = z.infer<
  typeof ImproveSearchResultsWithAISemanticSearchInputSchema
>;

const ImproveSearchResultsWithAISemanticSearchOutputSchema = z.object({
  enhancedResults: z
    .string()
    .describe(
      'Enhanced property features incorporating semantic understanding of the search query.'
    ),
});

export type ImproveSearchResultsWithAISemanticSearchOutput = z.infer<
  typeof ImproveSearchResultsWithAISemanticSearchOutputSchema
>;

export async function improveSearchResultsWithAISemanticSearch(
  input: ImproveSearchResultsWithAISemanticSearchInput
): Promise<ImproveSearchResultsWithAISemanticSearchOutput> {
  return improveSearchResultsWithAISemanticSearchFlow(input);
}

const improveSearchResultsWithAISemanticSearchPrompt = ai.definePrompt({
  name: 'improveSearchResultsWithAISemanticSearchPrompt',
  input: {schema: ImproveSearchResultsWithAISemanticSearchInputSchema},
  output: {schema: ImproveSearchResultsWithAISemanticSearchOutputSchema},
  prompt: `You are an expert real estate search assistant. You will enhance property features based on user search query. 

User Query: {{{query}}}

Property Features: {{{propertyFeatures}}}

Enhanced Property Features:`,
});

const improveSearchResultsWithAISemanticSearchFlow = ai.defineFlow(
  {
    name: 'improveSearchResultsWithAISemanticSearchFlow',
    inputSchema: ImproveSearchResultsWithAISemanticSearchInputSchema,
    outputSchema: ImproveSearchResultsWithAISemanticSearchOutputSchema,
  },
  async input => {
    const {output} = await improveSearchResultsWithAISemanticSearchPrompt(input);
    return output!;
  }
);
