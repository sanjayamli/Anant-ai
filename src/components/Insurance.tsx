import React, { useState, useEffect } from 'react';
import { Plus, Search, Shield, FileText, Clock, CheckCircle, AlertCircle, Loader2, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
import { UserRole } from '../App';
import { Alert, AlertDescription } from './ui/alert';

interface InsuranceProps {
  userRole: UserRole;
}

interface InsuranceClaim {
  id: string;
  patientId: string;
  patientName: string;
  policyNumber: string;
  provider: string;
  treatmentType: string;
  claimAmount: number;
  approvedAmount?: number;
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Rejected' | 'Paid';
  submittedDate: string;
  reviewDate?: string;
  notes: string;
  documents: string[];
}

interface InsuranceProvider {
  id: string;
  name: string;
  coverage: string;
  network: string;
}

const mockProviders: InsuranceProvider[] = [
  { id: '1', name: 'HealthCare Plus', coverage: 'IVF up to ₹5L', network: 'Private' },
  { id: '2', name: 'MediAssure', coverage: 'Fertility treatments ₹3L', network: 'PPO' },
  { id: '3', name: 'FamilyCare Insurance', coverage: 'Complete fertility coverage', network: 'HMO' },
  { id: '4', name: 'Premium Health', coverage: 'IVF & IUI coverage ₹4L', network: 'Private' }
];

const mockClaims: InsuranceClaim[] = [
  {
    id: 'CLM001',
    patientId: '123',
    patientName: 'Sarah Johnson',
    policyNumber: 'HC2023001',
    provider: 'HealthCare Plus',
    treatmentType: 'IVF Cycle',
    claimAmount: 120000,
    approvedAmount: 100000,
    status: 'Under Review',
    submittedDate: '2025-01-06',
    notes: 'Second IVF cycle claim. Previous cycle was successful.',
    documents: ['Medical Report', 'Treatment Plan', 'Bills']
  },
  {
    id: 'CLM002',
    patientId: '124',
    patientName: 'Michael Chen',
    policyNumber: 'MA2023002',
    provider: 'MediAssure',
    treatmentType: 'Sperm Analysis & Consultation',
    claimAmount: 25000,
    approvedAmount: 25000,
    status: 'Approved',
    submittedDate: '2025-01-04',
    reviewDate: '2025-01-07',
    notes: 'Approved for full amount. Ready for payment processing.',
    documents: ['Lab Reports', 'Consultation Notes']
  },
  {
    id: 'CLM003',
    patientId: '125',
    patientName: 'Emma Davis',
    policyNumber: 'FC2023003',
    provider: 'FamilyCare Insurance',
    treatmentType: 'Initial Consultation & Tests',
    claimAmount: 15000,
    status: 'Submitted',
    submittedDate: '2025-01-08',
    notes: 'Initial fertility assessment claim.',
    documents: ['Consultation Report', 'Test Results']
  },
  {
    id: 'CLM004',
    patientId: '126',
    patientName: 'Lisa Anderson',
    policyNumber: 'PH2023004',
    provider: 'Premium Health',
    treatmentType: 'IUI Treatment',
    claimAmount: 45000,
    approvedAmount: 40000,
    status: 'Paid',
    submittedDate: '2024-12-20',
    reviewDate: '2024-12-28',
    notes: 'Payment processed successfully.',
    documents: ['Treatment Summary', 'Payment Receipt']
  }
];

export function Insurance({ userRole }: InsuranceProps) {
  const [claims, setClaims] = useState<InsuranceClaim[]>([]);
  const [providers] = useState<InsuranceProvider[]>(mockProviders);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddClaim, setShowAddClaim] = useState(false);
  const [selectedView, setSelectedView] = useState<'claims' | 'providers' | 'dashboard'>('dashboard');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load claims data on mount
  useEffect(() => {
    loadClaims();
  }, []);

  const loadClaims = async () => {
    try {
      setLoading(true);
      setError(null);
      // For now, use mock data since we don't have insurance endpoints yet
      // In a real app, this would call: const data = await fetchInsuranceClaims();
      setClaims(mockClaims);
    } catch (err) {
      console.error('Error loading claims:', err);
      setError(err instanceof Error ? err.message : 'Failed to load claims');
      setClaims(mockClaims); // Fallback to mock data
    } finally {
      setLoading(false);
    }
  };

  const filteredClaims = claims.filter(claim => {
    const matchesSearch = claim.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.policyNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.provider.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || claim.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Submitted': return 'secondary';
      case 'Under Review': return 'default';
      case 'Approved': return 'default';
      case 'Rejected': return 'destructive';
      case 'Paid': return 'default';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Paid': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'Approved': return <CheckCircle className="h-4 w-4 text-blue-600" />;
      case 'Under Review': return <Clock className="h-4 w-4 text-amber-600" />;
      case 'Rejected': return <AlertCircle className="h-4 w-4 text-red-600" />;
      case 'Submitted': return <FileText className="h-4 w-4 text-gray-600" />;
      default: return <FileText className="h-4 w-4 text-gray-400" />;
    }
  };

  const AddClaimForm = () => (
    <Dialog open={showAddClaim} onOpenChange={setShowAddClaim}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Generate Insurance Claim</DialogTitle>
          <DialogDescription>
            Create a new insurance claim for patient treatment. Fill in all the required information below.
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
              <Label htmlFor="policy">Policy Number</Label>
              <Input id="policy" placeholder="Enter policy number" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="provider">Insurance Provider</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select provider" />
                </SelectTrigger>
                <SelectContent>
                  {providers.map(provider => (
                    <SelectItem key={provider.id} value={provider.name}>
                      {provider.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="treatment">Treatment Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select treatment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ivf">IVF Cycle</SelectItem>
                  <SelectItem value="iui">IUI Treatment</SelectItem>
                  <SelectItem value="consultation">Consultation</SelectItem>
                  <SelectItem value="diagnostic">Diagnostic Tests</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="amount">Claim Amount (₹)</Label>
              <Input id="amount" type="number" placeholder="Enter amount" />
            </div>
            <div>
              <Label htmlFor="date">Treatment Date</Label>
              <Input id="date" type="date" />
            </div>
          </div>
          <div>
            <Label htmlFor="notes">Treatment Notes</Label>
            <Textarea id="notes" placeholder="Enter treatment details and notes..." />
          </div>
          <div>
            <Label>Required Documents</Label>
            <div className="space-y-2 mt-2">
              <div className="flex items-center gap-2">
                <input type="checkbox" id="medical-report" />
                <label htmlFor="medical-report">Medical Report</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="treatment-plan" />
                <label htmlFor="treatment-plan">Treatment Plan</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="bills" />
                <label htmlFor="bills">Bills & Invoices</label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="lab-reports" />
                <label htmlFor="lab-reports">Lab Reports</label>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="outline" onClick={() => setShowAddClaim(false)}>Cancel</Button>
          <Button onClick={() => setShowAddClaim(false)}>Generate Claim</Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{claims.length}</p>
                <p className="text-sm text-muted-foreground">Total Claims</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-600" />
              <div>
                <p className="text-2xl font-bold">{claims.filter(c => c.status === 'Under Review').length}</p>
                <p className="text-sm text-muted-foreground">Pending Approval</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold">
                  ₹{(claims.filter(c => c.status === 'Approved' || c.status === 'Paid')
                    .reduce((sum, c) => sum + (c.approvedAmount || 0), 0) / 100000).toFixed(1)}L
                </p>
                <p className="text-sm text-muted-foreground">Revenue Covered</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">
                  {Math.round((claims.filter(c => c.status === 'Approved' || c.status === 'Paid').length / claims.length) * 100)}%
                </p>
                <p className="text-sm text-muted-foreground">Approval Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Claims */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Claims</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {claims.slice(0, 5).map((claim) => (
              <div key={claim.id} className="flex items-center justify-between p-3 border rounded">
                <div className="flex items-center gap-3">
                  {getStatusIcon(claim.status)}
                  <div>
                    <p className="font-medium">{claim.patientName}</p>
                    <p className="text-sm text-muted-foreground">
                      {claim.treatmentType} - ₹{(claim.claimAmount / 1000).toFixed(0)}k
                    </p>
                  </div>
                </div>
                <Badge variant={getStatusColor(claim.status)}>
                  {claim.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderClaims = () => (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search claims by patient, policy, or provider..."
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
                <SelectItem value="Submitted">Submitted</SelectItem>
                <SelectItem value="Under Review">Under Review</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
                <SelectItem value="Paid">Paid</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Claims List */}
      <div className="space-y-4">
        {filteredClaims.map((claim) => (
          <Card key={claim.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {getStatusIcon(claim.status)}
                    <h3 className="font-semibold">{claim.patientName}</h3>
                    <Badge variant={getStatusColor(claim.status)}>
                      {claim.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                    <div>
                      <span className="font-medium">Claim ID:</span> {claim.id}
                    </div>
                    <div>
                      <span className="font-medium">Policy:</span> {claim.policyNumber}
                    </div>
                    <div>
                      <span className="font-medium">Provider:</span> {claim.provider}
                    </div>
                    <div>
                      <span className="font-medium">Treatment:</span> {claim.treatmentType}
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-2">{claim.notes}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Submitted: {new Date(claim.submittedDate).toLocaleDateString()}</span>
                    {claim.reviewDate && (
                      <span>Reviewed: {new Date(claim.reviewDate).toLocaleDateString()}</span>
                    )}
                    <span>Documents: {claim.documents.join(', ')}</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-bold">₹{(claim.claimAmount / 1000).toFixed(0)}k</div>
                  {claim.approvedAmount && (
                    <div className="text-sm text-green-600">
                      Approved: ₹{(claim.approvedAmount / 1000).toFixed(0)}k
                    </div>
                  )}
                  <div className="mt-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderProviders = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {providers.map((provider) => (
          <Card key={provider.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                {provider.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div>
                  <span className="font-medium">Coverage:</span> {provider.coverage}
                </div>
                <div>
                  <span className="font-medium">Network:</span> {provider.network}
                </div>
                <div className="mt-4">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Insurance Management</h1>
          <p className="text-muted-foreground">Manage insurance claims and providers</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedView} onValueChange={(value) => setSelectedView(value as any)}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dashboard">Dashboard</SelectItem>
              <SelectItem value="claims">Claims</SelectItem>
              <SelectItem value="providers">Providers</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={() => setShowAddClaim(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Claim
          </Button>
        </div>
      </div>

      {selectedView === 'dashboard' && renderDashboard()}
      {selectedView === 'claims' && renderClaims()}
      {selectedView === 'providers' && renderProviders()}

      <AddClaimForm />
    </div>
  );
}