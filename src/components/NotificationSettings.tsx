
import React from 'react';
import { Switch } from '@/components/ui/switch';

interface NotificationSettingsProps {
  notificationsEnabled: boolean;
  emailNotificationsEnabled: boolean;
  onNotificationsToggle: (enabled: boolean) => void;
  onEmailNotificationsToggle: (enabled: boolean) => void;
}

const NotificationSettings = ({
  notificationsEnabled,
  emailNotificationsEnabled,
  onNotificationsToggle,
  onEmailNotificationsToggle
}: NotificationSettingsProps) => {
  return (
    <div className="bg-gray-50 border-l-2 border-primary ml-9 pl-4 py-2 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-gray-900 font-medium">Push-notiser</span>
          <p className="text-xs text-gray-600">Obligatorisk för att undvika straffavgifter</p>
        </div>
        <Switch
          checked={notificationsEnabled}
          onCheckedChange={onNotificationsToggle}
        />
      </div>
      
      <div className="flex items-center justify-between">
        <div>
          <span className="text-gray-900">E-postnotiser</span>
          <p className="text-xs text-gray-600">Kompletterande notiser via e-post</p>
        </div>
        <Switch
          checked={emailNotificationsEnabled}
          onCheckedChange={onEmailNotificationsToggle}
        />
      </div>
    </div>
  );
};

export default NotificationSettings;
