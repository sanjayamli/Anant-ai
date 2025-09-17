import React, { useState, useEffect } from 'react';
import { Search, Plus, Filter, MoreHorizontal, Calendar, FileText, Shield, Phone, Mail, Loader2, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ActivityTimeline } from './ActivityTimeline';
import { CommunicationHub } from './CommunicationHub';
import { UserRole } from '../App';
import { fetchPatients, createPatient } from '../utils/api';
import { Alert, AlertDescription } from './ui/alert';

interface PatientManagementProps {
  userRole: UserRole;
}

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  maritalStatus: string;
  doctor: string;
  status: string;
  ivfCycles: number;
  lastTreatment: string;
  nextAppointment: string;
  pendingTasks: number;
  insuranceStatus: string;
  lastActivity: string;
  medicalHistory: string[];
  treatmentHistory: Array<{
    date: string;
    treatment: string;
    result: string;
    notes: string;
  }>;
}

const mockPatients: Patient[] = [
  {
    id: 'IVF001',
    name: 'Priya Sharma',
    age: 29,
    gender: 'Female',
    phone: '+91 98765 43210',
    email: 'priya.sharma@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Kavya Patel',
    status: 'Active Treatment',
    ivfCycles: 2,
    lastTreatment: 'Embryo Transfer',
    nextAppointment: '2025-01-15 10:00 AM',
    pendingTasks: 2,
    insuranceStatus: 'Approved',
    lastActivity: '2 hours ago',
    medicalHistory: ['PCOS', 'Endometriosis Grade II', 'Insulin Resistance'],
    treatmentHistory: [
      {
        date: '2025-01-05',
        treatment: 'Embryo Transfer (Day 5 Blastocyst)',
        result: 'Ongoing',
        notes: 'Two high-quality blastocysts transferred. Patient tolerating progesterone well. Beta hCG scheduled for Jan 19th.'
      },
      {
        date: '2024-12-20',
        treatment: 'Ovarian Stimulation with Antagonist Protocol',
        result: 'Successful',
        notes: '15 eggs retrieved, 12 mature, 9 fertilized normally via ICSI. 5 blastocysts formed.'
      },
      {
        date: '2024-08-15',
        treatment: 'IVF Cycle 1 - Long Agonist Protocol',
        result: 'Chemical Pregnancy',
        notes: 'Initial positive hCG but levels declined. No clinical pregnancy achieved.'
      }
    ]
  },
  {
    id: 'IVF002',
    name: 'Arjun Shah',
    age: 32,
    gender: 'Male',
    phone: '+91 98765 43211',
    email: 'arjun.shah@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Kavya Patel',
    status: 'Consultation',
    ivfCycles: 0,
    lastTreatment: 'Comprehensive Sperm Analysis',
    nextAppointment: '2025-01-12 2:00 PM',
    pendingTasks: 1,
    insuranceStatus: 'Pending',
    lastActivity: '1 day ago',
    medicalHistory: ['Asthenozoospermia', 'Varicocele Grade II', 'Smoking History'],
    treatmentHistory: [
      {
        date: '2024-12-15',
        treatment: 'Semen Analysis with Morphology',
        result: 'Abnormal - Low Motility',
        notes: 'Concentration: 18M/ml, Motility: 25% (normal >40%), Morphology: 3% normal forms. Recommended lifestyle changes and antioxidants.'
      },
      {
        date: '2024-12-01',
        treatment: 'Scrotal Ultrasound',
        result: 'Bilateral Varicocele',
        notes: 'Grade II varicocele detected bilaterally. Discussed surgical vs medical management options.'
      }
    ]
  },
  {
    id: 'IVF003',
    name: 'Meera Desai',
    age: 27,
    gender: 'Female',
    phone: '+91 98765 43212',
    email: 'meera.desai@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Kavya Patel',
    status: 'Initial Consultation',
    ivfCycles: 0,
    lastTreatment: 'Baseline Fertility Assessment',
    nextAppointment: '2025-01-10 4:00 PM',
    pendingTasks: 0,
    insuranceStatus: 'Not Started',
    lastActivity: '3 days ago',
    medicalHistory: ['Oligomenorrhea', 'Hirsutism', 'Family History of PCOS'],
    treatmentHistory: [
      {
        date: '2024-12-30',
        treatment: 'Initial Consultation',
        result: 'Assessment Complete',
        notes: 'Trying to conceive for 14 months. Irregular cycles every 45-60 days. Ordered AMH, thyroid panel, and pelvic ultrasound.'
      }
    ]
  },
  {
    id: 'IVF004',
    name: 'Anjali Mehta',
    age: 33,
    gender: 'Female',
    phone: '+91 98765 43213',
    email: 'anjali.mehta@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Rajesh Gupta',
    status: 'Active Treatment',
    ivfCycles: 3,
    lastTreatment: 'FET (Frozen Embryo Transfer)',
    nextAppointment: '2025-01-16 11:00 AM',
    pendingTasks: 1,
    insuranceStatus: 'Approved',
    lastActivity: '4 hours ago',
    medicalHistory: ['Endometriosis Grade III', 'Low AMH (0.8 ng/ml)', 'Previous Laparoscopy'],
    treatmentHistory: [
      {
        date: '2025-01-06',
        treatment: 'FET - Natural Cycle',
        result: 'Ongoing',
        notes: 'Single vitrified blastocyst transferred. Endometrial thickness 10.2mm. Added progesterone support.'
      },
      {
        date: '2024-11-10',
        treatment: 'IVF Cycle 2 - Poor Responder Protocol',
        result: 'Chemical Pregnancy',
        notes: 'Only 4 eggs retrieved due to poor response. 2 embryos formed, chemical pregnancy at 5 weeks.'
      },
      {
        date: '2024-06-15',
        treatment: 'IVF Cycle 1 - Long Protocol',
        result: 'Unsuccessful',
        notes: 'Poor ovarian response. 6 eggs retrieved, 3 fertilized, no pregnancy achieved.'
      }
    ]
  },
  {
    id: 'IVF005',
    name: 'Neha Joshi',
    age: 30,
    gender: 'Female',
    phone: '+91 98765 43214',
    email: 'neha.joshi@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Kavya Patel',
    status: 'Pre-Treatment',
    ivfCycles: 0,
    lastTreatment: 'Pre-IVF Optimization',
    nextAppointment: '2025-01-14 3:00 PM',
    pendingTasks: 3,
    insuranceStatus: 'Under Review',
    lastActivity: '1 day ago',
    medicalHistory: ['PCOS', 'Insulin Resistance', 'BMI 32', 'Metformin Therapy'],
    treatmentHistory: [
      {
        date: '2024-12-28',
        treatment: 'AMH and Hormonal Profile',
        result: 'AMH: 4.8 ng/ml (High)',
        notes: 'High AMH consistent with PCOS. Started metformin 500mg BD. Weight reduction advised before IVF.'
      },
      {
        date: '2024-12-10',
        treatment: 'Nutritionist Consultation',
        result: 'Diet Plan Provided',
        notes: 'Low glycemic index diet prescribed. Target weight loss of 10kg over 6 months.'
      }
    ]
  },
  {
    id: 'IVF006',
    name: 'Kiran Patel',
    age: 35,
    gender: 'Female',
    phone: '+91 98765 43215',
    email: 'kiran.patel@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Rajesh Gupta',
    status: 'Successful Pregnancy',
    ivfCycles: 2,
    lastTreatment: 'IVF Success - OB Monitoring',
    nextAppointment: '2025-01-20 9:00 AM',
    pendingTasks: 0,
    insuranceStatus: 'Approved',
    lastActivity: '6 hours ago',
    medicalHistory: ['Bilateral Tubal Blockage', 'Previous Ectopic Pregnancy', 'Hydrosalpinx'],
    treatmentHistory: [
      {
        date: '2024-10-15',
        treatment: 'IVF Cycle 2 - Fresh Transfer',
        result: 'Twin Pregnancy (12 weeks)',
        notes: 'Twin pregnancy confirmed. Current at 12 weeks gestation. Regular high-risk OB monitoring ongoing.'
      },
      {
        date: '2024-07-20',
        treatment: 'Bilateral Salpingectomy + IVF Cycle 1',
        result: 'Surgical Success, IVF Unsuccessful',
        notes: 'Tubes removed due to hydrosalpinx. First IVF cycle resulted in no pregnancy. Good embryo formation.'
      },
      {
        date: '2024-03-10',
        treatment: 'HSG and Laparoscopy',
        result: 'Bilateral Tubal Blockage Confirmed',
        notes: 'Complete tubal blockage with hydrosalpinx. Recommended salpingectomy before IVF.'
      }
    ]
  },
  {
    id: 'IVF007',
    name: 'Ravi Agarwal',
    age: 37,
    gender: 'Male',
    phone: '+91 98765 43216',
    email: 'ravi.agarwal@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Kavya Patel',
    status: 'Treatment Planning',
    ivfCycles: 0,
    lastTreatment: 'Male Factor Evaluation',
    nextAppointment: '2025-01-11 1:00 PM',
    pendingTasks: 2,
    insuranceStatus: 'Approved',
    lastActivity: '2 days ago',
    medicalHistory: ['High DNA Fragmentation', 'Varicocele Grade III', 'Chronic Stress', 'IT Professional'],
    treatmentHistory: [
      {
        date: '2024-12-10',
        treatment: 'Sperm DNA Fragmentation Test',
        result: 'High Fragmentation (42%)',
        notes: 'Significantly elevated DNA fragmentation. Recommended antioxidant therapy and varicocele repair.'
      },
      {
        date: '2024-11-25',
        treatment: 'Urological Consultation',
        result: 'Varicocelectomy Recommended',
        notes: 'Large varicocele identified. Microsurgical varicocelectomy scheduled for January.'
      },
      {
        date: '2024-11-10',
        treatment: 'Comprehensive Semen Analysis',
        result: 'Normal Parameters, High DFI',
        notes: 'Count and motility normal, but suspected DNA damage due to lifestyle factors.'
      }
    ]
  },
  {
    id: 'IVF008',
    name: 'Divya Shah',
    age: 28,
    gender: 'Female',
    phone: '+91 98765 43217',
    email: 'divya.shah@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Rajesh Gupta',
    status: 'Active Treatment',
    ivfCycles: 1,
    lastTreatment: 'Ovarian Stimulation Day 9',
    nextAppointment: '2025-01-09 8:00 AM',
    pendingTasks: 1,
    insuranceStatus: 'Approved',
    lastActivity: '12 hours ago',
    medicalHistory: ['Unexplained Infertility', 'Normal HSG', 'Regular Ovulation'],
    treatmentHistory: [
      {
        date: '2025-01-08',
        treatment: 'Stimulation Monitoring - Day 9',
        result: 'Good Response',
        notes: '14 follicles >12mm, lead follicles 18-20mm. E2 levels appropriate. Trigger planned for tomorrow.'
      },
      {
        date: '2025-01-01',
        treatment: 'IVF Cycle Start - Antagonist Protocol',
        result: 'Ongoing',
        notes: 'Started Gonal-F 200 IU. Baseline scan showed 16 antral follicles. Good prognosis.'
      },
      {
        date: '2024-10-15',
        treatment: 'Laparoscopy with Chromopertubation',
        result: 'Normal Findings',
        notes: 'No endometriosis, tubes patent, normal ovaries. Unexplained infertility confirmed.'
      }
    ]
  },
  {
    id: 'IVF009',
    name: 'Shreya Desai',
    age: 31,
    gender: 'Female',
    phone: '+91 98765 43218',
    email: 'shreya.desai@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Kavya Patel',
    status: 'Follow-up',
    ivfCycles: 2,
    lastTreatment: 'Post-Cycle Counseling',
    nextAppointment: '2025-01-13 10:30 AM',
    pendingTasks: 0,
    insuranceStatus: 'Approved',
    lastActivity: '8 hours ago',
    medicalHistory: ['Severe Endometriosis Grade IV', 'Endometrioma History', 'Adenomyosis'],
    treatmentHistory: [
      {
        date: '2024-12-25',
        treatment: 'Beta hCG - Negative',
        result: 'Cycle Unsuccessful',
        notes: 'Second IVF attempt unsuccessful. Emotional support provided. Discussing FET with remaining embryos.'
      },
      {
        date: '2024-12-11',
        treatment: 'Single Embryo Transfer',
        result: 'Not Pregnant',
        notes: 'High-grade blastocyst transferred. Despite optimal conditions, implantation failed.'
      },
      {
        date: '2024-09-20',
        treatment: 'IVF Cycle 1 - Poor Response',
        result: 'Limited Success',
        notes: 'Only 5 eggs due to endometriosis impact. 3 embryos formed, 1 transferred fresh, 2 frozen.'
      }
    ]
  },
  {
    id: 'IVF010',
    name: 'Pooja Sharma',
    age: 26,
    gender: 'Female',
    phone: '+91 98765 43219',
    email: 'pooja.sharma@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Rajesh Gupta',
    status: 'Initial Consultation',
    ivfCycles: 0,
    lastTreatment: 'Comprehensive Fertility Workup',
    nextAppointment: '2025-01-17 2:30 PM',
    pendingTasks: 4,
    insuranceStatus: 'Not Started',
    lastActivity: '5 days ago',
    medicalHistory: ['Subclinical Hypothyroidism', 'Family History of Autoimmune Disease'],
    treatmentHistory: [
      {
        date: '2025-01-02',
        treatment: 'Initial Consultation',
        result: 'Workup Initiated',
        notes: 'Young couple, trying for 8 months. TSH slightly elevated at 4.2. Started levothyroxine.'
      }
    ]
  },
  {
    id: 'IVF011',
    name: 'Rakesh Modi',
    age: 34,
    gender: 'Male',
    phone: '+91 98765 43220',
    email: 'rakesh.modi@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Kavya Patel',
    status: 'Active Treatment',
    ivfCycles: 1,
    lastTreatment: 'ICSI with TESA',
    nextAppointment: '2025-01-12 9:30 AM',
    pendingTasks: 1,
    insuranceStatus: 'Approved',
    lastActivity: '1 day ago',
    medicalHistory: ['Non-Obstructive Azoospermia', 'Y-Chromosome Microdeletion', 'Klinefelter Syndrome'],
    treatmentHistory: [
      {
        date: '2025-01-03',
        treatment: 'TESA + ICSI Procedure',
        result: 'Successful Sperm Retrieval',
        notes: 'Testicular sperm successfully retrieved. ICSI performed on 8 eggs, 6 fertilized normally.'
      },
      {
        date: '2024-12-15',
        treatment: 'Genetic Counseling',
        result: 'Counseling Completed',
        notes: 'Discussed inheritance risks of Y-microdeletion. Couple opted to proceed with ICSI/TESA.'
      },
      {
        date: '2024-11-30',
        treatment: 'Testicular Biopsy - Diagnostic',
        result: 'Sperm Present',
        notes: 'Focal spermatogenesis identified. Suitable for TESA procedure.'
      }
    ]
  },
  {
    id: 'IVF012',
    name: 'Kavita Jain',
    age: 38,
    gender: 'Female',
    phone: '+91 98765 43221',
    email: 'kavita.jain@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Rajesh Gupta',
    status: 'Treatment Planning',
    ivfCycles: 1,
    lastTreatment: 'PGT-A Planning',
    nextAppointment: '2025-01-18 11:00 AM',
    pendingTasks: 2,
    insuranceStatus: 'Under Review',
    lastActivity: '3 days ago',
    medicalHistory: ['Advanced Maternal Age', 'Three Previous Miscarriages', 'MTHFR Mutation'],
    treatmentHistory: [
      {
        date: '2024-12-20',
        treatment: 'Genetic Counseling Session',
        result: 'PGT-A Recommended',
        notes: 'Due to maternal age and recurrent losses, strongly advised PGT-A testing for aneuploidy screening.'
      },
      {
        date: '2024-11-05',
        treatment: 'Recurrent Pregnancy Loss Workup',
        result: 'MTHFR Heterozygous',
        notes: 'MTHFR C677T heterozygous mutation found. Started high-dose folic acid supplementation.'
      },
      {
        date: '2024-09-15',
        treatment: 'IVF Cycle 1 - Conservative',
        result: 'Miscarriage at 8 weeks',
        notes: 'Achieved pregnancy but miscarried at 8 weeks. Chromosomal analysis suggested trisomy 21.'
      }
    ]
  },
  {
    id: 'IVF013',
    name: 'Ritu Patel',
    age: 29,
    gender: 'Female',
    phone: '+91 98765 43222',
    email: 'ritu.patel@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Kavya Patel',
    status: 'Egg Retrieval',
    ivfCycles: 1,
    lastTreatment: 'Post-Retrieval Recovery',
    nextAppointment: '2025-01-11 8:30 AM',
    pendingTasks: 0,
    insuranceStatus: 'Approved',
    lastActivity: '6 hours ago',
    medicalHistory: ['PCOS with High AMH', 'Risk of OHSS', 'Previous Ovarian Drilling'],
    treatmentHistory: [
      {
        date: '2025-01-07',
        treatment: 'Egg Retrieval - Modified Protocol',
        result: '20 Eggs Retrieved',
        notes: '20 eggs retrieved with OHSS prevention protocol. Patient stable, minimal fluid retention.'
      },
      {
        date: '2024-12-25',
        treatment: 'Final Monitoring - Trigger',
        result: 'Ready for Retrieval',
        notes: '24 follicles >14mm. Used GnRH agonist trigger to prevent OHSS. Good response to stimulation.'
      },
      {
        date: '2024-08-10',
        treatment: 'Ovarian Drilling - Laparoscopic',
        result: 'Successful',
        notes: 'Bilateral ovarian drilling performed to improve ovulation. Cycles regularized post-surgery.'
      }
    ]
  },
  {
    id: 'IVF014',
    name: 'Manish Agarwal',
    age: 36,
    gender: 'Male',
    phone: '+91 98765 43223',
    email: 'manish.agarwal@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Rajesh Gupta',
    status: 'Consultation',
    ivfCycles: 0,
    lastTreatment: 'Endocrine Evaluation',
    nextAppointment: '2025-01-19 3:00 PM',
    pendingTasks: 2,
    insuranceStatus: 'Pending',
    lastActivity: '4 days ago',
    medicalHistory: ['Type 2 Diabetes', 'Hypogonadotropic Hypogonadism', 'Metabolic Syndrome'],
    treatmentHistory: [
      {
        date: '2024-12-12',
        treatment: 'Comprehensive Hormone Panel',
        result: 'Low Testosterone, Normal LH/FSH',
        notes: 'Testosterone: 180 ng/dl. HbA1c: 7.2%. Recommended diabetes control before fertility treatment.'
      },
      {
        date: '2024-11-28',
        treatment: 'Endocrinology Consultation',
        result: 'Diabetes Management Plan',
        notes: 'Optimized diabetes medications. Target HbA1c <6.5% before proceeding with fertility treatment.'
      },
      {
        date: '2024-11-15',
        treatment: 'Initial Semen Analysis',
        result: 'Low Volume, Normal Other Parameters',
        notes: 'Volume: 1.2ml, Count: 45M/ml, Motility: 58%. Suspected hormonal cause for low volume.'
      }
    ]
  },
  {
    id: 'IVF015',
    name: 'Nisha Shah',
    age: 34,
    gender: 'Female',
    phone: '+91 98765 43224',
    email: 'nisha.shah@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Kavya Patel',
    status: 'Active Treatment',
    ivfCycles: 2,
    lastTreatment: 'PGT-A Testing',
    nextAppointment: '2025-01-14 10:00 AM',
    pendingTasks: 1,
    insuranceStatus: 'Approved',
    lastActivity: '1 day ago',
    medicalHistory: ['Recurrent Implantation Failure', 'Chronic Endometritis', 'Factor V Leiden'],
    treatmentHistory: [
      {
        date: '2025-01-04',
        treatment: 'Blastocyst Biopsy for PGT-A',
        result: 'Awaiting Genetic Results',
        notes: '6 blastocysts biopsied and vitrified. Genetic analysis in progress. Results expected in 10-14 days.'
      },
      {
        date: '2024-12-15',
        treatment: 'Endometrial Biopsy - ERA/EMMA',
        result: 'Pre-receptive, Lactobacillus Deficient',
        notes: 'ERA showed pre-receptive pattern. EMMA revealed dysbiotic microbiome. Treating with probiotics.'
      },
      {
        date: '2024-09-20',
        treatment: 'Hysteroscopy with Endometrial Treatment',
        result: 'Chronic Endometritis Treated',
        notes: 'Chronic endometritis identified and treated with antibiotics. Follow-up biopsy negative.'
      }
    ]
  },
  {
    id: 'IVF016',
    name: 'Tapan Joshi',
    age: 41,
    gender: 'Male',
    phone: '+91 98765 43225',
    email: 'tapan.joshi@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Kavya Patel',
    status: 'Consultation',
    ivfCycles: 0,
    lastTreatment: 'Age-Related Fertility Assessment',
    nextAppointment: '2025-01-21 4:00 PM',
    pendingTasks: 3,
    insuranceStatus: 'Not Started',
    lastActivity: '2 days ago',
    medicalHistory: ['Advanced Paternal Age', 'Benign Prostatic Hyperplasia', 'Hypertension'],
    treatmentHistory: [
      {
        date: '2025-01-06',
        treatment: 'Advanced Paternal Age Counseling',
        result: 'Counseling Completed',
        notes: 'Discussed increased risks of chromosomal abnormalities and autism spectrum disorders with advanced paternal age.'
      }
    ]
  },
  {
    id: 'IVF017',
    name: 'Khushi Amin',
    age: 24,
    gender: 'Female',
    phone: '+91 98765 43226',
    email: 'khushi.amin@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Rajesh Gupta',
    status: 'Pre-Treatment',
    ivfCycles: 0,
    lastTreatment: 'Fertility Preservation Consultation',
    nextAppointment: '2025-01-16 1:00 PM',
    pendingTasks: 2,
    insuranceStatus: 'Approved',
    lastActivity: '1 day ago',
    medicalHistory: ['Hodgkin Lymphoma in Remission', 'Previous Chemotherapy', 'Egg Freezing Candidate'],
    treatmentHistory: [
      {
        date: '2025-01-03',
        treatment: 'Post-Cancer Fertility Assessment',
        result: 'Diminished Ovarian Reserve',
        notes: 'AMH: 0.6 ng/ml post-chemotherapy. Recommended urgent egg freezing for future fertility.'
      }
    ]
  },
  {
    id: 'IVF018',
    name: 'Dhiren Prajapati',
    age: 29,
    gender: 'Male',
    phone: '+91 98765 43227',
    email: 'dhiren.prajapati@gmail.com',
    maritalStatus: 'Married',
    doctor: 'Dr. Kavya Patel',
    status: 'Active Treatment',
    ivfCycles: 1,
    lastTreatment: 'Micro-TESE Procedure',
    nextAppointment: '2025-01-13 11:00 AM',
    pendingTasks: 1,
    insuranceStatus: 'Approved',
    lastActivity: '3 days ago',
    medicalHistory: ['Sertoli Cell Only Syndrome', 'Non-Obstructive Azoospermia'],
    treatmentHistory: [
      {
        date: '2025-01-05',
        treatment: 'Microsurgical Testicular Sperm Extraction',
        result: 'Sperm Found and Frozen',
        notes: 'Successful micro-TESE. Sperm found in multiple areas and cryopreserved for future ICSI cycles.'
      }
    ]
  }
];

export function PatientManagement({ userRole }: PatientManagementProps) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load patients from database on component mount
  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPatients();
      
      // Transform database format to component format
      const transformedPatients = data.map((patient: any) => ({
        id: patient.id,
        name: patient.name,
        age: calculateAge(patient.date_of_birth),
        gender: 'Female', // Default, could be added to database
        phone: patient.phone,
        email: patient.email,
        maritalStatus: 'Married', // Default, could be added to database
        doctor: patient.assigned_doctor || 'Dr. Anil Sharma',
        status: patient.status,
        ivfCycles: 1, // Default, could be calculated from treatment history
        lastTreatment: 'Recent consultation',
        nextAppointment: 'To be scheduled',
        pendingTasks: 0,
        insuranceStatus: patient.insurance_provider ? 'Approved' : 'Not Started',
        lastActivity: 'Recently',
        medicalHistory: patient.medical_history || [],
        treatmentHistory: [] // Could be populated from separate treatment records
      }));
      
      setPatients(transformedPatients);
    } catch (err) {
      console.error('Error loading patients:', err);
      setError(err instanceof Error ? err.message : 'Failed to load patients');
      // Fallback to mock data for demo
      setPatients(mockPatients);
    } finally {
      setLoading(false);
    }
  };

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.id.includes(searchTerm);
    const matchesFilter = filterStatus === 'all' || patient.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active Treatment': return 'default';
      case 'Consultation': return 'secondary';
      case 'Initial Consultation': return 'outline';
      default: return 'secondary';
    }
  };

  const AddPatientForm = () => (
    <Dialog open={showAddPatient} onOpenChange={setShowAddPatient}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add New Patient</DialogTitle>
          <DialogDescription>
            Enter the patient's information to add them to the system.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" placeholder="Patient full name" />
          </div>
          <div>
            <Label htmlFor="age">Age</Label>
            <Input id="age" type="number" placeholder="Age" />
          </div>
          <div>
            <Label htmlFor="gender">Gender</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="male">Male</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" placeholder="Phone number" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="Email address" />
          </div>
          <div>
            <Label htmlFor="marital">Marital Status</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="single">Single</SelectItem>
                <SelectItem value="married">Married</SelectItem>
                <SelectItem value="divorced">Divorced</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="col-span-2">
            <Label htmlFor="medical-history">Medical History</Label>
            <Textarea id="medical-history" placeholder="Enter medical history details" />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={() => setShowAddPatient(false)}>Cancel</Button>
          <Button onClick={() => setShowAddPatient(false)}>Add Patient</Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading patients...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      {/* Patient List - Left Panel */}
      <div className="w-1/3 border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Patients</h2>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={loadPatients}>
                <RefreshCw className="h-4 w-4" />
              </Button>
              <Button size="sm" onClick={() => setShowAddPatient(true)}>
                <Plus className="h-4 w-4 mr-1" />
                Add Patient
              </Button>
            </div>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          
          <div className="space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger>
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Patients</SelectItem>
                <SelectItem value="Active Treatment">Active Treatment</SelectItem>
                <SelectItem value="Consultation">Consultation</SelectItem>
                <SelectItem value="Initial Consultation">Initial Consultation</SelectItem>
                <SelectItem value="Pre-Treatment">Pre-Treatment</SelectItem>
                <SelectItem value="Successful Pregnancy">Successful Pregnancy</SelectItem>
                <SelectItem value="Treatment Planning">Treatment Planning</SelectItem>
                <SelectItem value="Follow-up">Follow-up</SelectItem>
                <SelectItem value="Egg Retrieval">Egg Retrieval</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          {filteredPatients.map((patient) => (
            <div
              key={patient.id}
              onClick={() => setSelectedPatient(patient)}
              className={`p-4 border-b border-border cursor-pointer hover:bg-muted/50 transition-colors ${
                selectedPatient?.id === patient.id ? 'bg-muted' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium">{patient.name}</h3>
                    <Badge variant={getStatusColor(patient.status)} className="text-xs">
                      {patient.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    ID: {patient.id} • {patient.age}y • {patient.gender}
                  </p>
                  <p className="text-sm text-muted-foreground mb-2">
                    {patient.doctor} • IVF Cycles: {patient.ivfCycles}
                  </p>
                  {patient.pendingTasks > 0 && (
                    <Badge variant="outline" className="text-xs">
                      {patient.pendingTasks} pending tasks
                    </Badge>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">{patient.lastActivity}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Patient Details - Right Panel */}
      <div className="flex-1 flex flex-col">
        {selectedPatient ? (
          <>
            <div className="p-6 border-b border-border">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-2xl font-semibold mb-2">{selectedPatient.name}</h1>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>ID: {selectedPatient.id}</span>
                    <span>{selectedPatient.age} years old</span>
                    <span>{selectedPatient.gender}</span>
                    <span>{selectedPatient.maritalStatus}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Calendar className="h-4 w-4 mr-1" />
                    Book Appointment
                  </Button>
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-1" />
                    Generate Report
                  </Button>
                  <Button variant="outline" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* AI Generated Summary Banner */}
              <Card className="mt-4 bg-blue-50 border-blue-200">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-600 text-sm font-medium">AI</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-blue-900 mb-1">AI Patient Summary</h4>
                      <p className="text-sm text-blue-800">
                        {selectedPatient.ivfCycles > 0 
                          ? `Patient has completed ${selectedPatient.ivfCycles} IVF cycles. Current treatment: ${selectedPatient.lastTreatment}. ${selectedPatient.pendingTasks} pending follow-up tasks. Insurance status: ${selectedPatient.insuranceStatus}.`
                          : `New patient for initial consultation. Medical history includes ${selectedPatient.medicalHistory.join(', ')}. Recommended comprehensive fertility assessment.`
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
                  <TabsTrigger value="documents">Documents</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="mt-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Demographics */}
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
                          <span>{selectedPatient.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span>{selectedPatient.email}</span>
                        </div>
                        <div>
                          <span className="font-medium">Assigned Doctor:</span> {selectedPatient.doctor}
                        </div>
                        <div>
                          <span className="font-medium">Next Appointment:</span> {selectedPatient.nextAppointment}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Insurance */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          Insurance Status
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant={selectedPatient.insuranceStatus === 'Approved' ? 'default' : 'secondary'}>
                            {selectedPatient.insuranceStatus}
                          </Badge>
                        </div>
                        <Button variant="outline" size="sm">
                          Generate Insurance Claim
                        </Button>
                      </CardContent>
                    </Card>

                    {/* Medical History */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Medical History</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {selectedPatient.medicalHistory.map((condition, index) => (
                            <Badge key={index} variant="outline">{condition}</Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Treatment History */}
                    <Card>
                      <CardHeader>
                        <CardTitle>IVF Treatment History</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {selectedPatient.treatmentHistory.map((treatment, index) => (
                            <div key={index} className="border-l-2 border-primary pl-4">
                              <div className="flex items-center justify-between mb-1">
                                <h4 className="font-medium">{treatment.treatment}</h4>
                                <Badge variant="outline">{treatment.result}</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-1">{treatment.date}</p>
                              <p className="text-sm">{treatment.notes}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="timeline" className="mt-6">
                  <ActivityTimeline 
                    entityId={selectedPatient.id}
                    entityType="patient"
                    entityName={selectedPatient.name}
                  />
                </TabsContent>
                
                <TabsContent value="communications" className="mt-6">
                  <CommunicationHub
                    entityId={selectedPatient.id}
                    entityType="patient"
                    entityName={selectedPatient.name}
                    entityPhone={selectedPatient.phone}
                    entityEmail={selectedPatient.email}
                  />
                </TabsContent>
                
                <TabsContent value="documents" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Patient Documents</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 border rounded">
                          <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium">Embryo Quality Report</p>
                              <p className="text-sm text-muted-foreground">Uploaded Jan 4, 2025</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">View</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded">
                          <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium">Blood Test Results</p>
                              <p className="text-sm text-muted-foreground">Uploaded Jan 2, 2025</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">View</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded">
                          <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium">Consent Forms</p>
                              <p className="text-sm text-muted-foreground">Uploaded Dec 28, 2024</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">View</Button>
                        </div>
                        <Button variant="outline" className="w-full">
                          <Plus className="h-4 w-4 mr-2" />
                          Upload Document
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h3 className="text-lg font-medium mb-2">Select a Patient</h3>
              <p className="text-muted-foreground">Choose a patient from the list to view their details</p>
            </div>
          </div>
        )}
      </div>

      <AddPatientForm />
    </div>
  );
}