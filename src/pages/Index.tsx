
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
    title: 'Submit VAT Return',
    description: 'File quarterly VAT return for Q1.',
    dueDate: new Date(2025, 5, 18), // June 18, 2025
    category: 'Taxes',
    isCompleted: false,
    priority: 'high'
  },
  {
    id: '2',
    title: 'Pay Employee Taxes',
    description: 'Process monthly employee tax withholding.',
    dueDate: new Date(2025, 4, 30), // May 30, 2025
    category: 'Payroll',
    isCompleted: false,
    priority: 'medium'
  },
  {
    id: '3',
    title: 'Renew Business License',
    description: 'Annual business license renewal due.',
    dueDate: new Date(2025, 6, 15), // July 15, 2025
    category: 'Licenses',
    isCompleted: false,
    priority: 'medium'
  },
  {
    id: '4',
    title: 'Quarterly Financial Report',
    description: 'Prepare Q2 financial statements.',
    dueDate: new Date(2025, 6, 31), // July 31, 2025
    category: 'Reporting',
    isCompleted: true,
    priority: 'low'
  },
  {
    id: '5',
    title: 'Insurance Renewal',
    description: 'Renew business liability insurance.',
    dueDate: new Date(2025, 5, 10), // June 10, 2025
    category: 'Insurance',
    isCompleted: false,
    priority: 'high'
  }
];

const categories = [
  { id: 'all', name: 'All', count: 5 },
  { id: 'taxes', name: 'Taxes', count: 1 },
  { id: 'payroll', name: 'Payroll', count: 1 },
  { id: 'licenses', name: 'Licenses', count: 1 },
  { id: 'reporting', name: 'Reporting', count: 1 },
  { id: 'insurance', name: 'Insurance', count: 1 }
];

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [activePath, setActivePath] = useState('/');
  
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
          ? "Task marked as incomplete" 
          : "Task marked as complete", 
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
      toast("You have overdue tasks", {
        description: `${overdueTasks.length} tasks need your attention`,
        action: {
          label: "View",
          onClick: () => setActiveFilter('overdue')
        }
      });
    } else {
      toast("No overdue tasks", {
        description: "You're all caught up!"
      });
    }
  };
  
  // Mock function for adding a new task
  const handleAddTask = () => {
    toast("Coming soon!", {
      description: "Task creation will be available in the next update",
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
          <h2 className="text-xl font-bold">Tasks</h2>
          <Button 
            size="sm" 
            className="bg-appGreen hover:bg-appGreen-light"
            onClick={handleAddTask}
          >
            <Plus size={16} className="mr-1" />
            Add Task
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
              <p>No tasks found</p>
              <p className="text-sm mt-1">Adjust your filters or add a new task</p>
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
