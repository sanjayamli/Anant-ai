import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../utils/supabase/client';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export type UserRole = 'CEO' | 'Doctor' | 'Receptionist' | 'Patient';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phoneNumber?: string;
  clinicName?: string;
  specialization?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (userData: SignupData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phoneNumber?: string;
  clinicName?: string;
  specialization?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user database for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Dr. Anil Shah',
    email: 'anil.shah@anantkaya.com',
    role: 'CEO',
    phoneNumber: '+91 98765 43210',
    clinicName: 'AnantKaya Fertility Center'
  },
  {
    id: '2',
    name: 'Dr. Priya Patel',
    email: 'priya.patel@anantkaya.com',
    role: 'Doctor',
    phoneNumber: '+91 98765 43211',
    specialization: 'Reproductive Endocrinology'
  },
  {
    id: '3',
    name: 'Kavita Desai',
    email: 'kavita.desai@anantkaya.com',
    role: 'Receptionist',
    phoneNumber: '+91 98765 43212'
  },
  {
    id: '4',
    name: 'Neha Gandhi',
    email: 'neha.gandhi@gmail.com',
    role: 'Patient',
    phoneNumber: '+91 98765 43213'
  }
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing Supabase session
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const userData = {
            id: session.user.id,
            name: session.user.user_metadata?.name || session.user.email || '',
            email: session.user.email || '',
            role: (session.user.user_metadata?.role || 'Doctor') as UserRole,
            phoneNumber: session.user.user_metadata?.phone_number,
            clinicName: session.user.user_metadata?.clinic_name,
            specialization: session.user.user_metadata?.specialization,
          };
          setUser(userData);
        }
      } catch (error) {
        console.error('Error checking session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const userData = {
          id: session.user.id,
          name: session.user.user_metadata?.name || session.user.email || '',
          email: session.user.email || '',
          role: (session.user.user_metadata?.role || 'Doctor') as UserRole,
          phoneNumber: session.user.user_metadata?.phone_number,
          clinicName: session.user.user_metadata?.clinic_name,
          specialization: session.user.user_metadata?.specialization,
        };
        setUser(userData);
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    
    try {
      // Clear any existing session first
      await supabase.auth.signOut();

      // Use Supabase auth directly - this works with users created via server admin.createUser
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.toLowerCase().trim(),
        password,
      });

      if (error) {
        console.log('Login error:', error.message, error);
        setIsLoading(false);
        
        // Provide more specific error messages
        if (error.message.includes('Invalid login credentials')) {
          return { 
            success: false, 
            error: 'Invalid email or password. Please check your credentials or try signing up if you don\'t have an account.' 
          };
        }
        
        return { success: false, error: error.message };
      }

      if (data.user) {
        console.log('Login successful for user:', data.user.email);
        const userData = {
          id: data.user.id,
          name: data.user.user_metadata?.name || data.user.email || '',
          email: data.user.email || '',
          role: (data.user.user_metadata?.role || 'Doctor') as UserRole,
          phoneNumber: data.user.user_metadata?.phone_number,
          clinicName: data.user.user_metadata?.clinic_name,
          specialization: data.user.user_metadata?.specialization,
        };
        setUser(userData);
        setIsLoading(false);
        return { success: true };
      }

      setIsLoading(false);
      return { success: false, error: 'Login failed' };
    } catch (error) {
      console.log('Login exception:', error);
      setIsLoading(false);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  const signup = async (userData: SignupData): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    
    try {
      console.log('Starting signup for:', userData.email);

      // Use the server endpoint to create user
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89db2bf5/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          email: userData.email,
          password: userData.password,
          name: userData.name,
          role: userData.role,
          phone_number: userData.phoneNumber,
          clinic_name: userData.clinicName,
          specialization: userData.specialization,
        }),
      });

      const result = await response.json();
      console.log('Signup response:', response.status, result);

      if (!response.ok) {
        setIsLoading(false);
        
        // Provide more specific error messages
        if (response.status === 409) {
          return { 
            success: false, 
            error: 'An account with this email already exists. Please try logging in instead.' 
          };
        }
        
        return { success: false, error: result.error || 'Signup failed' };
      }

      // User created successfully - now they can login normally
      console.log('User created successfully:', result.user?.email);
      setIsLoading(false);
      return { success: true };
    } catch (error) {
      console.log('Signup exception:', error);
      setIsLoading(false);
      return { success: false, error: 'Signup failed. Please try again.' };
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
    } catch (error) {
      console.error('Error logging out:', error);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      signup,
      logout,
      isLoading
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}