
import React from 'react';
import TaskCard, { Task } from '@/components/TaskCard';
import EmptyTasksList from '@/components/EmptyTasksList';
import { format, isToday, isTomorrow, addDays, isSameDay, isBefore } from 'date-fns';
import { sv } from 'date-fns/locale';

interface TaskListProps {
  tasks: Task[];
  onTaskComplete: (id: string) => void;
  onTaskClick: (task: Task) => void;
}

type GroupedTasks = {
  [key: string]: Task[];
};

const TaskList = ({ tasks, onTaskComplete, onTaskClick }: TaskListProps) => {
  if (tasks.length === 0) {
    return <EmptyTasksList />;
  }

  // Gruppera uppgifterna baserat på datum
  const groupTasksByDate = (): GroupedTasks => {
    const grouped: GroupedTasks = {
      'Försenade': [],
      'Idag': [],
      'Imorgon': [],
      'Kommande veckan': [],
      'Senare': []
    };
    
    const today = new Date();
    const nextWeek = addDays(today, 7);
    
    tasks.forEach(task => {
      if (!task.isCompleted && isBefore(task.dueDate, today) && !isSameDay(task.dueDate, today)) {
        grouped['Försenade'].push(task);
      } else if (isToday(task.dueDate)) {
        grouped['Idag'].push(task);
      } else if (isTomorrow(task.dueDate)) {
        grouped['Imorgon'].push(task);
      } else if (isBefore(task.dueDate, nextWeek)) {
        grouped['Kommande veckan'].push(task);
      } else {
        grouped['Senare'].push(task);
      }
    });
    
    // Ta bort tomma grupper
    return Object.fromEntries(
      Object.entries(grouped).filter(([_, tasks]) => tasks.length > 0)
    );
  };
  
  const groupedTasks = groupTasksByDate();
  
  return (
    <div className="mt-5 space-y-6">
      {Object.entries(groupedTasks).map(([group, groupTasks]) => (
        <div key={group}>
          <h3 className="text-sm font-medium text-gray-500 mb-3">{group}</h3>
          <div className="space-y-3">
            {groupTasks.map(task => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onComplete={onTaskComplete}
                onClick={onTaskClick}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
