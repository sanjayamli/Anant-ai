import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  Calendar, 
  MessageSquare, 
  FileText, 
  CheckSquare, 
  Activity,
  Plus,
  Search,
  Filter,
  Clock,
  User,
  Edit,
  Stethoscope,
  AlertCircle
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';


interface ActivityTimelineProps {
  entityId: string;
  entityType: 'patient' | 'lead';
  entityName: string;
}

interface TimelineActivity {
  id: string;
  type: 'call' | 'email' | 'appointment' | 'note' | 'task' | 'document' | 'status_change' | 'treatment' | 'follow_up' | 'whatsapp' | 'instagram' | 'sms';
  title: string;
  description: string;
  timestamp: string;
  performedBy: string;
  performedByRole: string;
  metadata?: {
    duration?: string;
    outcome?: string;
    nextAction?: string;
    documentType?: string;
    oldStatus?: string;
    newStatus?: string;
    treatmentType?: string;
    priority?: string;
  };
}

const mockActivities: Record<string, TimelineActivity[]> = {
  // === PATIENTS ===
  'IVF001': [ // Priya Sharma - Active Treatment
    {
      id: 'p001_1',
      type: 'treatment',
      title: 'Embryo Transfer Procedure',
      description: 'Successfully completed day-5 blastocyst transfer with 2 high-quality embryos. Patient tolerated procedure well with minimal discomfort.',
      timestamp: '2025-01-05T14:30:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist',
      metadata: {
        treatmentType: 'IVF Embryo Transfer',
        outcome: 'Successful - 2 embryos transferred'
      }
    },
    {
      id: 'p001_2',
      type: 'whatsapp',
      title: 'Post-Transfer Care Instructions',
      description: 'Sent detailed WhatsApp message with progesterone schedule and activity restrictions for next 2 weeks.',
      timestamp: '2025-01-05T15:00:00Z',
      performedBy: 'Nurse Priya Desai',
      performedByRole: 'IVF Coordinator'
    },
    {
      id: 'p001_3',
      type: 'task',
      title: 'Beta hCG Test Scheduled',
      description: 'Scheduled pregnancy blood test for January 19th (14 days post transfer). High priority follow-up.',
      timestamp: '2025-01-05T15:15:00Z',
      performedBy: 'Reception',
      performedByRole: 'Administrative',
      metadata: {
        priority: 'High',
        nextAction: 'Beta hCG blood test on Jan 19th'
      }
    },
    {
      id: 'p001_4',
      type: 'call',
      title: 'Pre-Transfer Consultation Call',
      description: 'Discussed transfer procedure timeline, answered patient questions about progesterone dosage.',
      timestamp: '2025-01-04T16:30:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist',
      metadata: {
        duration: '20 minutes',
        outcome: 'Patient ready for transfer'
      }
    },
    {
      id: 'p001_5',
      type: 'document',
      title: 'Embryo Quality Report',
      description: 'Uploaded detailed embryology report showing 5 high-grade blastocysts suitable for transfer.',
      timestamp: '2025-01-03T11:20:00Z',
      performedBy: 'Dr. Meera Shah',
      performedByRole: 'Embryologist',
      metadata: {
        documentType: 'Lab Report - Embryology'
      }
    }
  ],
  'IVF002': [ // Arjun Shah - Consultation
    {
      id: 'p002_1',
      type: 'appointment',
      title: 'Sperm Analysis Results Consultation',
      description: 'Reviewed semen analysis showing low motility (15%). Discussed lifestyle modifications and treatment options including ICSI.',
      timestamp: '2025-01-08T14:00:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist',
      metadata: {
        duration: '45 minutes',
        outcome: 'ICSI recommended, lifestyle changes advised'
      }
    },
    {
      id: 'p002_2',
      type: 'document',
      title: 'Semen Analysis Report',
      description: 'Lab results showing oligoasthenozoospermia - low sperm count and motility. DNA fragmentation test recommended.',
      timestamp: '2025-01-06T10:30:00Z',
      performedBy: 'Lab Technician',
      performedByRole: 'Andrology Specialist',
      metadata: {
        documentType: 'Semen Analysis Report'
      }
    },
    {
      id: 'p002_3',
      type: 'email',
      title: 'Treatment Plan Summary',
      description: 'Sent detailed email with ICSI procedure information, success rates, and pre-treatment requirements.',
      timestamp: '2025-01-08T15:30:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist'
    },
    {
      id: 'p002_4',
      type: 'task',
      title: 'Follow-up Appointment Scheduled',
      description: 'Booked couple consultation for January 12th to finalize treatment plan and discuss partner\'s tests.',
      timestamp: '2025-01-08T16:00:00Z',
      performedBy: 'Reception',
      performedByRole: 'Patient Coordinator',
      metadata: {
        priority: 'Medium'
      }
    }
  ],
  'IVF003': [ // Meera Desai - Initial Consultation
    {
      id: 'p003_1',
      type: 'appointment',
      title: 'Initial Fertility Consultation',
      description: 'Comprehensive fertility assessment for 27-year-old with irregular cycles. Ordered hormonal profile and ultrasound.',
      timestamp: '2025-01-07T16:00:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist',
      metadata: {
        duration: '60 minutes',
        outcome: 'Baseline tests ordered'
      }
    },
    {
      id: 'p003_2',
      type: 'task',
      title: 'Baseline Tests Scheduled',
      description: 'Scheduled AMH, FSH, LH, and transvaginal ultrasound for cycle day 2-3. Patient education provided.',
      timestamp: '2025-01-07T17:00:00Z',
      performedBy: 'Nurse Kavita',
      performedByRole: 'Patient Coordinator',
      metadata: {
        priority: 'Medium',
        nextAction: 'Tests on next cycle day 2-3'
      }
    },
    {
      id: 'p003_3',
      type: 'email',
      title: 'Pre-consultation Forms Completed',
      description: 'Received completed fertility questionnaire and medical history forms via patient portal.',
      timestamp: '2025-01-05T14:20:00Z',
      performedBy: 'Patient Portal',
      performedByRole: 'System'
    }
  ],
  'IVF004': [ // Anjali Mehta - Active Treatment (FET)
    {
      id: 'p004_1',
      type: 'treatment',
      title: 'Frozen Embryo Transfer (FET)',
      description: 'Successfully thawed and transferred 2 vitrified blastocysts from previous cycle. Endometrial thickness optimal at 9.2mm.',
      timestamp: '2025-01-06T13:00:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist',
      metadata: {
        treatmentType: 'Frozen Embryo Transfer',
        outcome: 'Successful transfer completed'
      }
    },
    {
      id: 'p004_2',
      type: 'call',
      title: 'Post-Transfer Check-in',
      description: 'Follow-up call to monitor patient wellbeing. Mild cramping reported - normal post-transfer symptoms.',
      timestamp: '2025-01-07T10:00:00Z',
      performedBy: 'Nurse Anjali',
      performedByRole: 'IVF Coordinator',
      metadata: {
        duration: '15 minutes',
        outcome: 'Patient doing well'
      }
    },
    {
      id: 'p004_3',
      type: 'document',
      title: 'Endometrial Preparation Protocol',
      description: 'Detailed protocol for estrogen and progesterone supplementation leading up to FET cycle.',
      timestamp: '2024-12-28T09:00:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist',
      metadata: {
        documentType: 'Treatment Protocol'
      }
    },
    {
      id: 'p004_4',
      type: 'note',
      title: 'Previous Cycle Review',
      description: 'Reviewed chemical pregnancy from cycle 2. Adjusted protocol with additional progesterone support for current FET.',
      timestamp: '2024-12-20T14:30:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist'
    }
  ],
  'IVF005': [ // Neha Joshi - Pre-Treatment
    {
      id: 'p005_1',
      type: 'document',
      title: 'AMH Test Results',
      description: 'Anti-Müllerian Hormone level: 2.1 ng/ml - Normal ovarian reserve confirmed. Good candidate for IVF.',
      timestamp: '2024-12-28T16:00:00Z',
      performedBy: 'Lab Department',
      performedByRole: 'Laboratory',
      metadata: {
        documentType: 'Hormone Report'
      }
    },
    {
      id: 'p005_2',
      type: 'appointment',
      title: 'PCOS Management Consultation',
      description: 'Discussed insulin resistance management and weight optimization before starting IVF treatment.',
      timestamp: '2025-01-03T11:00:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist',
      metadata: {
        duration: '40 minutes',
        outcome: 'Metformin prescribed, diet plan provided'
      }
    },
    {
      id: 'p005_3',
      type: 'task',
      title: 'Pre-treatment Tasks Assigned',
      description: 'Created task list: weight reduction, metformin compliance, and partner semen analysis scheduling.',
      timestamp: '2025-01-03T12:00:00Z',
      performedBy: 'Care Coordinator',
      performedByRole: 'Administrative',
      metadata: {
        priority: 'High'
      }
    },
    {
      id: 'p005_4',
      type: 'sms',
      title: 'Appointment Reminder',
      description: 'SMS reminder sent for upcoming consultation on January 14th with pre-treatment checklist.',
      timestamp: '2025-01-08T09:00:00Z',
      performedBy: 'System',
      performedByRole: 'Automated'
    }
  ],
  'IVF006': [ // Kiran Patel - Successful Pregnancy
    {
      id: 'p006_1',
      type: 'treatment',
      title: 'Pregnancy Confirmation',
      description: 'Beta hCG positive at 285 mIU/ml (14 DPT). Strong pregnancy confirmed from IVF cycle 2.',
      timestamp: '2024-10-29T08:30:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist',
      metadata: {
        treatmentType: 'Pregnancy Monitoring',
        outcome: 'Positive pregnancy test'
      }
    },
    {
      id: 'p006_2',
      type: 'appointment',
      title: '8-Week Ultrasound Scan',
      description: 'Fetal heartbeat detected. Single viable pregnancy at 8 weeks 2 days. Patient transitioned to obstetric care.',
      timestamp: '2024-11-20T10:00:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist',
      metadata: {
        duration: '30 minutes',
        outcome: 'Viable pregnancy confirmed'
      }
    },
    {
      id: 'p006_3',
      type: 'call',
      title: 'Congratulations Call',
      description: 'Called to congratulate on successful pregnancy and coordinate transition to regular obstetric care.',
      timestamp: '2024-10-29T11:00:00Z',
      performedBy: 'Nurse Priya',
      performedByRole: 'IVF Coordinator',
      metadata: {
        duration: '10 minutes',
        outcome: 'Patient very happy'
      }
    },
    {
      id: 'p006_4',
      type: 'task',
      title: 'OB Referral Scheduled',
      description: 'Scheduled appointment with high-risk obstetric team for ongoing pregnancy management.',
      timestamp: '2024-11-20T11:00:00Z',
      performedBy: 'Reception',
      performedByRole: 'Administrative',
      metadata: {
        priority: 'Medium'
      }
    }
  ],
  'IVF007': [ // Ravi Agarwal - Treatment Planning
    {
      id: 'p007_1',
      type: 'document',
      title: 'DNA Fragmentation Test Results',
      description: 'Sperm DNA fragmentation index: 35% (high). Varicocele identified as likely cause. Surgical correction recommended.',
      timestamp: '2024-12-10T14:00:00Z',
      performedBy: 'Andrology Lab',
      performedByRole: 'Laboratory Specialist',
      metadata: {
        documentType: 'Specialized Test Report'
      }
    },
    {
      id: 'p007_2',
      type: 'appointment',
      title: 'Urology Consultation',
      description: 'Discussed varicocelectomy benefits for improving sperm quality before IVF treatment.',
      timestamp: '2025-01-04T15:00:00Z',
      performedBy: 'Dr. Abhishek Mehta',
      performedByRole: 'Urologist',
      metadata: {
        duration: '45 minutes',
        outcome: 'Surgery scheduled'
      }
    },
    {
      id: 'p007_3',
      type: 'task',
      title: 'Antioxidant Therapy Started',
      description: 'Prescribed Coenzyme Q10, Vitamin C, and Zinc supplementation for 3 months before treatment.',
      timestamp: '2025-01-04T16:00:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist',
      metadata: {
        priority: 'Medium'
      }
    },
    {
      id: 'p007_4',
      type: 'note',
      title: 'Lifestyle Counseling',
      description: 'Provided comprehensive lifestyle modifications: smoking cessation, exercise routine, and dietary changes.',
      timestamp: '2025-01-04T16:15:00Z',
      performedBy: 'Counselor Ritu',
      performedByRole: 'Fertility Counselor'
    }
  ],
  'IVF008': [ // Divya Shah - Active Treatment
    {
      id: 'p008_1',
      type: 'treatment',
      title: 'Ovarian Stimulation Day 8',
      description: 'Good follicular response to Gonal-F 150 IU. 12 follicles >10mm. Continue current protocol.',
      timestamp: '2025-01-08T08:00:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist',
      metadata: {
        treatmentType: 'Ovarian Stimulation Monitoring'
      }
    },
    {
      id: 'p008_2',
      type: 'appointment',
      title: 'Baseline Ultrasound',
      description: 'Cycle day 2 scan showed antral follicle count of 18. No ovarian cysts. Ready to start stimulation.',
      timestamp: '2025-01-01T09:00:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist',
      metadata: {
        duration: '20 minutes',
        outcome: 'Cleared to start stimulation'
      }
    },
    {
      id: 'p008_3',
      type: 'whatsapp',
      title: 'Injection Training',
      description: 'Sent WhatsApp video demonstration for self-administering Gonal-F injections. Patient confirmed understanding.',
      timestamp: '2024-12-30T16:00:00Z',
      performedBy: 'Nurse Kavita',
      performedByRole: 'IVF Coordinator'
    },
    {
      id: 'p008_4',
      type: 'task',
      title: 'Trigger Shot Scheduled',
      description: 'Planned hCG trigger injection for January 9th evening based on follicular development.',
      timestamp: '2025-01-08T08:30:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist',
      metadata: {
        priority: 'High'
      }
    }
  ],
  'IVF009': [ // Shreya Desai - Follow-up
    {
      id: 'p009_1',
      type: 'document',
      title: 'Negative Beta hCG Results',
      description: 'Beta hCG <2 mIU/ml at 14 days post-transfer. IVF cycle unsuccessful. Counseling session scheduled.',
      timestamp: '2024-12-25T09:00:00Z',
      performedBy: 'Lab Department',
      performedByRole: 'Laboratory',
      metadata: {
        documentType: 'Blood Test Results'
      }
    },
    {
      id: 'p009_2',
      type: 'appointment',
      title: 'Post-Cycle Counseling',
      description: 'Emotional support session. Discussed options including FET with remaining embryos or protocol modification.',
      timestamp: '2024-12-27T14:00:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist',
      metadata: {
        duration: '60 minutes',
        outcome: 'Patient ready for FET next cycle'
      }
    },
    {
      id: 'p009_3',
      type: 'call',
      title: 'Results Discussion Call',
      description: 'Gentle delivery of negative results. Provided emotional support and discussed next steps.',
      timestamp: '2024-12-25T10:30:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist',
      metadata: {
        duration: '25 minutes',
        outcome: 'Patient counseled'
      }
    },
    {
      id: 'p009_4',
      type: 'task',
      title: 'FET Planning Initiated',
      description: 'Started planning frozen embryo transfer for next cycle. 3 high-grade embryos available.',
      timestamp: '2024-12-27T15:00:00Z',
      performedBy: 'Care Coordinator',
      performedByRole: 'Administrative',
      metadata: {
        priority: 'Medium'
      }
    }
  ],
  'IVF010': [ // Pooja Sharma - Initial Consultation
    {
      id: 'p010_1',
      type: 'email',
      title: 'Appointment Confirmation',
      description: 'Confirmed initial consultation appointment for January 17th. Sent pre-consultation forms and requirements.',
      timestamp: '2025-01-05T11:00:00Z',
      performedBy: 'Reception',
      performedByRole: 'Administrative'
    },
    {
      id: 'p010_2',
      type: 'note',
      title: 'Thyroid Dysfunction History',
      description: 'Patient history includes hypothyroidism on thyroxine. TSH levels need optimization before fertility treatment.',
      timestamp: '2025-01-05T11:15:00Z',
      performedBy: 'Nurse Priya',
      performedByRole: 'Patient Coordinator'
    },
    {
      id: 'p010_3',
      type: 'task',
      title: 'Baseline Tests Ordered',
      description: 'Comprehensive fertility panel including TSH, thyroid antibodies, AMH, and ultrasound scheduled.',
      timestamp: '2025-01-05T11:30:00Z',
      performedBy: 'Reception',
      performedByRole: 'Administrative',
      metadata: {
        priority: 'High'
      }
    }
  ],
  'IVF011': [ // Rakesh Modi - Active Treatment (ICSI)
    {
      id: 'p011_1',
      type: 'treatment',
      title: 'ICSI Procedure Completed',
      description: 'Performed ICSI with testicular sperm extraction. 8 eggs retrieved, all mature. Fertilization successful in 6.',
      timestamp: '2025-01-03T11:00:00Z',
      performedBy: 'Dr. Meera Shah',
      performedByRole: 'Embryologist',
      metadata: {
        treatmentType: 'ICSI with TESA',
        outcome: '6 embryos created'
      }
    },
    {
      id: 'p011_2',
      type: 'document',
      title: 'Embryo Development Report',
      description: 'Day 3 report: 3 embryos grade A, 2 grade B, 1 grade C. Planning for day 5 blastocyst transfer.',
      timestamp: '2025-01-06T09:00:00Z',
      performedBy: 'Embryology Lab',
      performedByRole: 'Embryologist',
      metadata: {
        documentType: 'Embryology Report'
      }
    },
    {
      id: 'p011_3',
      type: 'appointment',
      title: 'TESA Procedure',
      description: 'Testicular sperm extraction performed under local anesthesia. Adequate sperm retrieved for ICSI.',
      timestamp: '2025-01-03T09:00:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist',
      metadata: {
        duration: '45 minutes',
        outcome: 'Successful sperm retrieval'
      }
    },
    {
      id: 'p011_4',
      type: 'call',
      title: 'Transfer Planning Call',
      description: 'Discussed blastocyst transfer scheduled for January 12th. Patient instructions provided.',
      timestamp: '2025-01-08T15:00:00Z',
      performedBy: 'Nurse Anjali',
      performedByRole: 'IVF Coordinator',
      metadata: {
        duration: '15 minutes',
        outcome: 'Transfer confirmed'
      }
    }
  ],
  'IVF012': [ // Kavita Jain - Treatment Planning
    {
      id: 'p012_1',
      type: 'appointment',
      title: 'Genetic Counseling Session',
      description: 'Comprehensive genetic counseling for 38-year-old with previous miscarriages. PGT-A testing recommended.',
      timestamp: '2024-12-20T10:00:00Z',
      performedBy: 'Dr. Priya Gupta',
      performedByRole: 'Genetic Counselor',
      metadata: {
        duration: '90 minutes',
        outcome: 'PGT-A testing planned'
      }
    },
    {
      id: 'p012_2',
      type: 'document',
      title: 'Karyotype Analysis Results',
      description: 'Both partners have normal karyotypes (46,XX and 46,XY). No chromosomal abnormalities detected.',
      timestamp: '2024-12-15T14:00:00Z',
      performedBy: 'Genetics Lab',
      performedByRole: 'Laboratory',
      metadata: {
        documentType: 'Genetic Testing Report'
      }
    },
    {
      id: 'p012_3',
      type: 'task',
      title: 'Insurance Pre-authorization',
      description: 'Initiated insurance approval process for PGT-A testing and IVF treatment with genetic screening.',
      timestamp: '2024-12-21T09:00:00Z',
      performedBy: 'Insurance Coordinator',
      performedByRole: 'Administrative',
      metadata: {
        priority: 'High'
      }
    },
    {
      id: 'p012_4',
      type: 'email',
      title: 'PGT-A Information Package',
      description: 'Sent comprehensive information about preimplantation genetic testing, success rates, and process timeline.',
      timestamp: '2024-12-20T15:00:00Z',
      performedBy: 'Dr. Priya Gupta',
      performedByRole: 'Genetic Counselor'
    }
  ],
  'IVF013': [ // Ritu Patel - Egg Retrieval
    {
      id: 'p013_1',
      type: 'treatment',
      title: 'Egg Retrieval Procedure',
      description: 'Retrieved 18 mature eggs via transvaginal ultrasound-guided aspiration. Patient recovered well.',
      timestamp: '2025-01-07T08:30:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist',
      metadata: {
        treatmentType: 'Oocyte Retrieval',
        outcome: '18 mature eggs retrieved'
      }
    },
    {
      id: 'p013_2',
      type: 'call',
      title: 'Fertilization Update Call',
      description: 'Called with great news: 15 out of 18 eggs fertilized normally via ICSI. Embryo development progressing well.',
      timestamp: '2025-01-08T10:00:00Z',
      performedBy: 'Dr. Meera Shah',
      performedByRole: 'Embryologist',
      metadata: {
        duration: '10 minutes',
        outcome: 'Excellent fertilization rate'
      }
    },
    {
      id: 'p013_3',
      type: 'document',
      title: 'Post-Retrieval Instructions',
      description: 'Detailed recovery guidelines, warning signs to watch for, and embryo transfer planning information.',
      timestamp: '2025-01-07T11:00:00Z',
      performedBy: 'Recovery Nurse',
      performedByRole: 'Post-Op Care',
      metadata: {
        documentType: 'Discharge Instructions'
      }
    },
    {
      id: 'p013_4',
      type: 'task',
      title: 'Transfer Day Scheduling',
      description: 'Planning day 5 blastocyst transfer for January 11th based on embryo development progress.',
      timestamp: '2025-01-08T11:00:00Z',
      performedBy: 'Coordinator Kavita',
      performedByRole: 'IVF Coordinator',
      metadata: {
        priority: 'High'
      }
    }
  ],
  'IVF014': [ // Manish Agarwal - Consultation
    {
      id: 'p014_1',
      type: 'document',
      title: 'Hormonal Analysis Results',
      description: 'Testosterone: 280 ng/dl (low normal), LH elevated, FSH normal. Diabetes well-controlled with HbA1c 6.8%.',
      timestamp: '2024-12-12T15:00:00Z',
      performedBy: 'Endocrine Lab',
      performedByRole: 'Laboratory',
      metadata: {
        documentType: 'Hormone Panel'
      }
    },
    {
      id: 'p014_2',
      type: 'appointment',
      title: 'Endocrinology Consultation',
      description: 'Discussed testosterone replacement therapy options. Clomiphene citrate recommended before TRT.',
      timestamp: '2025-01-03T14:00:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist',
      metadata: {
        duration: '50 minutes',
        outcome: 'Clomiphene therapy started'
      }
    },
    {
      id: 'p014_3',
      type: 'note',
      title: 'Diabetes Management Review',
      description: 'Well-controlled Type 2 diabetes. Continue metformin. Fertility treatment can proceed with monitoring.',
      timestamp: '2025-01-03T14:30:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist'
    },
    {
      id: 'p014_4',
      type: 'task',
      title: 'Follow-up Hormone Tests',
      description: 'Repeat testosterone and semen analysis scheduled after 3 months of clomiphene therapy.',
      timestamp: '2025-01-03T15:00:00Z',
      performedBy: 'Reception',
      performedByRole: 'Administrative',
      metadata: {
        priority: 'Medium'
      }
    }
  ],
  'IVF015': [ // Nisha Shah - Active Treatment (PGT-A)
    {
      id: 'p015_1',
      type: 'treatment',
      title: 'Embryo Biopsy for PGT-A',
      description: 'Successfully biopsied 6 blastocysts on day 5-6. All samples sent for genetic analysis.',
      timestamp: '2025-01-04T10:00:00Z',
      performedBy: 'Dr. Meera Shah',
      performedByRole: 'Embryologist',
      metadata: {
        treatmentType: 'Embryo Biopsy',
        outcome: '6 embryos biopsied'
      }
    },
    {
      id: 'p015_2',
      type: 'document',
      title: 'PGT-A Results Pending',
      description: 'Genetic analysis in progress. Results expected in 7-10 days. Embryos vitrified awaiting results.',
      timestamp: '2025-01-04T10:30:00Z',
      performedBy: 'Genetics Lab',
      performedByRole: 'Laboratory',
      metadata: {
        documentType: 'Lab Status Update'
      }
    },
    {
      id: 'p015_3',
      type: 'call',
      title: 'Biopsy Results Call',
      description: 'Informed patient about successful biopsy procedure. Explained next steps and timing for results.',
      timestamp: '2025-01-04T15:00:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist',
      metadata: {
        duration: '20 minutes',
        outcome: 'Patient well-informed'
      }
    },
    {
      id: 'p015_4',
      type: 'task',
      title: 'FET Cycle Planning',
      description: 'Started planning frozen embryo transfer cycle pending genetic results. Endometrial preparation scheduled.',
      timestamp: '2025-01-04T16:00:00Z',
      performedBy: 'IVF Coordinator',
      performedByRole: 'Administrative',
      metadata: {
        priority: 'Medium'
      }
    }
  ],

  // === LEADS ===
  'L001': [ // Kavita Desai - New Lead
    {
      id: 'l001_1',
      type: 'status_change',
      title: 'Lead Created',
      description: 'New lead created from walk-in inquiry. 30-year-old with PCOS, trying to conceive for 2 years.',
      timestamp: '2025-01-08T14:30:00Z',
      performedBy: 'Reception Desk',
      performedByRole: 'Front Desk',
      metadata: {
        oldStatus: '',
        newStatus: 'New'
      }
    },
    {
      id: 'l001_2',
      type: 'instagram',
      title: 'Instagram Inquiry',
      description: 'Initial contact via Instagram DM asking about PCOS and IVF success rates. Provided basic information.',
      timestamp: '2025-01-08T12:00:00Z',
      performedBy: 'Social Media Team',
      performedByRole: 'Marketing'
    },
    {
      id: 'l001_3',
      type: 'whatsapp',
      title: 'Appointment Scheduling',
      description: 'WhatsApp conversation to schedule consultation. Confirmed appointment for January 10th at 2 PM.',
      timestamp: '2025-01-08T10:30:00Z',
      performedBy: 'Priya Reception',
      performedByRole: 'Patient Coordinator'
    },
    {
      id: 'l001_4',
      type: 'note',
      title: 'PCOS History Documented',
      description: 'Documented irregular cycles, weight gain, and insulin resistance. Previous gynecologist diagnosed PCOS.',
      timestamp: '2025-01-08T14:45:00Z',
      performedBy: 'Reception',
      performedByRole: 'Administrative'
    }
  ],
  'L002': [ // Mehul Shah - Follow-up Lead
    {
      id: 'l002_1',
      type: 'call',
      title: 'Inbound Call - IUI Inquiry',
      description: 'Patient called asking about IUI treatment for wife with irregular cycles. Explained process and success rates.',
      timestamp: '2025-01-08T15:20:00Z',
      performedBy: 'Jennifer Reception',
      performedByRole: 'Patient Coordinator',
      metadata: {
        duration: '25 minutes',
        outcome: 'Consultation scheduled'
      }
    },
    {
      id: 'l002_2',
      type: 'email',
      title: 'IUI Information Packet',
      description: 'Sent comprehensive email with IUI process details, success rates, and cost information.',
      timestamp: '2025-01-08T16:00:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist'
    },
    {
      id: 'l002_3',
      type: 'task',
      title: 'Consultation Booked',
      description: 'Scheduled couple consultation for January 11th. Both partners advised to attend.',
      timestamp: '2025-01-08T15:45:00Z',
      performedBy: 'Reception',
      performedByRole: 'Administrative',
      metadata: {
        priority: 'Medium'
      }
    },
    {
      id: 'l002_4',
      type: 'status_change',
      title: 'Lead Status Updated',
      description: 'Status changed from \"New\" to \"Follow-up\" after appointment booking.',
      timestamp: '2025-01-08T15:50:00Z',
      performedBy: 'System',
      performedByRole: 'Automated',
      metadata: {
        oldStatus: 'New',
        newStatus: 'Follow-up'
      }
    }
  ],
  'L003': [ // Sneha Patel - Converted Lead
    {
      id: 'l003_1',
      type: 'email',
      title: 'Website Contact Form',
      description: 'Lead submitted contact form through website expressing interest in fertility consultation.',
      timestamp: '2025-01-05T16:20:00Z',
      performedBy: 'Website',
      performedByRole: 'System'
    },
    {
      id: 'l003_2',
      type: 'call',
      title: 'Initial Contact Call',
      description: 'Follow-up call to website inquiry. Discussed fertility concerns and available treatment options.',
      timestamp: '2025-01-06T09:30:00Z',
      performedBy: 'Mark Reception',
      performedByRole: 'Patient Coordinator',
      metadata: {
        duration: '30 minutes',
        outcome: 'Very interested, consultation scheduled'
      }
    },
    {
      id: 'l003_3',
      type: 'appointment',
      title: 'Initial Consultation Completed',
      description: 'Comprehensive fertility consultation with Dr. Kavya Patel. Treatment plan discussed and accepted.',
      timestamp: '2025-01-07T14:00:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist',
      metadata: {
        duration: '60 minutes',
        outcome: 'Patient ready to proceed'
      }
    },
    {
      id: 'l003_4',
      type: 'status_change',
      title: 'Lead Converted to Patient',
      description: 'Successfully converted to patient IVF015. Patient registered and treatment plan established.',
      timestamp: '2025-01-07T15:30:00Z',
      performedBy: 'Dr. Kavya Patel',
      performedByRole: 'Fertility Specialist',
      metadata: {
        oldStatus: 'Follow-up',
        newStatus: 'Converted'
      }
    }
  ],
  'L004': [ // Rohit Agarwal - Follow-up Lead
    {
      id: 'l004_1',
      type: 'note',
      title: 'Referral from Dr. Mehta',
      description: 'Gynecologist Dr. Mehta referred couple. Wife Sonal has Grade III endometriosis, trying for 18 months.',
      timestamp: '2025-01-06T10:00:00Z',
      performedBy: 'Reception',
      performedByRole: 'Administrative'
    },
    {
      id: 'l004_2',
      type: 'whatsapp',
      title: 'Referral Follow-up',
      description: 'WhatsApp conversation about endometriosis and fertility treatment options. Urgent consultation needed.',
      timestamp: '2025-01-07T18:45:00Z',
      performedBy: 'Care Coordinator',
      performedByRole: 'Patient Coordinator'
    },
    {
      id: 'l004_3',
      type: 'appointment',
      title: 'Urgent Consultation Scheduled',
      description: 'Accommodated urgent consultation for January 12th due to endometriosis concerns.',
      timestamp: '2025-01-07T19:00:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist',
      metadata: {
        priority: 'High'
      }
    },
    {
      id: 'l004_4',
      type: 'document',
      title: 'Previous Medical Records',
      description: 'Received laparoscopy reports and endometriosis staging from referring physician.',
      timestamp: '2025-01-08T09:00:00Z',
      performedBy: 'Medical Records',
      performedByRole: 'Administrative',
      metadata: {
        documentType: 'Medical History'
      }
    }
  ],
  'L005': [ // Reena Joshi - Dropped Lead
    {
      id: 'l005_1',
      type: 'call',
      title: 'Initial Inquiry Call',
      description: 'Patient called asking about IVF costs and insurance coverage. Expressed financial concerns.',
      timestamp: '2025-01-04T10:00:00Z',
      performedBy: 'Reception',
      performedByRole: 'Patient Coordinator',
      metadata: {
        duration: '20 minutes',
        outcome: 'Cost concerns identified'
      }
    },
    {
      id: 'l005_2',
      type: 'email',
      title: 'Financial Information Sent',
      description: 'Provided detailed cost breakdown, payment plans, and insurance coverage information.',
      timestamp: '2025-01-04T11:00:00Z',
      performedBy: 'Financial Counselor',
      performedByRole: 'Administrative'
    },
    {
      id: 'l005_3',
      type: 'call',
      title: 'Follow-up Financial Discussion',
      description: 'Second call to discuss payment options. Patient still concerned about affordability.',
      timestamp: '2025-01-06T14:00:00Z',
      performedBy: 'Financial Counselor',
      performedByRole: 'Administrative',
      metadata: {
        duration: '15 minutes',
        outcome: 'Patient needs more time'
      }
    },
    {
      id: 'l005_4',
      type: 'status_change',
      title: 'Lead Status Changed to Dropped',
      description: 'Patient decided not to proceed at this time due to financial constraints. Future contact planned.',
      timestamp: '2025-01-06T15:00:00Z',
      performedBy: 'Care Coordinator',
      performedByRole: 'Administrative',
      metadata: {
        oldStatus: 'Follow-up',
        newStatus: 'Dropped'
      }
    }
  ],
  'L006': [ // Vishal Modi - New Lead
    {
      id: 'l006_1',
      type: 'email',
      title: 'Website Inquiry - Male Fertility',
      description: 'Inquiry through website about male fertility testing. Age 38, concerned about sperm quality.',
      timestamp: '2025-01-08T11:00:00Z',
      performedBy: 'Website',
      performedByRole: 'System'
    },
    {
      id: 'l006_2',
      type: 'sms',
      title: 'Semen Analysis Scheduling',
      description: 'SMS conversation to schedule semen analysis. Explained preparation requirements.',
      timestamp: '2025-01-08T14:15:00Z',
      performedBy: 'Lab Coordinator',
      performedByRole: 'Laboratory'
    },
    {
      id: 'l006_3',
      type: 'task',
      title: 'Test Scheduled',
      description: 'Semen analysis scheduled for January 11th at 9 AM. Instructions provided.',
      timestamp: '2025-01-08T14:30:00Z',
      performedBy: 'Reception',
      performedByRole: 'Administrative',
      metadata: {
        priority: 'Medium'
      }
    }
  ],
  'L007': [ // Pallavi Sharma - Follow-up Lead
    {
      id: 'l007_1',
      type: 'note',
      title: 'Referral from Existing Patient',
      description: 'Referred by existing patient Priya Sharma. Secondary infertility case - has 4-year-old child.',
      timestamp: '2025-01-06T09:00:00Z',
      performedBy: 'Reception',
      performedByRole: 'Administrative'
    },
    {
      id: 'l007_2',
      type: 'appointment',
      title: 'Consultation with Dr. Rajesh',
      description: 'Initial consultation for secondary infertility. Age 32, trying for 18 months for second child.',
      timestamp: '2025-01-08T11:00:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist',
      metadata: {
        duration: '45 minutes',
        outcome: 'Ovulation induction recommended'
      }
    },
    {
      id: 'l007_3',
      type: 'email',
      title: 'Secondary Infertility Information',
      description: 'Sent detailed information about secondary infertility causes and treatment options.',
      timestamp: '2025-01-08T12:00:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist'
    },
    {
      id: 'l007_4',
      type: 'task',
      title: 'Treatment Plan Created',
      description: 'Developed 3-cycle ovulation induction plan with IUI if needed. Follow-up scheduled.',
      timestamp: '2025-01-08T12:30:00Z',
      performedBy: 'Dr. Rajesh Gupta',
      performedByRole: 'Fertility Specialist',
      metadata: {
        priority: 'Medium'
      }
    }
  ],
  'L008': [ // Hardik Desai - New Lead
    {
      id: 'l008_1',
      type: 'call',
      title: 'Social Media Success Story Inquiry',
      description: 'Called after seeing Instagram success story. Wife is 35, trying for 18 months, wants consultation.',
      timestamp: '2025-01-07T16:00:00Z',
      performedBy: 'Reception',
      performedByRole: 'Patient Coordinator',
      metadata: {
        duration: '18 minutes',
        outcome: 'Consultation requested'
      }
    },
    {
      id: 'l008_2',
      type: 'note',
      title: 'Advanced Maternal Age Concern',
      description: 'Wife age 35 - advanced maternal age factor. Couple aware of time sensitivity for fertility treatment.',
      timestamp: '2025-01-07T16:30:00Z',
      performedBy: 'Reception',
      performedByRole: 'Patient Coordinator'
    },
    {
      id: 'l008_3',
      type: 'task',
      title: 'Priority Consultation Scheduled',
      description: 'Given priority scheduling due to maternal age. Consultation booked for January 14th.',
      timestamp: '2025-01-07T16:45:00Z',
      performedBy: 'Reception',
      performedByRole: 'Administrative',
      metadata: {
        priority: 'High'
      }
    },
    {
      id: 'l008_4',
      type: 'email',
      title: 'Pre-consultation Information',
      description: 'Sent age-related fertility information and what to expect during first consultation.',
      timestamp: '2025-01-07T17:00:00Z',
      performedBy: 'Patient Education',
      performedByRole: 'Administrative'
    }
  ]
};

export function ActivityTimeline({ entityId, entityType, entityName }: ActivityTimelineProps) {
  const [activities] = useState<TimelineActivity[]>(mockActivities[entityId] || []);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [showAddActivity, setShowAddActivity] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.performedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || activity.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'call': return <Phone className="h-4 w-4" />;
      case 'email': return <Mail className="h-4 w-4" />;
      case 'appointment': return <Calendar className="h-4 w-4" />;
      case 'note': return <MessageSquare className="h-4 w-4" />;
      case 'task': return <CheckSquare className="h-4 w-4" />;
      case 'document': return <FileText className="h-4 w-4" />;
      case 'status_change': return <Activity className="h-4 w-4" />;
      case 'treatment': return <Stethoscope className="h-4 w-4" />;
      case 'follow_up': return <AlertCircle className="h-4 w-4" />;
      case 'whatsapp': return <MessageSquare className="h-4 w-4" />;
      case 'instagram': return <MessageSquare className="h-4 w-4" />;
      case 'sms': return <MessageSquare className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'call': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'email': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'appointment': return 'bg-green-100 text-green-700 border-green-200';
      case 'note': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'task': return 'bg-cyan-100 text-cyan-700 border-cyan-200';
      case 'document': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'status_change': return 'bg-indigo-100 text-indigo-700 border-indigo-200';
      case 'treatment': return 'bg-red-100 text-red-700 border-red-200';
      case 'follow_up': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'whatsapp': return 'bg-green-100 text-green-700 border-green-200';
      case 'instagram': return 'bg-pink-100 text-pink-700 border-pink-200';
      case 'sms': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const formatActivityType = (type: string) => {
    switch (type) {
      case 'call': return 'Phone Call';
      case 'email': return 'Email';
      case 'appointment': return 'Appointment';
      case 'note': return 'Note';
      case 'task': return 'Task';
      case 'document': return 'Document';
      case 'status_change': return 'Status Change';
      case 'treatment': return 'Treatment';
      case 'follow_up': return 'Follow-up';
      case 'whatsapp': return 'WhatsApp';
      case 'instagram': return 'Instagram';
      case 'sms': return 'SMS';
      default: return 'Activity';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) {
      return `Today at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (diffInDays === 1) {
      return `Yesterday at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (diffInDays < 7) {
      return `${diffInDays} days ago`;
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  const AddActivityForm = () => (
    <Dialog open={showAddActivity} onOpenChange={setShowAddActivity}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add New Activity</DialogTitle>
          <DialogDescription>
            Record a new activity or interaction for this {entityType}.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="activity-type">Activity Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select activity type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="call">Phone Call</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="appointment">Appointment</SelectItem>
                  <SelectItem value="note">Note</SelectItem>
                  <SelectItem value="task">Task</SelectItem>
                  <SelectItem value="document">Document</SelectItem>
                  <SelectItem value="treatment">Treatment</SelectItem>
                  <SelectItem value="follow_up">Follow-up</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="activity-date">Date & Time</Label>
              <Input id="activity-date" type="datetime-local" />
            </div>
          </div>
          <div>
            <Label htmlFor="activity-title">Title</Label>
            <Input id="activity-title" placeholder="Activity title" />
          </div>
          <div>
            <Label htmlFor="activity-description">Description</Label>
            <Textarea id="activity-description" placeholder="Describe the activity..." rows={4} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="duration">Duration (if applicable)</Label>
              <Input id="duration" placeholder="e.g., 30 minutes" />
            </div>
            <div>
              <Label htmlFor="outcome">Outcome/Result</Label>
              <Input id="outcome" placeholder="Activity outcome" />
            </div>
          </div>
          <div>
            <Label htmlFor="next-action">Next Action Required</Label>
            <Input id="next-action" placeholder="What needs to be done next?" />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="outline" onClick={() => setShowAddActivity(false)}>Cancel</Button>
          <Button onClick={() => setShowAddActivity(false)}>Add Activity</Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Activity Timeline</h3>
          <p className="text-sm text-muted-foreground">
            Complete interaction history for {entityName}
          </p>
        </div>
        <div className="flex gap-2">
          {entityType === 'lead' && (
            <Button onClick={() => setShowQuickActions(true)} variant="outline" size="sm">
              <Activity className="h-4 w-4 mr-2" />
              Quick Actions
            </Button>
          )}
          <Button onClick={() => setShowAddActivity(true)} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Activity
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search activities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-48">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Activities</SelectItem>
            <SelectItem value="call">Phone Calls</SelectItem>
            <SelectItem value="email">Emails</SelectItem>
            <SelectItem value="appointment">Appointments</SelectItem>
            <SelectItem value="note">Notes</SelectItem>
            <SelectItem value="task">Tasks</SelectItem>
            <SelectItem value="document">Documents</SelectItem>
            <SelectItem value="treatment">Treatments</SelectItem>
            <SelectItem value="status_change">Status Changes</SelectItem>
            <SelectItem value="whatsapp">WhatsApp</SelectItem>
            <SelectItem value="instagram">Instagram</SelectItem>
            <SelectItem value="sms">SMS</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-px bg-border"></div>
        
        <div className="space-y-6">
          {filteredActivities.map((activity, index) => (
            <div key={activity.id} className="relative flex gap-4">
              {/* Timeline node */}
              <div className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 ${getActivityColor(activity.type)}`}>
                {getActivityIcon(activity.type)}
              </div>
              
              {/* Activity content */}
              <div className="flex-1 min-w-0">
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">{activity.title}</h4>
                          <Badge variant="outline" className="text-xs">
                            {formatActivityType(activity.type)}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          {activity.description}
                        </p>
                        
                        {/* Metadata */}
                        {activity.metadata && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-3">
                            {activity.metadata.duration && (
                              <div className="text-xs">
                                <span className="font-medium">Duration:</span> {activity.metadata.duration}
                              </div>
                            )}
                            {activity.metadata.outcome && (
                              <div className="text-xs">
                                <span className="font-medium">Outcome:</span> {activity.metadata.outcome}
                              </div>
                            )}
                            {activity.metadata.nextAction && (
                              <div className="text-xs">
                                <span className="font-medium">Next Action:</span> {activity.metadata.nextAction}
                              </div>
                            )}
                            {activity.metadata.documentType && (
                              <div className="text-xs">
                                <span className="font-medium">Document Type:</span> {activity.metadata.documentType}
                              </div>
                            )}
                            {activity.metadata.oldStatus && activity.metadata.newStatus && (
                              <div className="text-xs">
                                <span className="font-medium">Status:</span> {activity.metadata.oldStatus} → {activity.metadata.newStatus}
                              </div>
                            )}
                            {activity.metadata.treatmentType && (
                              <div className="text-xs">
                                <span className="font-medium">Treatment:</span> {activity.metadata.treatmentType}
                              </div>
                            )}
                            {activity.metadata.priority && (
                              <div className="text-xs">
                                <span className="font-medium">Priority:</span> 
                                <Badge variant={activity.metadata.priority === 'High' ? 'destructive' : 'secondary'} className="ml-1 text-xs">
                                  {activity.metadata.priority}
                                </Badge>
                              </div>
                            )}
                          </div>
                        )}
                        
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            <span>{activity.performedBy}</span>
                            <span>({activity.performedByRole})</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{formatTimestamp(activity.timestamp)}</span>
                          </div>
                        </div>
                      </div>
                      
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>
        
        {filteredActivities.length === 0 && (
          <div className="text-center py-8">
            <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h4 className="font-medium mb-2">No activities found</h4>
            <p className="text-sm text-muted-foreground">
              {searchTerm || filterType !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'No activities have been recorded yet'
              }
            </p>
          </div>
        )}
      </div>

      <AddActivityForm />
      
      {/* Quick Actions Modal for Leads */}
      {entityType === 'lead' && (
        <Dialog open={showQuickActions} onOpenChange={setShowQuickActions}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Quick Actions for {entityName}</DialogTitle>
              <DialogDescription>
                Choose a quick action to perform for this lead.
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => {
                setShowQuickActions(false);
                setShowAddActivity(true);
              }}>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Phone className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Make Call</h4>
                      <p className="text-sm text-muted-foreground">Call the lead</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => {
                setShowQuickActions(false);
                setShowAddActivity(true);
              }}>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Mail className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Send Email</h4>
                      <p className="text-sm text-muted-foreground">Email the lead</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => {
                setShowQuickActions(false);
                setShowAddActivity(true);
              }}>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Schedule Call</h4>
                      <p className="text-sm text-muted-foreground">Book follow-up</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => {
                setShowQuickActions(false);
                setShowAddActivity(true);
              }}>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                      <MessageSquare className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Add Note</h4>
                      <p className="text-sm text-muted-foreground">Record interaction</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => {
                setShowQuickActions(false);
                setShowAddActivity(true);
              }}>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                      <CheckSquare className="h-5 w-5 text-cyan-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Create Task</h4>
                      <p className="text-sm text-muted-foreground">Set reminder</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => {
                setShowQuickActions(false);
                setShowAddActivity(true);
              }}>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                      <Activity className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Update Status</h4>
                      <p className="text-sm text-muted-foreground">Change lead status</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}