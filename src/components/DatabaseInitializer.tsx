import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Database, Info } from 'lucide-react';

export function DatabaseInitializer() {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="h-5 w-5" />
          Database Ready
        </CardTitle>
        <CardDescription>
          AnantKaya Ai+ Hospital Intelligent System
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            Your database is ready to use. Start by creating patients, scheduling appointments, and managing your IVF clinic operations.
          </AlertDescription>
        </Alert>

        <div className="text-sm text-muted-foreground">
          <p className="font-medium mb-2">System features include:</p>
          <ul className="space-y-1">
            <li>• Patient Management with medical histories</li>
            <li>• Appointment scheduling and calendar views</li>
            <li>• Task management and workflow systems</li>
            <li>• Lead management and patient pipeline</li>
            <li>• Insurance claims tracking and processing</li>
            <li>• AI Copilot for intelligent assistance</li>
            <li>• Role-based access control (RBAC)</li>
            <li>• Activity tracking and audit trails</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}