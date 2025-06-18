
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar as CalendarIcon, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { sv } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { Reminder } from '@/types/reminder';

interface EditReminderDialogProps {
  reminder: Reminder | null;
  open: boolean;
  onClose: () => void;
  onUpdate: (id: string, updates: Partial<Reminder>) => void;
  onDelete: (id: string) => void;
  categories: string[];
}

const EditReminderDialog = ({ 
  reminder, 
  open, 
  onClose, 
  onUpdate, 
  onDelete, 
  categories 
}: EditReminderDialogProps) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState<Date>();
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [showSnoozeOptions, setShowSnoozeOptions] = useState(false);

  // Reset form when reminder changes
  useEffect(() => {
    if (reminder) {
      setTitle(reminder.title);
      setDescription(reminder.description);
      setDueDate(reminder.dueDate);
      setCategory(reminder.category);
      setPriority(reminder.priority);
    }
  }, [reminder]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!reminder || !title || !dueDate || !category) return;

    const updates: Partial<Reminder> = {
      title,
      description,
      dueDate,
      category,
      priority,
      notifications: [], // Will be set by parent with fixed schedule
      updatedAt: new Date()
    };

    onUpdate(reminder.id, updates);
    onClose();
  };

  const handleSnooze = (minutes: number) => {
    if (!reminder) return;
    
    const newDate = new Date(reminder.dueDate.getTime() + minutes * 60000);
    onUpdate(reminder.id, { dueDate: newDate, updatedAt: new Date() });
    onClose();
  };

  const handleDelete = () => {
    if (!reminder) return;
    if (confirm('Är du säker på att du vill ta bort denna påminnelse?')) {
      onDelete(reminder.id);
      onClose();
    }
  };

  if (!reminder) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Redigera påminnelse</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Titel</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Beskrivning</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue />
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

          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center mb-2">
              <Clock className="h-4 w-4 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-blue-800">Fast notisschema</span>
            </div>
            <div className="text-xs text-blue-700 space-y-1">
              <div>• 3 dagar innan deadline</div>
              <div>• 2 dagar innan deadline</div>
              <div>• 1 dag innan deadline</div>
              <div>• På deadline</div>
              <div>• Sista varning (1 dag efter deadline)</div>
            </div>
          </div>

          {/* Snooze Options */}
          <div className="border-t pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowSnoozeOptions(!showSnoozeOptions)}
              className="w-full mb-2"
            >
              <Clock className="h-4 w-4 mr-2" />
              Snooze alternativ
            </Button>
            
            {showSnoozeOptions && (
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleSnooze(15)}
                >
                  +15 min
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleSnooze(60)}
                >
                  +1 timme
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleSnooze(1440)}
                >
                  +1 dag
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleSnooze(10080)}
                >
                  +1 vecka
                </Button>
              </div>
            )}
          </div>

          <div className="flex gap-2 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Avbryt
            </Button>
            <Button 
              type="button" 
              variant="destructive" 
              onClick={handleDelete}
              size="sm"
            >
              Ta bort
            </Button>
            <Button type="submit" className="flex-1">
              Uppdatera
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditReminderDialog;
