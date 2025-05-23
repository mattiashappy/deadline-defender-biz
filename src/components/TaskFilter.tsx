
import React from 'react';
import { cn } from '@/lib/utils';
import { AlertCircle } from 'lucide-react';

const TaskFilter = () => {
  return (
    <div className="bg-gray-50 rounded-lg p-4 mb-4 border border-gray-200">
      <div className="flex items-start">
        <AlertCircle className="text-red-500 h-5 w-5 mt-0.5 mr-3 flex-shrink-0" />
        <div>
          <h3 className="text-sm font-medium text-gray-900">Undvik straffavgifter</h3>
          <p className="text-sm text-gray-600 mt-1">
            Vår app hjälper dig att hålla koll på viktiga deadlines för att undvika förseningsavgifter och andra straffavgifter för ditt företag.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TaskFilter;
