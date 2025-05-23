
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { Bell, Clock, Calendar, User, ChevronRight, Moon, Sun } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

const SettingsPage = () => {
  const [activePath, setActivePath] = useState('/settings');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [reminderDays, setReminderDays] = useState(7);
  const [darkMode, setDarkMode] = useState(false);
  
  const handleReminderChange = (days: number) => {
    setReminderDays(days);
  };

  return (
    <div className="flex flex-col min-h-screen pb-16">
      <Navbar title="Inställningar" />
      
      <main className="flex-1 px-4 pt-5">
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
          
          <div className="p-4 flex items-center justify-between border-t">
            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-gray-500 mr-3" />
              <span>Första dag i veckan</span>
            </div>
            <div className="text-gray-700">Måndag</div>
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
