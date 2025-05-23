
import React from 'react';
import { Calendar, Clock, AlertCircle, FileText, X } from 'lucide-react';
import { Task } from './TaskCard';
import { format } from 'date-fns';
import { sv } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TaskDetailProps {
  task: Task | null;
  onClose: () => void;
  onComplete: (id: string) => void;
}

const TaskDetail = ({ task, onClose, onComplete }: TaskDetailProps) => {
  if (!task) return null;
  
  const daysRemaining = Math.ceil((task.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  
  const deadlineClassName = 
    daysRemaining <= 3 ? 'deadline-urgent' :
    daysRemaining <= 7 ? 'deadline-approaching' : 
    'deadline-safe';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50 p-4 md:items-center">
      <div className="bg-white rounded-t-xl md:rounded-xl w-full max-w-md max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom">
        <div className="p-5">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-bold">{task.title}</h2>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="mb-4 py-2 border-y">
            <div className={cn("flex items-center text-sm mb-2", deadlineClassName)}>
              <Calendar className="h-4 w-4 mr-2" />
              <span>
                {daysRemaining === 0 ? 'Förfaller idag' : 
                 daysRemaining < 0 ? `Försenad med ${Math.abs(daysRemaining)} dagar` : 
                 `Förfaller om ${daysRemaining} dagar`}
              </span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="h-4 w-4 mr-2" />
              <span>{format(task.dueDate, 'PPP', { locale: sv })}</span>
            </div>
          </div>
          
          <div className="mb-6">
            <div className="text-sm font-medium text-gray-500 mb-1">Kategori</div>
            <div className="bg-gray-100 inline-block px-3 py-1 rounded-full text-sm">
              {task.category}
            </div>
          </div>
          
          {task.description && (
            <div className="mb-6">
              <div className="text-sm font-medium text-gray-500 mb-1">Beskrivning</div>
              <div className="text-gray-700">
                {task.description}
              </div>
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
