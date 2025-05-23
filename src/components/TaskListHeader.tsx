
import React from 'react';
import { Info } from 'lucide-react';
import TaskFilter from '@/components/TaskFilter';

interface TaskListHeaderProps {
  onAddTask: () => void;
  taskCount: number;
}

const TaskListHeader = ({ onAddTask, taskCount }: TaskListHeaderProps) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">Uppgifter</h2>
          <p className="text-sm text-gray-500 mt-1">
            {taskCount} {taskCount === 1 ? 'uppgift' : 'uppgifter'} att hantera
          </p>
        </div>
      </div>
      <TaskFilter />
    </div>
  );
};

export default TaskListHeader;
