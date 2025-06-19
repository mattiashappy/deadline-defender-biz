
export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate: Date;
  category: string;
  isCompleted: boolean;
  priority: 'high' | 'medium' | 'low';
  amount?: number;
  penaltyWarning?: string;
  companyId?: string;
}

export interface TaskContextType {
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
