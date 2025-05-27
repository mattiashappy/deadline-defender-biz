
import React, { useMemo } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { format, isSameDay, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';
import { sv } from 'date-fns/locale';
import { Reminder } from '@/types/reminder';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { getUrgencyColor } from '@/utils/urgencyColors';

interface ReminderCalendarProps {
  reminders: Reminder[];
  onReminderClick?: (reminder: Reminder) => void;
}

const ReminderCalendar = ({ reminders, onReminderClick }: ReminderCalendarProps) => {
  const [selectedDate, setSelectedDate] = React.useState<Date>(new Date());
  
  // Get reminders for the selected month
  const monthReminders = useMemo(() => {
    const monthStart = startOfMonth(selectedDate);
    const monthEnd = endOfMonth(selectedDate);
    
    return reminders.filter(reminder => 
      reminder.dueDate >= monthStart && reminder.dueDate <= monthEnd
    );
  }, [reminders, selectedDate]);
  
  // Get reminders for a specific date
  const getRemindersForDate = (date: Date) => {
    return monthReminders.filter(reminder => 
      isSameDay(reminder.dueDate, date)
    );
  };
  
  // Get reminders for selected date
  const selectedDateReminders = getRemindersForDate(selectedDate || new Date());
  
  // Create modifiers for calendar days with reminders
  const modifiers = useMemo(() => {
    const daysWithReminders = monthReminders.reduce((acc, reminder) => {
      const dateKey = format(reminder.dueDate, 'yyyy-MM-dd');
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(reminder);
      return acc;
    }, {} as Record<string, Reminder[]>);
    
    return {
      hasReminders: Object.keys(daysWithReminders).map(dateStr => new Date(dateStr))
    };
  }, [monthReminders]);

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg border p-4">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={(date) => date && setSelectedDate(date)}
          modifiers={modifiers}
          modifiersStyles={{
            hasReminders: { 
              backgroundColor: '#e0f2fe',
              borderColor: '#0284c7',
              borderWidth: '2px'
            }
          }}
          className="pointer-events-auto"
        />
      </div>
      
      {/* Reminders for selected date */}
      {selectedDate && (
        <div className="bg-white rounded-lg border p-4">
          <h3 className="font-medium mb-3">
            Påminnelser för {format(selectedDate, 'dd MMMM yyyy', { locale: sv })}
          </h3>
          
          {selectedDateReminders.length > 0 ? (
            <div className="space-y-2">
              {selectedDateReminders.map(reminder => {
                const urgencyColor = getUrgencyColor(reminder.dueDate);
                return (
                  <div
                    key={reminder.id}
                    className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => onReminderClick?.(reminder)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className={cn(
                          "font-medium",
                          reminder.isCompleted && "line-through text-gray-500"
                        )}>
                          {reminder.title}
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">
                          {format(reminder.dueDate, 'HH:mm')}
                        </p>
                        {reminder.description && (
                          <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                            {reminder.description}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col gap-1 items-end">
                        <Badge variant="secondary" className="text-xs">
                          {reminder.category}
                        </Badge>
                        {!reminder.isCompleted && (
                          <span className={cn("text-xs font-medium", urgencyColor)}>
                            {reminder.priority === 'high' ? 'Hög' : 
                             reminder.priority === 'medium' ? 'Medium' : 'Låg'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">Inga påminnelser för denna dag</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ReminderCalendar;
