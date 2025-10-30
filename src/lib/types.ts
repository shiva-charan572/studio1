import type { ExtractVehicleMetadataOutput } from "@/ai/flows/extract-vehicle-metadata";
import type { DetectTrafficViolationsOutput } from "@/ai/flows/detect-traffic-violations";

export type Incident = {
  id: string;
  imageUrl: string;
  metadata: ExtractVehicleMetadataOutput;
  violation: DetectTrafficViolationsOutput;
};

export type CCTVFeed = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};
