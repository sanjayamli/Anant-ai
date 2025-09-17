import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, Calendar, User, AlertCircle, CheckCircle, Clock, Loader2, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { UserRole } from '../App';
import { fetchTasks, createTask, updateTask } from '../utils/api';
import { Alert, AlertDescription } from './ui/alert';

interface TaskManagementProps {
  userRole: UserRole;
}

interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  createdBy: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Pending' | 'In Progress' | 'Completed';
  dueDate: string;
  createdDate: string;
  patientId?: string;
  patientName?: string;
  category: string;
}

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Blood test follow-up',
    description: 'Review blood test results and schedule follow-up if needed',
    assignedTo: 'Dr. Smith',
    createdBy: 'Reception',
    priority: 'High',
    status: 'Pending',
    dueDate: '2025-01-10',
    createdDate: '2025-01-08',
    patientId: '123',
    patientName: 'Sarah Johnson',
    category: 'Medical'
  },
  {
    id: '2',
    title: 'Schedule donor consultation',
    description: 'Arrange consultation with fertility specialist for donor insemination',
    assignedTo: 'Dr. Johnson',
    createdBy: 'Dr. Smith',
    priority: 'Medium',
    status: 'In Progress',
    dueDate: '2025-01-12',
    createdDate: '2025-01-07',
    patientId: '124',
    patientName: 'Michael Chen',
    category: 'Scheduling'
  },
  {
    id: '3',
    title: 'Insurance claim review',
    description: 'Review and process insurance claim for IVF treatment',
    assignedTo: 'Admin',
    createdBy: 'Dr. Smith',
    priority: 'Low',
    status: 'Completed',
    dueDate: '2025-01-15',
    createdDate: '2025-01-05',
    patientId: '123',
    patientName: 'Sarah Johnson',
    category: 'Administrative'
  },
  {
    id: '4',
    title: 'Hormone level check',
    description: 'Monitor hormone levels and adjust medication if necessary',
    assignedTo: 'Dr. Smith',
    createdBy: 'AI Copilot',
    priority: 'High',
    status: 'Pending',
    dueDate: '2025-01-11',
    createdDate: '2025-01-08',
    patientId: '125',
    patientName: 'Emma Davis',
    category: 'Medical'
  },
  {
    id: '5',
    title: 'Patient registration follow-up',
    description: 'Complete missing documentation for new patient registration',
    assignedTo: 'Reception',
    createdBy: 'Reception',
    priority: 'Medium',
    status: 'In Progress',
    dueDate: '2025-01-13',
    createdDate: '2025-01-06',
    patientId: '126',
    patientName: 'Lisa Anderson',
    category: 'Administrative'
  }
];

export function TaskManagement({ userRole }: TaskManagementProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [showAddTask, setShowAddTask] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load tasks from database on component mount
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchTasks();
      
      // Transform database format to component format
      const transformedTasks = data.map((task: any) => ({
        id: task.id,
        title: task.title,
        description: task.description,
        assignedTo: task.assigned_to || 'Unassigned',
        createdBy: 'System',
        priority: task.priority,
        status: task.status,
        dueDate: task.due_date ? new Date(task.due_date).toISOString().split('T')[0] : '',
        createdDate: new Date(task.created_at).toISOString().split('T')[0],
        patientId: task.patient_id,
        patientName: task.patient_name || 'N/A',
        category: task.category || 'General'
      }));
      
      setTasks(transformedTasks);
    } catch (err) {
      console.error('Error loading tasks:', err);
      setError(err instanceof Error ? err.message : 'Failed to load tasks');
      // Fallback to mock data for demo
      setTasks(mockTasks);
    } finally {
      setLoading(false);
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    
    // Role-based filtering
    if (userRole === 'Doctor') {
      return matchesSearch && matchesStatus && matchesPriority && 
             (task.assignedTo.includes('Dr.') || task.createdBy.includes('Dr.'));
    }
    if (userRole === 'Receptionist') {
      return matchesSearch && matchesStatus && matchesPriority &&
             (task.assignedTo === 'Reception' || task.category === 'Administrative' || task.category === 'Scheduling');
    }
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Urgent': return 'destructive';
      case 'High': return 'destructive';
      case 'Medium': return 'default';
      case 'Low': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'In Progress': return <Clock className="h-4 w-4 text-blue-600" />;
      case 'Pending': return <AlertCircle className="h-4 w-4 text-amber-600" />;
      default: return <AlertCircle className="h-4 w-4 text-gray-400" />;
    }
  };

  const updateTaskStatus = async (taskId: string, newStatus: Task['status']) => {
    try {
      await updateTask(taskId, { status: newStatus });
      setTasks(tasks.map(task => 
        task.id === taskId ? { ...task, status: newStatus } : task
      ));
    } catch (err) {
      console.error('Error updating task status:', err);
      setError('Failed to update task status');
    }
  };

  const AddTaskForm = () => (
    <Dialog open={showAddTask} onOpenChange={setShowAddTask}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
          <DialogDescription>
            Create a new task and assign it to team members. Fill in the details below.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="task-title">Task Title</Label>
            <Input id="task-title" placeholder="Enter task title" />
          </div>
          <div>
            <Label htmlFor="task-description">Description</Label>
            <Textarea id="task-description" placeholder="Describe the task..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="assignee">Assign To</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select assignee" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dr-smith">Dr. Smith</SelectItem>
                  <SelectItem value="dr-johnson">Dr. Johnson</SelectItem>
                  <SelectItem value="reception">Reception</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="priority">Priority</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="due-date">Due Date</Label>
              <Input id="due-date" type="date" />
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="medical">Medical</SelectItem>
                  <SelectItem value="administrative">Administrative</SelectItem>
                  <SelectItem value="scheduling">Scheduling</SelectItem>
                  <SelectItem value="follow-up">Follow-up</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="patient">Patient (Optional)</Label>
            <Input id="patient" placeholder="Patient name or ID" />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="outline" onClick={() => setShowAddTask(false)}>Cancel</Button>
          <Button onClick={() => setShowAddTask(false)}>Create Task</Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Task Management</h1>
          <p className="text-muted-foreground">Manage and track tasks across the hospital</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={loadTasks}>
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button onClick={() => setShowAddTask(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tasks, patients, or assignees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="Urgent">Urgent</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Task Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-amber-600" />
              <div>
                <p className="text-2xl font-bold">{tasks.filter(t => t.status === 'Pending').length}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{tasks.filter(t => t.status === 'In Progress').length}</p>
                <p className="text-sm text-muted-foreground">In Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{tasks.filter(t => t.status === 'Completed').length}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-2xl font-bold">{tasks.filter(t => t.priority === 'Urgent' || t.priority === 'High').length}</p>
                <p className="text-sm text-muted-foreground">High Priority</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <Card key={task.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {getStatusIcon(task.status)}
                    <h3 className="font-semibold">{task.title}</h3>
                    <Badge variant={getPriorityColor(task.priority)}>
                      {task.priority}
                    </Badge>
                    <Badge variant="outline">{task.category}</Badge>
                  </div>
                  
                  <p className="text-muted-foreground mb-3">{task.description}</p>
                  
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>Assigned to: {task.assignedTo}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                    </div>
                    {task.patientName && (
                      <div>
                        <span>Patient: {task.patientName}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <Select
                    value={task.status}
                    onValueChange={(value) => updateTaskStatus(task.id, value as Task['status'])}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <div className="text-xs text-muted-foreground text-right">
                    Created by {task.createdBy}
                    <br />
                    {new Date(task.createdDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AddTaskForm />
    </div>
  );
}