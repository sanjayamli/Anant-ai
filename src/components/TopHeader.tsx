import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { LogOut, Settings, User, Crown, Stethoscope, UserCheck, Bell, Search } from 'lucide-react';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

interface TopHeaderProps {
  currentModule: string;
  title?: string;
}

export function TopHeader({ currentModule, title }: TopHeaderProps) {
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const getRoleIcon = () => {
    switch (user?.role) {
      case 'CEO': return Crown;
      case 'Doctor': return Stethoscope;
      case 'Receptionist': return UserCheck;
      case 'Patient': return User;
      default: return User;
    }
  };

  const getRoleColor = () => {
    switch (user?.role) {
      case 'CEO': return 'bg-gradient-to-br from-amber-500 to-amber-600';
      case 'Doctor': return 'bg-gradient-to-br from-blue-500 to-blue-600';
      case 'Receptionist': return 'bg-gradient-to-br from-green-500 to-green-600';
      case 'Patient': return 'bg-gradient-to-br from-purple-500 to-purple-600';
      default: return 'bg-sidebar-primary';
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getModuleTitle = () => {
    if (title) return title;
    
    switch (currentModule) {
      case 'copilot': return 'AI Copilot';
      case 'dashboard': return 'Dashboard';
      case 'patients': return 'Patient Management';
      case 'tasks': return 'Task Management';
      case 'leads': return 'Lead Management';
      case 'insurance': return 'Insurance';
      case 'scheduling': return 'Scheduling';
      default: return 'AnantKaya Ai+';
    }
  };

  if (!user) return null;

  return (
    <header className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side - Module title and search */}
        <div className="flex items-center gap-4 flex-1">
          <div>
            <h1 className="text-xl font-semibold text-foreground">{getModuleTitle()}</h1>
            <p className="text-sm text-muted-foreground">
              Welcome back, {user.name.split(' ')[0]}
            </p>
          </div>
          
          {/* Search Bar */}
          <div className="relative max-w-md flex-1 ml-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              type="search"
              placeholder="Search patients, tasks, appointments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background"
            />
          </div>
        </div>

        {/* Right side - Notifications and Profile */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="w-5 h-5" />
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs"
            >
              3
            </Badge>
          </Button>

          {/* Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className={`${getRoleColor()} text-white`}>
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getRoleColor()}`}>
                      {React.createElement(getRoleIcon(), {
                        className: "h-5 w-5 text-white"
                      })}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.role}</p>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    <p>{user.email}</p>
                    {user.phoneNumber && <p>{user.phoneNumber}</p>}
                    {user.clinicName && <p>{user.clinicName}</p>}
                    {user.specialization && <p>{user.specialization}</p>}
                  </div>
                </div>
              </DropdownMenuLabel>
              
              <DropdownMenuSeparator />
              
              <DropdownMenuItem className="cursor-pointer">
                <Settings className="mr-2 h-4 w-4" />
                <span>Profile Settings</span>
              </DropdownMenuItem>
              
              <DropdownMenuItem className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                <span>Account Settings</span>
              </DropdownMenuItem>

              <DropdownMenuSeparator />
              
              <DropdownMenuItem 
                className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
                onClick={logout}
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Sign Out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}