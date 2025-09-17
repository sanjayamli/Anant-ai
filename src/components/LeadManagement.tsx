import React, { useState, useEffect } from 'react';
import { Plus, Search, Phone, Mail, UserCheck, Clock, TrendingUp, Eye, Calendar, FileText, Loader2, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ActivityTimeline } from './ActivityTimeline';
import { CommunicationHub } from './CommunicationHub';
import { UserRole } from '../App';
import { fetchLeads, createLead, updateLead } from '../utils/api';
import { Alert, AlertDescription } from './ui/alert';

interface LeadManagementProps {
  userRole: UserRole;
}

interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  source: 'Walk-in' | 'Call' | 'Website' | 'Referral';
  status: 'New' | 'Follow-up' | 'Converted' | 'Dropped';
  createdDate: string;
  lastContact: string;
  notes: string;
  assignedTo: string;
  followUpDate?: string;
  conversionProbability: number;
}

const mockLeads: Lead[] = [
  {
    id: 'L001',
    name: 'Kavita Desai',
    phone: '+91 98765 43301',
    email: 'kavita.desai@gmail.com',
    source: 'Walk-in',
    status: 'New',
    createdDate: '2025-01-08',
    lastContact: '2025-01-08',
    notes: 'Young professional couple from IT sector. PCOS diagnosed 2 years ago. Tried natural conception and 3 IUI cycles elsewhere. Looking for IVF consultation. Very motivated and well-informed.',
    assignedTo: 'Reception',
    followUpDate: '2025-01-10',
    conversionProbability: 85
  },
  {
    id: 'L002',
    name: 'Mehul Shah',
    phone: '+91 98765 43302',
    email: 'mehul.shah@gmail.com',
    source: 'Call',
    status: 'Follow-up',
    createdDate: '2025-01-07',
    lastContact: '2025-01-08',
    notes: 'Business owner, age 33. Wife Ritu has irregular cycles (45-60 days). Trying for 14 months. Interested in starting with IUI before considering IVF. Cost-conscious but willing to invest.',
    assignedTo: 'Reception',
    followUpDate: '2025-01-11',
    conversionProbability: 70
  },
  {
    id: 'L003',
    name: 'Sneha Patel',
    phone: '+91 98765 43303',
    email: 'sneha.patel@gmail.com',
    source: 'Website',
    status: 'Converted',
    createdDate: '2025-01-05',
    lastContact: '2025-01-07',
    notes: 'CONVERTED to Patient IVF015. Recurrent implantation failure case. Had 2 failed IVF cycles at another center. Excellent candidate for PGT-A testing and advanced protocols.',
    assignedTo: 'Dr. Kavya Patel',
    conversionProbability: 100
  },
  {
    id: 'L004',
    name: 'Rohit Agarwal',
    phone: '+91 98765 43304',
    email: 'rohit.agarwal@gmail.com',
    source: 'Referral',
    status: 'Follow-up',
    createdDate: '2025-01-06',
    lastContact: '2025-01-07',
    notes: 'Referred by Dr. Priti Mehta (Gynecologist). Wife Sonal has Grade III endometriosis diagnosed via laparoscopy. Previous surgery 18 months ago. Urgently needs fertility treatment due to disease progression risk.',
    assignedTo: 'Dr. Rajesh Gupta',
    followUpDate: '2025-01-12',
    conversionProbability: 90
  },
  {
    id: 'L005',
    name: 'Reena Joshi',
    phone: '+91 98765 43305',
    email: 'reena.joshi@gmail.com',
    source: 'Call',
    status: 'Dropped',
    createdDate: '2025-01-04',
    lastContact: '2025-01-06',
    notes: 'Government school teacher. Single income household. Husband works in small business. Very interested in treatment but concerned about costs. Exploring loan options and insurance coverage.',
    assignedTo: 'Financial Counselor',
    conversionProbability: 10
  },
  {
    id: 'L006',
    name: 'Vishal Modi',
    phone: '+91 98765 43306',
    email: 'vishal.modi@gmail.com',
    source: 'Website',
    status: 'New',
    createdDate: '2025-01-08',
    lastContact: '2025-01-08',
    notes: 'Software engineer, age 38. Delayed marriage due to career. Wife is 35. Concerned about age-related fertility decline. Wants comprehensive male factor evaluation including DNA fragmentation testing.',
    assignedTo: 'Reception',
    followUpDate: '2025-01-11',
    conversionProbability: 75
  },
  {
    id: 'L007',
    name: 'Pallavi Sharma',
    phone: '+91 98765 43307',
    email: 'pallavi.sharma@gmail.com',
    source: 'Referral',
    status: 'Follow-up',
    createdDate: '2025-01-06',
    lastContact: '2025-01-08',
    notes: 'Referred by patient Priya Sharma (her sister-in-law). Secondary infertility - has 4-year-old son. Trying for second child for 20 months. All basic tests normal. Good insurance coverage.',
    assignedTo: 'Dr. Rajesh Gupta',
    followUpDate: '2025-01-13',
    conversionProbability: 88
  },
  {
    id: 'L008',
    name: 'Hardik Desai',
    phone: '+91 98765 43308',
    email: 'hardik.desai@gmail.com',
    source: 'Call',
    status: 'New',
    createdDate: '2025-01-07',
    lastContact: '2025-01-07',
    notes: 'Inspired by social media success story. Wife Maya is 35, he is 37. Trying for 18 months. Both have demanding careers in pharmaceutical industry. Time-sensitive due to maternal age.',
    assignedTo: 'Reception',
    followUpDate: '2025-01-14',
    conversionProbability: 80
  },
  {
    id: 'L009',
    name: 'Jignesh Thakkar',
    phone: '+91 98765 43309',
    email: 'jignesh.thakkar@gmail.com',
    source: 'Referral',
    status: 'New',
    createdDate: '2025-01-09',
    lastContact: '2025-01-09',
    notes: 'Referred by urologist Dr. Mehta. Non-obstructive azoospermia diagnosed. Previous TESE attempt failed at another center. Seeking second opinion for micro-TESE procedure. High anxiety level.',
    assignedTo: 'Dr. Kavya Patel',
    followUpDate: '2025-01-15',
    conversionProbability: 65
  },
  {
    id: 'L010',
    name: 'Nirmala Pandya',
    phone: '+91 98765 43310',
    email: 'nirmala.pandya@gmail.com',
    source: 'Website',
    status: 'Follow-up',
    createdDate: '2025-01-04',
    lastContact: '2025-01-08',
    notes: 'Age 42, husband 45. Previous 3 miscarriages. Seeking fertility consultation for advanced maternal age. Interested in genetic testing and PGT-A. Realistic expectations discussed.',
    assignedTo: 'Dr. Rajesh Gupta',
    followUpDate: '2025-01-16',
    conversionProbability: 55
  },
  {
    id: 'L011',
    name: 'Parth Vyas',
    phone: '+91 98765 43311',
    email: 'parth.vyas@gmail.com',
    source: 'Call',
    status: 'New',
    createdDate: '2025-01-08',
    lastContact: '2025-01-08',
    notes: 'Young couple - both 26 years old. Recently married 8 months ago. Wife has family history of early menopause. Wants fertility assessment and possible egg freezing. Proactive approach.',
    assignedTo: 'Reception',
    followUpDate: '2025-01-12',
    conversionProbability: 40
  },
  {
    id: 'L012',
    name: 'Binita Rao',
    phone: '+91 98765 43312',
    email: 'binita.rao@gmail.com',
    source: 'Walk-in',
    status: 'Follow-up',
    createdDate: '2025-01-06',
    lastContact: '2025-01-09',
    notes: 'Cancer survivor - completed breast cancer treatment 2 years ago. Egg freezing before chemotherapy failed. Exploring donor egg options. Complex case requiring oncology clearance.',
    assignedTo: 'Dr. Kavya Patel',
    followUpDate: '2025-01-17',
    conversionProbability: 75
  },
  {
    id: 'L013',
    name: 'Chirag Sutaria',
    phone: '+91 98765 43313',
    email: 'chirag.sutaria@gmail.com',
    source: 'Referral',
    status: 'New',
    createdDate: '2025-01-09',
    lastContact: '2025-01-09',
    notes: 'Referred by patient Rakesh Modi. Same-sex couple seeking surrogacy consultation. Well-educated, financially stable. Looking for comprehensive guidance on legal and medical aspects.',
    assignedTo: 'Counselor',
    followUpDate: '2025-01-18',
    conversionProbability: 85
  },
  {
    id: 'L014',
    name: 'Foram Panchal',
    phone: '+91 98765 43314',
    email: 'foram.panchal@gmail.com',
    source: 'Website',
    status: 'Dropped',
    createdDate: '2025-01-03',
    lastContact: '2025-01-07',
    notes: 'Single professional, age 34. Interested in elective egg freezing but concerned about cost and time commitment. Works in consulting with frequent travel. May reconsider in 6 months.',
    assignedTo: 'Reception',
    conversionProbability: 20
  },
  {
    id: 'L015',
    name: 'Kaushal Prajapati',
    phone: '+91 98765 43315',
    email: 'kaushal.prajapati@gmail.com',
    source: 'Call',
    status: 'Follow-up',
    createdDate: '2025-01-05',
    lastContact: '2025-01-08',
    notes: 'Farmer family background. Wife has PCOS. Traditional family with strong preference for son. Needs cultural sensitivity in counseling. Financial assistance may be required.',
    assignedTo: 'Counselor',
    followUpDate: '2025-01-14',
    conversionProbability: 50
  },
  {
    id: 'L016',
    name: 'Tejal Bhatt',
    phone: '+91 98765 43316',
    email: 'tejal.bhatt@gmail.com',
    source: 'Website',
    status: 'New',
    createdDate: '2025-01-09',
    lastContact: '2025-01-09',
    notes: 'Doctor couple - both pediatricians. Very knowledgeable about medical aspects. Wife has diminished ovarian reserve (AMH 0.5). Seeking aggressive treatment protocol. Time-sensitive case.',
    assignedTo: 'Dr. Rajesh Gupta',
    followUpDate: '2025-01-13',
    conversionProbability: 90
  },
  {
    id: 'L017',
    name: 'Ritesh Choksi',
    phone: '+91 98765 43317',
    email: 'ritesh.choksi@gmail.com',
    source: 'Referral',
    status: 'Follow-up',
    createdDate: '2025-01-07',
    lastContact: '2025-01-09',
    notes: 'Referred by corporate wellness program. Both work in pharmaceutical company. Wife has endometriosis, husband has mild male factor. Excellent insurance coverage through employer.',
    assignedTo: 'Reception',
    followUpDate: '2025-01-15',
    conversionProbability: 82
  },
  {
    id: 'L018',
    name: 'Monika Raval',
    phone: '+91 98765 43318',
    email: 'monika.raval@gmail.com',
    source: 'Call',
    status: 'New',
    createdDate: '2025-01-08',
    lastContact: '2025-01-08',
    notes: 'Previous IVF patient from 2019 - had successful pregnancy and healthy baby. Now wants second child. Frozen embryos available from previous cycle. Straightforward FET case.',
    assignedTo: 'Dr. Kavya Patel',
    followUpDate: '2025-01-16',
    conversionProbability: 95
  }
];

export function LeadManagement({ userRole }: LeadManagementProps) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterSource, setFilterSource] = useState('all');
  const [showAddLead, setShowAddLead] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newLead, setNewLead] = useState({
    name: '',
    email: '',
    phone: '',
    source: 'Website' as const,
    interested_services: [] as string[],
    notes: '',
  });

  // Load leads from database on component mount
  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchLeads();
      // Transform database format to component format
      const transformedLeads = data.map((lead: any) => ({
        id: lead.id,
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        source: lead.source,
        status: lead.status,
        createdDate: lead.created_at?.split('T')[0] || '',
        lastContact: lead.last_contact_date?.split('T')[0] || lead.created_at?.split('T')[0] || '',
        notes: lead.notes || '',
        assignedTo: lead.assigned_to || 'Reception',
        followUpDate: lead.next_follow_up?.split('T')[0],
        conversionProbability: 75, // Default value since this might not be in DB
      }));
      setLeads(transformedLeads);
    } catch (err) {
      console.error('Error loading leads:', err);
      setError(err instanceof Error ? err.message : 'Failed to load leads');
    } finally {
      setLoading(false);
    }
  };

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.phone.includes(searchTerm) ||
                         lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || lead.status === filterStatus;
    const matchesSource = filterSource === 'all' || lead.source === filterSource;
    return matchesSearch && matchesStatus && matchesSource;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New': return 'default';
      case 'Follow-up': return 'secondary';
      case 'Converted': return 'default';
      case 'Dropped': return 'destructive';
      default: return 'secondary';
    }
  };

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'Walk-in': return '🚶';
      case 'Call': return '📞';
      case 'Website': return '🌐';
      case 'Referral': return '👥';
      default: return '📝';
    }
  };

  const updateLeadStatus = async (leadId: string, newStatus: Lead['status']) => {
    try {
      await updateLead(leadId, { 
        status: newStatus, 
        last_contact_date: new Date().toISOString() 
      });
      setLeads(leads.map(lead => 
        lead.id === leadId ? { 
          ...lead, 
          status: newStatus, 
          lastContact: new Date().toISOString().split('T')[0] 
        } : lead
      ));
    } catch (err) {
      console.error('Error updating lead status:', err);
      setError('Failed to update lead status');
    }
  };

  const convertToPatient = (leadId: string) => {
    updateLeadStatus(leadId, 'Converted');
    // In a real app, this would create a new patient record
  };

  const handleAddLead = async () => {
    try {
      if (!newLead.name || !newLead.email || !newLead.phone) {
        setError('Please fill in all required fields');
        return;
      }

      const leadData = {
        ...newLead,
        status: 'New' as const,
        last_contact_date: new Date().toISOString(),
      };

      const createdLead = await createLead(leadData);
      
      // Transform to component format and add to list
      const transformedLead = {
        id: createdLead.id,
        name: createdLead.name,
        phone: createdLead.phone,
        email: createdLead.email,
        source: createdLead.source,
        status: createdLead.status,
        createdDate: createdLead.created_at?.split('T')[0] || '',
        lastContact: createdLead.last_contact_date?.split('T')[0] || '',
        notes: createdLead.notes || '',
        assignedTo: createdLead.assigned_to || 'Reception',
        followUpDate: createdLead.next_follow_up?.split('T')[0],
        conversionProbability: 75,
      };

      setLeads([transformedLead, ...leads]);
      setShowAddLead(false);
      setNewLead({
        name: '',
        email: '',
        phone: '',
        source: 'Website',
        interested_services: [],
        notes: '',
      });
      setError(null);
    } catch (err) {
      console.error('Error adding lead:', err);
      setError(err instanceof Error ? err.message : 'Failed to add lead');
    }
  };

  const AddLeadForm = () => (
    <Dialog open={showAddLead} onOpenChange={setShowAddLead}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add New Lead</DialogTitle>
          <DialogDescription>
            Enter the lead's information to track their interest in our fertility services.
          </DialogDescription>
        </DialogHeader>
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="lead-name">Full Name *</Label>
              <Input 
                id="lead-name" 
                placeholder="Enter full name"
                value={newLead.name}
                onChange={(e) => setNewLead({...newLead, name: e.target.value})}
              />
            </div>
            <div>
              <Label htmlFor="lead-phone">Phone Number *</Label>
              <Input 
                id="lead-phone" 
                placeholder="Phone number"
                value={newLead.phone}
                onChange={(e) => setNewLead({...newLead, phone: e.target.value})}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="lead-email">Email *</Label>
            <Input 
              id="lead-email" 
              type="email" 
              placeholder="Email address"
              value={newLead.email}
              onChange={(e) => setNewLead({...newLead, email: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="lead-source">Source</Label>
              <Select value={newLead.source} onValueChange={(value) => setNewLead({...newLead, source: value as any})}>
                <SelectTrigger>
                  <SelectValue placeholder="How did they find us?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Walk-in">Walk-in</SelectItem>
                  <SelectItem value="Referral">Phone Call</SelectItem>
                  <SelectItem value="Website">Website</SelectItem>
                  <SelectItem value="Referral">Referral</SelectItem>
                  <SelectItem value="Social Media">Social Media</SelectItem>
                  <SelectItem value="Advertisement">Advertisement</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="interested-services">Interested Services</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select services" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="IVF">IVF Treatment</SelectItem>
                  <SelectItem value="IUI">IUI Treatment</SelectItem>
                  <SelectItem value="ICSI">ICSI Treatment</SelectItem>
                  <SelectItem value="Egg Freezing">Egg Freezing</SelectItem>
                  <SelectItem value="Fertility Assessment">Fertility Assessment</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="lead-notes">Initial Notes</Label>
            <Textarea 
              id="lead-notes" 
              placeholder="Any initial notes about the lead..."
              value={newLead.notes}
              onChange={(e) => setNewLead({...newLead, notes: e.target.value})}
            />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="outline" onClick={() => setShowAddLead(false)}>Cancel</Button>
          <Button onClick={handleAddLead}>Add Lead</Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading leads...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      {/* Lead List - Left Panel */}
      <div className="w-1/3 border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold">Leads</h2>
              <p className="text-sm text-muted-foreground">Track and convert potential patients</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={loadLeads}>
                <RefreshCw className="h-4 w-4" />
              </Button>
              <Button size="sm" onClick={() => setShowAddLead(true)}>
                <Plus className="h-4 w-4 mr-1" />
                Add Lead
              </Button>
            </div>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Lead Statistics */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-lg font-bold">{leads.filter(l => l.status === 'New').length}</p>
                  <p className="text-xs text-muted-foreground">New</p>
                </div>
              </div>
            </div>
            <div className="bg-amber-50 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-600" />
                <div>
                  <p className="text-lg font-bold">{leads.filter(l => l.status === 'Follow-up').length}</p>
                  <p className="text-xs text-muted-foreground">Follow-up</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search leads..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="New">New</SelectItem>
                  <SelectItem value="Follow-up">Follow-up</SelectItem>
                  <SelectItem value="Converted">Converted</SelectItem>
                  <SelectItem value="Dropped">Dropped</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={filterSource} onValueChange={setFilterSource}>
                <SelectTrigger>
                  <SelectValue placeholder="Source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sources</SelectItem>
                  <SelectItem value="Walk-in">Walk-in</SelectItem>
                  <SelectItem value="Call">Call</SelectItem>
                  <SelectItem value="Website">Website</SelectItem>
                  <SelectItem value="Referral">Referral</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          {filteredLeads.map((lead) => (
            <div
              key={lead.id}
              onClick={() => setSelectedLead(lead)}
              className={`p-4 border-b border-border cursor-pointer hover:bg-muted/50 transition-colors ${
                selectedLead?.id === lead.id ? 'bg-muted' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm">{getSourceIcon(lead.source)}</span>
                    <h3 className="font-medium">{lead.name}</h3>
                    <Badge variant={getStatusColor(lead.status)} className="text-xs">
                      {lead.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    ID: {lead.id} • {lead.source}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                    <div className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      <span>{lead.phone}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{lead.notes}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs font-medium text-green-600">{lead.conversionProbability}%</div>
                  <span className="text-xs text-muted-foreground">{new Date(lead.createdDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lead Details - Right Panel */}
      <div className="flex-1 flex flex-col">
        {selectedLead ? (
          <>
            <div className="p-6 border-b border-border">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{getSourceIcon(selectedLead.source)}</span>
                    <h1 className="text-2xl font-semibold">{selectedLead.name}</h1>
                    <Badge variant={getStatusColor(selectedLead.status)}>
                      {selectedLead.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>ID: {selectedLead.id}</span>
                    <span>Source: {selectedLead.source}</span>
                    <span>Created: {new Date(selectedLead.createdDate).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {selectedLead.status !== 'Converted' && selectedLead.status !== 'Dropped' && (
                    <Button
                      onClick={() => convertToPatient(selectedLead.id)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <UserCheck className="h-4 w-4 mr-2" />
                      Convert to Patient
                    </Button>
                  )}
                  <Select
                    value={selectedLead.status}
                    onValueChange={(value) => updateLeadStatus(selectedLead.id, value as Lead['status'])}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="New">New</SelectItem>
                      <SelectItem value="Follow-up">Follow-up</SelectItem>
                      <SelectItem value="Converted">Converted</SelectItem>
                      <SelectItem value="Dropped">Dropped</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* AI Generated Lead Summary Banner */}
              <Card className="mt-4 bg-amber-50 border-amber-200">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                      <span className="text-amber-600 text-sm font-medium">AI</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-amber-900 mb-1">AI Lead Summary</h4>
                      <p className="text-sm text-amber-800">
                        {selectedLead.status === 'New' 
                          ? `New ${selectedLead.source.toLowerCase()} lead with ${selectedLead.conversionProbability}% conversion probability. ${selectedLead.notes} Recommended: Schedule initial consultation within 48 hours.`
                          : selectedLead.status === 'Follow-up'
                          ? `Lead in follow-up stage with ${selectedLead.conversionProbability}% conversion probability. Last contact: ${new Date(selectedLead.lastContact).toLocaleDateString()}. Next action: ${selectedLead.followUpDate ? `Follow-up scheduled for ${new Date(selectedLead.followUpDate).toLocaleDateString()}` : 'Schedule follow-up call'}.`
                          : selectedLead.status === 'Converted'
                          ? `Successfully converted lead! Patient onboarding should be initiated. High engagement lead that converted efficiently.`
                          : `Lead status: ${selectedLead.status}. Consider re-engagement strategy or archive if appropriate.`
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex-1 overflow-auto p-6">
              <Tabs defaultValue="overview" className="h-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="timeline">Activity Timeline</TabsTrigger>
                  <TabsTrigger value="communications">Communications</TabsTrigger>
                  <TabsTrigger value="actions">Quick Actions</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="mt-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          Contact Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{selectedLead.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span>{selectedLead.email}</span>
                        </div>
                        <div>
                          <span className="font-medium">Source:</span> {selectedLead.source}
                        </div>
                        <div>
                          <span className="font-medium">Assigned to:</span> {selectedLead.assignedTo}
                        </div>
                        {selectedLead.followUpDate && (
                          <div>
                            <span className="font-medium">Follow-up Date:</span> {new Date(selectedLead.followUpDate).toLocaleDateString()}
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Conversion Analysis</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between mb-2">
                              <span className="font-medium">Conversion Probability</span>
                              <span className="font-bold text-green-600">{selectedLead.conversionProbability}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-green-600 h-2 rounded-full" 
                                style={{ width: `${selectedLead.conversionProbability}%` }}
                              ></div>
                            </div>
                          </div>
                          <div>
                            <span className="font-medium">Notes:</span>
                            <p className="text-sm text-muted-foreground mt-1">{selectedLead.notes}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="timeline" className="mt-6">
                  <ActivityTimeline 
                    entityId={selectedLead.id}
                    entityType="lead"
                    entityName={selectedLead.name}
                  />
                </TabsContent>
                
                <TabsContent value="communications" className="mt-6">
                  <CommunicationHub
                    entityId={selectedLead.id}
                    entityType="lead"
                    entityName={selectedLead.name}
                    entityPhone={selectedLead.phone}
                    entityEmail={selectedLead.email}
                  />
                </TabsContent>
                
                <TabsContent value="actions" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Phone className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">Schedule Call</h4>
                            <p className="text-sm text-muted-foreground">Book follow-up call</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                            <Mail className="h-5 w-5 text-purple-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">Send Email</h4>
                            <p className="text-sm text-muted-foreground">Send follow-up email</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <Calendar className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">Book Consultation</h4>
                            <p className="text-sm text-muted-foreground">Schedule initial visit</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                            <Clock className="h-5 w-5 text-amber-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">Set Reminder</h4>
                            <p className="text-sm text-muted-foreground">Create follow-up task</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                            <FileText className="h-5 w-5 text-orange-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">Add Note</h4>
                            <p className="text-sm text-muted-foreground">Record interaction</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {selectedLead.status !== 'Converted' && selectedLead.status !== 'Dropped' && (
                      <Card className="hover:shadow-md transition-shadow cursor-pointer border-green-200 bg-green-50">
                        <CardContent className="pt-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center">
                              <UserCheck className="h-5 w-5 text-green-700" />
                            </div>
                            <div>
                              <h4 className="font-medium text-green-800">Convert Lead</h4>
                              <p className="text-sm text-green-600">Convert to patient</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h3 className="text-lg font-medium mb-2">Select a Lead</h3>
              <p className="text-muted-foreground">Choose a lead from the list to view their details and timeline</p>
            </div>
          </div>
        )}
      </div>

      <AddLeadForm />
    </div>
  );
}