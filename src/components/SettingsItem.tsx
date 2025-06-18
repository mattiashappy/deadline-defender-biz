
import React from 'react';
import { ChevronRight, LucideIcon } from 'lucide-react';

interface SettingsItemProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  rightContent?: React.ReactNode;
  onClick?: () => void;
  hasChevron?: boolean;
}

const SettingsItem = ({ 
  icon: Icon, 
  title, 
  subtitle, 
  rightContent, 
  onClick, 
  hasChevron = true 
}: SettingsItemProps) => {
  return (
    <div 
      className={`flex items-center justify-between py-4 border-b border-gray-200 ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center">
        <Icon className="h-5 w-5 text-primary mr-4" />
        <div>
          <span className="text-gray-900">{title}</span>
          {subtitle && <p className="text-xs text-gray-600">{subtitle}</p>}
        </div>
      </div>
      <div className="flex items-center">
        {rightContent}
        {hasChevron && <ChevronRight className="h-5 w-5 text-gray-400" />}
      </div>
    </div>
  );
};

export default SettingsItem;
