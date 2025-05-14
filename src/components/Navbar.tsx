
import React from 'react';
import { Bell } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavbarProps {
  title?: string;
  hasNotifications?: boolean;
  onNotificationClick?: () => void;
}

const Navbar = ({ 
  title = "Business Deadline Tracker", 
  hasNotifications = false,
  onNotificationClick
}: NavbarProps) => {
  return (
    <header className="bg-primary text-white py-4 px-4">
      <div className="flex items-center justify-between">
        <div className="h-8">
          <img 
            src="/lovable-uploads/1d605f69-7af3-4c01-8d56-72ab57cbe5e4.png" 
            alt="Bättrekoll.se" 
            className="h-full"
          />
        </div>
        <div className="relative">
          <button
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white hover:bg-opacity-10"
            onClick={onNotificationClick}
          >
            <Bell size={22} />
            {hasNotifications && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse-light"></span>
            )}
          </button>
        </div>
      </div>
      <div className="h-1 mt-4 flex">
        <div className="flex-1 bg-accent"></div>
        <div className="flex-1 bg-purple-accent"></div>
        <div className="flex-1 bg-accent"></div>
      </div>
    </header>
  );
};

export default Navbar;
