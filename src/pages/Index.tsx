import React, { useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import CategorySelector from '@/components/CategorySelector';
import { Task } from '@/components/TaskCard';
import TaskDetail from '@/components/TaskDetail';
import BottomNav from '@/components/BottomNav';
import BusinessOverview from '@/components/BusinessOverview';
import TaskListHeader from '@/components/TaskListHeader';
import TaskList from '@/components/TaskList';
import CreateReminderDialog from '@/components/CreateReminderDialog';
import ReminderCard from '@/components/ReminderCard';
import ReminderFilters from '@/components/ReminderFilters';
import { Bell, Mail, Clock, Settings } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { Reminder, CreateReminderData, ReminderFilter, ViewMode } from '@/types/reminder';

// Mockdata för vårt första tillstånd
const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Lämna in momsdeklaration',
    description: 'Lämna in kvartalsvis momsdeklaration för Q1.',
    dueDate: new Date(2025, 5, 18), // Juni 18, 2025
    category: 'Skatter',
    isCompleted: false,
    priority: 'high',
    amount: 8753,
    penaltyWarning: 'Om detta inte betalas in i tid riskerar du böter på 1250 kr'
  },
  {
    id: '2',
    title: 'Betala arbetsgivaravgifter',
    description: 'Hantera månatliga arbetsgivaravgifter.',
    dueDate: new Date(2025, 4, 30), // Maj 30, 2025
    category: 'Lön',
    isCompleted: false,
    priority: 'medium',
    amount: 6420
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
    priority: 'high',
    amount: 4500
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

// Mock reminders data
const mockReminders: Reminder[] = [
  {
    id: 'r1',
    title: 'Månadsrapport Q2',
    description: 'Förbered och skicka in månadsrapporter för andra kvartalet.',
    dueDate: new Date(2025, 5, 15, 14, 0), // June 15, 2025, 14:00
    category: 'Rapportering',
    isCompleted: false,
    priority: 'high',
    notifications: [
      { id: 'n1', type: 'popup', triggerBefore: 1440, isActive: true },
      { id: 'n2', type: 'popup', triggerBefore: 60, isActive: true }
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'r2',
    title: 'Förnya företagsförsäkring',
    description: 'Kontrollera och förnya ansvarsförsäkringen.',
    dueDate: new Date(2025, 6, 1, 9, 0), // July 1, 2025, 09:00
    category: 'Försäkring',
    isCompleted: false,
    priority: 'medium',
    notifications: [
      { id: 'n3', type: 'popup', triggerBefore: 10080, isActive: true } // 1 week
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

const reminderCategories = ['Skatter', 'Lön', 'Tillstånd', 'Rapportering', 'Försäkring', 'Ekonomi'];

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [activePath, setActivePath] = useState('/app');
  const [reminders, setReminders] = useState<Reminder[]>(mockReminders);
  const [reminderFilter, setReminderFilter] = useState<ReminderFilter>({});
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedReminder, setSelectedReminder] = useState<Reminder | null>(null);
  
  // Alert settings state
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotificationsEnabled, setEmailNotificationsEnabled] = useState(false);
  const [reminderDays, setReminderDays] = useState(7);
  const [showAlertSettings, setShowAlertSettings] = useState(false);
  
  // Filtrera uppgifter baserat på aktiva kategorier
  const filteredTasks = tasks.filter(task => {
    // Filtrera efter kategori
    if (activeCategory !== 'all' && 
        task.category.toLowerCase() !== activeCategory) {
      return false;
    }
    
    return true;
  });
  
  // Beräkna antal försenade uppgifter
  const overdueTasks = tasks.filter(task => !task.isCompleted && task.dueDate < new Date());
  const hasOverdueTasks = overdueTasks.length > 0;
  
  // Beräkna kommande betalningar
  const upcomingPayments = tasks.filter(task => 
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
    const overdueTasks = tasks.filter(task => !task.isCompleted && task.dueDate < new Date());
    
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
            amount: 8753
          };
          
          setTasks([...tasks, newTask]);
          
          toast.success("Påminnelse tillagd", {
            description: "En påminnelse har lagts till i uppgiftslistan."
          });
        }
      }
    });
  };
  
  // Filter reminders based on current filter
  const filteredReminders = useMemo(() => {
    return reminders.filter(reminder => {
      if (reminderFilter.category && reminder.category !== reminderFilter.category) {
        return false;
      }
      
      if (reminderFilter.priority && reminder.priority !== reminderFilter.priority) {
        return false;
      }
      
      if (reminderFilter.searchQuery) {
        const query = reminderFilter.searchQuery.toLowerCase();
        return (
          reminder.title.toLowerCase().includes(query) ||
          reminder.description.toLowerCase().includes(query) ||
          reminder.category.toLowerCase().includes(query)
        );
      }
      
      return true;
    });
  }, [reminders, reminderFilter]);
  
  // Handle creating new reminder
  const handleCreateReminder = (reminderData: CreateReminderData) => {
    const newReminder: Reminder = {
      id: `reminder-${reminders.length + 1}`,
      ...reminderData,
      isCompleted: false,
      notifications: reminderData.notifications.map((notif, index) => ({
        ...notif,
        id: `notification-${Date.now()}-${index}`
      })),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    setReminders([...reminders, newReminder]);
    
    toast.success("Påminnelse skapad", {
      description: `"${reminderData.title}" har lagts till i dina påminnelser.`
    });
  };
  
  // Handle reminder completion
  const handleReminderComplete = (id: string) => {
    setReminders(prevReminders => 
      prevReminders.map(reminder => 
        reminder.id === id
          ? { ...reminder, isCompleted: !reminder.isCompleted, updatedAt: new Date() }
          : reminder
      )
    );
    
    const reminder = reminders.find(r => r.id === id);
    if (reminder) {
      toast(
        reminder.isCompleted 
          ? "Påminnelse markerad som ej klar" 
          : "Påminnelse slutförd", 
        {
          description: reminder.title,
        }
      );
    }
  };
  
  const handleReminderDaysChange = (days: number) => {
    setReminderDays(days);
    toast.success("Påminnelsetid uppdaterad", {
      description: `Standard påminnelsetid är nu ${days} dagar före deadline.`
    });
  };
  
  return (
    <div className="flex flex-col min-h-screen pb-16">
      <Navbar 
        hasNotifications={hasOverdueTasks}
        onNotificationClick={handleNotificationClick}
      />
      
      <main className="flex-1 px-4 pt-5">
        <BusinessOverview 
          accountBalance={-3500} 
          nextPaymentDate="26 maj"
          hasUpcomingPayments={hasUpcomingPayments}
        />
        
        <TaskListHeader 
          onAddTask={handleAddTask}
          taskCount={filteredTasks.length}
        />
        
        <CategorySelector 
          categories={categories} 
          activeCategory={activeCategory} 
          onCategoryChange={setActiveCategory} 
        />
        
        <TaskList 
          tasks={filteredTasks}
          onTaskComplete={handleTaskComplete}
          onTaskClick={handleTaskClick}
        />
        
        {/* Reminders Section */}
        <div className="mt-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-xl font-bold">Påminnelser & Aviseringar</h2>
              <p className="text-sm text-gray-500 mt-1">
                {filteredReminders.length} {filteredReminders.length === 1 ? 'påminnelse' : 'påminnelser'}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowAlertSettings(!showAlertSettings)}
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Settings className="h-4 w-4" />
                <span className="hidden sm:inline">Aviseringsinställningar</span>
              </button>
              <CreateReminderDialog 
                onCreateReminder={handleCreateReminder}
                categories={reminderCategories}
              />
            </div>
          </div>
          
          {/* Alert Settings Panel */}
          {showAlertSettings && (
            <div className="bg-white rounded-lg shadow mb-6 border border-gray-200">
              <div className="p-4 border-b">
                <h3 className="text-lg font-medium">Aviseringsinställningar</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Anpassa hur du vill bli påmind om kommande företagshändelser.
                </p>
              </div>
              
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center">
                  <Bell className="h-5 w-5 text-gray-500 mr-3" />
                  <span>Push-notiser</span>
                </div>
                <Switch
                  checked={notificationsEnabled}
                  onCheckedChange={setNotificationsEnabled}
                />
              </div>
              
              <div className="p-4 flex items-center justify-between border-t">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-gray-500 mr-3" />
                  <span>E-postnotiser</span>
                </div>
                <Switch
                  checked={emailNotificationsEnabled}
                  onCheckedChange={setEmailNotificationsEnabled}
                />
              </div>
              
              <div className="p-4 border-t">
                <div className="flex items-center mb-4">
                  <Clock className="h-5 w-5 text-gray-500 mr-3" />
                  <span>Standard påminnelsetid</span>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  {[3, 5, 7].map(days => (
                    <button
                      key={days}
                      className={`py-2 px-3 text-sm border rounded-lg transition-colors ${
                        reminderDays === days
                          ? 'bg-primary text-white border-primary'
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                      }`}
                      onClick={() => handleReminderDaysChange(days)}
                    >
                      {days} dagar
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          <ReminderFilters
            filter={reminderFilter}
            onFilterChange={setReminderFilter}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            categories={reminderCategories}
          />
          
          {viewMode === 'list' && (
            <div className="space-y-3">
              {filteredReminders.map(reminder => (
                <ReminderCard
                  key={reminder.id}
                  reminder={reminder}
                  onClick={setSelectedReminder}
                  onComplete={handleReminderComplete}
                />
              ))}
              
              {filteredReminders.length === 0 && (
                <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-gray-500">Inga påminnelser hittades</p>
                </div>
              )}
            </div>
          )}
          
          {viewMode === 'timeline' && (
            <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-gray-500">Tidslinjevy kommer snart...</p>
            </div>
          )}
          
          {viewMode === 'calendar' && (
            <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-gray-500">Kalendervy kommer snart...</p>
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
      
      {selectedReminder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
            <h3 className="text-lg font-bold mb-2">{selectedReminder.title}</h3>
            <p className="text-gray-600 mb-4">{selectedReminder.description}</p>
            <div className="space-y-2 text-sm">
              <p><strong>Kategori:</strong> {selectedReminder.category}</p>
              <p><strong>Prioritet:</strong> {selectedReminder.priority}</p>
              <p><strong>Förfaller:</strong> {selectedReminder.dueDate.toLocaleString('sv-SE')}</p>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleReminderComplete(selectedReminder.id)}
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
              >
                {selectedReminder.isCompleted ? 'Markera som ej klar' : 'Markera som klar'}
              </button>
              <button
                onClick={() => setSelectedReminder(null)}
                className="flex-1 bg-gray-500 text-white py-2 px-4 rounded hover:bg-gray-600"
              >
                Stäng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
