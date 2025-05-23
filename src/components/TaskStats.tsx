
import React from 'react';
import { Task } from './TaskCard';

interface TaskStatsProps {
  tasks: Task[];
}

const TaskStats = ({ tasks }: TaskStatsProps) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.isCompleted).length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  // Hitta förfallna uppgifter (exklusive slutförda)
  const overdueTasks = tasks.filter(
    task => !task.isCompleted && task.dueDate < new Date()
  ).length;
  
  // Hitta uppgifter med deadline idag
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayEnd = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59);
  
  const dueTodayTasks = tasks.filter(
    task => !task.isCompleted && 
    task.dueDate >= todayStart && 
    task.dueDate <= todayEnd
  ).length;

  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-sm">
        <div className="text-sm text-gray-500">Försenade</div>
        <div className={`text-xl font-bold ${overdueTasks > 0 ? 'text-red-500' : 'text-gray-700'}`}>
          {overdueTasks}
        </div>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-sm">
        <div className="text-sm text-gray-500">Idag</div>
        <div className={`text-xl font-bold ${dueTodayTasks > 0 ? 'text-amber-500' : 'text-gray-700'}`}>
          {dueTodayTasks}
        </div>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-sm">
        <div className="text-sm text-gray-500">Slutförda</div>
        <div className="text-xl font-bold text-appGreen">{completionRate}%</div>
      </div>
    </div>
  );
};

export default TaskStats;
