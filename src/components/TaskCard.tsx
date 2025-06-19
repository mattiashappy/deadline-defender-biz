
import React from 'react';
import { cn } from '@/lib/utils';
import { Triangle } from 'lucide-react';
import { format } from 'date-fns';
import { sv } from 'date-fns/locale';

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
  const isOverdue = daysRemaining < 0;

  const getBorderColor = () => {
    if (isOverdue || daysRemaining <= 1) return 'border-red-500';
    if (daysRemaining <= 5) return 'border-red-400';
    if (daysRemaining <= 15) return 'border-orange-400';
    if (daysRemaining <= 20) return 'border-yellow-400';
    return 'border-blue-400';
  };

  const getStatusColor = () => {
    if (isOverdue || daysRemaining <= 1) return 'text-red-600';
    if (daysRemaining <= 5) return 'text-red-500';
    if (daysRemaining <= 15) return 'text-orange-500';
    if (daysRemaining <= 20) return 'text-yellow-600';
    return 'text-blue-500';
  };

  const getStatusBgColor = () => {
    if (isOverdue || daysRemaining <= 1) return 'bg-red-50';
    if (daysRemaining <= 5) return 'bg-red-50';
    if (daysRemaining <= 15) return 'bg-orange-50';
    if (daysRemaining <= 20) return 'bg-yellow-50';
    return 'bg-blue-50';
  };

  const getStatusText = () => {
    if (isOverdue) return `Försenad med ${Math.abs(daysRemaining)} dagar`;
    if (daysRemaining === 0) return 'Förfaller idag';
    return `${daysRemaining} dagar kvar`;
  };

  const shouldShowTriangle = daysRemaining === 1;

  return (
    <div 
      className={cn(
        "p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md bg-white",
        getBorderColor(),
        task.isCompleted && "opacity-60"
      )}
      onClick={() => onClick(task)}
    >
      <div className="flex gap-4">
        <div className="flex flex-col items-center text-center min-w-[40px]">
          <div className="text-lg font-bold text-gray-900">
            {format(task.dueDate, 'd', { locale: sv })}
          </div>
          <div className="text-xs text-gray-500 uppercase">
            {format(task.dueDate, 'MMM', { locale: sv })}
          </div>
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h3 className={cn(
              "font-medium text-base",
              task.isCompleted && "line-through"
            )}>
              {task.title}
            </h3>
            <div className="flex items-center gap-1">
              {shouldShowTriangle && (
                <Triangle className="h-3 w-3 text-red-600 fill-red-600" />
              )}
              <span className={cn(
                "text-xs font-medium px-2 py-1 rounded-full",
                getStatusBgColor(),
                getStatusColor()
              )}>
                {getStatusText()}
              </span>
            </div>
          </div>
          
          {task.description && (
            <p className="text-gray-600 text-sm">
              {task.description}
            </p>
          )}

          {task.isCompleted && (
            <div className="mt-2 text-xs text-green-600 font-medium">
              ✓ Slutförd
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
