
import React from 'react';
import TaskCard, { Task } from '@/components/TaskCard';
import EmptyTasksList from '@/components/EmptyTasksList';

interface TaskListProps {
  tasks: Task[];
  onTaskComplete: (id: string) => void;
  onTaskClick: (task: Task) => void;
}

const TaskList = ({ tasks, onTaskComplete, onTaskClick }: TaskListProps) => {
  if (tasks.length === 0) {
    return <EmptyTasksList />;
  }
  
  return (
    <div className="mt-5 space-y-4">
      {tasks.map(task => (
        <TaskCard 
          key={task.id} 
          task={task} 
          onComplete={onTaskComplete}
          onClick={onTaskClick}
        />
      ))}
    </div>
  );
};

export default TaskList;
