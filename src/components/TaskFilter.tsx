
import React from 'react';
import { AlertTriangle, ArrowRight, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  Popover,
  PopoverTrigger,
  PopoverContent
} from '@/components/ui/popover';

const TaskFilter = () => {
  return (
    <div className="mb-4 flex justify-end">
      <Popover>
        <PopoverTrigger asChild>
          <button className="flex items-center text-sm text-amber-700 hover:text-amber-800 transition-colors">
            <AlertTriangle className="h-4 w-4 mr-1" />
            <span>Straffavgifter att undvika</span>
            <Info className="h-3 w-3 ml-1 text-gray-500" />
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-4">
          <div className="space-y-3">
            <h4 className="font-medium flex items-center">
              <AlertTriangle className="h-4 w-4 text-amber-500 mr-2" />
              Straffavgifter att undvika
            </h4>
            <div className="text-sm text-gray-600 space-y-2">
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
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default TaskFilter;
