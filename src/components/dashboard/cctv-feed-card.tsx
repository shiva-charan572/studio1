import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Scan } from "lucide-react";
import type { CCTVFeed } from "@/lib/types";

type CCTVFeedCardProps = {
  feed: CCTVFeed;
  isLoading: boolean;
  onAnalyze: () => void;
};

export function CCTVFeedCard({ feed, isLoading, onAnalyze }: CCTVFeedCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>Feed: {feed.id}</CardTitle>
        <CardDescription>{feed.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="aspect-video overflow-hidden rounded-lg border">
          <Image
            src={feed.imageUrl}
            alt={feed.description}
            width={800}
            height={600}
            data-ai-hint={feed.imageHint}
            className="h-full w-full object-cover transition-transform hover:scale-105"
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={onAnalyze}
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90"
        >
          {isLoading ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Scan />
          )}
          Analyze Frame
        </Button>
      </CardFooter>
    </Card>
  );
}
