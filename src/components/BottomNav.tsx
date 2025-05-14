
import React from 'react';
import { Home, Calendar, Bell, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
}

interface BottomNavProps {
  activePath: string;
  onNavChange: (path: string) => void;
}

const BottomNav = ({ activePath, onNavChange }: BottomNavProps) => {
  const navItems: NavItem[] = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Calendar, label: 'Calendar', path: '/calendar' },
    { icon: Bell, label: 'Alerts', path: '/alerts' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = activePath === item.path;
          
          return (
            <button
              key={item.path}
              className={cn(
                "flex flex-col items-center py-2 px-3 w-full",
                isActive ? "text-appGreen" : "text-gray-500"
              )}
              onClick={() => onNavChange(item.path)}
            >
              <item.icon size={22} className={isActive ? "fill-appGreen-light stroke-appGreen" : ""} />
              <span className="text-xs mt-1">{item.label}</span>
              {isActive && <span className="absolute bottom-0 w-10 h-0.5 bg-appGreen"></span>}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
