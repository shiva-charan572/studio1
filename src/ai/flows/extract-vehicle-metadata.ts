'use server';

/**
 * @fileOverview A Genkit flow for extracting vehicle metadata from CCTV streams.
 *
 * - extractVehicleMetadata - Extracts metadata from CCTV streams.
 * - ExtractVehicleMetadataInput - The input type for the extractVehicleMetadata function.
 * - ExtractVehicleMetadataOutput - The return type for the extractVehicleMetadata function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractVehicleMetadataInputSchema = z.object({
  cctvStreamDataUri: z
    .string()
    .describe(
      'A frame from a CCTV stream, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected grammar here
    ),
});

export type ExtractVehicleMetadataInput = z.infer<typeof ExtractVehicleMetadataInputSchema>;

const ExtractVehicleMetadataOutputSchema = z.object({
  licensePlateNumber: z.string().describe('The license plate number of the vehicle.'),
  vehicleType: z.string().describe('The type of vehicle (e.g., car, truck, motorcycle).'),
  timestamp: z.string().describe('The timestamp of the CCTV stream frame.'),
});

export type ExtractVehicleMetadataOutput = z.infer<typeof ExtractVehicleMetadataOutputSchema>;

export async function extractVehicleMetadata(input: ExtractVehicleMetadataInput): Promise<ExtractVehicleMetadataOutput> {
  return extractVehicleMetadataFlow(input);
}

const extractVehicleMetadataPrompt = ai.definePrompt({
  name: 'extractVehicleMetadataPrompt',
  input: {schema: ExtractVehicleMetadataInputSchema},
  output: {schema: ExtractVehicleMetadataOutputSchema},
  prompt: `You are an AI expert in analyzing CCTV streams to extract vehicle metadata.

  Given a CCTV stream frame, extract the following information:
  - License Plate Number
  - Vehicle Type (e.g., car, truck, motorcycle)
  - Timestamp

  CCTV Stream Frame: {{media url=cctvStreamDataUri}}

  Return the extracted metadata in JSON format.  If you are unable to determine a value for a field, return 'unknown'.`,
});

const extractVehicleMetadataFlow = ai.defineFlow(
  {
    name: 'extractVehicleMetadataFlow',
    inputSchema: ExtractVehicleMetadataInputSchema,
    outputSchema: ExtractVehicleMetadataOutputSchema,
  },
  async input => {
    const {output} = await extractVehicleMetadataPrompt(input);
    return output!;
  }
);
