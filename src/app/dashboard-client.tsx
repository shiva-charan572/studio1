"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/header";
import { CCTVFeedCard } from "@/components/dashboard/cctv-feed-card";
import { ViolationAlertsCard } from "@/components/dashboard/violation-alerts-card";
import { IncidentDetailsDialog } from "@/components/dashboard/incident-details-dialog";
import type { Incident, CCTVFeed } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { analyzeCctvFeed } from "./actions";

type DashboardClientProps = {
  initialFeeds: CCTVFeed[];
};

export default function DashboardClient({ initialFeeds }: DashboardClientProps) {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [loadingFeeds, setLoadingFeeds] = useState<Record<string, boolean>>({});
  const { toast } = useToast();

  useEffect(() => {
    const storedIncidents = localStorage.getItem("incidents");
    if (storedIncidents) {
      setIncidents(JSON.parse(storedIncidents));
    }
  }, []);

  const handleAnalyze = async (feed: CCTVFeed) => {
    setLoadingFeeds((prev) => ({ ...prev, [feed.id]: true }));
    try {
      const result = await analyzeCctvFeed(feed.imageUrl);
      if (result.violation.violationDetected) {
        const newIncident = { ...result, id: crypto.randomUUID() };
        setIncidents((prev) => {
          const updatedIncidents = [newIncident, ...prev];
          localStorage.setItem("incidents", JSON.stringify(updatedIncidents));
          return updatedIncidents;
        });
        toast({
          title: "Violation Detected!",
          description: `License Plate: ${newIncident.metadata.licensePlateNumber}`,
        });
      } else {
        toast({
          title: "Analysis Complete",
          description: `No violations detected for plate ${result.metadata.licensePlateNumber}.`,
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred.",
      });
    } finally {
      setLoadingFeeds((prev) => ({ ...prev, [feed.id]: false }));
    }
  };

  return (
    <>
      <div className="flex flex-1 flex-col">
        <Header title="Dashboard" />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="grid gap-6">
                <h2 className="text-xl font-semibold tracking-tight">Real-Time CCTV Streams</h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {initialFeeds.map((feed) => (
                    <CCTVFeedCard
                      key={feed.id}
                      feed={feed}
                      isLoading={loadingFeeds[feed.id] || false}
                      onAnalyze={() => handleAnalyze(feed)}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-1">
              <ViolationAlertsCard
                incidents={incidents}
                onSelectIncident={setSelectedIncident}
              />
            </div>
          </div>
        </main>
      </div>

      <IncidentDetailsDialog
        incident={selectedIncident}
        isOpen={!!selectedIncident}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedIncident(null);
          }
        }}
      />
    </>
  );
}
