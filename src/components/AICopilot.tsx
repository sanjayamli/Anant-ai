import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Zap, Calendar, Shield, CheckSquare, Microscope, Pill, FileText, TrendingUp, AlertTriangle, Users, Clock, Heart, Activity } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { UserRole } from '../App';

interface AICopilotProps {
  userRole: UserRole;
}

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  data?: any;
}

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  ivfCycles: number;
  currentStatus: string;
  lastTreatment: string;
  pendingTasks: string[];
  insuranceStatus: string;
}

const mockPatients: Patient[] = [
  {
    id: '123',
    name: 'Priya Sharma',
    age: 32,
    gender: 'Female',
    ivfCycles: 2,
    currentStatus: 'Embryo Transfer - Ongoing',
    lastTreatment: 'Embryo Transfer (Aug 2025)',
    pendingTasks: ['Beta hCG test', 'Progesterone level check'],
    insuranceStatus: 'Claim submitted, pending approval'
  },
  {
    id: '124',
    name: 'Rajesh Patel',
    age: 35,
    gender: 'Male',
    currentStatus: 'Donor insemination scheduled',
    lastTreatment: 'Sperm analysis (Sep 2025)',
    ivfCycles: 0,
    pendingTasks: ['Schedule donor consultation'],
    insuranceStatus: 'Approved, coverage ₹2.5 lakh'
  }
];

export function AICopilot({ userRole }: AICopilotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: `Hello! I'm your AI Healthcare Assistant. I can help you with patient summaries, task management, insurance checks, and appointment scheduling. How can I assist you today?`,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleQuickAction = (action: string, data?: any) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: action,
      timestamp: new Date()
    };

    let aiResponse: Message;

    switch (action) {
      case 'Show me summary of Patient ID 123':
        const patient = mockPatients.find(p => p.id === '123');
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `Here's the summary for Patient ID 123:`,
          timestamp: new Date(),
          data: { type: 'patient', patient }
        };
        break;
      case 'Show pending tasks':
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `Here are the pending tasks:`,
          timestamp: new Date(),
          data: { 
            type: 'tasks', 
            tasks: [
              { id: 1, title: 'Beta hCG test - Priya Sharma', priority: 'High', dueDate: '2025-01-10' },
              { id: 2, title: 'Schedule donor consultation - Rajesh Patel', priority: 'Medium', dueDate: '2025-01-12' },
              { id: 3, title: 'Insurance claim review', priority: 'Low', dueDate: '2025-01-15' }
            ]
          }
        };
        break;
      case 'Check insurance status':
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `Insurance status overview:`,
          timestamp: new Date(),
          data: { 
            type: 'insurance', 
            claims: [
              { patient: 'Priya Sharma', status: 'Pending Approval', amount: '₹1.2 lakh' },
              { patient: 'Rajesh Patel', status: 'Approved', amount: '₹2.5 lakh' }
            ]
          }
        };
        break;
      case "Show today's appointments":
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `Today's appointments:`,
          timestamp: new Date(),
          data: { 
            type: 'appointments', 
            appointments: [
              { time: '10:00 AM', patient: 'Priya Sharma', type: 'Beta hCG Follow-up' },
              { time: '2:00 PM', patient: 'Rajesh Patel', type: 'Donor Consultation' },
              { time: '4:00 PM', patient: 'Kavita Desai', type: 'Initial Consultation' }
            ]
          }
        };
        break;
      case 'Show IVF protocols':
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `Current IVF treatment protocols:`,
          timestamp: new Date(),
          data: { 
            type: 'protocols', 
            protocols: [
              { patient: 'Priya Sharma', protocol: 'Long GnRH Agonist', phase: 'Luteal Phase Support', nextStep: 'Beta hCG Test (Day 14)' },
              { patient: 'Meera Gupta', protocol: 'Antagonist Protocol', phase: 'Ovarian Stimulation', nextStep: 'Follicle Monitoring (Day 6)' },
              { patient: 'Anjali Modi', protocol: 'Natural Cycle', phase: 'Baseline Assessment', nextStep: 'LH Monitoring' }
            ]
          }
        };
        break;
      case 'Check lab results':
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `Recent lab results requiring attention:`,
          timestamp: new Date(),
          data: { 
            type: 'labResults', 
            results: [
              { patient: 'Priya Sharma', test: 'Estradiol Level', value: '2,150 pg/mL', status: 'Normal', date: '2025-01-09' },
              { patient: 'Meera Gupta', test: 'AMH Level', value: '3.2 ng/mL', status: 'Good Reserve', date: '2025-01-08' },
              { patient: 'Sonal Jain', test: 'FSH Level', value: '12.5 mIU/mL', status: 'Elevated - Review', date: '2025-01-07' }
            ]
          }
        };
        break;
      case 'Show medication schedules':
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `Current medication schedules:`,
          timestamp: new Date(),
          data: { 
            type: 'medications', 
            medications: [
              { patient: 'Priya Sharma', medication: 'Progesterone Gel', dosage: '90mg daily', time: 'Morning & Evening', status: 'Active' },
              { patient: 'Meera Gupta', medication: 'Gonal-F', dosage: '225 IU', time: '8:00 PM daily', status: 'Active' },
              { patient: 'Anjali Modi', medication: 'Folic Acid', dosage: '5mg daily', time: 'Morning', status: 'Active' }
            ]
          }
        };
        break;
      case 'Embryology lab status':
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `Embryology lab current status:`,
          timestamp: new Date(),
          data: { 
            type: 'embryology', 
            embryos: [
              { patient: 'Kavita Desai', stage: 'Day 5 Blastocyst', grade: '4AA', quantity: '3 embryos', status: 'Ready for Transfer' },
              { patient: 'Ruchi Patel', stage: 'Day 3 Embryo', grade: '8-cell', quantity: '6 embryos', status: 'In Culture' },
              { patient: 'Nisha Agarwal', stage: 'Frozen Embryo', grade: '5BB', quantity: '2 embryos', status: 'Cryopreserved' }
            ]
          }
        };
        break;
      case 'Show success rates':
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `IVF success rates and analytics:`,
          timestamp: new Date(),
          data: { 
            type: 'analytics', 
            stats: [
              { metric: 'Overall Success Rate', value: '68%', comparison: '+5% vs last quarter' },
              { metric: 'Fresh Cycle Success', value: '72%', comparison: '+3% vs last quarter' },
              { metric: 'Frozen Cycle Success', value: '65%', comparison: '+8% vs last quarter' },
              { metric: 'Patient Satisfaction', value: '94%', comparison: '+2% vs last quarter' }
            ]
          }
        };
        break;
      case 'Show critical alerts':
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `Critical alerts requiring immediate attention:`,
          timestamp: new Date(),
          data: { 
            type: 'alerts', 
            alerts: [
              { type: 'High Priority', message: 'OHSS risk - Meera Gupta requires monitoring', severity: 'high', time: '2 hours ago' },
              { type: 'Medication Alert', message: 'Progesterone refill needed - Priya Sharma', severity: 'medium', time: '4 hours ago' },
              { type: 'Lab Alert', message: 'Abnormal FSH levels - Sonal Jain', severity: 'high', time: '6 hours ago' }
            ]
          }
        };
        break;
      case 'Show cycle calendar':
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `Treatment cycle calendar overview:`,
          timestamp: new Date(),
          data: { 
            type: 'calendar', 
            cycles: [
              { patient: 'Priya Sharma', day: 'Day 14 Post-ET', milestone: 'Beta hCG Test', date: '2025-01-10', status: 'upcoming' },
              { patient: 'Meera Gupta', day: 'Day 6 Stimulation', milestone: 'Follicle Scan', date: '2025-01-11', status: 'upcoming' },
              { patient: 'Kavita Desai', day: 'Day 21', milestone: 'Baseline Scan', date: '2025-01-12', status: 'upcoming' }
            ]
          }
        };
        break;
      case 'Show patient vitals':
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `Recent patient vitals and monitoring data:`,
          timestamp: new Date(),
          data: { 
            type: 'vitals', 
            vitals: [
              { patient: 'Priya Sharma', vitals: 'BP: 120/80, HR: 72 bpm, Temp: 98.6°F', status: 'Normal', lastChecked: '2025-01-09 10:00 AM' },
              { patient: 'Meera Gupta', vitals: 'BP: 135/85, HR: 78 bpm, Weight: 65kg', status: 'Monitor BP', lastChecked: '2025-01-08 2:30 PM' },
              { patient: 'Kavita Desai', vitals: 'BP: 115/75, HR: 68 bpm, BMI: 24.2', status: 'Optimal', lastChecked: '2025-01-07 9:15 AM' }
            ]
          }
        };
        break;
      default:
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: `I understand you want to ${action.toLowerCase()}. I'm processing your request...`,
          timestamp: new Date()
        };
    }

    setMessages(prev => [...prev, userMessage, aiResponse]);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    // Simple AI response logic
    let aiContent = "I'm processing your request. This is a simulated AI response.";
    
    if (inputValue.toLowerCase().includes('patient')) {
      aiContent = "I can help you with patient information. Please specify a patient ID or name for detailed information.";
    } else if (inputValue.toLowerCase().includes('appointment')) {
      aiContent = "I can assist with appointment scheduling. Would you like to see today's appointments or schedule a new one?";
    } else if (inputValue.toLowerCase().includes('task')) {
      aiContent = "I can help manage tasks. Would you like to see pending tasks or create a new one?";
    }

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'ai',
      content: aiContent,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage, aiMessage]);
    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = [
    { label: 'Patient Summary', action: 'Show me summary of Patient ID 123', icon: User },
    { label: 'Pending Tasks', action: 'Show pending tasks', icon: CheckSquare },
    { label: "Today's Schedule", action: "Show today's appointments", icon: Calendar },
    { label: 'IVF Protocols', action: 'Show IVF protocols', icon: FileText },
    { label: 'Lab Results', action: 'Check lab results', icon: Activity },
    { label: 'Medications', action: 'Show medication schedules', icon: Pill },
    { label: 'Embryology Lab', action: 'Embryology lab status', icon: Microscope },
    { label: 'Success Rates', action: 'Show success rates', icon: TrendingUp },
    { label: 'Critical Alerts', action: 'Show critical alerts', icon: AlertTriangle },
    { label: 'Cycle Calendar', action: 'Show cycle calendar', icon: Clock },
    { label: 'Insurance Claims', action: 'Check insurance status', icon: Shield },
    { label: 'Patient Vitals', action: 'Show patient vitals', icon: Heart }
  ];

  const renderMessageData = (message: Message) => {
    if (!message.data) return null;

    switch (message.data.type) {
      case 'patient':
        const patient = message.data.patient;
        return (
          <Card className="mt-3 max-w-lg">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between">
                {patient.name}
                <Badge variant="outline">ID: {patient.id}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Age:</span> {patient.age}
                </div>
                <div>
                  <span className="font-medium">Gender:</span> {patient.gender}
                </div>
                <div>
                  <span className="font-medium">IVF Cycles:</span> {patient.ivfCycles}
                </div>
                <div>
                  <span className="font-medium">Status:</span>
                  <Badge variant="secondary" className="ml-1">{patient.currentStatus}</Badge>
                </div>
              </div>
              <div>
                <span className="font-medium">Last Treatment:</span> {patient.lastTreatment}
              </div>
              <div>
                <span className="font-medium">Pending Tasks:</span>
                <ul className="list-disc list-inside ml-2">
                  {patient.pendingTasks.map((task, index) => (
                    <li key={index} className="text-sm">{task}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="font-medium">Insurance:</span> {patient.insuranceStatus}
              </div>
            </CardContent>
          </Card>
        );
      
      case 'tasks':
        return (
          <Card className="mt-3 max-w-lg">
            <CardHeader className="pb-3">
              <CardTitle>Pending Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {message.data.tasks.map((task: any) => (
                  <div key={task.id} className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <p className="font-medium">{task.title}</p>
                      <p className="text-sm text-muted-foreground">Due: {task.dueDate}</p>
                    </div>
                    <Badge variant={task.priority === 'High' ? 'destructive' : task.priority === 'Medium' ? 'default' : 'secondary'}>
                      {task.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      
      case 'insurance':
        return (
          <Card className="mt-3 max-w-lg">
            <CardHeader className="pb-3">
              <CardTitle>Insurance Claims</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {message.data.claims.map((claim: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <p className="font-medium">{claim.patient}</p>
                      <p className="text-sm text-muted-foreground">{claim.amount}</p>
                    </div>
                    <Badge variant={claim.status === 'Approved' ? 'default' : 'secondary'}>
                      {claim.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      
      case 'appointments':
        return (
          <Card className="mt-3 max-w-lg">
            <CardHeader className="pb-3">
              <CardTitle>Today's Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {message.data.appointments.map((apt: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <p className="font-medium">{apt.patient}</p>
                      <p className="text-sm text-muted-foreground">{apt.type}</p>
                    </div>
                    <Badge variant="outline">{apt.time}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 'protocols':
        return (
          <Card className="mt-3 max-w-lg">
            <CardHeader className="pb-3">
              <CardTitle>IVF Treatment Protocols</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {message.data.protocols.map((protocol: any, index: number) => (
                  <div key={index} className="p-3 border rounded">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium">{protocol.patient}</p>
                      <Badge variant="outline">{protocol.protocol}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Phase: {protocol.phase}</p>
                    <p className="text-sm">Next: {protocol.nextStep}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 'labResults':
        return (
          <Card className="mt-3 max-w-lg">
            <CardHeader className="pb-3">
              <CardTitle>Lab Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {message.data.results.map((result: any, index: number) => (
                  <div key={index} className="p-3 border rounded">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium">{result.patient}</p>
                      <Badge variant={result.status.includes('Review') ? 'destructive' : 'default'}>
                        {result.status}
                      </Badge>
                    </div>
                    <p className="text-sm">{result.test}: {result.value}</p>
                    <p className="text-xs text-muted-foreground">{result.date}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 'medications':
        return (
          <Card className="mt-3 max-w-lg">
            <CardHeader className="pb-3">
              <CardTitle>Medication Schedules</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {message.data.medications.map((med: any, index: number) => (
                  <div key={index} className="p-3 border rounded">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium">{med.patient}</p>
                      <Badge variant="default">{med.status}</Badge>
                    </div>
                    <p className="text-sm font-medium">{med.medication} - {med.dosage}</p>
                    <p className="text-xs text-muted-foreground">Time: {med.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 'embryology':
        return (
          <Card className="mt-3 max-w-lg">
            <CardHeader className="pb-3">
              <CardTitle>Embryology Lab Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {message.data.embryos.map((embryo: any, index: number) => (
                  <div key={index} className="p-3 border rounded">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium">{embryo.patient}</p>
                      <Badge variant={embryo.status === 'Ready for Transfer' ? 'default' : 'secondary'}>
                        {embryo.status}
                      </Badge>
                    </div>
                    <p className="text-sm">{embryo.stage} - Grade {embryo.grade}</p>
                    <p className="text-xs text-muted-foreground">{embryo.quantity}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 'analytics':
        return (
          <Card className="mt-3 max-w-lg">
            <CardHeader className="pb-3">
              <CardTitle>Success Rates & Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {message.data.stats.map((stat: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <p className="font-medium">{stat.metric}</p>
                      <p className="text-xs text-muted-foreground">{stat.comparison}</p>
                    </div>
                    <Badge variant="default" className="text-lg px-3 py-1">{stat.value}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 'alerts':
        return (
          <Card className="mt-3 max-w-lg">
            <CardHeader className="pb-3">
              <CardTitle>Critical Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {message.data.alerts.map((alert: any, index: number) => (
                  <div key={index} className="p-3 border rounded">
                    <div className="flex items-center justify-between mb-1">
                      <Badge variant={alert.severity === 'high' ? 'destructive' : 'default'}>
                        {alert.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{alert.time}</span>
                    </div>
                    <p className="text-sm">{alert.message}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 'calendar':
        return (
          <Card className="mt-3 max-w-lg">
            <CardHeader className="pb-3">
              <CardTitle>Treatment Cycle Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {message.data.cycles.map((cycle: any, index: number) => (
                  <div key={index} className="p-3 border rounded">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium">{cycle.patient}</p>
                      <Badge variant="outline">{cycle.date}</Badge>
                    </div>
                    <p className="text-sm">{cycle.day} - {cycle.milestone}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 'vitals':
        return (
          <Card className="mt-3 max-w-lg">
            <CardHeader className="pb-3">
              <CardTitle>Patient Vitals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {message.data.vitals.map((vital: any, index: number) => (
                  <div key={index} className="p-3 border rounded">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium">{vital.patient}</p>
                      <Badge variant={vital.status === 'Normal' || vital.status === 'Optimal' ? 'default' : 'secondary'}>
                        {vital.status}
                      </Badge>
                    </div>
                    <p className="text-sm">{vital.vitals}</p>
                    <p className="text-xs text-muted-foreground">Last checked: {vital.lastChecked}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      <div className="p-6 border-b">
        <h1>AnantKaya Ai+ Copilot</h1>
        <p className="text-muted-foreground">Your intelligent assistant for IVF clinic management and patient care</p>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div className="space-y-4 mb-6">
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              {message.type === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
              )}
              <div className={`max-w-2xl ${message.type === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'} rounded-lg p-3`}>
                <p>{message.content}</p>
                {renderMessageData(message)}
                <p className="text-xs opacity-70 mt-2">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
              {message.type === 'user' && (
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3 flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Button
                  key={action.action}
                  variant="outline"
                  className="justify-start h-auto p-3 text-sm"
                  onClick={() => handleQuickAction(action.action)}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {action.label}
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t p-4">
        <div className="flex gap-2">
          <Input
            placeholder="Ask me anything about patients, treatments, protocols, lab results..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button onClick={handleSendMessage} disabled={!inputValue.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}