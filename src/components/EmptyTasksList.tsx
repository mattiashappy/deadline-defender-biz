
import React from 'react';
import { CalendarIcon } from 'lucide-react';

const EmptyTasksList = () => {
  return (
    <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
      <CalendarIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
      <h3 className="text-lg font-medium text-gray-900">Inga uppgifter hittades</h3>
      <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
        Det finns inga uppgifter som matchar dina filter. Justera dina filter eller lägg till en ny uppgift för att komma igång.
      </p>
    </div>
  );
};

export default EmptyTasksList;
