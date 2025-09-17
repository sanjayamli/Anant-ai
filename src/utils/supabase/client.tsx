import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';

const supabaseUrl = `https://${projectId}.supabase.co`;

export const supabase = createClient(supabaseUrl, publicAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

// Database Types
export interface DatabaseUser {
  id: string;
  email: string;
  name: string;
  role: 'CEO' | 'Doctor' | 'Receptionist' | 'Patient';
  phone_number?: string;
  clinic_name?: string;
  specialization?: string;
  created_at: string;
  updated_at: string;
}

export interface DatabasePatient {
  id: string;
  user_id?: string; // For patient users
  name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  address: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  insurance_provider?: string;
  insurance_policy?: string;
  medical_history: string[];
  current_medications: string[];
  allergies: string[];
  status: 'Active' | 'Inactive' | 'Consultation' | 'Treatment';
  assigned_doctor?: string;
  created_at: string;
  updated_at: string;
}

export interface DatabaseAppointment {
  id: string;
  patient_id: string;
  doctor_id: string;
  appointment_date: string;
  appointment_time: string;
  duration_minutes: number;
  type: 'Consultation' | 'Treatment' | 'Follow-up' | 'Lab Test';
  status: 'Scheduled' | 'Confirmed' | 'In Progress' | 'Completed' | 'Cancelled';
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface DatabaseTask {
  id: string;
  title: string;
  description: string;
  assigned_to: string;
  assigned_by: string;
  patient_id?: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'To Do' | 'In Progress' | 'Review' | 'Done';
  due_date?: string;
  category: 'Patient Care' | 'Administrative' | 'Follow-up' | 'Documentation' | 'Insurance' | 'Lab Results';
  created_at: string;
  updated_at: string;
}

export interface DatabaseLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  source: 'Website' | 'Referral' | 'Social Media' | 'Advertisement' | 'Walk-in';
  status: 'New' | 'Contacted' | 'Qualified' | 'Consultation Scheduled' | 'Converted' | 'Lost';
  interested_services: string[];
  notes?: string;
  last_contact_date?: string;
  next_follow_up?: string;
  assigned_to?: string;
  created_at: string;
  updated_at: string;
}

export interface DatabaseInsuranceClaim {
  id: string;
  patient_id: string;
  claim_number: string;
  insurance_provider: string;
  service_date: string;
  submitted_date: string;
  amount: number;
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Denied' | 'Paid';
  diagnosis_codes: string[];
  procedure_codes: string[];
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface DatabaseActivity {
  id: string;
  user_id: string;
  action: string;
  entity_type: 'patient' | 'appointment' | 'task' | 'lead' | 'insurance_claim';
  entity_id: string;
  details: Record<string, any>;
  created_at: string;
}