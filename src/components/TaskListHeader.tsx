
import React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CompanySelector from '@/components/CompanySelector';

interface TaskListHeaderProps {
  onAddTask: () => void;
  taskCount: number;
  selectedCompanies: string[];
  onCompanySelectionChange: (companies: string[]) => void;
}

const TaskListHeader = ({ 
  onAddTask, 
  taskCount, 
  selectedCompanies, 
  onCompanySelectionChange 
}: TaskListHeaderProps) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold">Att göra</h2>
          <CompanySelector 
            selectedCompanies={selectedCompanies}
            onSelectionChange={onCompanySelectionChange}
          />
        </div>
      </div>
      <p className="text-sm text-gray-500">
        {taskCount} {taskCount === 1 ? 'uppgift' : 'uppgifter'} att hantera
      </p>
    </div>
  );
};

export default TaskListHeader;
