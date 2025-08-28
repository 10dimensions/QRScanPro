import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { X, Zap, Image, ZapOff } from "lucide-react";
import { QRScanner } from "@/lib/qr-scanner";
import { QRScanResult } from "@/types/scan";

interface CameraOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onScan: (result: QRScanResult) => void;
  onError: (error: Error) => void;
}

export function CameraOverlay({ isOpen, onClose, onScan, onError }: CameraOverlayProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const scannerRef = useRef<QRScanner | null>(null);
  const [flashEnabled, setFlashEnabled] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && videoRef.current) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => stopCamera();
  }, [isOpen]);

  const startCamera = async () => {
    try {
      setCameraError(null);
      scannerRef.current = new QRScanner();
      
      if (videoRef.current) {
        await scannerRef.current.startScanning(
          videoRef.current,
          (result) => {
            onScan(result);
            onClose();
          },
          (error) => {
            console.error('Scanning error:', error);
            setCameraError('Failed to scan QR code');
            onError(error);
          }
        );
      }
    } catch (error) {
      console.error('Camera access error:', error);
      setCameraError('Could not access camera. Please check permissions.');
      onError(error as Error);
    }
  };

  const stopCamera = () => {
    if (scannerRef.current) {
      scannerRef.current.stopScanning();
      scannerRef.current = null;
    }
  };

  const toggleFlash = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.toggleFlash();
        setFlashEnabled(!flashEnabled);
      } catch (error) {
        console.error('Flash toggle error:', error);
      }
    }
  };

  const handleClose = () => {
    stopCamera();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black z-50" data-testid="camera-overlay">
      {/* Camera Header */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            className="w-10 h-10 bg-black/20 rounded-full backdrop-blur-sm hover:bg-black/30"
            onClick={handleClose}
            data-testid="button-close-camera"
          >
            <X className="w-5 h-5 text-white" />
          </Button>
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              className="w-10 h-10 bg-black/20 rounded-full backdrop-blur-sm hover:bg-black/30"
              data-testid="button-gallery"
            >
              <Image className="w-5 h-5 text-white" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className={`w-10 h-10 rounded-full backdrop-blur-sm hover:bg-black/30 ${
                flashEnabled ? 'bg-yellow-500/80' : 'bg-black/20'
              }`}
              onClick={toggleFlash}
              data-testid="button-flash"
            >
              {flashEnabled ? (
                <Zap className="w-5 h-5 text-white" />
              ) : (
                <ZapOff className="w-5 h-5 text-white" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Camera View */}
      <div className="w-full h-full relative camera-viewfinder">
        {cameraError ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-white">
              <p className="text-lg mb-2">Camera Error</p>
              <p className="text-sm opacity-80">{cameraError}</p>
            </div>
          </div>
        ) : (
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay
            muted
            playsInline
            data-testid="camera-video"
          />
        )}
        
        {/* QR Code Detection Area */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64">
          {/* Corner brackets */}
          <div className="absolute top-0 left-0 w-6 h-6 qr-corner qr-corner-tl"></div>
          <div className="absolute top-0 right-0 w-6 h-6 qr-corner qr-corner-tr"></div>
          <div className="absolute bottom-0 left-0 w-6 h-6 qr-corner qr-corner-bl"></div>
          <div className="absolute bottom-0 right-0 w-6 h-6 qr-corner qr-corner-br"></div>
          
          {/* Scanning line animation */}
          <div className="scan-overlay w-full h-full"></div>
        </div>
      </div>

      {/* Camera Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent">
        <div className="text-center">
          <p className="text-white text-lg mb-2" data-testid="text-scanning-status">
            Searching for QR codes...
          </p>
          <p className="text-white/70 text-sm">Point your camera at a QR code</p>
        </div>
      </div>
    </div>
  );
}
