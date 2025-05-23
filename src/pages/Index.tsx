
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import TaskFilter from '@/components/TaskFilter';
import CategorySelector from '@/components/CategorySelector';
import TaskCard, { Task } from '@/components/TaskCard';
import TaskDetail from '@/components/TaskDetail';
import TaskStats from '@/components/TaskStats';
import BottomNav from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';

// Mock data for our initial state
const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Lämna in momsdeklaration',
    description: 'Lämna in kvartalsvis momsdeklaration för Q1.',
    dueDate: new Date(2025, 5, 18), // Juni 18, 2025
    category: 'Skatter',
    isCompleted: false,
    priority: 'high'
  },
  {
    id: '2',
    title: 'Betala arbetsgivaravgifter',
    description: 'Hantera månatliga arbetsgivaravgifter.',
    dueDate: new Date(2025, 4, 30), // Maj 30, 2025
    category: 'Lön',
    isCompleted: false,
    priority: 'medium'
  },
  {
    id: '3',
    title: 'Förnya verksamhetstillstånd',
    description: 'Årlig förnyelse av verksamhetstillstånd.',
    dueDate: new Date(2025, 6, 15), // Juli 15, 2025
    category: 'Tillstånd',
    isCompleted: false,
    priority: 'medium'
  },
  {
    id: '4',
    title: 'Kvartalsrapport',
    description: 'Förbered Q2 finansiella rapporter.',
    dueDate: new Date(2025, 6, 31), // Juli 31, 2025
    category: 'Rapportering',
    isCompleted: true,
    priority: 'low'
  },
  {
    id: '5',
    title: 'Förnya försäkring',
    description: 'Förnya företagets ansvarsförsäkring.',
    dueDate: new Date(2025, 5, 10), // Juni 10, 2025
    category: 'Försäkring',
    isCompleted: false,
    priority: 'high'
  }
];

const categories = [
  { id: 'all', name: 'Alla', count: 5 },
  { id: 'taxes', name: 'Skatter', count: 1 },
  { id: 'payroll', name: 'Lön', count: 1 },
  { id: 'licenses', name: 'Tillstånd', count: 1 },
  { id: 'reporting', name: 'Rapportering', count: 1 },
  { id: 'insurance', name: 'Försäkring', count: 1 }
];

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [activePath, setActivePath] = useState('/app');
  
  // Filter tasks based on active filter and category
  const filteredTasks = tasks.filter(task => {
    // Filter by category first
    if (activeCategory !== 'all' && 
        task.category.toLowerCase() !== activeCategory) {
      return false;
    }
    
    // Then apply the active filter
    switch (activeFilter) {
      case 'upcoming':
        return !task.isCompleted && task.dueDate >= new Date();
      case 'overdue':
        return !task.isCompleted && task.dueDate < new Date();
      default:
        return true;
    }
  });
  
  // Handle task completion toggle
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
  
  // Handle task click
  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
  };
  
  // Show notification toast
  const handleNotificationClick = () => {
    const overdueTasks = tasks.filter(task => !task.isCompleted && task.dueDate < new Date());
    
    if (overdueTasks.length > 0) {
      toast("Du har försenade uppgifter", {
        description: `${overdueTasks.length} uppgifter behöver din uppmärksamhet`,
        action: {
          label: "Visa",
          onClick: () => setActiveFilter('overdue')
        }
      });
    } else {
      toast("Inga försenade uppgifter", {
        description: "Du är helt i fas!"
      });
    }
  };
  
  // Mock function for adding a new task
  const handleAddTask = () => {
    toast("Kommer snart!", {
      description: "Funktionen att skapa uppgifter kommer i nästa uppdatering",
    });
  };
  
  const hasOverdueTasks = tasks.some(task => !task.isCompleted && task.dueDate < new Date());

  return (
    <div className="flex flex-col min-h-screen pb-16">
      <Navbar 
        hasNotifications={hasOverdueTasks}
        onNotificationClick={handleNotificationClick}
      />
      
      <main className="flex-1 px-4 pt-5">
        <TaskStats tasks={tasks} />
        
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Uppgifter</h2>
          <Button 
            size="sm" 
            className="bg-appGreen hover:bg-appGreen-light"
            onClick={handleAddTask}
          >
            <Plus size={16} className="mr-1" />
            Lägg till
          </Button>
        </div>
        
        <TaskFilter activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        
        <CategorySelector 
          categories={categories} 
          activeCategory={activeCategory} 
          onCategoryChange={setActiveCategory} 
        />
        
        <div className="mt-5 space-y-4">
          {filteredTasks.length > 0 ? (
            filteredTasks.map(task => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onComplete={handleTaskComplete}
                onClick={handleTaskClick}
              />
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p>Inga uppgifter hittades</p>
              <p className="text-sm mt-1">Justera dina filter eller lägg till en ny uppgift</p>
            </div>
          )}
        </div>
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
