
import React from 'react';
import { Calendar, AlertCircle, CreditCard, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { sv } from 'date-fns/locale';

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate: Date;
  category: string;
  isCompleted: boolean;
  priority: 'high' | 'medium' | 'low';
  amount?: number; // Belopp att betala
  penaltyWarning?: string; // Ny egenskap för straffavgiftsvarning
}

interface TaskCardProps {
  task: Task;
  onComplete: (id: string) => void;
  onClick: (task: Task) => void;
}

const TaskCard = ({ task, onComplete, onClick }: TaskCardProps) => {
  const daysRemaining = Math.ceil((task.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  
  const deadlineClassName = 
    daysRemaining < 0 ? 'text-red-600 font-medium' :
    daysRemaining <= 3 ? 'text-amber-600 font-medium' :
    daysRemaining <= 7 ? 'text-amber-500' : 
    'text-gray-600';
  
  const priorityColor = 
    task.priority === 'high' ? 'bg-red-500' :
    task.priority === 'medium' ? 'bg-amber-500' : 
    'bg-green-500';
  
  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onComplete(task.id);
  };

  return (
    <div 
      className={cn(
        "bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200",
        task.isCompleted && "bg-gray-50 opacity-75"
      )}
      onClick={() => onClick(task)}
    >
      <div className="flex items-start">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className={cn("inline-block w-2 h-2 rounded-full", priorityColor)}></span>
            <h3 className={cn("font-medium", task.isCompleted && "line-through text-gray-500")}>
              {task.title}
            </h3>
          </div>
          
          {task.description && (
            <p className="text-gray-600 text-sm mt-1 line-clamp-2">{task.description}</p>
          )}
          
          <div className="flex items-center mt-3 space-x-4">
            <div className="flex items-center text-sm text-gray-500">
              <Calendar className="h-4 w-4 mr-1" />
              <span className={deadlineClassName}>
                {daysRemaining === 0 ? 'Förfaller idag' : 
                daysRemaining < 0 ? `Försenad med ${Math.abs(daysRemaining)} dagar` : 
                `${formatDistanceToNow(task.dueDate, { locale: sv })}`}
              </span>
            </div>
            
            {task.amount && (
              <div className="flex items-center text-sm font-medium text-gray-700">
                <CreditCard className="h-4 w-4 mr-1 text-gray-500" />
                {task.amount.toLocaleString('sv-SE')} kr
              </div>
            )}
          </div>
          
          {task.penaltyWarning && (
            <div className="flex items-start mt-2">
              <AlertCircle className="h-4 w-4 text-amber-500 mr-1 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-amber-700">{task.penaltyWarning}</p>
            </div>
          )}
        </div>
        
        <div className="ml-4" onClick={handleCheckboxClick}>
          <div className="relative w-6 h-6">
            <input 
              type="checkbox" 
              className="peer absolute w-full h-full opacity-0 cursor-pointer z-10"
              checked={task.isCompleted}
              onChange={() => {}} // Handled by parent onClick
            />
            <div className="border-2 border-gray-300 rounded-full w-6 h-6 flex items-center justify-center peer-checked:bg-appGreen peer-checked:border-appGreen transition-all">
              <svg 
                className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100"
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="4"
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
