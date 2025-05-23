
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, Bell, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BottomNavProps {
  activePath: string;
  onNavChange: (path: string) => void;
}

const BottomNav = ({ activePath, onNavChange }: BottomNavProps) => {
  const location = useLocation();

  const isPathActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 py-2 px-4 z-50">
      <ul className="flex justify-around items-center">
        <li>
          <Link to="/app" className="flex flex-col items-center">
            <button
              className={cn(
                "p-2 rounded-full hover:bg-gray-100",
                isPathActive('/app') ? 'text-primary' : 'text-gray-500'
              )}
              onClick={() => onNavChange('/app')}
            >
              <Home size={20} />
            </button>
            <span className="text-xs">Hem</span>
          </Link>
        </li>
        <li>
          <Link to="/calendar" className="flex flex-col items-center">
            <button
              className={cn(
                "p-2 rounded-full hover:bg-gray-100",
                isPathActive('/calendar') ? 'text-primary' : 'text-gray-500'
              )}
              onClick={() => onNavChange('/calendar')}
            >
              <Calendar size={20} />
            </button>
            <span className="text-xs">Kalender</span>
          </Link>
        </li>
        <li>
          <Link to="/alerts" className="flex flex-col items-center">
            <button
              className={cn(
                "p-2 rounded-full hover:bg-gray-100",
                isPathActive('/alerts') ? 'text-primary' : 'text-gray-500'
              )}
              onClick={() => onNavChange('/alerts')}
            >
              <Bell size={20} />
            </button>
            <span className="text-xs">Aviseringar</span>
          </Link>
        </li>
        <li>
          <Link to="/settings" className="flex flex-col items-center">
            <button
              className={cn(
                "p-2 rounded-full hover:bg-gray-100",
                isPathActive('/settings') ? 'text-primary' : 'text-gray-500'
              )}
              onClick={() => onNavChange('/settings')}
            >
              <Settings size={20} />
            </button>
            <span className="text-xs">Inställningar</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default BottomNav;
