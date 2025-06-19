
import React, { useState } from 'react';
import NotificationHandler from '@/components/NotificationHandler';
import BottomNav from '@/components/BottomNav';
import TaskManager from '@/components/TaskManager';
import { TaskProvider } from '@/components/TaskProvider';

const Index = () => {
  const [activePath, setActivePath] = useState('/app');
  
  return (
    <TaskProvider>
      <div className="flex flex-col min-h-screen pb-16">
        <NotificationHandler />
        
        <main className="flex-1 px-4 pt-5">
          <TaskManager />
        </main>
        
        <BottomNav activePath={activePath} onNavChange={setActivePath} />
      </div>
    </TaskProvider>
  );
};

export default Index;
