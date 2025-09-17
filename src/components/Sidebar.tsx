import React, { useState } from 'react';
import { 
  Bot, 
  LayoutDashboard, 
  Users, 
  CheckSquare, 
  UserPlus, 
  Shield, 
  Calendar,
  Activity,
  Stethoscope,
  ChevronUp,
  User,
  Crown,
  UserCheck,
  LogOut,
  Settings
} from 'lucide-react';
import { cn } from './ui/utils';
import { UserRole } from './AuthContext';
import { useAuth } from './AuthContext';
import { Button } from './ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';

interface SidebarProps {
  currentModule: string;
  onModuleChange: (module: string) => void;
  userRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const menuItems: MenuItem[] = [
  { id: 'copilot', label: 'AI Copilot', icon: Bot, roles: ['CEO', 'Doctor', 'Receptionist', 'Patient'] },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['CEO', 'Doctor', 'Receptionist', 'Patient'] },
  { id: 'patients', label: 'Patients', icon: Users, roles: ['CEO', 'Doctor', 'Receptionist'] },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare, roles: ['CEO', 'Doctor', 'Receptionist'] },
  { id: 'leads', label: 'Leads', icon: UserPlus, roles: ['CEO', 'Receptionist'] },
  { id: 'insurance', label: 'Insurance', icon: Shield, roles: ['CEO', 'Doctor', 'Receptionist'] },
  { id: 'scheduling', label: 'Scheduling', icon: Calendar, roles: ['CEO', 'Doctor', 'Receptionist'] },
];

export function Sidebar({ currentModule, onModuleChange, userRole, onRoleChange }: SidebarProps) {
  const { user, logout } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const filteredMenuItems = menuItems.filter(item => item.roles.includes(userRole));

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case 'CEO': return Crown;
      case 'Doctor': return Stethoscope;
      case 'Receptionist': return UserCheck;
      case 'Patient': return User;
      default: return User;
    }
  };

  const getRoleDescription = (role: UserRole) => {
    switch (role) {
      case 'CEO': return 'Executive Management';
      case 'Doctor': return 'Healthcare Professional';
      case 'Receptionist': return 'Administrative Staff';
      case 'Patient': return 'Patient Portal';
      default: return 'User';
    }
  };

  const getCurrentUserName = () => {
    return user?.name || 'User';
  };

  const getRoleAvatarStyle = (role: UserRole) => {
    switch (role) {
      case 'CEO': return 'bg-gradient-to-br from-amber-500 to-amber-600';
      case 'Doctor': return 'bg-gradient-to-br from-blue-500 to-blue-600';
      case 'Receptionist': return 'bg-gradient-to-br from-green-500 to-green-600';
      case 'Patient': return 'bg-gradient-to-br from-purple-500 to-purple-600';
      default: return 'bg-sidebar-primary';
    }
  };

  const roles: UserRole[] = ['CEO', 'Doctor', 'Receptionist', 'Patient'];

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <Activity className="h-8 w-8 text-sidebar-primary" />
          <div>
            <h1 className="text-xl font-semibold text-sidebar-foreground">AnantKaya Ai+</h1>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onModuleChange(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors",
                    currentModule === item.id
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {/* Profile Section */}
      <div className="p-4 border-t border-sidebar-border">
        <Collapsible open={isProfileOpen} onOpenChange={setIsProfileOpen}>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="w-full p-0 h-auto justify-start hover:bg-sidebar-accent/50"
            >
              <div className="flex items-center gap-3 py-2 w-full">
                <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", getRoleAvatarStyle(userRole))}>
                  {React.createElement(getRoleIcon(userRole), {
                    className: "h-5 w-5 text-white"
                  })}
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-sidebar-foreground">{getCurrentUserName()}</p>
                  <p className="text-sm text-sidebar-foreground/60">{getRoleDescription(userRole)}</p>
                </div>
                <ChevronUp className={cn(
                  "h-4 w-4 text-sidebar-foreground/60 transition-transform",
                  !isProfileOpen && "rotate-180"
                )} />
              </div>
            </Button>
          </CollapsibleTrigger>
          
          <CollapsibleContent className="mt-2">
            <div className="space-y-1 px-2">
              <div className="px-2 py-1 text-xs font-medium text-sidebar-foreground/60 uppercase tracking-wider">
                Account
              </div>
              
              {/* Profile Settings */}
              <button
                onClick={() => {
                  setIsProfileOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-colors text-sm text-sidebar-foreground hover:bg-sidebar-accent"
              >
                <Settings className="h-4 w-4" />
                <div className="flex-1">
                  <div className="font-medium">Profile Settings</div>
                  <div className="text-xs opacity-70">Manage your account</div>
                </div>
              </button>

              {/* Logout Button */}
              <button
                onClick={() => {
                  logout();
                  setIsProfileOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-colors text-sm text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <LogOut className="h-4 w-4" />
                <div className="flex-1">
                  <div className="font-medium">Sign Out</div>
                  <div className="text-xs opacity-70">Logout from AnantKaya Ai+</div>
                </div>
              </button>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
}