
import React from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';

interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
}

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
  // Mock transactions data
  const transactions: Transaction[] = [
    {
      id: '1',
      date: '2025-05-14',
      description: 'Utbetalning',
      amount: -8095
    },
    {
      id: '2',
      date: '2025-05-12',
      description: 'Moms jan 2025 - mars 2025',
      amount: 8095
    },
    {
      id: '3',
      date: '2025-02-06',
      description: 'Utbetalning',
      amount: -848
    },
    {
      id: '4',
      date: '2025-02-05',
      description: 'Moms okt 2024 - dec 2024',
      amount: 848
    },
    {
      id: '5',
      date: '2024-11-14',
      description: 'Utbetalning',
      amount: -453
    }
  ];

  const formatAmount = (amount: number) => {
    const sign = amount >= 0 ? '+' : '';
    return `${sign}${amount.toLocaleString('sv-SE')} kr`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('sv-SE');
  };

  return (
    <Collapsible className="bg-white rounded-lg shadow mb-6">
      <CollapsibleTrigger className="w-full p-5 text-left hover:bg-gray-50 transition-colors">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-medium">Skattekonto</h2>
          <ChevronDown className="h-5 w-5 text-gray-500 transition-transform duration-200 data-[state=open]:rotate-180" />
        </div>
      </CollapsibleTrigger>
      
      <CollapsibleContent className="px-5 pb-5">
        <div className="space-y-4">
          {/* Saldo Section */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Saldo</h3>
            <div className="text-2xl font-bold text-green-600">
              {formatAmount(accountBalance)}
            </div>
          </div>

          {/* Senaste transaktioner Section */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Senaste transaktioner</h3>
            <div className="space-y-2">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                  <div className="flex-1">
                    <div className="text-sm text-gray-600">
                      {formatDate(transaction.date)}
                    </div>
                    <div className="font-medium text-gray-900">
                      {transaction.description}
                    </div>
                  </div>
                  <div className={`font-medium ${
                    transaction.amount >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {formatAmount(transaction.amount)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Link to Skattekonto */}
          <div className="pt-3 border-t border-gray-200">
            <button className="flex items-center text-blue-600 hover:text-blue-800 transition-colors">
              <ArrowRight className="h-4 w-4 mr-1" />
              <span className="text-sm font-medium">Skattekonto</span>
            </button>
          </div>

          {/* Footer information */}
          <div className="text-xs text-gray-500 pt-2">
            Informationen om saldo och senaste transaktioner
            <br />
            uppdaterades senast den 12 juni 2025 kl. 03:03.
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export default BusinessOverview;
