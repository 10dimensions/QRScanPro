import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, ExternalLink, Trash2, Wifi, User, Mail, Phone, MessageSquare, Globe, FileText } from "lucide-react";
import { LocalScan } from "@/types/scan";
import { useToast } from "@/hooks/use-toast";

interface ScanItemProps {
  scan: LocalScan;
  onDelete?: (id: string) => void;
  onOpen?: (scan: LocalScan) => void;
}

const getIconForType = (type: string) => {
  switch (type) {
    case 'url': return Globe;
    case 'contact': return User;
    case 'wifi': return Wifi;
    case 'email': return Mail;
    case 'phone': return Phone;
    case 'sms': return MessageSquare;
    default: return FileText;
  }
};

const getColorForType = (type: string) => {
  switch (type) {
    case 'url': return 'bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400';
    case 'contact': return 'bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400';
    case 'wifi': return 'bg-orange-50 text-orange-600 dark:bg-orange-950 dark:text-orange-400';
    case 'email': return 'bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400';
    case 'phone': return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400';
    case 'sms': return 'bg-pink-50 text-pink-600 dark:bg-pink-950 dark:text-pink-400';
    default: return 'bg-gray-50 text-gray-600 dark:bg-gray-950 dark:text-gray-400';
  }
};

const formatTimestamp = (date: Date) => {
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
  
  return date.toLocaleDateString();
};

export function ScanItem({ scan, onDelete, onOpen }: ScanItemProps) {
  const { toast } = useToast();
  const IconComponent = getIconForType(scan.type);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(scan.content);
      toast({
        title: "Copied to clipboard",
        description: "Scan content has been copied successfully.",
      });
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Could not copy to clipboard.",
        variant: "destructive",
      });
    }
  };

  const handleOpen = () => {
    if (onOpen) {
      onOpen(scan);
    } else if (scan.type === 'url') {
      window.open(scan.content, '_blank');
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(scan.id);
    }
  };

  return (
    <Card data-testid={`scan-item-${scan.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1 min-w-0">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${getColorForType(scan.type)}`}>
              <IconComponent className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-foreground truncate" data-testid={`scan-title-${scan.id}`}>
                {scan.title}
              </h4>
              <p className="text-sm text-muted-foreground truncate" data-testid={`scan-content-${scan.id}`}>
                {scan.content}
              </p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-xs text-muted-foreground" data-testid={`scan-timestamp-${scan.id}`}>
                  {formatTimestamp(scan.timestamp)}
                </span>
                <span className="text-xs text-muted-foreground">•</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${getColorForType(scan.type)} bg-opacity-20`}>
                  {scan.type.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2 ml-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-8 h-8 p-0"
              onClick={handleCopy}
              data-testid={`button-copy-${scan.id}`}
            >
              <Copy className="w-3 h-3" />
            </Button>
            {(scan.type === 'url' || scan.type === 'email' || scan.type === 'phone' || scan.type === 'sms') && (
              <Button
                variant="ghost"
                size="sm"
                className="w-8 h-8 p-0"
                onClick={handleOpen}
                data-testid={`button-open-${scan.id}`}
              >
                <ExternalLink className="w-3 h-3" />
              </Button>
            )}
            {onDelete && (
              <Button
                variant="ghost"
                size="sm"
                className="w-8 h-8 p-0"
                onClick={handleDelete}
                data-testid={`button-delete-${scan.id}`}
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
