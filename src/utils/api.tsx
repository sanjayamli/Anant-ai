import { projectId, publicAnonKey } from './supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-89db2bf5`;

// Get auth token from current session
async function getAuthToken() {
  try {
    const { createClient } = await import('@supabase/supabase-js');
    const supabase = createClient(
      `https://${projectId}.supabase.co`,
      publicAnonKey
    );
    
    const { data: { session } } = await supabase.auth.getSession();
    return session?.access_token || publicAnonKey;
  } catch (error) {
    console.error('Error getting auth token:', error);
    return publicAnonKey;
  }
}

// Generic API request function
async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const authToken = await getAuthToken();
  
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authToken}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
  }

  return response.json();
}

// ===================
// PATIENTS API
// ===================

export async function fetchPatients() {
  const data = await apiRequest('/patients');
  return data.patients || [];
}

export async function createPatient(patientData: any) {
  const data = await apiRequest('/patients', {
    method: 'POST',
    body: JSON.stringify(patientData),
  });
  return data.patient;
}

export async function fetchPatient(id: string) {
  const data = await apiRequest(`/patients/${id}`);
  return data.patient;
}

// ===================
// APPOINTMENTS API
// ===================

export async function fetchAppointments() {
  const data = await apiRequest('/appointments');
  return data.appointments || [];
}

export async function createAppointment(appointmentData: any) {
  const data = await apiRequest('/appointments', {
    method: 'POST',
    body: JSON.stringify(appointmentData),
  });
  return data.appointment;
}

// ===================
// TASKS API
// ===================

export async function fetchTasks() {
  const data = await apiRequest('/tasks');
  return data.tasks || [];
}

export async function createTask(taskData: any) {
  const data = await apiRequest('/tasks', {
    method: 'POST',
    body: JSON.stringify(taskData),
  });
  return data.task;
}

export async function updateTask(id: string, taskData: any) {
  const data = await apiRequest(`/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(taskData),
  });
  return data.task;
}

// ===================
// LEADS API
// ===================

export async function fetchLeads() {
  const data = await apiRequest('/leads');
  return data.leads || [];
}

export async function createLead(leadData: any) {
  const data = await apiRequest('/leads', {
    method: 'POST',
    body: JSON.stringify(leadData),
  });
  return data.lead;
}

export async function updateLead(id: string, leadData: any) {
  const data = await apiRequest(`/leads/${id}`, {
    method: 'PUT',
    body: JSON.stringify(leadData),
  });
  return data.lead;
}

// ===================
// INSURANCE CLAIMS API
// ===================

export async function fetchInsuranceClaims() {
  const data = await apiRequest('/insurance-claims');
  return data.claims || [];
}

export async function createInsuranceClaim(claimData: any) {
  const data = await apiRequest('/insurance-claims', {
    method: 'POST',
    body: JSON.stringify(claimData),
  });
  return data.claim;
}

// ===================
// ACTIVITIES API
// ===================

export async function fetchActivities() {
  const data = await apiRequest('/activities');
  return data.activities || [];
}

// ===================
// USER PROFILE API
// ===================

export async function fetchUserProfile() {
  const data = await apiRequest('/profile');
  return data.profile;
}

export async function updateUserProfile(profileData: any) {
  const data = await apiRequest('/profile', {
    method: 'PUT',
    body: JSON.stringify(profileData),
  });
  return data.profile;
}

// ===================
// DASHBOARD STATS API
// ===================

export async function fetchDashboardStats() {
  const data = await apiRequest('/dashboard-stats');
  return data.stats;
}

// ===================
// AUTHENTICATION API
// ===================

export async function signupUser(userData: any) {
  const data = await apiRequest('/signup', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
  return data.user;
}

// ===================
// HEALTH CHECK
// ===================

export async function healthCheck() {
  const data = await apiRequest('/health');
  return data;
}