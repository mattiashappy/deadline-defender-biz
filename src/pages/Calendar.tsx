
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Task } from '@/components/TaskCard';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { sv } from 'date-fns/locale';

interface CalendarPageProps {
  tasks?: Task[];
}

const CalendarPage = ({ tasks = [] }: CalendarPageProps) => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [activePath, setActivePath] = useState('/calendar');
  
  // Get tasks for selected date
  const tasksForSelectedDate = tasks.filter(task => {
    if (!date) return false;
    
    const taskDate = new Date(task.dueDate);
    return (
      taskDate.getDate() === date.getDate() &&
      taskDate.getMonth() === date.getMonth() &&
      taskDate.getFullYear() === date.getFullYear()
    );
  });
  
  // Function to highlight dates with tasks
  const isDayWithTask = (day: Date) => {
    return tasks.some(task => {
      const taskDate = new Date(task.dueDate);
      return (
        taskDate.getDate() === day.getDate() &&
        taskDate.getMonth() === day.getMonth() &&
        taskDate.getFullYear() === day.getFullYear()
      );
    });
  };

  return (
    <div className="flex flex-col min-h-screen pb-16">
      <Navbar title="Kalender" />
      
      <main className="flex-1 px-4 pt-5">
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border"
            modifiers={{ 
              withTask: isDayWithTask
            }}
            modifiersStyles={{
              withTask: { 
                backgroundColor: 'rgba(0, 77, 51, 0.1)',
                fontWeight: 'bold',
                color: '#004d33' 
              }
            }}
            locale={sv}
          />
        </div>
        
        {date && (
          <div>
            <h2 className="text-lg font-medium mb-3">
              Uppgifter för {format(date, 'PPP', { locale: sv })}
            </h2>
            
            {tasksForSelectedDate.length > 0 ? (
              <div className="space-y-3">
                {tasksForSelectedDate.map(task => (
                  <div 
                    key={task.id}
                    className="task-card"
                  >
                    <div className="flex items-start">
                      <div className="mr-3">
                        <CalendarIcon className="h-5 w-5 text-appGreen" />
                      </div>
                      <div>
                        <h3 className="font-medium">{task.title}</h3>
                        {task.description && (
                          <p className="text-gray-600 text-sm mt-1">{task.description}</p>
                        )}
                        <div className="text-xs text-gray-500 mt-1">
                          Kategori: {task.category}
                        </div>
                      </div>
                      <div className="ml-auto">
                        {task.isCompleted ? (
                          <span className="text-xs bg-green-100 text-green-800 py-1 px-2 rounded-full">
                            Klar
                          </span>
                        ) : (
                          <span className="text-xs bg-amber-100 text-amber-800 py-1 px-2 rounded-full">
                            Pågående
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-gray-500">Inga uppgifter för detta datum</p>
              </div>
            )}
          </div>
        )}
      </main>
      
      <BottomNav activePath={activePath} onNavChange={setActivePath} />
    </div>
  );
};

export default CalendarPage;
