
import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { Calendar, User, ChevronRight, Moon, Sun, Globe, Bell, Mail, Settings as SettingsIcon, AlertTriangle } from 'lucide-react';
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
  const [language, setLanguage] = useState('sv'); // 'sv' for Swedish, 'en' for English
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotificationsEnabled, setEmailNotificationsEnabled] = useState(false);
  const [showAlertSettings, setShowAlertSettings] = useState(false);
  const [showPushWarning, setShowPushWarning] = useState(false);
  
  // Show warning when push notifications are disabled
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
    <div className="flex flex-col min-h-screen pb-16">
      <Navbar title="Inställningar" />
      
      <main className="flex-1 px-4 pt-5">
        {/* Push Notification Warning */}
        {showPushWarning && (
          <Alert className="mb-4 border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              <strong>Viktigt:</strong> Push-notiser är inaktiverade. Du riskerar att missa betalningsdeadlines vilket kan leda till straffavgifter enligt Skatteverkets bestämmelser. Aktivera push-notiser för att undvika förseningsavgifter.
              <Button 
                variant="outline" 
                size="sm" 
                className="ml-2 border-red-300 text-red-700 hover:bg-red-100"
                onClick={() => setNotificationsEnabled(true)}
              >
                Aktivera nu
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Notification Settings */}
        <div className="bg-white rounded-lg shadow mb-6 border border-gray-200">
          <div className="p-4 border-b">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium">Aviseringsinställningar</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Hantera dina notifieringar och aviseringar
                </p>
              </div>
              <button
                onClick={() => setShowAlertSettings(!showAlertSettings)}
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <SettingsIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
          
          {showAlertSettings && (
            <>
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center">
                  <Bell className="h-5 w-5 text-gray-500 mr-3" />
                  <div>
                    <span className="font-medium">Push-notiser</span>
                    <p className="text-xs text-gray-500">Obligatorisk för att undvika straffavgifter</p>
                  </div>
                </div>
                <Switch
                  checked={notificationsEnabled}
                  onCheckedChange={handleNotificationsToggle}
                />
              </div>
              
              <div className="p-4 flex items-center justify-between border-t">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-gray-500 mr-3" />
                  <div>
                    <span>E-postnotiser</span>
                    <p className="text-xs text-gray-500">Kompletterande notiser via e-post</p>
                  </div>
                </div>
                <Switch
                  checked={emailNotificationsEnabled}
                  onCheckedChange={setEmailNotificationsEnabled}
                />
              </div>
            </>
          )}
        </div>

        <div className="bg-white rounded-lg shadow mb-6">
          <div className="p-4 border-b">
            <h2 className="text-lg font-medium">Appinställningar</h2>
          </div>
          
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-gray-500 mr-3" />
              <span>Första dag i veckan</span>
            </div>
            <div className="text-gray-700">Måndag</div>
          </div>
          
          <div className="p-4 flex items-center justify-between border-t">
            <div className="flex items-center">
              <Globe className="h-5 w-5 text-gray-500 mr-3" />
              <span>Språk</span>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="text-gray-700 border-gray-300">
                  {language === 'sv' ? 'Svenska' : 'English'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-white">
                <DropdownMenuItem onClick={() => setLanguage('sv')}>
                  Svenska
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('en')}>
                  English
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          
          <div className="p-4 flex items-center justify-between border-t">
            <div className="flex items-center">
              {darkMode ? (
                <Moon className="h-5 w-5 text-gray-500 mr-3" />
              ) : (
                <Sun className="h-5 w-5 text-gray-500 mr-3" />
              )}
              <span>Mörkt läge</span>
            </div>
            <Switch
              checked={darkMode}
              onCheckedChange={setDarkMode}
            />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center">
              <User className="h-5 w-5 text-gray-500 mr-3" />
              <span>Kontoinställningar</span>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="px-4 py-3 border-t text-center text-sm text-gray-500">
            <p>App version 1.0.0</p>
          </div>
        </div>
      </main>
      
      <BottomNav activePath={activePath} onNavChange={setActivePath} />
    </div>
  );
};

export default SettingsPage;
