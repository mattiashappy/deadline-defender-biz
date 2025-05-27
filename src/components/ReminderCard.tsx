
import React from 'react';
import { Calendar, Clock, Tag, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { sv } from 'date-fns/locale';
import { Reminder } from '@/types/reminder';
import { getUrgencyColor, getUrgencyBgColor, getCountdownText } from '@/utils/urgencyColors';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ReminderCardProps {
  reminder: Reminder;
  onClick?: (reminder: Reminder) => void;
  onComplete?: (id: string) => void;
}

const ReminderCard = ({ reminder, onClick, onComplete }: ReminderCardProps) => {
  const urgencyColor = getUrgencyColor(reminder.dueDate);
  const urgencyBgColor = getUrgencyBgColor(reminder.dueDate);
  const countdownText = getCountdownText(reminder.dueDate);
  
  const priorityColors = {
    low: 'bg-gray-100 text-gray-700',
    medium: 'bg-blue-100 text-blue-700',
    high: 'bg-red-100 text-red-700'
  };

  const priorityLabels = {
    low: 'Låg',
    medium: 'Medium',
    high: 'Hög'
  };

  return (
    <div 
      className={cn(
        "p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md",
        urgencyBgColor,
        reminder.isCompleted && "opacity-60"
      )}
      onClick={() => onClick?.(reminder)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className={cn(
            "font-medium text-lg mb-1",
            reminder.isCompleted && "line-through"
          )}>
            {reminder.title}
          </h3>
          
          {reminder.description && (
            <p className="text-gray-600 text-sm mb-2 line-clamp-2">
              {reminder.description}
            </p>
          )}
        </div>
        
        <div className="flex flex-col items-end gap-1">
          <Badge className={priorityColors[reminder.priority]} variant="secondary">
            {priorityLabels[reminder.priority]}
          </Badge>
          
          {!reminder.isCompleted && (
            <div className={cn("text-xs font-medium", urgencyColor)}>
              {countdownText}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{format(reminder.dueDate, 'MMM d, yyyy', { locale: sv })}</span>
          </div>
          
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{format(reminder.dueDate, 'HH:mm')}</span>
          </div>
          
          <div className="flex items-center gap-1">
            <Tag className="h-4 w-4" />
            <span>{reminder.category}</span>
          </div>
        </div>

        {reminder.notifications.length > 0 && (
          <div className="flex items-center gap-1 text-gray-500">
            <AlertCircle className="h-4 w-4" />
            <span className="text-xs">{reminder.notifications.length}</span>
          </div>
        )}
      </div>

      {reminder.isCompleted && (
        <div className="mt-2 text-xs text-green-600 font-medium">
          ✓ Slutförd
        </div>
      )}
    </div>
  );
};

export default ReminderCard;
