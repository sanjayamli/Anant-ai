import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { UserRole } from '../App';

interface UserRoleSelectorProps {
  userRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export function UserRoleSelector({ userRole, onRoleChange }: UserRoleSelectorProps) {
  return (
    <div className="bg-white border-b border-border p-4">
      <div className="flex items-center justify-between max-w-full">
        <h2 className="text-lg font-semibold">Hospital CRM System</h2>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Current Role:</label>
          <Select value={userRole} onValueChange={(value) => onRoleChange(value as UserRole)}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="CEO">CEO</SelectItem>
              <SelectItem value="Doctor">Doctor</SelectItem>
              <SelectItem value="Receptionist">Receptionist</SelectItem>
              <SelectItem value="Patient">Patient</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}