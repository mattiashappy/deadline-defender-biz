
import React from 'react';
import { cn } from '@/lib/utils';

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

  return (
    <div 
      className={cn(
        "p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md bg-white border-gray-200",
        task.isCompleted && "opacity-60"
      )}
      onClick={() => onClick(task)}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 pr-4">
          <h3 className={cn(
            "font-medium text-lg mb-1",
            task.isCompleted && "line-through"
          )}>
            {task.title}
          </h3>
          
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

      {task.isCompleted && (
        <div className="mt-2 text-xs text-green-600 font-medium">
          ✓ Slutförd
        </div>
      )}
    </div>
  );
};

export default TaskCard;
