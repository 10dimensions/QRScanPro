import { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ScannerPage } from "@/pages/scanner";
import { HistoryPage } from "@/pages/history";
import { SettingsPage } from "@/pages/settings";
import { CameraOverlay } from "@/components/camera-overlay";
import { BrowserModal } from "@/components/browser-modal";
import { BottomNavigation } from "@/components/bottom-navigation";
import { localStorageManager } from "@/lib/storage";
import { LocalScan, QRScanResult } from "@/types/scan";
import { useToast } from "@/hooks/use-toast";
import { QrCode, Settings } from "lucide-react";

// Header Component
function AppHeader() {
  return (
    <header className="bg-card shadow-sm border-b border-border sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <QrCode className="w-4 h-4 text-primary-foreground" />
          </div>
          <h1 className="text-lg font-semibold text-foreground">QR Scanner Pro</h1>
        </div>
        <button
          className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center hover:bg-accent transition-colors"
          data-testid="button-header-settings"
        >
          <Settings className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </header>
  );
}

function Router() {
  const [activeTab, setActiveTab] = useState("scanner");
  const [cameraOpen, setCameraOpen] = useState(false);
  const [browserOpen, setBrowserOpen] = useState(false);
  const [browserUrl, setBrowserUrl] = useState("");
  const [scans, setScans] = useState<LocalScan[]>([]);
  const [settings, setSettings] = useState({
    autoFocus: true,
    flash: false,
    vibrate: true,
    saveHistory: true,
    autoDelete: "never",
  });

  const { toast } = useToast();

  // Load scans and settings on mount
  useEffect(() => {
    const loadedScans = localStorageManager.getScans();
    setScans(loadedScans);

    const savedSettings = localStorage.getItem('qr_scanner_settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  // Save settings to localStorage when they change
  useEffect(() => {
    localStorage.setItem('qr_scanner_settings', JSON.stringify(settings));
  }, [settings]);

  const parseQRContent = (text: string): LocalScan => {
    let type: LocalScan['type'] = 'text';
    let title = 'Text Content';

    if (text.startsWith('http://') || text.startsWith('https://')) {
      type = 'url';
      try {
        const url = new URL(text);
        title = url.hostname || 'Website';
      } catch {
        title = 'Website';
      }
    } else if (text.startsWith('mailto:')) {
      type = 'email';
      title = 'Email Address';
    } else if (text.startsWith('tel:')) {
      type = 'phone';
      title = 'Phone Number';
    } else if (text.startsWith('sms:')) {
      type = 'sms';
      title = 'SMS Message';
    } else if (text.startsWith('WIFI:')) {
      type = 'wifi';
      title = 'WiFi Network';
    } else if (text.startsWith('BEGIN:VCARD')) {
      type = 'contact';
      title = 'Contact Card';
      
      // Extract name from vCard
      const nameMatch = text.match(/FN:(.+)/);
      if (nameMatch) {
        title = nameMatch[1].trim();
      }
    }

    return {
      id: crypto.randomUUID(),
      content: text,
      type,
      title,
      timestamp: new Date()
    };
  };

  const handleScan = (result: QRScanResult) => {
    if (settings.saveHistory) {
      try {
        const newScan = parseQRContent(result.text);
        const savedScan = localStorageManager.saveScan({
          content: newScan.content,
          type: newScan.type,
          title: newScan.title
        });
        
        setScans(prevScans => [savedScan, ...prevScans]);

        // Vibrate if enabled
        if (settings.vibrate && 'vibrate' in navigator) {
          navigator.vibrate(200);
        }

        toast({
          title: "QR Code Scanned",
          description: `${newScan.title}: ${newScan.content.substring(0, 50)}${newScan.content.length > 50 ? '...' : ''}`,
        });

        // Auto-open URLs in browser
        if (newScan.type === 'url') {
          setBrowserUrl(newScan.content);
          setBrowserOpen(true);
        }
      } catch (error) {
        console.error('Error saving scan:', error);
        toast({
          title: "Error",
          description: "Failed to save scan to history",
          variant: "destructive",
        });
      }
    }
  };

  const handleScanError = (error: Error) => {
    console.error('Scan error:', error);
    toast({
      title: "Scan Error",
      description: error.message || "Failed to scan QR code",
      variant: "destructive",
    });
  };

  const handleOpenScan = (scan: LocalScan) => {
    if (scan.type === 'url') {
      setBrowserUrl(scan.content);
      setBrowserOpen(true);
    } else if (scan.type === 'email') {
      window.location.href = scan.content;
    } else if (scan.type === 'phone') {
      window.location.href = scan.content;
    } else if (scan.type === 'sms') {
      window.location.href = scan.content;
    }
  };

  const handleDeleteScan = (id: string) => {
    try {
      localStorageManager.deleteScan(id);
      setScans(prevScans => prevScans.filter(scan => scan.id !== id));
      
      toast({
        title: "Deleted",
        description: "Scan removed from history",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete scan",
        variant: "destructive",
      });
    }
  };

  const handleClearHistory = () => {
    try {
      localStorageManager.clearScans();
      setScans([]);
      
      toast({
        title: "History Cleared",
        description: "All scans have been removed",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to clear history",
        variant: "destructive",
      });
    }
  };

  const handleSettingsChange = (key: string, value: boolean | string) => {
    setSettings(prevSettings => ({
      ...prevSettings,
      [key]: value
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      
      <Switch>
        <Route path="/" component={() => (
          <ScannerPage
            recentScans={scans}
            onStartScan={() => setCameraOpen(true)}
            onOpenScan={handleOpenScan}
          />
        )} />
        
        <Route path="/scanner" component={() => (
          <ScannerPage
            recentScans={scans}
            onStartScan={() => setCameraOpen(true)}
            onOpenScan={handleOpenScan}
          />
        )} />
        
        <Route path="/history" component={() => (
          <HistoryPage
            scans={scans}
            onDeleteScan={handleDeleteScan}
            onClearHistory={handleClearHistory}
            onOpenScan={handleOpenScan}
          />
        )} />
        
        <Route path="/settings" component={() => (
          <SettingsPage
            settings={settings}
            onSettingsChange={handleSettingsChange}
          />
        )} />
      </Switch>

      <CameraOverlay
        isOpen={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onScan={handleScan}
        onError={handleScanError}
      />

      <BrowserModal
        isOpen={browserOpen}
        url={browserUrl}
        onClose={() => setBrowserOpen(false)}
      />

      <BottomNavigation
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          window.history.pushState({}, '', `/${tab === 'scanner' ? '' : tab}`);
        }}
        onScanClick={() => setCameraOpen(true)}
      />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
