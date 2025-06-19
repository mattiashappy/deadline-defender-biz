
import React from 'react';
import Navbar from '@/components/Navbar';
import { useTaskContext } from '@/components/TaskProvider';
import { toast } from 'sonner';

const NotificationHandler = () => {
  const { getOverdueTasks, getFilteredTasks } = useTaskContext();

  const overdueTasks = getOverdueTasks();
  const hasOverdueTasks = overdueTasks.length > 0;

  const handleNotificationClick = () => {
    const filteredTasks = getFilteredTasks();
    const overdueTasks = filteredTasks.filter(task => !task.isCompleted && task.dueDate < new Date());
    
    if (overdueTasks.length > 0) {
      toast("Du har försenade uppgifter", {
        description: `${overdueTasks.length} uppgifter behöver din uppmärksamhet`,
        action: {
          label: "Visa",
          onClick: () => console.log("Visa försenade uppgifter")
        }
      });
    } else {
      toast("Inga försenade uppgifter", {
        description: "Du är helt i fas!"
      });
    }
  };

  return (
    <Navbar 
      hasNotifications={hasOverdueTasks}
      onNotificationClick={handleNotificationClick}
    />
  );
};

export default NotificationHandler;
