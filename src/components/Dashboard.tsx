import React from 'react';
import { Users, Activity, DollarSign, Calendar, CheckSquare, TrendingUp, Clock, Shield, Heart, Baby, AlertTriangle, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { UserRole } from '../App';

interface DashboardProps {
  userRole: UserRole;
}

export function Dashboard({ userRole }: DashboardProps) {
  const renderCEODashboard = () => (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">CEO Dashboard</h1>
        <p className="text-muted-foreground">IVF Clinic overview and key performance metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total IVF Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,847</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+18%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Cycles</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">127</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹78.4L</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+24%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pregnancy Rate</CardTitle>
            <Baby className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">71.3%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+4.2%</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Critical IVF Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              IVF Success Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Live Birth Rate</span>
              <Badge variant="default">63.8%</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Fertilization Rate</span>
              <Badge variant="outline">84.2%</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Embryo Implantation</span>
              <Badge variant="outline">45.7%</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Blastocyst Formation</span>
              <Badge variant="outline">58.3%</Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Overall Success Trend</span>
                <span className="text-green-600">↗ Improving</span>
              </div>
              <Progress value={71} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Critical Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 p-2 border rounded border-red-200 bg-red-50">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <div>
                <p className="font-medium text-red-900">3 High-Risk Pregnancies</p>
                <p className="text-sm text-red-700">Require immediate monitoring</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-2 border rounded border-amber-200 bg-amber-50">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              <div>
                <p className="font-medium text-amber-900">12 Overdue Follow-ups</p>
                <p className="text-sm text-amber-700">Patient compliance monitoring</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-2 border rounded border-blue-200 bg-blue-50">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div>
                <p className="font-medium text-blue-900">8 Insurance Pre-auths</p>
                <p className="text-sm text-blue-700">Pending approval for cycles</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Patient Demographics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Age 25-30</span>
                <span>42%</span>
              </div>
              <Progress value={42} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Age 31-35</span>
                <span>35%</span>
              </div>
              <Progress value={35} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Age 36-40</span>
                <span>18%</span>
              </div>
              <Progress value={18} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Age 40+</span>
                <span>5%</span>
              </div>
              <Progress value={5} className="h-2" />
            </div>
            <div className="pt-2 border-t">
              <p className="text-sm text-muted-foreground">
                Average patient age: <strong>31.2 years</strong>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial & Operations Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Insurance & Financial Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Total Claims (Month)</span>
              <Badge variant="outline">486</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Claim Approval Rate</span>
              <Badge variant="default">91.2%</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Average Claim Value</span>
              <Badge variant="outline">₹1.68L</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Revenue Covered</span>
              <Badge variant="default">₹54.3L</Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Collection Efficiency</span>
                <span>93.7%</span>
              </div>
              <Progress value={94} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckSquare className="h-4 w-4" />
              Doctor Performance & Efficiency
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Dr. Kavya Patel</span>
                  <span>32/35 patients (91%)</span>
                </div>
                <Progress value={91} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Dr. Rajesh Gupta</span>
                  <span>28/32 patients (87%)</span>
                </div>
                <Progress value={87} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Dr. Sunita Mehta</span>
                  <span>24/26 patients (92%)</span>
                </div>
                <Progress value={92} className="h-2" />
              </div>
              <div className="pt-2 border-t text-sm text-muted-foreground">
                Success rates based on positive beta HCG
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderDoctorDashboard = () => (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Doctor Dashboard</h1>
        <p className="text-muted-foreground">Your IVF patients and treatment insights</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active IVF Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34</div>
            <p className="text-xs text-muted-foreground">12 in active cycles</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Procedures</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6</div>
            <p className="text-xs text-muted-foreground">2 ET, 1 retrieval, 3 scans</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate (Q1)</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">73.2%</div>
            <p className="text-xs text-muted-foreground">Above clinic average</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">2 high-risk, 1 overdue</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Today's IVF Schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-2 border rounded">
              <div>
                <p className="font-medium">Priya Sharma</p>
                <p className="text-sm text-muted-foreground">Embryo Transfer - Day 5</p>
              </div>
              <Badge variant="default">8:00 AM</Badge>
            </div>
            <div className="flex items-center justify-between p-2 border rounded">
              <div>
                <p className="font-medium">Anjali Mehta</p>
                <p className="text-sm text-muted-foreground">Beta HCG Test</p>
              </div>
              <Badge variant="outline">10:30 AM</Badge>
            </div>
            <div className="flex items-center justify-between p-2 border rounded">
              <div>
                <p className="font-medium">Ritu Patel</p>
                <p className="text-sm text-muted-foreground">Follicle Monitoring</p>
              </div>
              <Badge variant="outline">2:00 PM</Badge>
            </div>
            <div className="flex items-center justify-between p-2 border rounded">
              <div>
                <p className="font-medium">Neha Joshi</p>
                <p className="text-sm text-muted-foreground">Treatment Planning</p>
              </div>
              <Badge variant="outline">4:30 PM</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Critical Patient Alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 p-2 border rounded border-red-200 bg-red-50">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <div>
                <p className="font-medium text-red-900">Kiran Patel - High Risk</p>
                <p className="text-sm text-red-700">Multiple pregnancy complications</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-2 border rounded border-amber-200 bg-amber-50">
              <Clock className="h-4 w-4 text-amber-500" />
              <div>
                <p className="font-medium text-amber-900">Divya Shah - Overdue</p>
                <p className="text-sm text-amber-700">Beta HCG test pending 2 days</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-2 border rounded border-blue-200 bg-blue-50">
              <Heart className="h-4 w-4 text-blue-500" />
              <div>
                <p className="font-medium text-blue-900">Shreya Desai - Support</p>
                <p className="text-sm text-blue-700">Failed cycle - counseling scheduled</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Treatment Analytics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Fresh Cycle Success</span>
                <span>68.5%</span>
              </div>
              <Progress value={69} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>FET Success Rate</span>
                <span>58.2%</span>
              </div>
              <Progress value={58} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>ICSI Fertilization</span>
                <span>82.7%</span>
              </div>
              <Progress value={83} className="h-2" />
            </div>
            <div className="pt-2 border-t">
              <div className="flex items-center justify-between">
                <span className="text-sm">Patients This Month</span>
                <Badge variant="outline">34</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Positive Outcomes</span>
                <Badge variant="default">25</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderReceptionistDashboard = () => (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Receptionist Dashboard</h1>
        <p className="text-muted-foreground">Daily operations and patient management</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">3 new registrations</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">2 walk-ins, 5 calls</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Follow-up Reminders</CardTitle>
            <CheckSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">8 calls, 4 SMS</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent IVF Inquiries</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-2 border rounded">
              <div>
                <p className="font-medium">Rachana Desai</p>
                <p className="text-sm text-muted-foreground">Walk-in consultation inquiry</p>
              </div>
              <Badge variant="secondary">New</Badge>
            </div>
            <div className="flex items-center justify-between p-2 border rounded">
              <div>
                <p className="font-medium">Bhavna Patel</p>
                <p className="text-sm text-muted-foreground">Phone - PCOS treatment</p>
              </div>
              <Badge variant="outline">Follow-up</Badge>
            </div>
            <div className="flex items-center justify-between p-2 border rounded">
              <div>
                <p className="font-medium">Manali Shah</p>
                <p className="text-sm text-muted-foreground">Online inquiry - IUI</p>
              </div>
              <Badge variant="default">Scheduled</Badge>
            </div>
            <div className="flex items-center justify-between p-2 border rounded">
              <div>
                <p className="font-medium">Komal Agarwal</p>
                <p className="text-sm text-muted-foreground">Referral - secondary infertility</p>
              </div>
              <Badge variant="outline">Follow-up</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Doctor Schedule Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Dr. Kavya Patel</span>
                <span className="text-sm">12/14 slots filled</span>
              </div>
              <Progress value={86} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Dr. Rajesh Gupta</span>
                <span className="text-sm">9/12 slots filled</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Dr. Sunita Mehta</span>
                <span className="text-sm">7/10 slots filled</span>
              </div>
              <Progress value={70} className="h-2" />
            </div>
            <div className="pt-2 border-t text-sm text-muted-foreground">
              <p><strong>Peak hours:</strong> 9:00 AM - 12:00 PM, 3:00 PM - 6:00 PM</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderPatientDashboard = () => (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Patient Portal</h1>
        <p className="text-muted-foreground">Welcome back, Nidhi Agarwal</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next Appointment</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">Jan 15, 2025</div>
            <p className="text-xs text-muted-foreground">10:00 AM - Beta HCG Test</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Treatment Status</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">IVF Cycle 2</div>
            <p className="text-xs text-muted-foreground">Day 14 post Embryo Transfer</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Medication Reminder</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">3 Today</div>
            <p className="text-xs text-muted-foreground">Progesterone, Folic acid, Aspirin</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Test Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-2 border rounded">
              <div>
                <p className="font-medium">Estradiol Level</p>
                <p className="text-sm text-muted-foreground">Jan 7, 2025 - 234 pg/mL</p>
              </div>
              <Badge variant="default">Normal</Badge>
            </div>
            <div className="flex items-center justify-between p-2 border rounded">
              <div>
                <p className="font-medium">Progesterone Level</p>
                <p className="text-sm text-muted-foreground">Jan 5, 2025 - 18.2 ng/mL</p>
              </div>
              <Badge variant="default">Good</Badge>
            </div>
            <div className="flex items-center justify-between p-2 border rounded">
              <div>
                <p className="font-medium">Ultrasound Report</p>
                <p className="text-sm text-muted-foreground">Jan 3, 2025</p>
              </div>
              <Badge variant="outline">View</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Treatment Journey</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Stimulation Phase</span>
                <span>✓ Completed</span>
              </div>
              <Progress value={100} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Egg Retrieval</span>
                <span>✓ 12 eggs retrieved</span>
              </div>
              <Progress value={100} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Embryo Transfer</span>
                <span>✓ 2 embryos transferred</span>
              </div>
              <Progress value={100} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Pregnancy Test</span>
                <span>📅 Due tomorrow</span>
              </div>
              <Progress value={90} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Insurance & Support</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span>Policy Status</span>
              <Badge variant="default">Active</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Coverage Used</span>
              <span className="font-medium">₹2.4L / ₹5L</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Current Claim</span>
              <Badge variant="default">Approved</Badge>
            </div>
            <div className="pt-2 border-t">
              <p className="text-sm text-muted-foreground">
                <strong>Counselor:</strong> Dr. Meera Joshi<br/>
                <strong>Next session:</strong> Jan 16, 2025
              </p>
            </div>
            <div className="pt-2">
              <div className="flex items-center gap-2 text-sm">
                <Heart className="h-4 w-4 text-red-500" />
                <span>Support group meeting: Wed 7 PM</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  switch (userRole) {
    case 'CEO':
      return renderCEODashboard();
    case 'Doctor':
      return renderDoctorDashboard();
    case 'Receptionist':
      return renderReceptionistDashboard();
    case 'Patient':
      return renderPatientDashboard();
    default:
      return renderDoctorDashboard();
  }
}