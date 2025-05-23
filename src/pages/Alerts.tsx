
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { Bell, Info, AlertTriangle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Alert {
  id: string;
  title: string;
  description: string;
  date: Date;
  type: 'warning' | 'info' | 'success';
  isRead: boolean;
}

const mockAlerts: Alert[] = [
  {
    id: '1',
    title: 'Deadline för skattedeklaration närmar sig',
    description: 'Din momsdeklaration ska lämnas in om 5 dagar. Glöm inte att skicka in den i tid för att undvika förseningsavgifter.',
    date: new Date(2025, 4, 25),
    type: 'warning',
    isRead: false
  },
  {
    id: '2',
    title: 'Verksamhetstillstånd löper snart ut',
    description: 'Ditt verksamhetstillstånd går ut nästa månad. Starta förnyelseprocessen nu.',
    date: new Date(2025, 4, 20),
    type: 'info',
    isRead: false
  },
  {
    id: '3',
    title: 'Arbetsgivaravgifter inlämnade',
    description: 'Din månatliga inlämning av arbetsgivaravgifter har behandlats framgångsrikt.',
    date: new Date(2025, 4, 15),
    type: 'success',
    isRead: true
  },
  {
    id: '4',
    title: 'Försäkringsförnyelse förfallen',
    description: 'Din företagsförsäkring har gått ut. Förnya så snart som möjligt för att säkerställa täckning.',
    date: new Date(2025, 4, 10),
    type: 'warning',
    isRead: true
  }
];

const AlertsPage = () => {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [activePath, setActivePath] = useState('/alerts');
  
  const markAsRead = (id: string) => {
    setAlerts(prevAlerts => 
      prevAlerts.map(alert => 
        alert.id === id ? { ...alert, isRead: true } : alert
      )
    );
  };
  
  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-amber-500" />;
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <Info className="h-5 w-5 text-blue-500" />;
    }
  };
  
  const getAlertStyles = (type: Alert['type'], isRead: boolean) => {
    let baseStyles = "border-l-4 ";
    
    if (isRead) {
      baseStyles += "bg-gray-50 ";
    } else {
      baseStyles += "bg-white ";
    }
    
    switch (type) {
      case 'warning':
        return baseStyles + "border-amber-500";
      case 'success':
        return baseStyles + "border-green-500";
      default:
        return baseStyles + "border-blue-500";
    }
  };

  return (
    <div className="flex flex-col min-h-screen pb-16">
      <Navbar title="Aviseringar" />
      
      <main className="flex-1 px-4 pt-5">
        <h2 className="text-xl font-bold mb-5">Aviseringar</h2>
        
        {alerts.length > 0 ? (
          <div className="space-y-4">
            {alerts.map(alert => (
              <div 
                key={alert.id}
                className={cn(
                  "rounded-lg shadow p-4",
                  getAlertStyles(alert.type, alert.isRead)
                )}
                onClick={() => markAsRead(alert.id)}
              >
                <div className="flex items-start">
                  <div className="mr-3 mt-1">
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1">
                    <h3 className={cn(
                      "font-medium",
                      !alert.isRead && "font-semibold"
                    )}>
                      {alert.title}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {alert.description}
                    </p>
                    <div className="text-xs text-gray-500 mt-2">
                      {alert.date.toLocaleDateString('sv-SE')}
                    </div>
                  </div>
                  {!alert.isRead && (
                    <div className="h-2 w-2 bg-appGreen rounded-full"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Bell className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">Inga aviseringar</h3>
            <p className="text-gray-500 mt-1">
              När du får nya aviseringar kommer de att visas här
            </p>
          </div>
        )}
      </main>
      
      <BottomNav activePath={activePath} onNavChange={setActivePath} />
    </div>
  );
};

export default AlertsPage;
