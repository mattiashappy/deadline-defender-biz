
import React from 'react';
import { Calendar, AlertCircle } from 'lucide-react';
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
}

interface TaskCardProps {
  task: Task;
  onComplete: (id: string) => void;
  onClick: (task: Task) => void;
}

const TaskCard = ({ task, onComplete, onClick }: TaskCardProps) => {
  const daysRemaining = Math.ceil((task.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  
  const deadlineClassName = 
    daysRemaining <= 3 ? 'deadline-urgent' :
    daysRemaining <= 7 ? 'deadline-approaching' : 
    'deadline-safe';
  
  const priorityColor = 
    task.priority === 'high' ? 'bg-red-500' :
    task.priority === 'medium' ? 'bg-amber-500' : 
    'bg-green-500';
  
  return (
    <div 
      className={cn(
        "task-card flex items-start",
        task.isCompleted && "bg-gray-50 opacity-60"
      )}
      onClick={() => onClick(task)}
    >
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
        <div className="flex items-center text-sm mt-2 text-gray-500">
          <Calendar className="h-4 w-4 mr-1" />
          <span className={deadlineClassName}>
            {daysRemaining === 0 ? 'Förfaller idag' : 
             daysRemaining < 0 ? `Försenad med ${Math.abs(daysRemaining)} dagar` : 
             `Förfaller om ${formatDistanceToNow(task.dueDate, { addSuffix: false, locale: sv })}`}
          </span>
        </div>
        {task.amount && (
          <div className="text-sm mt-1 font-medium text-gray-700">
            Belopp: {task.amount.toLocaleString('sv-SE')} kr
          </div>
        )}
      </div>
      <div className="ml-4">
        <div className="relative w-6 h-6">
          <input 
            type="checkbox" 
            className="peer absolute w-full h-full opacity-0 cursor-pointer z-10"
            checked={task.isCompleted}
            onChange={() => onComplete(task.id)}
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
  );
};

export default TaskCard;
