
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Task } from '@/components/TaskCard';
import { toast } from 'sonner';

// Mock data for tasks
const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Momsdeklaration för maj 2025',
    description: 'Deklarationen ska vara inskickad senaste den 14 juli 2025.',
    dueDate: new Date(2025, 6, 14), // 14 juli 2025 (month is 0-indexed)
    category: 'Skatter',
    isCompleted: false,
    priority: 'high',
    amount: 8753,
    penaltyWarning: 'Om detta inte betalas in tid riskerar du böter på 1250 kr',
    companyId: '1'
  },
  {
    id: '2',
    title: 'Arbetsgivardeklaration för juni 2025',
    description: 'Deklarationen ska vara inskickad senast 14 juli 2025.',
    dueDate: new Date(2025, 6, 14), // 14 juli 2025 (month is 0-indexed)
    category: 'Lön',
    isCompleted: false,
    priority: 'high',
    amount: 6420,
    companyId: '1'
  },
  {
    id: '3',
    title: 'Förnya verksamhetstillstånd',
    description: 'Årlig förnyelse av verksamhetstillstånd.',
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days
    category: 'Tillstånd',
    isCompleted: false,
    priority: 'medium',
    companyId: '2'
  },
  {
    id: '4',
    title: 'Kvartalsrapport',
    description: 'Förbered Q2 finansiella rapporter.',
    dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days
    category: 'Rapportering',
    isCompleted: false,
    priority: 'low',
    companyId: '3'
  },
  {
    id: '5',
    title: 'Förnya försäkring',
    description: 'Förnya företagets ansvarsförsäkring.',
    dueDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000), // 25 days
    category: 'Försäkring',
    isCompleted: false,
    priority: 'high',
    amount: 4500,
    companyId: '4'
  },
  {
    id: '6',
    title: 'Skicka årsredovisning',
    description: 'Annual financial report submission.',
    dueDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000), // 20 days
    category: 'Rapportering',
    isCompleted: false,
    priority: 'medium',
    companyId: '5'
  }
];

interface TaskContextType {
  tasks: Task[];
  selectedTask: Task | null;
  selectedCompanies: string[];
  setSelectedTask: (task: Task | null) => void;
  setSelectedCompanies: (companies: string[]) => void;
  handleTaskComplete: (id: string) => void;
  handleTaskClick: (task: Task) => void;
  handleAddTask: () => void;
  getFilteredTasks: () => Task[];
  getOverdueTasks: () => Task[];
  getUpcomingPayments: () => Task[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider = ({ children }: TaskProviderProps) => {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>(['1', '2', '3', '4', '5']);

  const getFilteredTasks = () => {
    return tasks.filter(task => 
      selectedCompanies.length === 0 || selectedCompanies.includes(task.companyId || '1')
    );
  };

  const getOverdueTasks = () => {
    const filteredTasks = getFilteredTasks();
    return filteredTasks.filter(task => !task.isCompleted && task.dueDate < new Date());
  };

  const getUpcomingPayments = () => {
    const filteredTasks = getFilteredTasks();
    return filteredTasks.filter(task => 
      !task.isCompleted && 
      task.dueDate >= new Date() && 
      task.amount && 
      task.amount > 0
    );
  };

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

  const value: TaskContextType = {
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

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};
