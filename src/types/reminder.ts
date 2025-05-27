
export interface Reminder {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  category: string;
  isCompleted: boolean;
  priority: 'low' | 'medium' | 'high';
  image?: string;
  notifications: ReminderNotification[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ReminderNotification {
  id: string;
  type: 'popup' | 'email' | 'push';
  triggerBefore: number; // minutes before due date
  isActive: boolean;
}

export interface ReminderFilter {
  category?: string;
  priority?: 'low' | 'medium' | 'high';
  dateRange?: {
    start: Date;
    end: Date;
  };
  searchQuery?: string;
}

export type ViewMode = 'list' | 'timeline' | 'calendar';

export interface CreateReminderData {
  title: string;
  description: string;
  dueDate: Date;
  category: string;
  priority: 'low' | 'medium' | 'high';
  image?: string;
  notifications: Omit<ReminderNotification, 'id'>[];
}
