
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { Calendar, User, ChevronRight, Moon, Sun, Globe } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const SettingsPage = () => {
  const [activePath, setActivePath] = useState('/settings');
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('sv'); // 'sv' for Swedish, 'en' for English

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
