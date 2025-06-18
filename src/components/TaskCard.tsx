import React from 'react';
import { Calendar, AlertCircle, CreditCard, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow, format } from 'date-fns';
import { sv } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate: Date;
  category: string;
  isCompleted: boolean;
  priority: 'high' | 'medium' | 'low';
  amount?: number;
  penaltyWarning?: string;
  companyId?: string;
}

interface TaskCardProps {
  task: Task;
  onComplete: (id: string) => void;
  onClick: (task: Task) => void;
}

const TaskCard = ({ task, onComplete, onClick }: TaskCardProps) => {
  const daysRemaining = Math.ceil((task.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  
  const getUrgencyColor = () => {
    if (daysRemaining < 0) return 'text-red-600';
    if (daysRemaining <= 3) return 'text-amber-600';
    if (daysRemaining <= 7) return 'text-amber-500';
    return 'text-gray-600';
  };

  const getUrgencyBgColor = () => {
    if (daysRemaining < 0) return 'border-red-200 bg-red-50';
    if (daysRemaining <= 3) return 'border-amber-200 bg-amber-50';
    if (daysRemaining <= 7) return 'border-amber-100 bg-amber-25';
    return 'border-gray-200 bg-white';
  };

  const getCountdownText = () => {
    if (daysRemaining === 0) return 'Förfaller idag';
    if (daysRemaining < 0) return `Försenad med ${Math.abs(daysRemaining)} dagar`;
    return formatDistanceToNow(task.dueDate, { locale: sv });
  };
  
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

  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onComplete(task.id);
  };

  return (
    <div 
      className={cn(
        "p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md",
        getUrgencyBgColor(),
        task.isCompleted && "opacity-60"
      )}
      onClick={() => onClick(task)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className={cn(
            "font-medium text-lg mb-1",
            task.isCompleted && "line-through"
          )}>
            {task.title}
          </h3>
          
          {task.description && (
            <p className="text-gray-600 text-sm mb-2 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>
        
        <div className="flex flex-col items-end gap-1">
          <Badge className={priorityColors[task.priority]} variant="secondary">
            {priorityLabels[task.priority]}
          </Badge>
          
          {!task.isCompleted && (
            <div className={cn("text-xs font-medium", getUrgencyColor())}>
              {getCountdownText()}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{format(task.dueDate, 'MMM d, yyyy', { locale: sv })}</span>
          </div>
          
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{format(task.dueDate, 'HH:mm')}</span>
          </div>
          
          <div className="flex items-center gap-1">
            <span>{task.category}</span>
          </div>

          {task.amount && (
            <div className="flex items-center gap-1 font-medium text-gray-700">
              <CreditCard className="h-4 w-4" />
              {task.amount.toLocaleString('sv-SE')} kr
            </div>
          )}
        </div>

        <div className="ml-4" onClick={handleCheckboxClick}>
          <div className="relative w-6 h-6">
            <input 
              type="checkbox" 
              className="peer absolute w-full h-full opacity-0 cursor-pointer z-10"
              checked={task.isCompleted}
              onChange={() => {}}
            />
            <div className="border-2 border-gray-300 rounded-full w-6 h-6 flex items-center justify-center peer-checked:bg-green-500 peer-checked:border-green-500 transition-all">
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

      {task.penaltyWarning && (
        <div className="flex items-start mt-3 pt-3 border-t border-gray-200">
          <AlertCircle className="h-4 w-4 text-amber-500 mr-1 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-amber-700">{task.penaltyWarning}</p>
        </div>
      )}

      {task.isCompleted && (
        <div className="mt-2 text-xs text-green-600 font-medium">
          ✓ Slutförd
        </div>
      )}
    </div>
  );
};

export default TaskCard;
