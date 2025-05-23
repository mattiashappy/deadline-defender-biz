
import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface TaskListHeaderProps {
  onAddTask: () => void;
}

const TaskListHeader = ({ onAddTask }: TaskListHeaderProps) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-bold">Uppgifter</h2>
      <Button 
        size="sm" 
        className="bg-appGreen hover:bg-appGreen-light"
        onClick={onAddTask}
      >
        <Plus size={16} className="mr-1" />
        Lägg till
      </Button>
    </div>
  );
};

export default TaskListHeader;
