
import React from 'react';
import { CreditCard, Calendar, Bell, AlertCircle, Info, ChevronDown } from 'lucide-react';
import { HoverCard, HoverCardTrigger, HoverCardContent } from '@/components/ui/hover-card';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';

interface BusinessOverviewProps {
  accountBalance: number;
  nextPaymentDate: string;
  hasUpcomingPayments?: boolean;
}

const BusinessOverview = ({ 
  accountBalance, 
  nextPaymentDate,
  hasUpcomingPayments = false 
}: BusinessOverviewProps) => {
  const isNegativeBalance = accountBalance < 0;
  const upcomingPaymentAmount = 6420; // Arbetsgivaravgift
  const totalPotentialDebt = Math.abs(accountBalance) + upcomingPaymentAmount;
  
  return (
    <Collapsible className="bg-white rounded-lg shadow mb-6">
      <CollapsibleTrigger className="w-full p-5 text-left hover:bg-gray-50 transition-colors">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-medium">Företagsöversikt</h2>
          <ChevronDown className="h-5 w-5 text-gray-500 transition-transform duration-200 data-[state=open]:rotate-180" />
        </div>
      </CollapsibleTrigger>
      
      <CollapsibleContent className="px-5 pb-5">
        <div className="flex justify-between items-start mb-4">
          <div className="space-y-1">
            <p className="text-sm text-gray-600">Skattekonto</p>
            <p className={cn(
              "text-xl font-medium",
              isNegativeBalance ? "text-red-600" : "text-gray-900"
            )}>
              {accountBalance.toLocaleString('sv-SE')} kr
            </p>
            
            <div className="flex items-center text-sm text-amber-700 mt-1">
              <AlertCircle className="h-4 w-4 mr-1 flex-shrink-0" />
              <p className="text-xs">Du har haft en skuld i ditt skattekonto och får en ränta på 1 875 kr som måste betalas in.</p>
            </div>
          </div>
          
          <div className="bg-gray-100 p-2 rounded-lg">
            <CreditCard className="h-5 w-5 text-gray-500" />
          </div>
        </div>
        
        <div className="border-t pt-3 mt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm">
              <Calendar className="h-4 w-4 mr-2 text-gray-500" />
              <span className="text-gray-700">Nästa betalning: {nextPaymentDate}</span>
            </div>
            
            {hasUpcomingPayments && (
              <div className="bg-amber-100 text-amber-800 text-xs py-1 px-2 rounded flex items-center">
                <AlertCircle className="h-3 w-3 mr-1" />
                <span>Arbetsgivaravgift: {upcomingPaymentAmount.toLocaleString('sv-SE')} kr</span>
              </div>
            )}
          </div>
          
          {isNegativeBalance && hasUpcomingPayments && (
            <div className="mt-2 text-xs text-red-600">
              <AlertCircle className="h-3 w-3 mr-1 inline" />
              Om betalning inte sker kommer skulden att öka till {totalPotentialDebt.toLocaleString('sv-SE')} kr och räntan kan höjas till 18,75%.
            </div>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

// Helper för className concatenation
const cn = (...classes: (string | undefined | boolean)[]) => {
  return classes.filter(Boolean).join(' ');
};

export default BusinessOverview;
