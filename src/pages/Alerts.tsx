
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { Bell, Mail, Clock } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

const AlertsPage = () => {
  const [activePath, setActivePath] = useState('/alerts');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotificationsEnabled, setEmailNotificationsEnabled] = useState(false);
  const [reminderDays, setReminderDays] = useState(7);
  
  const handleReminderChange = (days: number) => {
    setReminderDays(days);
  };

  return (
    <div className="flex flex-col min-h-screen pb-16">
      <Navbar title="Aviseringar" />
      
      <main className="flex-1 px-4 pt-5">
        <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
          <p className="text-sm text-gray-700">
            Här kan du anpassa hur du vill bli påmind om kommande företagshändelser. Välj mellan push-notiser och e-post, samt hur många dagar innan deadline du vill få påminnelser.
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="p-4 border-b">
            <h2 className="text-lg font-medium">Aviseringsinställningar</h2>
          </div>
          
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center">
              <Bell className="h-5 w-5 text-gray-500 mr-3" />
              <span>Push-notiser</span>
            </div>
            <Switch
              checked={notificationsEnabled}
              onCheckedChange={setNotificationsEnabled}
            />
          </div>
          
          <div className="p-4 flex items-center justify-between border-t">
            <div className="flex items-center">
              <Mail className="h-5 w-5 text-gray-500 mr-3" />
              <span>E-postnotiser</span>
            </div>
            <Switch
              checked={emailNotificationsEnabled}
              onCheckedChange={setEmailNotificationsEnabled}
            />
          </div>
          
          <div className="p-4 border-t">
            <div className="flex items-center mb-4">
              <Clock className="h-5 w-5 text-gray-500 mr-3" />
              <span>Standard påminnelsetid</span>
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              {[3, 5, 7].map(days => (
                <button
                  key={days}
                  className={`py-2 px-3 text-sm border rounded-lg ${
                    reminderDays === days
                      ? 'bg-appGreen text-white border-appGreen'
                      : 'bg-white text-gray-700 border-gray-300'
                  }`}
                  onClick={() => handleReminderChange(days)}
                >
                  {days} dagar
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
      
      <BottomNav activePath={activePath} onNavChange={setActivePath} />
    </div>
  );
};

export default AlertsPage;
