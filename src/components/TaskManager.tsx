
import React from 'react';
import BusinessOverview from '@/components/BusinessOverview';
import TaskListHeader from '@/components/TaskListHeader';
import TaskList from '@/components/TaskList';
import TaskDetail from '@/components/TaskDetail';
import { useTaskContext } from '@/components/TaskProvider';

const TaskManager = () => {
  const {
    selectedTask,
    selectedCompanies,
    setSelectedTask,
    setSelectedCompanies,
    handleTaskComplete,
    handleTaskClick,
    handleAddTask,
    getFilteredTasks,
    getUpcomingPayments,
  } = useTaskContext();

  const filteredTasks = getFilteredTasks();
  
  // Sort tasks by days remaining (most urgent first)
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    const daysRemainingA = Math.ceil((a.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    const daysRemainingB = Math.ceil((b.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return daysRemainingA - daysRemainingB;
  });
  
  const upcomingPayments = getUpcomingPayments();
  const hasUpcomingPayments = upcomingPayments.length > 0;

  const handleCompanySelectionChange = (companies: string[]) => {
    setSelectedCompanies(companies);
  };

  return (
    <>
      <BusinessOverview 
        accountBalance={2} 
        nextPaymentDate="26 maj"
        hasUpcomingPayments={hasUpcomingPayments}
      />
      
      <TaskListHeader 
        onAddTask={handleAddTask}
        taskCount={sortedTasks.length}
        selectedCompanies={selectedCompanies}
        onCompanySelectionChange={handleCompanySelectionChange}
      />
      
      <TaskList 
        tasks={sortedTasks}
        onTaskComplete={handleTaskComplete}
        onTaskClick={handleTaskClick}
      />

      {selectedTask && (
        <TaskDetail 
          task={selectedTask} 
          onClose={() => setSelectedTask(null)}
          onComplete={handleTaskComplete}
        />
      )}
    </>
  );
};

export default TaskManager;
