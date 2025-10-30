'use server';

/**
 * @fileOverview A traffic rule violation detection AI agent.
 *
 * - detectTrafficViolations - A function that handles the traffic rule violation detection process.
 * - DetectTrafficViolationsInput - The input type for the detectTrafficViolations function.
 * - DetectTrafficViolationsOutput - The return type for the detectTrafficViolations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectTrafficViolationsInputSchema = z.object({
  licensePlate: z.string().describe('The license plate number of the vehicle.'),
  vehicleType: z.string().describe('The type of the vehicle (e.g., car, truck, motorcycle).'),
  timestamp: z.string().describe('The timestamp of the event.'),
  location: z.string().describe('The location of the vehicle.'),
  speed: z.number().optional().describe('The speed of the vehicle in km/h.'),
  laneDeparture: z.boolean().optional().describe('Whether the vehicle departed from its lane.'),
  redLightRunning: z.boolean().optional().describe('Whether the vehicle ran a red light.'),
});
export type DetectTrafficViolationsInput = z.infer<typeof DetectTrafficViolationsInputSchema>;

const DetectTrafficViolationsOutputSchema = z.object({
  violationDetected: z.boolean().describe('Whether a traffic rule violation was detected.'),
  violationType: z.string().optional().describe('The type of traffic rule violation detected (e.g., speeding, lane departure, running red light).'),
  confidenceLevel: z.number().describe('The confidence level of the violation detection (0-1).'),
  explanation: z.string().describe('Explanation of why the violation was detected.'),
});
export type DetectTrafficViolationsOutput = z.infer<typeof DetectTrafficViolationsOutputSchema>;

export async function detectTrafficViolations(input: DetectTrafficViolationsInput): Promise<DetectTrafficViolationsOutput> {
  return detectTrafficViolationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectTrafficViolationsPrompt',
  input: {schema: DetectTrafficViolationsInputSchema},
  output: {schema: DetectTrafficViolationsOutputSchema},
  prompt: `You are an AI system designed to detect traffic rule violations based on vehicle metadata.

  Analyze the provided vehicle metadata to determine if a traffic rule violation occurred. Consider factors such as speed limits, lane markings, traffic signal status, and any other relevant information.

  Respond with a determination of whether a violation was detected, the type of violation, a confidence level (0-1), and a brief explanation.

  Vehicle Metadata:
  - License Plate: {{{licensePlate}}}
  - Vehicle Type: {{{vehicleType}}}
  - Timestamp: {{{timestamp}}}
  - Location: {{{location}}}
  {{#if speed}}
  - Speed: {{{speed}}} km/h
  {{/if}}
  {{#if laneDeparture}}
  - Lane Departure: {{{laneDeparture}}}
  {{/if}}
  {{#if redLightRunning}}
  - Red Light Running: {{{redLightRunning}}}
  {{/if}}

  Violation Detection Result:`,
});

const detectTrafficViolationsFlow = ai.defineFlow(
  {
    name: 'detectTrafficViolationsFlow',
    inputSchema: DetectTrafficViolationsInputSchema,
    outputSchema: DetectTrafficViolationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
