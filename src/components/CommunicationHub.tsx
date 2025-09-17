import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  Send, 
  Paperclip, 
  Smile,
  Video,
  PhoneCall,
  Instagram,
  MessageCircle,
  Clock,
  Check,
  CheckCheck,
  Circle,
  User
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarContent, AvatarFallback } from './ui/avatar';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';

interface CommunicationHubProps {
  entityId: string;
  entityType: 'patient' | 'lead';
  entityName: string;
  entityPhone?: string;
  entityEmail?: string;
  onNewActivity?: (activity: any) => void;
}

interface Message {
  id: string;
  channel: 'whatsapp' | 'instagram' | 'email' | 'sms' | 'call';
  direction: 'inbound' | 'outbound';
  content: string;
  timestamp: string;
  status?: 'sent' | 'delivered' | 'read' | 'failed';
  attachments?: Array<{
    name: string;
    type: string;
    url: string;
  }>;
}

interface Conversation {
  id: string;
  channel: 'whatsapp' | 'instagram' | 'email' | 'sms' | 'call';
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  status: 'active' | 'archived';
  messages: Message[];
}

const mockConversations: Record<string, Conversation[]> = {
  'IVF001': [ // Priya Sharma
    {
      id: 'whatsapp_ivf001',
      channel: 'whatsapp',
      lastMessage: 'Thank you doctor! I will take the progesterone as prescribed.',
      lastMessageTime: '2025-01-09T16:30:00Z',
      unreadCount: 0,
      status: 'active',
      messages: [
        {
          id: 'msg1',
          channel: 'whatsapp',
          direction: 'outbound',
          content: 'Hi Priya! This is from Dr. Kavya Patel\'s office. Your embryo transfer was successful yesterday. Please start taking progesterone gel (Crinone) 90mg twice daily as discussed.',
          timestamp: '2025-01-09T15:00:00Z',
          status: 'read'
        },
        {
          id: 'msg2',
          channel: 'whatsapp',
          direction: 'inbound',
          content: 'Thank you doctor! I will take the progesterone as prescribed. When should I come for the beta hCG test?',
          timestamp: '2025-01-09T16:30:00Z',
          status: 'delivered'
        },
        {
          id: 'msg3',
          channel: 'whatsapp',
          direction: 'outbound',
          content: 'Your beta hCG test is scheduled for January 19th (14 days post transfer). Please come fasting. Also avoid heavy lifting and stress.',
          timestamp: '2025-01-09T16:45:00Z',
          status: 'delivered'
        }
      ]
    },
    {
      id: 'email_ivf001',
      channel: 'email',
      lastMessage: 'Post-Embryo Transfer Care Instructions',
      lastMessageTime: '2025-01-09T14:45:00Z',
      unreadCount: 0,
      status: 'active',
      messages: [
        {
          id: 'email1',
          channel: 'email',
          direction: 'outbound',
          content: 'Subject: Post-Embryo Transfer Care Instructions\n\nDear Priya,\n\nCongratulations on completing your embryo transfer today! Please find attached your detailed care instructions including:\n\n• Medication schedule (Progesterone, Folic acid)\n• Activity restrictions for next 2 weeks\n• Warning signs to watch for\n• Beta hCG test appointment details\n\nWishing you the best!\n\nDr. Kavya Patel\nAnantKaya Ai+ Fertility Center',
          timestamp: '2025-01-09T14:45:00Z',
          status: 'read',
          attachments: [
            { name: 'Post-Transfer-Care-Instructions.pdf', type: 'pdf', url: '#' },
            { name: 'Medication-Schedule.pdf', type: 'pdf', url: '#' }
          ]
        }
      ]
    },
    {
      id: 'call_ivf001',
      channel: 'call',
      lastMessage: 'Outgoing call - 5 min 32 sec',
      lastMessageTime: '2025-01-08T18:20:00Z',
      unreadCount: 0,
      status: 'active',
      messages: [
        {
          id: 'call1',
          channel: 'call',
          direction: 'outbound',
          content: 'Call Duration: 5 minutes 32 seconds\nReason: Pre-transfer anxiety discussion\nNotes: Patient was nervous about tomorrow\'s transfer. Provided reassurance and answered questions about the procedure.',
          timestamp: '2025-01-08T18:20:00Z',
          status: 'delivered'
        }
      ]
    }
  ],
  'IVF002': [ // Arjun Shah  
    {
      id: 'sms_ivf002',
      channel: 'sms',
      lastMessage: 'Perfect! I will bring my reports for review.',
      lastMessageTime: '2025-01-08T10:30:00Z',
      unreadCount: 0,
      status: 'active',
      messages: [
        {
          id: 'sms1',
          channel: 'sms',
          direction: 'outbound',
          content: 'Hi Arjun! This is Jennifer from AnantKaya Ai+ clinic. Your consultation with Dr. Kavya is confirmed for Jan 12th at 2 PM. Please bring your recent sperm analysis reports.',
          timestamp: '2025-01-08T10:00:00Z',
          status: 'read'
        },
        {
          id: 'sms2',
          channel: 'sms',
          direction: 'inbound',
          content: 'Perfect! I will bring my reports for review. Should I bring any other documents?',
          timestamp: '2025-01-08T10:30:00Z'
        },
        {
          id: 'sms3',
          channel: 'sms',
          direction: 'outbound',
          content: 'Yes please bring your marriage certificate, previous fertility treatment records if any, and your wife\'s recent reports too.',
          timestamp: '2025-01-08T10:35:00Z',
          status: 'delivered'
        }
      ]
    },
    {
      id: 'whatsapp_ivf002',
      channel: 'whatsapp',
      lastMessage: 'Thank you for the detailed explanation about ICSI procedure.',
      lastMessageTime: '2025-01-07T16:15:00Z',
      unreadCount: 0,
      status: 'active',
      messages: [
        {
          id: 'wa1',
          channel: 'whatsapp',
          direction: 'outbound',
          content: 'Hi Arjun! Based on your sperm analysis showing low motility, we recommend ICSI (Intracytoplasmic Sperm Injection) for better fertilization rates. This involves injecting a single healthy sperm directly into each egg.',
          timestamp: '2025-01-07T15:30:00Z',
          status: 'read'
        },
        {
          id: 'wa2',
          channel: 'whatsapp',
          direction: 'inbound',
          content: 'Thank you for the detailed explanation about ICSI procedure. What are the success rates?',
          timestamp: '2025-01-07T16:15:00Z'
        }
      ]
    }
  ],
  'IVF013': [ // Ritu Patel
    {
      id: 'whatsapp_ivf013',
      channel: 'whatsapp',
      lastMessage: 'Congratulations! All 18 eggs were mature. ICSI process completed.',
      lastMessageTime: '2025-01-07T19:00:00Z',
      unreadCount: 1,
      status: 'active',
      messages: [
        {
          id: 'msg1',
          channel: 'whatsapp',
          direction: 'outbound',
          content: 'Hi Ritu! Great news from your egg retrieval today. We collected 18 eggs and all were mature! The ICSI fertilization process is now underway.',
          timestamp: '2025-01-07T17:30:00Z',
          status: 'read'
        },
        {
          id: 'msg2',
          channel: 'whatsapp',
          direction: 'outbound',
          content: 'Congratulations! All 18 eggs were mature. ICSI process completed. We will call you tomorrow with fertilization report.',
          timestamp: '2025-01-07T19:00:00Z',
          status: 'delivered'
        }
      ]
    },
    {
      id: 'call_ivf013',
      channel: 'call',
      lastMessage: 'Incoming call - 8 min 15 sec',
      lastMessageTime: '2025-01-07T14:20:00Z',
      unreadCount: 0,
      status: 'active',
      messages: [
        {
          id: 'call1',
          channel: 'call',
          direction: 'inbound',
          content: 'Call Duration: 8 minutes 15 seconds\nReason: Pre-procedure anxiety\nNotes: Patient called worried about egg retrieval procedure. Explained the process, anesthesia, and post-procedure care. Reassured about safety.',
          timestamp: '2025-01-07T14:20:00Z'
        }
      ]
    }
  ],
  // Lead data
  'L001': [ // Kavita Desai
    {
      id: 'instagram_l001',
      channel: 'instagram',
      lastMessage: 'Thank you! I would like to book a consultation.',
      lastMessageTime: '2025-01-08T12:00:00Z',
      unreadCount: 1,
      status: 'active',
      messages: [
        {
          id: 'ig1',
          channel: 'instagram',
          direction: 'inbound',
          content: 'Hi! I saw your post about PCOS and IVF success stories. I\'m 30 and have PCOS, been trying for 2 years. Can you help?',
          timestamp: '2025-01-08T11:30:00Z'
        },
        {
          id: 'ig2',
          channel: 'instagram',
          direction: 'outbound',
          content: 'Hello Kavita! Thank you for reaching out. We understand how challenging PCOS can be on your fertility journey. Our specialists at AnantKaya Ai+ have excellent success rates with PCOS patients using personalized treatment approaches.',
          timestamp: '2025-01-08T11:45:00Z',
          status: 'read'
        },
        {
          id: 'ig3',
          channel: 'instagram',
          direction: 'inbound',
          content: 'Thank you! I would like to book a consultation. What documents should I bring?',
          timestamp: '2025-01-08T12:00:00Z'
        }
      ]
    },
    {
      id: 'whatsapp_l001',
      channel: 'whatsapp',
      lastMessage: 'Perfect! See you tomorrow at 2 PM.',
      lastMessageTime: '2025-01-08T10:30:00Z',
      unreadCount: 0,
      status: 'active',
      messages: [
        {
          id: 'wa1',
          channel: 'whatsapp',
          direction: 'outbound',
          content: 'Hi Kavita! This is Priya from AnantKaya Ai+ clinic. We have your consultation appointment scheduled for Jan 10th at 2 PM with Dr. Kavya Patel. Please bring your marriage certificate, any previous PCOS reports, and both partners should come together.',
          timestamp: '2025-01-08T10:00:00Z',
          status: 'read'
        },
        {
          id: 'wa2',
          channel: 'whatsapp',
          direction: 'inbound',
          content: 'Perfect! See you tomorrow at 2 PM. Should we fast for any blood tests?',
          timestamp: '2025-01-08T10:30:00Z'
        },
        {
          id: 'wa3',
          channel: 'whatsapp',
          direction: 'outbound',
          content: 'Yes, please fast for 12 hours before the appointment as we will do hormonal profile including glucose levels due to your PCOS.',
          timestamp: '2025-01-08T10:32:00Z',
          status: 'delivered'
        }
      ]
    }
  ],
  'L002': [ // Mehul Shah
    {
      id: 'call_l002',
      channel: 'call',
      lastMessage: 'Incoming call - 12 min 45 sec',
      lastMessageTime: '2025-01-08T15:20:00Z',
      unreadCount: 0,
      status: 'active',
      messages: [
        {
          id: 'call1',
          channel: 'call',
          direction: 'inbound',
          content: 'Call Duration: 12 minutes 45 seconds\nReason: IUI consultation inquiry\nNotes: Mehul called asking about IUI options. Wife Ritu has irregular cycles. Explained IUI vs IVF options. Scheduled consultation for Jan 11th. Sending treatment brochure via email.',
          timestamp: '2025-01-08T15:20:00Z'
        }
      ]
    },
    {
      id: 'email_l002',
      channel: 'email',
      lastMessage: 'IUI Treatment Information - Follow-up to your call',
      lastMessageTime: '2025-01-08T16:00:00Z',
      unreadCount: 0,
      status: 'active',
      messages: [
        {
          id: 'email1',
          channel: 'email',
          direction: 'outbound',
          content: 'Subject: IUI Treatment Information - Follow-up to your call\n\nDear Mehul,\n\nThank you for calling today regarding fertility treatment options for you and Ritu. As discussed, IUI can be an excellent starting point for couples with irregular cycles.\n\nAttached please find:\n• IUI treatment process overview\n• Success rates and timelines\n• Pre-treatment requirements\n• Cost breakdown and insurance options\n\nLooking forward to meeting you both on January 11th.\n\nBest regards,\nDr. Kavya Patel\nAnantKaya Ai+ Fertility Center',
          timestamp: '2025-01-08T16:00:00Z',
          status: 'read',
          attachments: [
            { name: 'IUI-Treatment-Guide.pdf', type: 'pdf', url: '#' },
            { name: 'Success-Rates-IUI.pdf', type: 'pdf', url: '#' }
          ]
        }
      ]
    }
  ],
  'L004': [ // Rohit Agarwal
    {
      id: 'whatsapp_l004',
      channel: 'whatsapp',
      lastMessage: 'Thank you for accommodating us on short notice.',
      lastMessageTime: '2025-01-07T18:45:00Z',
      unreadCount: 0,
      status: 'active',
      messages: [
        {
          id: 'wa1',
          channel: 'whatsapp',
          direction: 'outbound',
          content: 'Hi Rohit! Dr. Mehta has referred you to AnantKaya Ai+. We understand your wife Sonal has endometriosis. We have good experience treating endometriosis-related fertility issues. Can we schedule your consultation?',
          timestamp: '2025-01-07T17:30:00Z',
          status: 'read'
        },
        {
          id: 'wa2',
          channel: 'whatsapp',
          direction: 'inbound',
          content: 'Yes please. We are quite worried after the endometriosis diagnosis. When is the earliest we can meet?',
          timestamp: '2025-01-07T18:00:00Z'
        },
        {
          id: 'wa3',
          channel: 'whatsapp',
          direction: 'outbound',
          content: 'I understand your concern. We can accommodate you this Saturday Jan 12th at 4 PM with Dr. Rajesh Gupta. He specializes in endometriosis-related fertility treatments.',
          timestamp: '2025-01-07T18:30:00Z',
          status: 'read'
        },
        {
          id: 'wa4',
          channel: 'whatsapp',
          direction: 'inbound',
          content: 'Thank you for accommodating us on short notice. We will be there.',
          timestamp: '2025-01-07T18:45:00Z'
        }
      ]
    }
  ],
  'L006': [ // Vishal Modi
    {
      id: 'sms_l006',
      channel: 'sms',
      lastMessage: 'Yes, I will come for the test tomorrow.',
      lastMessageTime: '2025-01-08T14:15:00Z',
      unreadCount: 0,
      status: 'active',
      messages: [
        {
          id: 'sms1',
          channel: 'sms',
          direction: 'outbound',
          content: 'Hi Vishal! This is from AnantKaya Ai+ clinic. We received your inquiry about male fertility testing. We can schedule your semen analysis for Jan 11th at 9 AM. Please abstain for 3-5 days before the test.',
          timestamp: '2025-01-08T13:00:00Z',
          status: 'read'
        },
        {
          id: 'sms2',
          channel: 'sms',
          direction: 'inbound',
          content: 'Yes, I will come for the test tomorrow. Do I need to bring any documents?',
          timestamp: '2025-01-08T14:15:00Z'
        },
        {
          id: 'sms3',
          channel: 'sms',
          direction: 'outbound',
          content: 'Just bring a valid ID and your marriage certificate. The results will be available the same evening.',
          timestamp: '2025-01-08T14:20:00Z',
          status: 'delivered'
        }
      ]
    }
  ],
  'L007': [ // Pallavi Sharma
    {
      id: 'email_l007',
      channel: 'email',
      lastMessage: 'Secondary Infertility Treatment Options',
      lastMessageTime: '2025-01-08T11:30:00Z',
      unreadCount: 0,
      status: 'active',
      messages: [
        {
          id: 'email1',
          channel: 'email',
          direction: 'outbound',
          content: 'Subject: Secondary Infertility Treatment Options - AnantKaya Ai+\n\nDear Pallavi,\n\nThank you for your consultation with Dr. Rajesh Gupta. As discussed, secondary infertility can be particularly emotionally challenging, but there are excellent treatment options available.\n\nBased on your history and reports:\n• Your first child was conceived naturally 4 years ago\n• Current age: 32, trying for 18 months\n• All tests are within normal ranges\n\nWe recommend starting with ovulation induction for 3 cycles, followed by IUI if needed.\n\nAttached: Detailed treatment plan and timeline\n\nBest regards,\nDr. Rajesh Gupta\nAnantKaya Ai+ Fertility Center',
          timestamp: '2025-01-08T11:30:00Z',
          status: 'read',
          attachments: [
            { name: 'Secondary-Infertility-Treatment-Plan.pdf', type: 'pdf', url: '#' }
          ]
        }
      ]
    }
  ]
};

export function CommunicationHub({ entityId, entityType, entityName, entityPhone, entityEmail, onNewActivity }: CommunicationHubProps) {
  const [conversations] = useState<Conversation[]>(mockConversations[entityId] || []);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [selectedChannel, setSelectedChannel] = useState<string>('whatsapp');
  const [showNewConversation, setShowNewConversation] = useState(false);

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'whatsapp': return <MessageCircle className="h-4 w-4 text-green-600" />;
      case 'instagram': return <Instagram className="h-4 w-4 text-pink-600" />;
      case 'email': return <Mail className="h-4 w-4 text-blue-600" />;
      case 'sms': return <MessageSquare className="h-4 w-4 text-purple-600" />;
      case 'call': return <Phone className="h-4 w-4 text-orange-600" />;
      default: return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getChannelColor = (channel: string) => {
    switch (channel) {
      case 'whatsapp': return 'bg-green-100 border-green-200';
      case 'instagram': return 'bg-pink-100 border-pink-200';
      case 'email': return 'bg-blue-100 border-blue-200';
      case 'sms': return 'bg-purple-100 border-purple-200';
      case 'call': return 'bg-orange-100 border-orange-200';
      default: return 'bg-gray-100 border-gray-200';
    }
  };

  const getMessageStatus = (status?: string) => {
    switch (status) {
      case 'sent': return <Check className="h-3 w-3 text-gray-400" />;
      case 'delivered': return <CheckCheck className="h-3 w-3 text-gray-400" />;
      case 'read': return <CheckCheck className="h-3 w-3 text-blue-500" />;
      case 'failed': return <Circle className="h-3 w-3 text-red-500" />;
      default: return null;
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !activeConversation) return;

    // Here you would typically send the message to your backend
    // For demo purposes, we'll just show it was sent
    
    // Log this as an activity
    if (onNewActivity) {
      onNewActivity({
        type: activeConversation.channel,
        title: `${activeConversation.channel.toUpperCase()} Message Sent`,
        description: newMessage.length > 50 ? newMessage.substring(0, 50) + '...' : newMessage,
        timestamp: new Date().toISOString(),
        performedBy: 'Current User',
        performedByRole: 'Staff',
        metadata: {
          channel: activeConversation.channel,
          direction: 'outbound',
          messageLength: newMessage.length
        }
      });
    }

    setNewMessage('');
  };

  const handleCommunicationAction = (action: string) => {
    // Log the communication action
    if (onNewActivity) {
      onNewActivity({
        type: action,
        title: `${action.charAt(0).toUpperCase() + action.slice(1)} initiated`,
        description: `${action} communication started with ${entityName}`,
        timestamp: new Date().toISOString(),
        performedBy: 'Current User',
        performedByRole: 'Staff',
        metadata: {
          action: action,
          entityType: entityType,
          entityName: entityName,
          contactInfo: action === 'call' || action === 'whatsapp' ? entityPhone : entityEmail
        }
      });
    }
    // In a real app, this would trigger the respective communication method
    console.log(`Initiating ${action} with ${entityName}`);
  };

  const totalUnreadCount = conversations.reduce((total, conv) => total + conv.unreadCount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Communications</h3>
          <p className="text-sm text-muted-foreground">
            Multi-channel communication with {entityName}
            {totalUnreadCount > 0 && (
              <Badge variant="destructive" className="ml-2">
                {totalUnreadCount} unread
              </Badge>
            )}
          </p>
        </div>
        
        {/* Communication Action Buttons */}
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => handleCommunicationAction('call')}
            className="flex items-center gap-1"
          >
            <Phone className="h-4 w-4" />
            Call
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => handleCommunicationAction('whatsapp')}
            className="flex items-center gap-1"
          >
            <MessageCircle className="h-4 w-4 text-green-600" />
            WhatsApp
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => handleCommunicationAction('email')}
            className="flex items-center gap-1"
          >
            <Mail className="h-4 w-4" />
            Email
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowNewConversation(true)}
            className="flex items-center gap-1"
          >
            <MessageSquare className="h-4 w-4" />
            Message
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-96">
        {/* Conversations List */}
        <div className="space-y-2">
          <h4 className="font-medium mb-3">Active Conversations</h4>
          {conversations.map((conversation) => (
            <Card
              key={conversation.id}
              className={`cursor-pointer transition-colors hover:bg-muted/50 ${
                activeConversation?.id === conversation.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setActiveConversation(conversation)}
            >
              <CardContent className="p-3">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-full ${getChannelColor(conversation.channel)}`}>
                    {getChannelIcon(conversation.channel)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <Badge variant="outline" className="text-xs">
                        {conversation.channel.toUpperCase()}
                      </Badge>
                      {conversation.unreadCount > 0 && (
                        <Badge variant="destructive" className="text-xs">
                          {conversation.unreadCount}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {conversation.lastMessage}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatTime(conversation.lastMessageTime)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {conversations.length === 0 && (
            <div className="text-center py-8">
              <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h4 className="font-medium mb-2">No conversations yet</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Start a conversation with {entityName}
              </p>
              <Button onClick={() => setShowNewConversation(true)} size="sm">
                Send Message
              </Button>
            </div>
          )}
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-2">
          {activeConversation ? (
            <Card className="h-full flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${getChannelColor(activeConversation.channel)}`}>
                      {getChannelIcon(activeConversation.channel)}
                    </div>
                    <div>
                      <CardTitle className="text-base">
                        {activeConversation.channel.toUpperCase()} • {entityName}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {activeConversation.channel === 'whatsapp' && entityPhone}
                        {activeConversation.channel === 'email' && entityEmail}
                        {activeConversation.channel === 'sms' && entityPhone}
                        {activeConversation.channel === 'instagram' && '@' + entityName.replace(' ', '').toLowerCase()}
                        {activeConversation.channel === 'call' && entityPhone}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {activeConversation.channel === 'whatsapp' && (
                      <Button variant="outline" size="sm">
                        <Video className="h-4 w-4 mr-1" />
                        Video
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <PhoneCall className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col p-3">
                {/* Messages */}
                <div className="flex-1 overflow-auto space-y-3 mb-4">
                  {activeConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.direction === 'outbound' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-xs lg:max-w-md p-3 rounded-lg ${
                        message.direction === 'outbound'
                          ? activeConversation.channel === 'whatsapp' ? 'bg-green-500 text-white' :
                            activeConversation.channel === 'instagram' ? 'bg-pink-500 text-white' :
                            activeConversation.channel === 'email' ? 'bg-blue-500 text-white' :
                            activeConversation.channel === 'call' ? 'bg-orange-500 text-white' :
                            'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}>
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        {message.attachments && (
                          <div className="mt-2 space-y-1">
                            {message.attachments.map((attachment, index) => (
                              <div key={index} className="flex items-center gap-2 text-xs opacity-80">
                                <Paperclip className="h-3 w-3" />
                                <span>{attachment.name}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs opacity-75">
                            {new Date(message.timestamp).toLocaleTimeString('en-US', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </span>
                          {message.direction === 'outbound' && (
                            <div className="flex items-center">
                              {getMessageStatus(message.status)}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input - Only show for text-based channels */}
                {activeConversation.channel !== 'call' && (
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Input
                      placeholder={`Type your ${activeConversation.channel} message...`}
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      className="flex-1"
                    />
                    <Button variant="outline" size="sm">
                      <Smile className="h-4 w-4" />
                    </Button>
                    <Button onClick={sendMessage} size="sm">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card className="h-full flex items-center justify-center">
              <div className="text-center">
                <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h4 className="font-medium mb-2">Select a conversation</h4>
                <p className="text-sm text-muted-foreground">
                  Choose a conversation from the list to start messaging
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* New Conversation Modal */}
      <Dialog open={showNewConversation} onOpenChange={setShowNewConversation}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Start New Conversation with {entityName}</DialogTitle>
            <DialogDescription>
              Choose a communication channel to start a new conversation.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <Card
              className="cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => {
                handleCommunicationAction('whatsapp');
                setShowNewConversation(false);
              }}
            >
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <MessageCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">WhatsApp</h4>
                    <p className="text-sm text-muted-foreground">{entityPhone}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => {
                handleCommunicationAction('instagram');
                setShowNewConversation(false);
              }}
            >
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                    <Instagram className="h-6 w-6 text-pink-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Instagram</h4>
                    <p className="text-sm text-muted-foreground">@{entityName.replace(' ', '').toLowerCase()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => {
                handleCommunicationAction('email');
                setShowNewConversation(false);
              }}
            >
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Email</h4>
                    <p className="text-sm text-muted-foreground">{entityEmail}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => {
                handleCommunicationAction('sms');
                setShowNewConversation(false);
              }}
            >
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">SMS</h4>
                    <p className="text-sm text-muted-foreground">{entityPhone}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}