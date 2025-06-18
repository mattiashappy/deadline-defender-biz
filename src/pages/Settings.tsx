
import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import SettingsItem from '@/components/SettingsItem';
import NotificationSettings from '@/components/NotificationSettings';
import { 
  Bell, 
  Globe, 
  Layers,
  Settings as SettingsIcon, 
  Shield,
  MessageSquare,
  Star,
  Share,
  User,
  AlertTriangle
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Button } from "@/components/ui/button";
import { toast } from 'sonner';
import { Alert, AlertDescription } from '@/components/ui/alert';

const SettingsPage = () => {
  const [activePath, setActivePath] = useState('/settings');
  const [darkMode, setDarkMode] = useState(false);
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
            <SettingsItem
              icon={Bell}
              title="Notiser"
              onClick={() => setShowAlertSettings(!showAlertSettings)}
            />
            
            {/* Expandable Notification Settings */}
            {showAlertSettings && (
              <NotificationSettings
                notificationsEnabled={notificationsEnabled}
                emailNotificationsEnabled={emailNotificationsEnabled}
                onNotificationsToggle={handleNotificationsToggle}
                onEmailNotificationsToggle={setEmailNotificationsEnabled}
              />
            )}

            <SettingsItem
              icon={Globe}
              title="Språk och region"
            />

            <SettingsItem
              icon={Layers}
              title="Appens utseende"
              rightContent={
                <div className="flex items-center">
                  <span className="text-gray-600 mr-2">{darkMode ? 'Mörkt' : 'Ljust'}</span>
                  <Switch
                    checked={darkMode}
                    onCheckedChange={setDarkMode}
                  />
                </div>
              }
              hasChevron={false}
            />
          </div>
        </div>

        {/* Om Section */}
        <div className="mb-8">
          <h2 className="text-xl font-medium text-gray-900 mb-4">Om</h2>
          
          <div className="space-y-0">
            <SettingsItem
              icon={SettingsIcon}
              title="Rapportera problem med appen"
            />

            <SettingsItem
              icon={MessageSquare}
              title="Skicka feedback på appen"
            />

            <SettingsItem
              icon={Shield}
              title="Integritet och villkor"
            />

            <SettingsItem
              icon={User}
              title="Version och licenser"
            />

            <SettingsItem
              icon={Star}
              title="Betygsätt i App Store"
              rightContent={<Share className="h-4 w-4 text-gray-400" />}
              hasChevron={false}
            />

            <SettingsItem
              icon={Share}
              title="Tipsa en vän"
              subtitle="Skicka Skattebetalningsappen till en vän"
              hasChevron={false}
            />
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
