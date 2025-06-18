
import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { 
  Calendar, 
  User, 
  ChevronRight, 
  Moon, 
  Sun, 
  Globe, 
  Bell, 
  Mail, 
  Settings as SettingsIcon, 
  AlertTriangle,
  Shield,
  MessageSquare,
  Star,
  Share,
  Layers
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { toast } from 'sonner';
import { Alert, AlertDescription } from '@/components/ui/alert';

const SettingsPage = () => {
  const [activePath, setActivePath] = useState('/settings');
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('sv');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotificationsEnabled, setEmailNotificationsEnabled] = useState(false);
  const [showAlertSettings, setShowAlertSettings] = useState(false);
  const [showPushWarning, setShowPushWarning] = useState(false);
  
  useEffect(() => {
    if (!notificationsEnabled) {
      setShowPushWarning(true);
    } else {
      setShowPushWarning(false);
    }
  }, [notificationsEnabled]);

  const handleNotificationsToggle = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    
    if (!enabled) {
      toast.error("Push-notiser inaktiverade", {
        description: "Du riskerar att missa viktiga deadlines och kan få straffavgifter enligt Skatteverkets regler."
      });
    } else {
      toast.success("Push-notiser aktiverade", {
        description: "Du kommer nu få påminnelser enligt det fasta schemat."
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen pb-16 bg-white text-gray-900">
      <Navbar title="Inställningar" />
      
      <main className="flex-1 px-4 pt-5">
        {/* Push Notification Warning */}
        {showPushWarning && (
          <Alert className="mb-4 border-red-600 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              <strong>Viktigt:</strong> Push-notiser är inaktiverade. Du riskerar att missa betalningsdeadlines vilket kan leda till straffavgifter enligt Skatteverkets bestämmelser.
              <Button 
                variant="outline" 
                size="sm" 
                className="ml-2 border-red-400 text-red-600 hover:bg-red-50"
                onClick={() => setNotificationsEnabled(true)}
              >
                Aktivera nu
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Preferenser Section */}
        <div className="mb-8">
          <h2 className="text-xl font-medium text-gray-900 mb-4">Preferenser</h2>
          
          <div className="space-y-0">
            {/* Notiser */}
            <div 
              className="flex items-center justify-between py-4 border-b border-gray-200 cursor-pointer"
              onClick={() => setShowAlertSettings(!showAlertSettings)}
            >
              <div className="flex items-center">
                <Bell className="h-5 w-5 text-blue-600 mr-4" />
                <span className="text-gray-900">Notiser</span>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>
            
            {/* Expandable Notification Settings */}
            {showAlertSettings && (
              <div className="bg-gray-50 border-l-2 border-blue-600 ml-9 pl-4 py-2 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-gray-900 font-medium">Push-notiser</span>
                    <p className="text-xs text-gray-600">Obligatorisk för att undvika straffavgifter</p>
                  </div>
                  <Switch
                    checked={notificationsEnabled}
                    onCheckedChange={handleNotificationsToggle}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-gray-900">E-postnotiser</span>
                    <p className="text-xs text-gray-600">Kompletterande notiser via e-post</p>
                  </div>
                  <Switch
                    checked={emailNotificationsEnabled}
                    onCheckedChange={setEmailNotificationsEnabled}
                  />
                </div>
              </div>
            )}

            {/* Språk och region */}
            <div className="flex items-center justify-between py-4 border-b border-gray-200">
              <div className="flex items-center">
                <Globe className="h-5 w-5 text-blue-600 mr-4" />
                <span className="text-gray-900">Språk och region</span>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>

            {/* Appens utseende */}
            <div className="flex items-center justify-between py-4 border-b border-gray-200">
              <div className="flex items-center">
                <Layers className="h-5 w-5 text-blue-600 mr-4" />
                <span className="text-gray-900">Appens utseende</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-600 mr-2">{darkMode ? 'Mörkt' : 'Ljust'}</span>
                <Switch
                  checked={darkMode}
                  onCheckedChange={setDarkMode}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Om Section */}
        <div className="mb-8">
          <h2 className="text-xl font-medium text-gray-900 mb-4">Om</h2>
          
          <div className="space-y-0">
            {/* Rapportera problem */}
            <div className="flex items-center justify-between py-4 border-b border-gray-200">
              <div className="flex items-center">
                <SettingsIcon className="h-5 w-5 text-blue-600 mr-4" />
                <span className="text-gray-900">Rapportera problem med appen</span>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>

            {/* Skicka feedback */}
            <div className="flex items-center justify-between py-4 border-b border-gray-200">
              <div className="flex items-center">
                <MessageSquare className="h-5 w-5 text-blue-600 mr-4" />
                <span className="text-gray-900">Skicka feedback på appen</span>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>

            {/* Integritet och villkor */}
            <div className="flex items-center justify-between py-4 border-b border-gray-200">
              <div className="flex items-center">
                <Shield className="h-5 w-5 text-blue-600 mr-4" />
                <span className="text-gray-900">Integritet och villkor</span>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>

            {/* Version och licenser */}
            <div className="flex items-center justify-between py-4 border-b border-gray-200">
              <div className="flex items-center">
                <User className="h-5 w-5 text-blue-600 mr-4" />
                <span className="text-gray-900">Version och licenser</span>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>

            {/* Betygsätt i App Store */}
            <div className="flex items-center justify-between py-4 border-b border-gray-200">
              <div className="flex items-center">
                <Star className="h-5 w-5 text-blue-600 mr-4" />
                <span className="text-gray-900">Betygsätt i App Store</span>
              </div>
              <div className="flex items-center">
                <Share className="h-4 w-4 text-gray-400" />
              </div>
            </div>

            {/* Tipsa en vän */}
            <div className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Share className="h-5 w-5 text-blue-600 mr-4" />
                  <div>
                    <span className="text-gray-900">Tipsa en vän</span>
                    <p className="text-xs text-gray-600">Skicka Skattebetalningsappen till en vän</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Version info */}
        <div className="text-center text-gray-500 text-sm mb-4">
          <p>App version 1.0.0</p>
        </div>
      </main>
      
      <BottomNav activePath={activePath} onNavChange={setActivePath} />
    </div>
  );
};

export default SettingsPage;
