import { Button } from "@/components/ui/button";
import { QrCode, History, Settings, Camera } from "lucide-react";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onScanClick: () => void;
}

export function BottomNavigation({ activeTab, onTabChange, onScanClick }: BottomNavigationProps) {
  const tabs = [
    { id: 'scanner', label: 'Scanner', icon: QrCode },
    { id: 'history', label: 'History', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-2 z-30">
        <div className="flex items-center justify-around">
          {tabs.map(({ id, label, icon: Icon }) => (
            <Button
              key={id}
              variant="ghost"
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                activeTab === id
                  ? 'text-primary bg-primary/10'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
              onClick={() => onTabChange(id)}
              data-testid={`tab-${id}`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">{label}</span>
            </Button>
          ))}
        </div>
      </nav>

      {/* Floating Action Button */}
      <Button
        className="fixed bottom-20 right-4 w-14 h-14 rounded-full shadow-lg z-20 hover:scale-105 transition-transform"
        onClick={onScanClick}
        data-testid="button-scan-fab"
      >
        <Camera className="w-6 h-6" />
      </Button>
    </>
  );
}
