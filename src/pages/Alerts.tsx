
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { Bell, Mail, Clock, Settings, AlertTriangle } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import CreateReminderDialog from '@/components/CreateReminderDialog';
import ReminderCard from '@/components/ReminderCard';
import ReminderFilters from '@/components/ReminderFilters';
import ReminderCalendar from '@/components/ReminderCalendar';
import EditReminderDialog from '@/components/EditReminderDialog';
import { Reminder, CreateReminderData, ReminderFilter, ViewMode } from '@/types/reminder';

// Mock reminders data with fixed escalating notifications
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
      { id: 'n1', type: 'popup', triggerBefore: 4320, isActive: true }, // 3 days
      { id: 'n2', type: 'popup', triggerBefore: 2880, isActive: true }, // 2 days
      { id: 'n3', type: 'popup', triggerBefore: 1440, isActive: true }, // 1 day
      { id: 'n4', type: 'popup', triggerBefore: 0, isActive: true }, // deadline
      { id: 'n5', type: 'popup', triggerBefore: -1440, isActive: true } // 1 day after (final warning)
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
      { id: 'n6', type: 'popup', triggerBefore: 4320, isActive: true }, // 3 days
      { id: 'n7', type: 'popup', triggerBefore: 2880, isActive: true }, // 2 days
      { id: 'n8', type: 'popup', triggerBefore: 1440, isActive: true }, // 1 day
      { id: 'n9', type: 'popup', triggerBefore: 0, isActive: true }, // deadline
      { id: 'n10', type: 'popup', triggerBefore: -1440, isActive: true } // 1 day after (final warning)
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

const reminderCategories = ['Skatter', 'Lön', 'Tillstånd', 'Rapportering', 'Försäkring', 'Ekonomi'];

const AlertsPage = () => {
  const [activePath, setActivePath] = useState('/alerts');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotificationsEnabled, setEmailNotificationsEnabled] = useState(false);
  const [showAlertSettings, setShowAlertSettings] = useState(false);
  const [reminders, setReminders] = useState<Reminder[]>(mockReminders);
  const [reminderFilter, setReminderFilter] = useState<ReminderFilter>({});
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedReminder, setSelectedReminder] = useState<Reminder | null>(null);
  const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);
  const [showPushWarning, setShowPushWarning] = useState(false);
  
  // Show warning when push notifications are disabled
  useEffect(() => {
    if (!notificationsEnabled) {
      setShowPushWarning(true);
    } else {
      setShowPushWarning(false);
    }
  }, [notificationsEnabled]);

  const handleNotificationsToggle = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    
    if (!enabled) {
      toast.error("Push-notiser inaktiverade", {
        description: "Du riskerar att missa viktiga deadlines och kan få straffavgifter enligt Skatteverkets regler."
      });
    } else {
      toast.success("Push-notiser aktiverade", {
        description: "Du kommer nu få påminnelser enligt det fasta schemat."
      });
    }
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
  
  // Handle creating new reminder with fixed escalating schedule
  const handleCreateReminder = (reminderData: CreateReminderData) => {
    const fixedNotifications = [
      { type: 'popup' as const, triggerBefore: 4320, isActive: true }, // 3 days
      { type: 'popup' as const, triggerBefore: 2880, isActive: true }, // 2 days
      { type: 'popup' as const, triggerBefore: 1440, isActive: true }, // 1 day
      { type: 'popup' as const, triggerBefore: 0, isActive: true }, // deadline
      { type: 'popup' as const, triggerBefore: -1440, isActive: true } // 1 day after (final warning)
    ];

    const newReminder: Reminder = {
      id: `reminder-${reminders.length + 1}`,
      ...reminderData,
      isCompleted: false,
      notifications: fixedNotifications.map((notif, index) => ({
        ...notif,
        id: `notification-${Date.now()}-${index}`
      })),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    setReminders([...reminders, newReminder]);
    
    toast.success("Påminnelse skapad", {
      description: `"${reminderData.title}" har lagts till med fast eskalerande schema.`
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

  // Handle reminder update with fixed notifications
  const handleReminderUpdate = (id: string, updates: Partial<Reminder>) => {
    // Ensure notifications always follow the fixed schedule
    if (updates.notifications) {
      const fixedNotifications = [
        { type: 'popup' as const, triggerBefore: 4320, isActive: true }, // 3 days
        { type: 'popup' as const, triggerBefore: 2880, isActive: true }, // 2 days
        { type: 'popup' as const, triggerBefore: 1440, isActive: true }, // 1 day
        { type: 'popup' as const, triggerBefore: 0, isActive: true }, // deadline
        { type: 'popup' as const, triggerBefore: -1440, isActive: true } // 1 day after (final warning)
      ];
      
      updates.notifications = fixedNotifications.map((notif, index) => ({
        ...notif,
        id: `notification-${Date.now()}-${index}`
      }));
    }

    setReminders(prevReminders =>
      prevReminders.map(reminder =>
        reminder.id === id
          ? { ...reminder, ...updates }
          : reminder
      )
    );
    
    toast.success("Påminnelse uppdaterad", {
      description: "Ändringarna har sparats med fast notisschema."
    });
  };

  // Handle reminder deletion
  const handleReminderDelete = (id: string) => {
    setReminders(prevReminders => 
      prevReminders.filter(reminder => reminder.id !== id)
    );
    
    toast.success("Påminnelse borttagen", {
      description: "Påminnelsen har tagits bort."
    });
  };

  // Handle reminder click for editing
  const handleReminderClick = (reminder: Reminder) => {
    setEditingReminder(reminder);
  };

  return (
    <div className="flex flex-col min-h-screen pb-16">
      <Navbar title="Påminnelser" />
      
      <main className="flex-1 px-4 pt-5">
        {/* Push Notification Warning */}
        {showPushWarning && (
          <Alert className="mb-4 border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              <strong>Viktigt:</strong> Push-notiser är inaktiverade. Du riskerar att missa betalningsdeadlines vilket kan leda till straffavgifter enligt Skatteverkets bestämmelser. Aktivera push-notiser för att undvika förseningsavgifter.
              <Button 
                variant="outline" 
                size="sm" 
                className="ml-2 border-red-300 text-red-700 hover:bg-red-100"
                onClick={() => setNotificationsEnabled(true)}
              >
                Aktivera nu
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Alert Settings Panel */}
        <div className="bg-white rounded-lg shadow mb-6 border border-gray-200">
          <div className="p-4 border-b">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium">Aviseringsinställningar</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Fast eskalerande schema: 3 dagar → 2 dagar → 1 dag → deadline → sista varning
                </p>
              </div>
              <button
                onClick={() => setShowAlertSettings(!showAlertSettings)}
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>
          
          {showAlertSettings && (
            <>
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center">
                  <Bell className="h-5 w-5 text-gray-500 mr-3" />
                  <div>
                    <span className="font-medium">Push-notiser</span>
                    <p className="text-xs text-gray-500">Obligatorisk för att undvika straffavgifter</p>
                  </div>
                </div>
                <Switch
                  checked={notificationsEnabled}
                  onCheckedChange={handleNotificationsToggle}
                />
              </div>
              
              <div className="p-4 flex items-center justify-between border-t">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-gray-500 mr-3" />
                  <div>
                    <span>E-postnotiser</span>
                    <p className="text-xs text-gray-500">Kompletterande notiser via e-post</p>
                  </div>
                </div>
                <Switch
                  checked={emailNotificationsEnabled}
                  onCheckedChange={setEmailNotificationsEnabled}
                />
              </div>
              
              <div className="p-4 border-t">
                <div className="flex items-center mb-4">
                  <Clock className="h-5 w-5 text-gray-500 mr-3" />
                  <span>Fast notisschema</span>
                </div>
                
                <div className="text-sm text-gray-600 space-y-1">
                  <div>• 3 dagar innan deadline</div>
                  <div>• 2 dagar innan deadline</div>
                  <div>• 1 dag innan deadline</div>
                  <div>• På deadline</div>
                  <div>• Sista varning (1 dag efter deadline)</div>
                </div>
              </div>
            </>
          )}
        </div>
        
        {/* Reminders Section */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-xl font-bold">Påminnelser</h2>
              <p className="text-sm text-gray-500 mt-1">
                {filteredReminders.length} {filteredReminders.length === 1 ? 'påminnelse' : 'påminnelser'}
              </p>
            </div>
            <CreateReminderDialog 
              onCreateReminder={handleCreateReminder}
              categories={reminderCategories}
            />
          </div>
          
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
                  onClick={handleReminderClick}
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
            <ReminderCalendar
              reminders={filteredReminders}
              onReminderClick={handleReminderClick}
            />
          )}
        </div>
      </main>
      
      <BottomNav activePath={activePath} onNavChange={setActivePath} />
      
      {/* Edit Reminder Dialog */}
      <EditReminderDialog
        reminder={editingReminder}
        open={!!editingReminder}
        onClose={() => setEditingReminder(null)}
        onUpdate={handleReminderUpdate}
        onDelete={handleReminderDelete}
        categories={reminderCategories}
      />
    </div>
  );
};

export default AlertsPage;
