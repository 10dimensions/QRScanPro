import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";

interface BrowserModalProps {
  isOpen: boolean;
  url: string;
  onClose: () => void;
}

export function BrowserModal({ isOpen, url, onClose }: BrowserModalProps) {
  const [currentUrl, setCurrentUrl] = useState(url);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (isOpen) {
      setCurrentUrl(url);
    }
  }, [isOpen, url]);

  const handleOpenExternal = () => {
    window.open(currentUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background z-50" data-testid="browser-modal">
      {/* Browser Header */}
      <div className="bg-card border-b border-border p-4 flex items-center space-x-3">
        <Button
          variant="ghost"
          size="sm"
          className="w-8 h-8 p-0"
          onClick={onClose}
          data-testid="button-close-browser"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1 bg-input border border-border rounded-lg px-3 py-2 text-sm">
          <span className="text-muted-foreground" data-testid="text-current-url">
            {currentUrl}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="w-8 h-8 p-0"
          onClick={handleOpenExternal}
          data-testid="button-open-external"
        >
          <ExternalLink className="w-4 h-4" />
        </Button>
      </div>

      {/* Browser Content */}
      <div className="flex-1 bg-white dark:bg-gray-900 h-full">
        <iframe
          ref={iframeRef}
          src={currentUrl}
          className="w-full h-full border-none"
          title="In-app browser"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          data-testid="browser-iframe"
        />
      </div>
    </div>
  );
}
