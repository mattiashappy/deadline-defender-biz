
import React from 'react';
import { Task } from './TaskCard';

interface TaskStatsProps {
  tasks: Task[];
}

const TaskStats = ({ tasks }: TaskStatsProps) => {
  // Component now displays an empty container as the original stats have been removed
  return (
    <div className="mb-6">
      {/* Empty container - stats have been removed as requested */}
    </div>
  );
};

export default TaskStats;
