
import React from 'react';
import { cn } from '@/lib/utils';
import { Triangle } from 'lucide-react';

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
  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onComplete(task.id);
  };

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
      <div className="flex items-start justify-between">
        <div className="flex-1 pr-4">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={cn(
              "font-medium text-lg",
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
        </div>
        
        <div className="ml-4" onClick={handleCheckboxClick}>
          <div className="relative w-6 h-6">
            <input 
              type="checkbox" 
              className="peer absolute w-full h-6 opacity-0 cursor-pointer z-10"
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

      {task.isCompleted && (
        <div className="mt-2 text-xs text-green-600 font-medium">
          ✓ Slutförd
        </div>
      )}
    </div>
  );
};

export default TaskCard;
