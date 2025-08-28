import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, History, Settings as SettingsIcon, ChevronRight } from "lucide-react";

interface SettingsPageProps {
  settings: {
    autoFocus: boolean;
    flash: boolean;
    vibrate: boolean;
    saveHistory: boolean;
    autoDelete: string;
  };
  onSettingsChange: (key: string, value: boolean | string) => void;
}

export function SettingsPage({ settings, onSettingsChange }: SettingsPageProps) {
  const handleSwitchChange = (key: string, checked: boolean) => {
    onSettingsChange(key, checked);
  };

  const handleSelectChange = (key: string, value: string) => {
    onSettingsChange(key, value);
  };

  return (
    <main className="pb-20">
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-6 text-foreground">Settings</h2>
        
        {/* Camera Settings */}
        <Card className="mb-4">
          <CardContent className="p-4">
            <h3 className="font-semibold text-foreground mb-4 flex items-center">
              <Camera className="w-5 h-5 text-primary mr-2" />
              Camera Settings
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="auto-focus" className="font-medium text-foreground">Auto-focus</Label>
                  <div className="text-sm text-muted-foreground">Automatically focus on QR codes</div>
                </div>
                <Switch
                  id="auto-focus"
                  checked={settings.autoFocus}
                  onCheckedChange={(checked) => handleSwitchChange('autoFocus', checked)}
                  data-testid="switch-auto-focus"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="flash" className="font-medium text-foreground">Flash</Label>
                  <div className="text-sm text-muted-foreground">Use flash in low light</div>
                </div>
                <Switch
                  id="flash"
                  checked={settings.flash}
                  onCheckedChange={(checked) => handleSwitchChange('flash', checked)}
                  data-testid="switch-flash"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="vibrate" className="font-medium text-foreground">Vibrate on scan</Label>
                  <div className="text-sm text-muted-foreground">Vibrate when QR code is detected</div>
                </div>
                <Switch
                  id="vibrate"
                  checked={settings.vibrate}
                  onCheckedChange={(checked) => handleSwitchChange('vibrate', checked)}
                  data-testid="switch-vibrate"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* History Settings */}
        <Card className="mb-4">
          <CardContent className="p-4">
            <h3 className="font-semibold text-foreground mb-4 flex items-center">
              <History className="w-5 h-5 text-primary mr-2" />
              History Settings
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="save-history" className="font-medium text-foreground">Save scan history</Label>
                  <div className="text-sm text-muted-foreground">Store scanned QR codes locally</div>
                </div>
                <Switch
                  id="save-history"
                  checked={settings.saveHistory}
                  onCheckedChange={(checked) => handleSwitchChange('saveHistory', checked)}
                  data-testid="switch-save-history"
                />
              </div>
              <div>
                <Label htmlFor="auto-delete" className="font-medium text-foreground mb-2 block">Auto-delete history</Label>
                <Select
                  value={settings.autoDelete}
                  onValueChange={(value) => handleSelectChange('autoDelete', value)}
                >
                  <SelectTrigger data-testid="select-auto-delete">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="never">Never</SelectItem>
                    <SelectItem value="1week">After 1 week</SelectItem>
                    <SelectItem value="1month">After 1 month</SelectItem>
                    <SelectItem value="3months">After 3 months</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* General Settings */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold text-foreground mb-4 flex items-center">
              <SettingsIcon className="w-5 h-5 text-primary mr-2" />
              General
            </h3>
            <div className="space-y-2">
              <Button
                variant="ghost"
                className="w-full justify-between p-3 h-auto"
                data-testid="button-about"
              >
                <span className="text-foreground">About QR Scanner Pro</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-between p-3 h-auto"
                data-testid="button-privacy"
              >
                <span className="text-foreground">Privacy Policy</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-between p-3 h-auto"
                data-testid="button-terms"
              >
                <span className="text-foreground">Terms of Service</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-between p-3 h-auto"
                data-testid="button-rate"
              >
                <span className="text-foreground">Rate App</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
