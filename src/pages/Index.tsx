import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Task } from '@/components/TaskCard';
import TaskDetail from '@/components/TaskDetail';
import BottomNav from '@/components/BottomNav';
import BusinessOverview from '@/components/BusinessOverview';
import TaskListHeader from '@/components/TaskListHeader';
import TaskList from '@/components/TaskList';
import { toast } from 'sonner';

// Mockdata för vårt första tillstånd med företagsinformation
const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Lämna in momsdeklaration',
    description: 'Lämna in kvartalsvis momsdeklaration för Q1.',
    dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
    category: 'Skatter',
    isCompleted: false,
    priority: 'high',
    amount: 8753,
    penaltyWarning: 'Om detta inte betalas in i tid riskerar du böter på 1250 kr',
    companyId: '1'
  },
  {
    id: '2',
    title: 'Betala arbetsgivaravgifter',
    description: 'Hantera månatliga arbetsgivaravgifter.',
    dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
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
    dueDate: new Date(2025, 6, 15), // Juli 15, 2025
    category: 'Tillstånd',
    isCompleted: false,
    priority: 'medium',
    companyId: '2'
  },
  {
    id: '4',
    title: 'Kvartalsrapport',
    description: 'Förbered Q2 finansiella rapporter.',
    dueDate: new Date(2025, 6, 31), // Juli 31, 2025
    category: 'Rapportering',
    isCompleted: true,
    priority: 'low',
    companyId: '2'
  },
  {
    id: '5',
    title: 'Förnya försäkring',
    description: 'Förnya företagets ansvarsförsäkring.',
    dueDate: new Date(2025, 5, 10), // Juni 10, 2025
    category: 'Försäkring',
    isCompleted: false,
    priority: 'high',
    amount: 4500,
    companyId: '3'
  }
];

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [activePath, setActivePath] = useState('/app');
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>(['1', '2', '3', '4', '5']); // All companies selected by default
  
  // Filtrera uppgifter baserat på valda bolag
  const filteredTasks = tasks.filter(task => 
    selectedCompanies.length === 0 || selectedCompanies.includes(task.companyId || '1')
  );
  
  // Beräkna antal försenade uppgifter
  const overdueTasks = filteredTasks.filter(task => !task.isCompleted && task.dueDate < new Date());
  const hasOverdueTasks = overdueTasks.length > 0;
  
  // Beräkna kommande betalningar
  const upcomingPayments = filteredTasks.filter(task => 
    !task.isCompleted && 
    task.dueDate >= new Date() && 
    task.amount && 
    task.amount > 0
  );
  const hasUpcomingPayments = upcomingPayments.length > 0;
  
  // Hantera uppgiftskomplettering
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
  
  // Hantera klick på uppgift
  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
  };
  
  // Visa notifikationstoast
  const handleNotificationClick = () => {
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
  
  // Mock-funktion för att lägga till en ny uppgift
  const handleAddTask = () => {
    toast("Skattekonto-avstämning", {
      description: "Baserat på skattekontots saldo kan du behöva betala 8 753 kr senast den 26:e. Vill du lägga till en banköverföringspåminnelse?",
      action: {
        label: "Lägg till",
        onClick: () => {
          // Lägg till en ny uppgift för banköverföring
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
  
  const handleCompanySelectionChange = (companies: string[]) => {
    setSelectedCompanies(companies);
  };
  
  return (
    <div className="flex flex-col min-h-screen pb-16">
      <Navbar 
        hasNotifications={hasOverdueTasks}
        onNotificationClick={handleNotificationClick}
      />
      
      <main className="flex-1 px-4 pt-5">
        <BusinessOverview 
          accountBalance={2} 
          nextPaymentDate="26 maj"
          hasUpcomingPayments={hasUpcomingPayments}
        />
        
        <TaskListHeader 
          onAddTask={handleAddTask}
          taskCount={filteredTasks.length}
          selectedCompanies={selectedCompanies}
          onCompanySelectionChange={handleCompanySelectionChange}
        />
        
        <TaskList 
          tasks={filteredTasks}
          onTaskComplete={handleTaskComplete}
          onTaskClick={handleTaskClick}
        />
      </main>
      
      <BottomNav activePath={activePath} onNavChange={setActivePath} />
      
      {selectedTask && (
        <TaskDetail 
          task={selectedTask} 
          onClose={() => setSelectedTask(null)}
          onComplete={handleTaskComplete}
        />
      )}
    </div>
  );
};

export default Index;
