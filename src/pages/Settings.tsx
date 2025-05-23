
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { Calendar, User, ChevronRight, Moon, Sun } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

const SettingsPage = () => {
  const [activePath, setActivePath] = useState('/settings');
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="flex flex-col min-h-screen pb-16">
      <Navbar title="Inställningar" />
      
      <main className="flex-1 px-4 pt-5">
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
