
import { useState, useCallback } from 'react';
import { Task } from '@/types/task';
import { mockTasks } from '@/data/mockTasks';
import { toast } from 'sonner';

export const useTaskManager = () => {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>(['1', '2', '3', '4', '5']);

  const getFilteredTasks = useCallback(() => {
    return tasks.filter(task => 
      selectedCompanies.length === 0 || selectedCompanies.includes(task.companyId || '1')
    );
  }, [tasks, selectedCompanies]);

  const getOverdueTasks = useCallback(() => {
    const filteredTasks = getFilteredTasks();
    return filteredTasks.filter(task => !task.isCompleted && task.dueDate < new Date());
  }, [getFilteredTasks]);

  const getUpcomingPayments = useCallback(() => {
    const filteredTasks = getFilteredTasks();
    return filteredTasks.filter(task => 
      !task.isCompleted && 
      task.dueDate >= new Date() && 
      task.amount && 
      task.amount > 0
    );
  }, [getFilteredTasks]);

  const handleTaskComplete = (id: string) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === id
          ? { ...task, isCompleted: !task.isCompleted }
          : task
      )
    );
    
    const taskToUpdate = tasks.find(task => task.id === id);
    if (taskToUpdate) {
      toast(
        taskToUpdate.isCompleted 
          ? "Uppgift markerad som ej klar" 
          : "Uppgift markerad som klar", 
        {
          description: taskToUpdate.title,
        }
      );
    }
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
  };

  const handleAddTask = () => {
    toast("Skattekonto-avstämning", {
      description: "Baserat på skattekontots saldo kan du behöva betala 8 753 kr senast den 26:e. Vill du lägga till en banköverföringspåminnelse?",
      action: {
        label: "Lägg till",
        onClick: () => {
          const newTask: Task = {
            id: `task-${tasks.length + 1}`,
            title: "Betala in till skattekontot",
            description: "Inbetalning till skattekontot för att undvika underskott.",
            dueDate: new Date(2025, 4, 25), // 25 maj, 2025
            category: "Skatter",
            isCompleted: false,
            priority: "high",
            amount: 8753,
            companyId: selectedCompanies[0] || '1'
          };
          
          setTasks([...tasks, newTask]);
          
          toast.success("Påminnelse tillagd", {
            description: "En påminnelse har lagts till i uppgiftslistan."
          });
        }
      }
    });
  };

  return {
    tasks,
    selectedTask,
    selectedCompanies,
    setSelectedTask,
    setSelectedCompanies,
    handleTaskComplete,
    handleTaskClick,
    handleAddTask,
    getFilteredTasks,
    getOverdueTasks,
    getUpcomingPayments,
  };
};
