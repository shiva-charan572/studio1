"use server";

import { extractVehicleMetadata } from "@/ai/flows/extract-vehicle-metadata";
import { detectTrafficViolations } from "@/ai/flows/detect-traffic-violations";
import type { Incident } from "@/lib/types";

export async function analyzeCctvFeed(
  imageUrl: string
): Promise<Omit<Incident, "id">> {
  try {
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`);
    }
    const imageBuffer = await response.arrayBuffer();
    const contentType = response.headers.get("content-type") || "image/jpeg";
    const base64Image = Buffer.from(imageBuffer).toString("base64");
    const dataUri = `data:${contentType};base64,${base64Image}`;

    const metadata = await extractVehicleMetadata({
      cctvStreamDataUri: dataUri,
    });
    
    // If AI can't find a plate, use a placeholder to continue the flow
    if (metadata.licensePlateNumber.toLowerCase() === 'unknown') {
        metadata.licensePlateNumber = `UKN-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    }

    // If AI can't determine timestamp, use current time.
    if (metadata.timestamp.toLowerCase() === 'unknown') {
        metadata.timestamp = new Date().toISOString();
    }

    // Mock some data to increase chance of violation detection for demo purposes
    const speed = Math.random() > 0.5 ? 120 : 60; // 50% chance of speeding
    const redLightRunning = Math.random() > 0.7; // 30% chance of running red light

    const violationInput = {
      licensePlate: metadata.licensePlateNumber,
      vehicleType: metadata.vehicleType,
      timestamp: metadata.timestamp,
      location: "Main St & 1st Ave",
      speed: speed,
      redLightRunning: redLightRunning,
      laneDeparture: Math.random() > 0.8,
    };

    const violation = await detectTrafficViolations(violationInput);

    return {
      imageUrl,
      metadata,
      violation,
    };
  } catch (error) {
    console.error("Error in analyzeCctvFeed:", error);
    throw new Error("Failed to analyze CCTV feed. Please check the server logs.");
  }
}
