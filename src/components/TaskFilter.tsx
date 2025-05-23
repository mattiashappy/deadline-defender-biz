
import React from 'react';
import { cn } from '@/lib/utils';

interface TaskFilterProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const TaskFilter = ({ activeFilter, onFilterChange }: TaskFilterProps) => {
  const filters = [
    { id: 'all', label: 'Alla' },
    { id: 'upcoming', label: 'Kommande' },
    { id: 'overdue', label: 'Försenade' }
  ];

  return (
    <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-4">
      {filters.map((filter) => (
        <button
          key={filter.id}
          className={cn(
            "flex-1 py-1.5 px-3 text-sm font-medium rounded-md transition-all",
            activeFilter === filter.id
              ? "bg-white text-appGreen shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          )}
          onClick={() => onFilterChange(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};

export default TaskFilter;
