
import React from 'react';
import { Calendar, Clock, AlertCircle, CreditCard } from 'lucide-react';
import { Task } from './TaskCard';
import { format, formatDistanceToNow } from 'date-fns';
import { sv } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface TaskDetailProps {
  task: Task | null;
  onClose: () => void;
  onComplete: (id: string) => void;
}

const TaskDetail = ({ task, onClose, onComplete }: TaskDetailProps) => {
  if (!task) return null;
  
  const daysRemaining = Math.ceil((task.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  
  const getUrgencyColor = () => {
    if (daysRemaining < 0) return 'text-red-600';
    if (daysRemaining <= 3) return 'text-amber-600';
    if (daysRemaining <= 7) return 'text-amber-500';
    return 'text-gray-600';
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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50 p-4 md:items-center">
      <div className="bg-white rounded-t-xl md:rounded-xl w-full max-w-md max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom">
        <div className="p-5">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-bold pr-4">{task.title}</h2>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 flex-shrink-0"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {task.description && (
            <div className="mb-4">
              <p className="text-gray-700">{task.description}</p>
            </div>
          )}

          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500">Prioritet</span>
              <Badge className={priorityColors[task.priority]} variant="secondary">
                {priorityLabels[task.priority]}
              </Badge>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500">Status</span>
              <div className={cn("text-sm font-medium", getUrgencyColor())}>
                {getCountdownText()}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500">Datum</span>
              <div className="flex items-center text-sm text-gray-700">
                <Calendar className="h-4 w-4 mr-1" />
                <span>{format(task.dueDate, 'MMM d, yyyy', { locale: sv })}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500">Tid</span>
              <div className="flex items-center text-sm text-gray-700">
                <Clock className="h-4 w-4 mr-1" />
                <span>{format(task.dueDate, 'HH:mm')}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500">Kategori</span>
              <div className="bg-gray-100 inline-block px-3 py-1 rounded-full text-sm">
                {task.category}
              </div>
            </div>

            {task.amount && (
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500">Belopp</span>
                <div className="flex items-center font-medium text-gray-700">
                  <CreditCard className="h-4 w-4 mr-1" />
                  {task.amount.toLocaleString('sv-SE')} kr
                </div>
              </div>
            )}
          </div>

          {task.penaltyWarning && (
            <div className="flex items-start mb-6 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertCircle className="h-4 w-4 text-amber-500 mr-2 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-amber-700">{task.penaltyWarning}</p>
            </div>
          )}
          
          <div className="pt-2">
            <Button 
              className={cn(
                "w-full",
                !task.isCompleted ? "bg-primary hover:bg-primary/90" : "bg-gray-300 hover:bg-gray-400"
              )}
              onClick={() => {
                onComplete(task.id);
                onClose();
              }}
            >
              {!task.isCompleted ? 'Markera som klar' : 'Markera som ej klar'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
