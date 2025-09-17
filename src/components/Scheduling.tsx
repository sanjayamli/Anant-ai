import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Plus, Search, User, Phone, Edit, Trash2, Loader2, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { UserRole } from '../App';
import { Alert, AlertDescription } from './ui/alert';

interface SchedulingProps {
  userRole: UserRole;
}

interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  duration: number; // in minutes
  type: 'Initial Consultation' | 'Follow-up' | 'IVF Procedure' | 'IUI Procedure' | 'Ultrasound' | 'Blood Test';
  status: 'Scheduled' | 'Confirmed' | 'In Progress' | 'Completed' | 'Cancelled' | 'No Show';
  notes: string;
  reminderSent: boolean;
}

const mockAppointments: Appointment[] = [
  {
    id: 'APT001',
    patientId: '123',
    patientName: 'Sarah Johnson',
    patientPhone: '+1 (555) 123-4567',
    doctorId: 'dr-smith',
    doctorName: 'Dr. Smith',
    date: '2025-01-15',
    time: '10:00',
    duration: 30,
    type: 'Follow-up',
    status: 'Scheduled',
    notes: 'Review blood test results and discuss next steps',
    reminderSent: true
  },
  {
    id: 'APT002',
    patientId: '124',
    patientName: 'Michael Chen',
    patientPhone: '+1 (555) 987-6543',
    doctorId: 'dr-johnson',
    doctorName: 'Dr. Johnson',
    date: '2025-01-15',
    time: '14:00',
    duration: 45,
    type: 'Initial Consultation',
    status: 'Confirmed',
    notes: 'First time consultation for fertility assessment',
    reminderSent: true
  },
  {
    id: 'APT003',
    patientId: '125',
    patientName: 'Emma Davis',
    patientPhone: '+1 (555) 456-7890',
    doctorId: 'dr-smith',
    doctorName: 'Dr. Smith',
    date: '2025-01-15',
    time: '16:00',
    duration: 60,
    type: 'IVF Procedure',
    status: 'Scheduled',
    notes: 'Egg retrieval procedure',
    reminderSent: false
  },
  {
    id: 'APT004',
    patientId: '126',
    patientName: 'Lisa Anderson',
    patientPhone: '+1 (555) 111-2222',
    doctorId: 'dr-johnson',
    doctorName: 'Dr. Johnson',
    date: '2025-01-16',
    time: '09:00',
    duration: 30,
    type: 'Ultrasound',
    status: 'Scheduled',
    notes: 'Routine monitoring ultrasound',
    reminderSent: false
  },
  {
    id: 'APT005',
    patientId: '127',
    patientName: 'Robert Taylor',
    patientPhone: '+1 (555) 777-8888',
    doctorId: 'dr-smith',
    doctorName: 'Dr. Smith',
    date: '2025-01-16',
    time: '11:00',
    duration: 30,
    type: 'Blood Test',
    status: 'Completed',
    notes: 'Hormone level monitoring',
    reminderSent: true
  }
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30'
];

export function Scheduling({ userRole }: SchedulingProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedDate, setSelectedDate] = useState('2025-01-15');
  const [selectedDoctor, setSelectedDoctor] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddAppointment, setShowAddAppointment] = useState(false);
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load appointments data on mount
  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      setError(null);
      // For now, use mock data since we don't have appointment endpoints yet
      // In a real app, this would call: const data = await fetchAppointments();
      setAppointments(mockAppointments);
    } catch (err) {
      console.error('Error loading appointments:', err);
      setError(err instanceof Error ? err.message : 'Failed to load appointments');
      setAppointments(mockAppointments); // Fallback to mock data
    } finally {
      setLoading(false);
    }
  };

  const filteredAppointments = appointments.filter(apt => {
    const matchesSearch = apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         apt.patientPhone.includes(searchTerm);
    const matchesDoctor = selectedDoctor === 'all' || apt.doctorId === selectedDoctor;
    const matchesDate = viewMode === 'list' || apt.date === selectedDate;
    
    // Role-based filtering
    if (userRole === 'Doctor') {
      return matchesSearch && matchesDoctor && matchesDate && apt.doctorName.includes('Dr.');
    }
    
    return matchesSearch && matchesDoctor && matchesDate;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled': return 'secondary';
      case 'Confirmed': return 'default';
      case 'In Progress': return 'default';
      case 'Completed': return 'default';
      case 'Cancelled': return 'destructive';
      case 'No Show': return 'destructive';
      default: return 'secondary';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Initial Consultation': return 'bg-blue-100 text-blue-800';
      case 'Follow-up': return 'bg-green-100 text-green-800';
      case 'IVF Procedure': return 'bg-purple-100 text-purple-800';
      case 'IUI Procedure': return 'bg-orange-100 text-orange-800';
      case 'Ultrasound': return 'bg-cyan-100 text-cyan-800';
      case 'Blood Test': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const updateAppointmentStatus = (appointmentId: string, newStatus: Appointment['status']) => {
    setAppointments(appointments.map(apt => 
      apt.id === appointmentId ? { ...apt, status: newStatus } : apt
    ));
  };

  const sendReminder = (appointmentId: string) => {
    setAppointments(appointments.map(apt => 
      apt.id === appointmentId ? { ...apt, reminderSent: true } : apt
    ));
  };

  const AddAppointmentForm = () => (
    <Dialog open={showAddAppointment} onOpenChange={setShowAddAppointment}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Book New Appointment</DialogTitle>
          <DialogDescription>
            Schedule a new appointment for a patient. Select the patient, doctor, date, time, and appointment type.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="patient">Patient</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select patient" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="123">Sarah Johnson (ID: 123)</SelectItem>
                  <SelectItem value="124">Michael Chen (ID: 124)</SelectItem>
                  <SelectItem value="125">Emma Davis (ID: 125)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="doctor">Doctor</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select doctor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dr-smith">Dr. Smith</SelectItem>
                  <SelectItem value="dr-johnson">Dr. Johnson</SelectItem>
                  <SelectItem value="dr-williams">Dr. Williams</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" />
            </div>
            <div>
              <Label htmlFor="time">Time</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map(time => (
                    <SelectItem key={time} value={time}>{time}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="type">Appointment Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="initial">Initial Consultation</SelectItem>
                  <SelectItem value="followup">Follow-up</SelectItem>
                  <SelectItem value="ivf">IVF Procedure</SelectItem>
                  <SelectItem value="iui">IUI Procedure</SelectItem>
                  <SelectItem value="ultrasound">Ultrasound</SelectItem>
                  <SelectItem value="bloodtest">Blood Test</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="45">45 minutes</SelectItem>
                  <SelectItem value="60">60 minutes</SelectItem>
                  <SelectItem value="90">90 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea id="notes" placeholder="Any special instructions or notes..." />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="outline" onClick={() => setShowAddAppointment(false)}>Cancel</Button>
          <Button onClick={() => setShowAddAppointment(false)}>Book Appointment</Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  const renderCalendarView = () => (
    <div className="space-y-6">
      {/* Date and Doctor Selection */}
      <div className="flex items-center gap-4">
        <div>
          <Label htmlFor="selected-date">Date</Label>
          <Input
            id="selected-date"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-40"
          />
        </div>
        <div>
          <Label htmlFor="doctor-filter">Doctor</Label>
          <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Doctors</SelectItem>
              <SelectItem value="dr-smith">Dr. Smith</SelectItem>
              <SelectItem value="dr-johnson">Dr. Johnson</SelectItem>
              <SelectItem value="dr-williams">Dr. Williams</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Daily Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Schedule for {new Date(selectedDate).toLocaleDateString()}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {timeSlots.map(timeSlot => {
              const slotAppointments = filteredAppointments.filter(apt => apt.time === timeSlot);
              return (
                <div key={timeSlot} className="flex gap-4 p-2 border-b">
                  <div className="w-16 text-sm font-medium text-muted-foreground">
                    {timeSlot}
                  </div>
                  <div className="flex-1">
                    {slotAppointments.length > 0 ? (
                      <div className="space-y-2">
                        {slotAppointments.map(apt => (
                          <div key={apt.id} className="flex items-center justify-between p-3 border rounded-lg bg-white">
                            <div className="flex items-center gap-3">
                              <div>
                                <p className="font-medium">{apt.patientName}</p>
                                <p className="text-sm text-muted-foreground">
                                  {apt.doctorName} • {apt.duration}min
                                </p>
                              </div>
                              <div className={`px-2 py-1 rounded text-xs ${getTypeColor(apt.type)}`}>
                                {apt.type}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant={getStatusColor(apt.status)}>
                                {apt.status}
                              </Badge>
                              {!apt.reminderSent && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => sendReminder(apt.id)}
                                >
                                  Send Reminder
                                </Button>
                              )}
                              <Select
                                value={apt.status}
                                onValueChange={(value) => updateAppointmentStatus(apt.id, value as Appointment['status'])}
                              >
                                <SelectTrigger className="w-32">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Scheduled">Scheduled</SelectItem>
                                  <SelectItem value="Confirmed">Confirmed</SelectItem>
                                  <SelectItem value="In Progress">In Progress</SelectItem>
                                  <SelectItem value="Completed">Completed</SelectItem>
                                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                                  <SelectItem value="No Show">No Show</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground italic">Available</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderListView = () => (
    <div className="space-y-4">
      {appointments.map((apt) => (
        <Card key={apt.id} className="hover:shadow-md transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <h3 className="font-semibold">{apt.patientName}</h3>
                  <Badge variant={getStatusColor(apt.status)}>
                    {apt.status}
                  </Badge>
                  <div className={`px-2 py-1 rounded text-xs ${getTypeColor(apt.type)}`}>
                    {apt.type}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>{apt.doctorName}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{apt.patientPhone}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{new Date(apt.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{apt.time} ({apt.duration}min)</span>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground">{apt.notes}</p>
              </div>
              
              <div className="flex flex-col gap-2">
                {!apt.reminderSent && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => sendReminder(apt.id)}
                  >
                    Send Reminder
                  </Button>
                )}
                <div className="flex gap-1">
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Appointments & Scheduling</h1>
          <p className="text-muted-foreground">Manage patient appointments and doctor schedules</p>
        </div>
        <div className="flex gap-2">
          <Select value={viewMode} onValueChange={(value) => setViewMode(value as any)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="calendar">Calendar</SelectItem>
              <SelectItem value="list">List View</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={() => setShowAddAppointment(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Book Appointment
          </Button>
        </div>
      </div>

      {/* Appointment Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{appointments.length}</p>
                <p className="text-sm text-muted-foreground">Total Appointments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length}</p>
                <p className="text-sm text-muted-foreground">Today's Appointments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">{appointments.filter(a => a.status === 'Confirmed').length}</p>
                <p className="text-sm text-muted-foreground">Confirmed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-amber-600" />
              <div>
                <p className="text-2xl font-bold">{appointments.filter(a => !a.reminderSent).length}</p>
                <p className="text-sm text-muted-foreground">Need Reminders</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search appointments by patient name or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      {viewMode === 'calendar' ? renderCalendarView() : renderListView()}

      <AddAppointmentForm />
    </div>
  );
}