import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Users, 
  Calendar, 
  CheckSquare, 
  TrendingUp, 
  Activity,
  DollarSign,
  AlertCircle,
  Loader2,
  RefreshCw
} from 'lucide-react';
import { useAuth } from './AuthContext';
import { 
  fetchDashboardStats, 
  fetchPatients, 
  fetchAppointments, 
  fetchTasks 
} from '../utils/api';
import { DatabaseInitializer } from './DatabaseInitializer';
import { checkDatabaseHasData } from '../utils/initializeDatabase';

interface DashboardStats {
  total_patients: number;
  total_appointments: number;
  today_appointments: number;
  active_tasks: number;
  total_leads: number;
  pending_claims: number;
  total_revenue: number;
}

export function DatabaseDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentData, setRecentData] = useState({
    patients: [],
    appointments: [],
    tasks: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasData, setHasData] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [statsData, patients, appointments, tasks] = await Promise.all([
        fetchDashboardStats().catch(() => null),
        fetchPatients().catch(() => []),
        fetchAppointments().catch(() => []),
        fetchTasks().catch(() => []),
      ]);

      setStats(statsData);
      setRecentData({
        patients: patients.slice(0, 5),
        appointments: appointments.slice(0, 5),
        tasks: tasks.slice(0, 5),
      });

      // Check if we have any data - always show dashboard now
      setHasData(true);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getRoleSpecificMetrics = () => {
    if (!stats) return [];

    switch (user?.role) {
      case 'CEO':
        return [
          { 
            title: 'Total Patients', 
            value: stats.total_patients, 
            icon: Users, 
            change: '+12%',
            changeType: 'positive' as const
          },
          { 
            title: 'Total Revenue', 
            value: `₹${stats.total_revenue.toLocaleString()}`, 
            icon: DollarSign, 
            change: '+8%',
            changeType: 'positive' as const
          },
          { 
            title: 'Active Claims', 
            value: stats.pending_claims, 
            icon: CheckSquare, 
            change: '-3%',
            changeType: 'negative' as const
          },
          { 
            title: 'Success Rate', 
            value: '68%', 
            icon: TrendingUp, 
            change: '+2%',
            changeType: 'positive' as const
          },
        ];
      case 'Doctor':
        return [
          { 
            title: 'My Patients', 
            value: Math.ceil(stats.total_patients * 0.4), 
            icon: Users, 
            change: '+5%',
            changeType: 'positive' as const
          },
          { 
            title: 'Today\'s Appointments', 
            value: stats.today_appointments, 
            icon: Calendar, 
            change: 'On schedule',
            changeType: 'neutral' as const
          },
          { 
            title: 'Pending Tasks', 
            value: Math.ceil(stats.active_tasks * 0.6), 
            icon: CheckSquare, 
            change: '-2 from yesterday',
            changeType: 'positive' as const
          },
          { 
            title: 'Treatment Success', 
            value: '72%', 
            icon: Activity, 
            change: '+4%',
            changeType: 'positive' as const
          },
        ];
      case 'Receptionist':
        return [
          { 
            title: 'Today\'s Appointments', 
            value: stats.today_appointments, 
            icon: Calendar, 
            change: '3 confirmed',
            changeType: 'positive' as const
          },
          { 
            title: 'New Leads', 
            value: stats.total_leads, 
            icon: Users, 
            change: '+7 this week',
            changeType: 'positive' as const
          },
          { 
            title: 'Pending Tasks', 
            value: Math.ceil(stats.active_tasks * 0.3), 
            icon: CheckSquare, 
            change: '2 urgent',
            changeType: 'neutral' as const
          },
          { 
            title: 'Check-ins', 
            value: Math.ceil(stats.today_appointments * 0.8), 
            icon: Activity, 
            change: 'On time',
            changeType: 'positive' as const
          },
        ];
      case 'Patient':
        return [
          { 
            title: 'My Appointments', 
            value: 3, 
            icon: Calendar, 
            change: 'Next: Tomorrow',
            changeType: 'neutral' as const
          },
          { 
            title: 'Treatment Progress', 
            value: '65%', 
            icon: TrendingUp, 
            change: 'On track',
            changeType: 'positive' as const
          },
          { 
            title: 'Medications', 
            value: 4, 
            icon: Activity, 
            change: '2 due today',
            changeType: 'neutral' as const
          },
          { 
            title: 'Test Results', 
            value: 2, 
            icon: CheckSquare, 
            change: 'Available',
            changeType: 'positive' as const
          },
        ];
      default:
        return [];
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <span className="ml-2">Loading dashboard data...</span>
        </div>
      </div>
    );
  }

  if (!hasData) {
    return (
      <div className="p-6 space-y-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold">Welcome to AnantKaya Ai+</h1>
          <p className="text-muted-foreground">
            Your Hospital Intelligent System is ready to be populated with data.
          </p>
        </div>
        
        <DatabaseInitializer onDataLoaded={loadDashboardData} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {error}
          </AlertDescription>
        </Alert>
        <Button onClick={loadDashboardData} className="mt-4">
          <RefreshCw className="h-4 w-4 mr-2" />
          Try Again
        </Button>
      </div>
    );
  }

  const metrics = getRoleSpecificMetrics();

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">
            Dashboard - {user?.role}
          </h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.name}
          </p>
        </div>
        <Button onClick={loadDashboardData} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {metric.title}
              </CardTitle>
              <metric.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className={`text-xs ${
                metric.changeType === 'positive' ? 'text-green-600' :
                metric.changeType === 'negative' ? 'text-red-600' :
                'text-muted-foreground'
              }`}>
                {metric.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Patients */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Patients</CardTitle>
            <CardDescription>Latest patient registrations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentData.patients.length > 0 ? (
              recentData.patients.map((patient: any) => (
                <div key={patient.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{patient.name}</p>
                    <p className="text-xs text-muted-foreground">{patient.phone}</p>
                  </div>
                  <Badge variant={patient.status === 'Active' ? 'default' : 'secondary'}>
                    {patient.status}
                  </Badge>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No patients yet</p>
            )}
          </CardContent>
        </Card>

        {/* Recent Appointments */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Upcoming Appointments</CardTitle>
            <CardDescription>Next scheduled appointments</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentData.appointments.length > 0 ? (
              recentData.appointments.map((appointment: any) => (
                <div key={appointment.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{appointment.type}</p>
                    <p className="text-xs text-muted-foreground">
                      {appointment.appointment_date} at {appointment.appointment_time}
                    </p>
                  </div>
                  <Badge variant={appointment.status === 'Confirmed' ? 'default' : 'secondary'}>
                    {appointment.status}
                  </Badge>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No appointments scheduled</p>
            )}
          </CardContent>
        </Card>

        {/* Recent Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Active Tasks</CardTitle>
            <CardDescription>Tasks requiring attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentData.tasks.length > 0 ? (
              recentData.tasks.map((task: any) => (
                <div key={task.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{task.title}</p>
                    <p className="text-xs text-muted-foreground">Due: {task.due_date}</p>
                  </div>
                  <Badge variant={
                    task.priority === 'Urgent' ? 'destructive' :
                    task.priority === 'High' ? 'default' : 'secondary'
                  }>
                    {task.priority}
                  </Badge>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No active tasks</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}