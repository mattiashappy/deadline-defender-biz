
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, Calendar as CalendarIcon, Bell, X } from 'lucide-react';
import { format } from 'date-fns';
import { sv } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { CreateReminderData, ReminderNotification } from '@/types/reminder';

interface CreateReminderDialogProps {
  onCreateReminder: (reminder: CreateReminderData) => void;
  categories: string[];
}

const CreateReminderDialog = ({ onCreateReminder, categories }: CreateReminderDialogProps) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState<Date>();
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [notifications, setNotifications] = useState<Omit<ReminderNotification, 'id'>[]>([
    { type: 'popup', triggerBefore: 1440, isActive: true } // 1 day before
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !dueDate || !category) return;

    const reminderData: CreateReminderData = {
      title,
      description,
      dueDate,
      category,
      priority,
      notifications
    };

    onCreateReminder(reminderData);
    
    // Reset form
    setTitle('');
    setDescription('');
    setDueDate(undefined);
    setCategory('');
    setPriority('medium');
    setNotifications([{ type: 'popup', triggerBefore: 1440, isActive: true }]);
    setOpen(false);
  };

  const addNotification = () => {
    setNotifications([...notifications, { type: 'popup', triggerBefore: 60, isActive: true }]);
  };

  const removeNotification = (index: number) => {
    setNotifications(notifications.filter((_, i) => i !== index));
  };

  const updateNotification = (index: number, field: keyof Omit<ReminderNotification, 'id'>, value: any) => {
    const updated = notifications.map((notif, i) => 
      i === index ? { ...notif, [field]: value } : notif
    );
    setNotifications(updated);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Skapa påminnelse
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Skapa ny påminnelse</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Titel</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ange titel för påminnelsen..."
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Beskrivning</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Lägg till detaljer..."
              rows={3}
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Datum & tid</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !dueDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dueDate ? format(dueDate, 'PPP', { locale: sv }) : "Välj datum"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={dueDate}
                  onSelect={setDueDate}
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Kategori</label>
            <Select value={category} onValueChange={setCategory} required>
              <SelectTrigger>
                <SelectValue placeholder="Välj kategori" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Prioritet</label>
            <Select value={priority} onValueChange={(value: 'low' | 'medium' | 'high') => setPriority(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Låg</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">Hög</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium">Notifieringar</label>
              <Button type="button" variant="outline" size="sm" onClick={addNotification}>
                <Bell className="h-3 w-3 mr-1" />
                Lägg till
              </Button>
            </div>
            
            <div className="space-y-2">
              {notifications.map((notif, index) => (
                <div key={index} className="flex items-center gap-2 p-2 border rounded">
                  <Select 
                    value={notif.triggerBefore.toString()} 
                    onValueChange={(value) => updateNotification(index, 'triggerBefore', parseInt(value))}
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 min</SelectItem>
                      <SelectItem value="60">1 timme</SelectItem>
                      <SelectItem value="1440">1 dag</SelectItem>
                      <SelectItem value="10080">1 vecka</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm text-gray-600">innan</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeNotification(index)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1">
              Avbryt
            </Button>
            <Button type="submit" className="flex-1">
              Skapa påminnelse
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateReminderDialog;
