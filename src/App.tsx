import React, { useState } from 'react';
import { AuthProvider, useAuth } from './components/AuthContext';
import { LoginForm } from './components/LoginForm';
import { SignupForm } from './components/SignupForm';
import { AuthenticatedApp } from './components/AuthenticatedApp';

export type UserRole = 'CEO' | 'Doctor' | 'Receptionist' | 'Patient';

function AppContent() {
  const { isAuthenticated, isLoading } = useAuth();
  const [isSignup, setIsSignup] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading AnantKaya Ai+...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return isSignup ? (
      <SignupForm onSwitchToLogin={() => setIsSignup(false)} />
    ) : (
      <LoginForm onSwitchToSignup={() => setIsSignup(true)} />
    );
  }

  return <AuthenticatedApp />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}