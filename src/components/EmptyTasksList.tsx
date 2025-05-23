
import React from 'react';

const EmptyTasksList = () => {
  return (
    <div className="text-center py-8 text-gray-500">
      <p>Inga uppgifter hittades</p>
      <p className="text-sm mt-1">Justera dina filter eller lägg till en ny uppgift</p>
    </div>
  );
};

export default EmptyTasksList;
