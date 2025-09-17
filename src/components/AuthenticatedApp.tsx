import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';
import { AICopilot } from './AICopilot';
import { PatientManagement } from './PatientManagement';
import { TaskManagement } from './TaskManagement';
import { LeadManagement } from './LeadManagement';
import { Insurance } from './Insurance';
import { Scheduling } from './Scheduling';
import { Dashboard } from './Dashboard';
import { DatabaseDashboard } from './DatabaseDashboard';
import { FloatingAICopilot } from './FloatingAICopilot';
import { useAuth, UserRole } from './AuthContext';

export function AuthenticatedApp() {
  const { user } = useAuth();
  const [currentModule, setCurrentModule] = useState('copilot');
  const [useDatabaseDashboard, setUseDatabaseDashboard] = useState(true);

  const renderCurrentModule = () => {
    const userRole = user?.role || 'Doctor';
    
    switch (currentModule) {
      case 'copilot':
        return <AICopilot userRole={userRole} />;
      case 'dashboard':
        return useDatabaseDashboard ? <DatabaseDashboard /> : <Dashboard userRole={userRole} />;
      case 'patients':
        return <PatientManagement userRole={userRole} />;
      case 'tasks':
        return <TaskManagement userRole={userRole} />;
      case 'leads':
        return <LeadManagement userRole={userRole} />;
      case 'insurance':
        return <Insurance userRole={userRole} />;
      case 'scheduling':
        return <Scheduling userRole={userRole} />;
      default:
        return <AICopilot userRole={userRole} />;
    }
  };

  if (!user) {
    return null; // This shouldn't happen due to how we're using this component
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar 
        currentModule={currentModule} 
        onModuleChange={setCurrentModule}
        userRole={user.role}
        onRoleChange={() => {}} // Role changes happen through profile settings now
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader currentModule={currentModule} />
        <main className="flex-1 overflow-auto relative">
          {renderCurrentModule()}
          
          {/* Floating AI Copilot - Show on all modules except main copilot */}
          {currentModule !== 'copilot' && (
            <FloatingAICopilot 
              userRole={user.role} 
              currentModule={currentModule}
            />
          )}
        </main>
      </div>
    </div>
  );
}