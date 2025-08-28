export interface LocalScan {
  id: string;
  content: string;
  type: 'url' | 'text' | 'contact' | 'wifi' | 'email' | 'phone' | 'sms' | 'unknown';
  title: string;
  timestamp: Date;
}

export interface QRScanResult {
  text: string;
}
