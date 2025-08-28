import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera } from "lucide-react";
import { ScanItem } from "@/components/scan-item";
import { LocalScan } from "@/types/scan";

interface ScannerPageProps {
  recentScans: LocalScan[];
  onStartScan: () => void;
  onOpenScan: (scan: LocalScan) => void;
}

export function ScannerPage({ recentScans, onStartScan, onOpenScan }: ScannerPageProps) {
  return (
    <main className="pb-20">
      {/* Quick Scan Card */}
      <div className="p-4">
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-semibold mb-2 text-foreground">Ready to Scan</h2>
              <p className="text-muted-foreground mb-6">Position QR code within the camera frame</p>
              <Button
                className="w-full"
                onClick={onStartScan}
                data-testid="button-start-scanning"
              >
                <Camera className="w-4 h-4 mr-2" />
                Start Scanning
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Scans */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Recent Scans</h3>
          <Button variant="ghost" size="sm" className="text-primary">
            View All
          </Button>
        </div>
        
        {/* Recent Scan Items */}
        <div className="space-y-3" data-testid="recent-scans-list">
          {recentScans.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">No scans yet. Start by scanning your first QR code!</p>
              </CardContent>
            </Card>
          ) : (
            recentScans.slice(0, 3).map((scan) => (
              <ScanItem
                key={scan.id}
                scan={scan}
                onOpen={onOpenScan}
              />
            ))
          )}
        </div>
      </div>
    </main>
  );
}
