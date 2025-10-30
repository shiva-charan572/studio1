"use client";

import { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis } from "recharts";
import type { Incident } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

export default function ReportsClient() {
  const [incidents, setIncidents] = useState<Incident[]>([]);

  useEffect(() => {
    const storedIncidents = localStorage.getItem("incidents");
    if (storedIncidents) {
      setIncidents(JSON.parse(storedIncidents));
    }
  }, []);

  const violationSummary = useMemo(() => {
    const summary: { [key: string]: number } = {};
    incidents.forEach((incident) => {
      const type = incident.violation.violationType || "Unknown";
      summary[type] = (summary[type] || 0) + 1;
    });
    return Object.entries(summary).map(([name, value]) => ({ name, value }));
  }, [incidents]);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Violations Summary</CardTitle>
          <CardDescription>
            A summary of traffic violations by type.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {violationSummary.length > 0 ? (
            <ChartContainer config={{}} className="h-64 w-full">
              <BarChart data={violationSummary} accessibilityLayer>
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => value.slice(0, 15)}
                />
                <YAxis />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Bar dataKey="value" fill="var(--color-primary)" radius={8} />
              </BarChart>
            </ChartContainer>
          ) : (
            <div className="flex items-center justify-center h-64 text-muted-foreground">
              No data to display.
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Incidents</CardTitle>
          <CardDescription>
            A detailed log of all recorded incidents.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>License Plate</TableHead>
                <TableHead>Vehicle Type</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Violation</TableHead>
                <TableHead className="text-right">Confidence</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {incidents.length > 0 ? (
                incidents.map((incident) => (
                  <TableRow key={incident.id}>
                    <TableCell className="font-mono">{incident.metadata.licensePlateNumber}</TableCell>
                    <TableCell>{incident.metadata.vehicleType}</TableCell>
                    <TableCell>{new Date(incident.metadata.timestamp).toLocaleString()}</TableCell>
                    <TableCell>
                       <Badge variant={incident.violation.confidenceLevel > 0.8 ? "destructive" : "secondary"}>
                         {incident.violation.violationType || "N/A"}
                       </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {(incident.violation.confidenceLevel * 100).toFixed(1)}%
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No incidents recorded.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
