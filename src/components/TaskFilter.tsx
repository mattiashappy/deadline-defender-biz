
import React from 'react';
import { cn } from '@/lib/utils';
import { AlertTriangle, ArrowRight } from 'lucide-react';

const TaskFilter = () => {
  return (
    <div className="bg-gray-50 rounded-lg p-4 mb-4 border border-gray-200">
      <div className="flex items-start">
        <AlertTriangle className="text-amber-500 h-5 w-5 mt-0.5 mr-3 flex-shrink-0" />
        <div>
          <h3 className="text-sm font-medium text-gray-900">Straffavgifter att undvika</h3>
          <div className="text-sm text-gray-600 mt-1 space-y-2">
            <p>
              <span className="font-medium text-amber-600">Kostnadsränta:</span> 3,50% per år vid underskott på skattekontot. Kan öka till 18,75% vid större eller långvariga underskott.
            </p>
            <p>
              <span className="font-medium text-amber-600">Förseningsavgift:</span> 1 250 kr för sen deklaration. Upprepade förseningar kan ge ytterligare avgifter upp till 3 750 kr.
            </p>
            <p className="text-xs text-gray-500 italic mt-1">
              Vid fortsatt utebliven betalning: Betalningskrav <ArrowRight className="h-3 w-3 inline mx-1" /> Kronofogden <ArrowRight className="h-3 w-3 inline mx-1" /> Betalningsanmärkning
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskFilter;
