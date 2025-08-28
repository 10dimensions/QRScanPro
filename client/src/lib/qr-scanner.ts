import { QRScanResult } from "@/types/scan";

export class QRScanner {
  private video: HTMLVideoElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private context: CanvasRenderingContext2D | null = null;
  private scanning = false;
  private stream: MediaStream | null = null;

  async startScanning(
    videoElement: HTMLVideoElement,
    onScan: (result: QRScanResult) => void,
    onError: (error: Error) => void
  ): Promise<void> {
    try {
      this.video = videoElement;
      this.canvas = document.createElement('canvas');
      this.context = this.canvas.getContext('2d');

      // Request camera access
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });

      this.video.srcObject = this.stream;
      this.video.setAttribute('playsinline', 'true');
      this.video.play();

      this.scanning = true;

      this.video.addEventListener('loadedmetadata', () => {
        if (this.canvas && this.video) {
          this.canvas.width = this.video.videoWidth;
          this.canvas.height = this.video.videoHeight;
        }
        this.scanFrame(onScan, onError);
      });

    } catch (error) {
      onError(error as Error);
    }
  }

  private scanFrame(onScan: (result: QRScanResult) => void, onError: (error: Error) => void): void {
    if (!this.scanning || !this.video || !this.canvas || !this.context) {
      return;
    }

    if (this.video.readyState === this.video.HAVE_ENOUGH_DATA) {
      this.context.drawImage(this.video, 0, 0, this.canvas.width, this.canvas.height);
      
      try {
        // Use jsQR library for QR code detection
        const imageData = this.context.getImageData(0, 0, this.canvas.width, this.canvas.height);
        // Note: In a real implementation, you would use jsQR library here
        // For now, we'll simulate QR code detection for demo purposes
        this.simulateQRDetection(imageData, onScan);
      } catch (error) {
        onError(error as Error);
      }
    }

    if (this.scanning) {
      requestAnimationFrame(() => this.scanFrame(onScan, onError));
    }
  }

  private simulateQRDetection(imageData: ImageData, onScan: (result: QRScanResult) => void): void {
    // This is a simulation - in a real app you would use jsQR library
    // For demo purposes, we'll randomly "detect" QR codes
    if (Math.random() < 0.001) { // Very low chance to simulate detection
      const mockResults = [
        'https://www.google.com',
        'Hello World!',
        'BEGIN:VCARD\nVERSION:3.0\nFN:John Doe\nORG:Example Corp\nTEL:+1234567890\nEMAIL:john@example.com\nEND:VCARD',
        'WIFI:T:WPA;S:MyNetwork;P:password123;;',
        'mailto:contact@example.com',
        'tel:+1234567890',
        'sms:+1234567890:Hello!'
      ];
      
      const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)];
      onScan({ text: randomResult });
    }
  }

  stopScanning(): void {
    this.scanning = false;
    
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
    
    if (this.video) {
      this.video.srcObject = null;
    }
  }

  toggleFlash(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.stream) {
        const track = this.stream.getVideoTracks()[0];
        if (track && 'getCapabilities' in track) {
          const capabilities = (track as any).getCapabilities();
          if (capabilities.torch) {
            const settings = (track as any).getSettings();
            (track as any).applyConstraints({
              advanced: [{ torch: !settings.torch }]
            }).then(resolve).catch(reject);
          } else {
            reject(new Error('Flash not supported'));
          }
        } else {
          reject(new Error('Flash not supported'));
        }
      } else {
        reject(new Error('Camera not active'));
      }
    });
  }
}
