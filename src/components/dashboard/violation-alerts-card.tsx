import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Gauge, GitBranch, TrafficSignal, ShieldAlert } from "lucide-react";
import type { Incident } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";

const violationIcons: { [key: string]: React.ReactNode } = {
  speeding: <Gauge className="h-4 w-4" />,
  "lane departure": <GitBranch className="h-4 w-4" />,
  "running red light": <TrafficSignal className="h-4 w-4" />,
  default: <AlertCircle className="h-4 w-4" />,
};

function getViolationIcon(violationType?: string) {
    if (!violationType) return violationIcons.default;
    const key = violationType.toLowerCase();
    return violationIcons[key] || violationIcons.default;
}

export function ViolationAlertsCard({ incidents, onSelectIncident }: { incidents: Incident[], onSelectIncident: (incident: Incident) => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldAlert className="text-accent" />
          Violation Alerts
        </CardTitle>
        <CardDescription>
          {incidents.length > 0
            ? `Showing last ${incidents.length} detected incidents.`
            : "No violations detected yet."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-4">
            {incidents.length === 0 && (
                <div className="flex flex-col items-center justify-center rounded-md border border-dashed p-8 text-center h-full">
                    <p className="text-sm text-muted-foreground">Waiting for analysis...</p>
                </div>
            )}
            {incidents.map((incident) => (
              <button
                key={incident.id}
                onClick={() => onSelectIncident(incident)}
                className="block w-full text-left p-4 rounded-lg border bg-card hover:bg-accent/10 transition-colors"
              >
                <div className="flex items-center justify-between">
                    <p className="font-mono text-sm font-semibold">{incident.metadata.licensePlateNumber}</p>
                    <Badge variant={incident.violation.confidenceLevel > 0.8 ? "destructive" : "secondary"}>
                        {incident.violation.violationType || "Violation"}
                    </Badge>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                        {getViolationIcon(incident.violation.violationType)}
                        <span>{incident.metadata.vehicleType}</span>
                    </div>
                    <time dateTime={incident.metadata.timestamp}>
                      {formatDistanceToNow(new Date(incident.metadata.timestamp), { addSuffix: true })}
                    </time>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
