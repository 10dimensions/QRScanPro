import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Search } from "lucide-react";
import { ScanItem } from "@/components/scan-item";
import { LocalScan } from "@/types/scan";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface HistoryPageProps {
  scans: LocalScan[];
  onDeleteScan: (id: string) => void;
  onClearHistory: () => void;
  onOpenScan: (scan: LocalScan) => void;
}

export function HistoryPage({ scans, onDeleteScan, onClearHistory, onOpenScan }: HistoryPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All" },
    { id: "url", label: "URLs" },
    { id: "text", label: "Text" },
    { id: "contact", label: "Contacts" },
  ];

  const filteredScans = scans.filter((scan) => {
    const matchesSearch = scan.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         scan.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === "all" || scan.type === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const groupScansByDate = (scans: LocalScan[]) => {
    const groups: { [key: string]: LocalScan[] } = {};
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    scans.forEach((scan) => {
      const scanDate = new Date(scan.timestamp);
      let groupKey: string;

      if (scanDate.toDateString() === today.toDateString()) {
        groupKey = "Today";
      } else if (scanDate.toDateString() === yesterday.toDateString()) {
        groupKey = "Yesterday";
      } else {
        groupKey = scanDate.toLocaleDateString();
      }

      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(scan);
    });

    return groups;
  };

  const groupedScans = groupScansByDate(filteredScans);

  return (
    <main className="pb-20">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground">Scan History</h2>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive hover:text-destructive/80"
                disabled={scans.length === 0}
                data-testid="button-clear-history"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Clear All
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Clear scan history?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete all your scan history.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={onClearHistory}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  data-testid="button-confirm-clear"
                >
                  Clear All
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        {/* Filter Options */}
        <div className="flex space-x-2 mb-6 overflow-x-auto">
          {filters.map((filter) => (
            <Button
              key={filter.id}
              variant={activeFilter === filter.id ? "default" : "secondary"}
              size="sm"
              className="whitespace-nowrap"
              onClick={() => setActiveFilter(filter.id)}
              data-testid={`filter-${filter.id}`}
            >
              {filter.label}
            </Button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search scan history..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          </div>
        </div>

        {/* History List */}
        <div className="space-y-6" data-testid="history-list">
          {Object.keys(groupedScans).length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {scans.length === 0
                  ? "No scan history yet. Start scanning some QR codes!"
                  : "No scans match your search criteria."}
              </p>
            </div>
          ) : (
            Object.entries(groupedScans).map(([dateGroup, groupScans]) => (
              <div key={dateGroup}>
                <div className="text-sm font-medium text-muted-foreground mb-3" data-testid={`date-group-${dateGroup}`}>
                  {dateGroup}
                </div>
                <div className="space-y-3">
                  {groupScans.map((scan) => (
                    <ScanItem
                      key={scan.id}
                      scan={scan}
                      onDelete={onDeleteScan}
                      onOpen={onOpenScan}
                    />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
