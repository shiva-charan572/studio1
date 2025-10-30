import { config } from 'dotenv';
config();

import '@/ai/flows/extract-vehicle-metadata.ts';
import '@/ai/flows/detect-traffic-violations.ts';