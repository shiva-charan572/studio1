import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import type { Incident } from "@/lib/types";

type IncidentDetailsDialogProps = {
  incident: Incident | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

export function IncidentDetailsDialog({ incident, isOpen, onOpenChange }: IncidentDetailsDialogProps) {
  if (!incident) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Incident Report: {incident.metadata.licensePlateNumber}</DialogTitle>
          <DialogDescription>
            Detailed analysis of the detected traffic violation.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="font-semibold">Evidence</h3>
            <div className="overflow-hidden rounded-lg border">
              <Image
                src={incident.imageUrl}
                alt={`Evidence for incident ${incident.id}`}
                width={800}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold">Extracted Metadata</h3>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium text-muted-foreground">License Plate</TableCell>
                  <TableCell className="font-mono">{incident.metadata.licensePlateNumber}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-muted-foreground">Vehicle Type</TableCell>
                  <TableCell>{incident.metadata.vehicleType}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-muted-foreground">Timestamp</TableCell>
                  <TableCell>{new Date(incident.metadata.timestamp).toLocaleString()}</TableCell>
                </TableRow>
              </TableBody>
            </Table>

            <Separator />
            
            <h3 className="font-semibold">Violation Analysis</h3>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium text-muted-foreground">Violation Type</TableCell>
                  <TableCell>
                    <Badge variant={incident.violation.confidenceLevel > 0.8 ? "destructive" : "default"}>
                      {incident.violation.violationType || "N/A"}
                    </Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-muted-foreground">Confidence</TableCell>
                  <TableCell>{(incident.violation.confidenceLevel * 100).toFixed(1)}%</TableCell>
                </TableRow>
                 <TableRow>
                  <TableCell className="font-medium text-muted-foreground align-top">Explanation</TableCell>
                  <TableCell className="text-sm">{incident.violation.explanation}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
