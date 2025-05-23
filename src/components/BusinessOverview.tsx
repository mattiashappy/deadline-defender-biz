
import React from 'react';

interface BusinessOverviewProps {
  accountBalance: number;
  nextPaymentDate: string;
}

const BusinessOverview = ({ accountBalance, nextPaymentDate }: BusinessOverviewProps) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow mb-6">
      <h2 className="text-lg font-medium mb-1">Företagsöversikt</h2>
      <p className="text-sm text-gray-600 mb-3">
        Skattekonto: <span className="font-medium">{accountBalance.toLocaleString('sv-SE')} kr</span>
      </p>
      <div className="flex space-x-1">
        <div className="bg-green-100 text-green-800 text-sm py-1 px-2 rounded">
          <span>Nästa betalning: {nextPaymentDate}</span>
        </div>
      </div>
    </div>
  );
};

export default BusinessOverview;
