import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { createClient } from '@supabase/supabase-js';
import * as kv from './kv_store.ts'; // ✅ fixed

const app = new Hono();

// CORS setup
app.use('*', cors({
  origin: '*',
  allowHeaders: ['Content-Type', 'Authorization'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
}));

// Logging
app.use('*', logger(console.log));

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Helper function to get user from auth token
async function getAuthenticatedUser(request: Request) {
  const accessToken = request.headers.get('Authorization')?.split(' ')[1];
  if (!accessToken) {
    return null;
  }
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) {
    return null;
  }
  
  return user;
}

// ===================
// PATIENTS API
// ===================

app.get('/make-server-89db2bf5/patients', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const patients = await kv.getByPrefix('patient:');
    return c.json({ patients: patients.map(p => p.value) });
  } catch (error) {
    console.log('Error fetching patients:', error);
    return c.json({ error: 'Failed to fetch patients' }, 500);
  }
});

app.post('/make-server-89db2bf5/patients', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const patientData = await c.req.json();
    const patientId = crypto.randomUUID();
    const patient = {
      id: patientId,
      ...patientData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    await kv.set(`patient:${patientId}`, patient);
    
    // Log activity
    await kv.set(`activity:${crypto.randomUUID()}`, {
      user_id: user.id,
      action: 'created_patient',
      entity_type: 'patient',
      entity_id: patientId,
      details: { patient_name: patient.name },
      created_at: new Date().toISOString(),
    });

    return c.json({ patient });
  } catch (error) {
    console.log('Error creating patient:', error);
    return c.json({ error: 'Failed to create patient' }, 500);
  }
});

app.get('/make-server-89db2bf5/patients/:id', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const patientId = c.req.param('id');
    const patient = await kv.get(`patient:${patientId}`);
    
    if (!patient) {
      return c.json({ error: 'Patient not found' }, 404);
    }

    return c.json({ patient });
  } catch (error) {
    console.log('Error fetching patient:', error);
    return c.json({ error: 'Failed to fetch patient' }, 500);
  }
});

// ===================
// APPOINTMENTS API
// ===================

app.get('/make-server-89db2bf5/appointments', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const appointments = await kv.getByPrefix('appointment:');
    return c.json({ appointments: appointments.map(a => a.value) });
  } catch (error) {
    console.log('Error fetching appointments:', error);
    return c.json({ error: 'Failed to fetch appointments' }, 500);
  }
});

app.post('/make-server-89db2bf5/appointments', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const appointmentData = await c.req.json();
    const appointmentId = crypto.randomUUID();
    const appointment = {
      id: appointmentId,
      ...appointmentData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    await kv.set(`appointment:${appointmentId}`, appointment);
    
    // Log activity
    await kv.set(`activity:${crypto.randomUUID()}`, {
      user_id: user.id,
      action: 'created_appointment',
      entity_type: 'appointment',
      entity_id: appointmentId,
      details: { appointment_date: appointment.appointment_date },
      created_at: new Date().toISOString(),
    });

    return c.json({ appointment });
  } catch (error) {
    console.log('Error creating appointment:', error);
    return c.json({ error: 'Failed to create appointment' }, 500);
  }
});

// ===================
// TASKS API
// ===================

app.get('/make-server-89db2bf5/tasks', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const tasks = await kv.getByPrefix('task:');
    return c.json({ tasks: tasks.map(t => t.value) });
  } catch (error) {
    console.log('Error fetching tasks:', error);
    return c.json({ error: 'Failed to fetch tasks' }, 500);
  }
});

app.post('/make-server-89db2bf5/tasks', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const taskData = await c.req.json();
    const taskId = crypto.randomUUID();
    const task = {
      id: taskId,
      ...taskData,
      assigned_by: user.id,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    await kv.set(`task:${taskId}`, task);
    
    // Log activity
    await kv.set(`activity:${crypto.randomUUID()}`, {
      user_id: user.id,
      action: 'created_task',
      entity_type: 'task',
      entity_id: taskId,
      details: { task_title: task.title },
      created_at: new Date().toISOString(),
    });

    return c.json({ task });
  } catch (error) {
    console.log('Error creating task:', error);
    return c.json({ error: 'Failed to create task' }, 500);
  }
});

app.put('/make-server-89db2bf5/tasks/:id', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const taskId = c.req.param('id');
    const taskData = await c.req.json();
    
    const existingTask = await kv.get(`task:${taskId}`);
    if (!existingTask) {
      return c.json({ error: 'Task not found' }, 404);
    }

    const updatedTask = {
      ...existingTask,
      ...taskData,
      updated_at: new Date().toISOString(),
    };

    await kv.set(`task:${taskId}`, updatedTask);
    
    // Log activity
    await kv.set(`activity:${crypto.randomUUID()}`, {
      user_id: user.id,
      action: 'updated_task',
      entity_type: 'task',
      entity_id: taskId,
      details: { task_title: updatedTask.title, changes: taskData },
      created_at: new Date().toISOString(),
    });

    return c.json({ task: updatedTask });
  } catch (error) {
    console.log('Error updating task:', error);
    return c.json({ error: 'Failed to update task' }, 500);
  }
});

// ===================
// LEADS API
// ===================

app.get('/make-server-89db2bf5/leads', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const leads = await kv.getByPrefix('lead:');
    return c.json({ leads: leads.map(l => l.value) });
  } catch (error) {
    console.log('Error fetching leads:', error);
    return c.json({ error: 'Failed to fetch leads' }, 500);
  }
});

app.post('/make-server-89db2bf5/leads', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const leadData = await c.req.json();
    const leadId = crypto.randomUUID();
    const lead = {
      id: leadId,
      ...leadData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    await kv.set(`lead:${leadId}`, lead);
    
    // Log activity
    await kv.set(`activity:${crypto.randomUUID()}`, {
      user_id: user.id,
      action: 'created_lead',
      entity_type: 'lead',
      entity_id: leadId,
      details: { lead_name: lead.name },
      created_at: new Date().toISOString(),
    });

    return c.json({ lead });
  } catch (error) {
    console.log('Error creating lead:', error);
    return c.json({ error: 'Failed to create lead' }, 500);
  }
});

app.put('/make-server-89db2bf5/leads/:id', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const leadId = c.req.param('id');
    const leadData = await c.req.json();
    
    const existingLead = await kv.get(`lead:${leadId}`);
    if (!existingLead) {
      return c.json({ error: 'Lead not found' }, 404);
    }

    const updatedLead = {
      ...existingLead,
      ...leadData,
      updated_at: new Date().toISOString(),
    };

    await kv.set(`lead:${leadId}`, updatedLead);
    
    // Log activity
    await kv.set(`activity:${crypto.randomUUID()}`, {
      user_id: user.id,
      action: 'updated_lead',
      entity_type: 'lead',
      entity_id: leadId,
      details: { lead_name: updatedLead.name, changes: leadData },
      created_at: new Date().toISOString(),
    });

    return c.json({ lead: updatedLead });
  } catch (error) {
    console.log('Error updating lead:', error);
    return c.json({ error: 'Failed to update lead' }, 500);
  }
});

// ===================
// INSURANCE CLAIMS API
// ===================

app.get('/make-server-89db2bf5/insurance-claims', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const claims = await kv.getByPrefix('insurance_claim:');
    return c.json({ claims: claims.map(claim => claim.value) });
  } catch (error) {
    console.log('Error fetching insurance claims:', error);
    return c.json({ error: 'Failed to fetch insurance claims' }, 500);
  }
});

app.post('/make-server-89db2bf5/insurance-claims', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const claimData = await c.req.json();
    const claimId = crypto.randomUUID();
    const claim = {
      id: claimId,
      ...claimData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    await kv.set(`insurance_claim:${claimId}`, claim);
    
    // Log activity
    await kv.set(`activity:${crypto.randomUUID()}`, {
      user_id: user.id,
      action: 'created_insurance_claim',
      entity_type: 'insurance_claim',
      entity_id: claimId,
      details: { claim_number: claim.claim_number },
      created_at: new Date().toISOString(),
    });

    return c.json({ claim });
  } catch (error) {
    console.log('Error creating insurance claim:', error);
    return c.json({ error: 'Failed to create insurance claim' }, 500);
  }
});

// ===================
// ACTIVITIES API
// ===================

app.get('/make-server-89db2bf5/activities', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const activities = await kv.getByPrefix('activity:');
    const sortedActivities = activities
      .map(a => a.value)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 50); // Return last 50 activities

    return c.json({ activities: sortedActivities });
  } catch (error) {
    console.log('Error fetching activities:', error);
    return c.json({ error: 'Failed to fetch activities' }, 500);
  }
});

// ===================
// AUTHENTICATION API
// ===================

app.post('/make-server-89db2bf5/signup', async (c) => {
  try {
    const { email, password, name, role, phone_number, clinic_name, specialization } = await c.req.json();

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    console.log('Creating user with email:', normalizedEmail);

    const { data, error } = await supabase.auth.admin.createUser({
      email: normalizedEmail,
      password,
      user_metadata: { 
        name, 
        role, 
        phone_number, 
        clinic_name, 
        specialization 
      },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log('Error creating user:', error);
      
      // Handle duplicate user error more gracefully
      if (error.message.includes('already') || error.message.includes('exists')) {
        return c.json({ error: 'User with this email already exists. Please try logging in instead.' }, 409);
      }
      
      return c.json({ error: error.message }, 400);
    }

    console.log('User created successfully:', data.user?.email);
    return c.json({ user: data.user });
  } catch (error) {
    console.log('Error in signup endpoint:', error);
    return c.json({ error: 'Failed to create user' }, 500);
  }
});

// ===================
// USER PROFILE API
// ===================

app.get('/make-server-89db2bf5/profile', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userProfile = await kv.get(`user_profile:${user.id}`);
    return c.json({ profile: userProfile || user.user_metadata });
  } catch (error) {
    console.log('Error fetching user profile:', error);
    return c.json({ error: 'Failed to fetch user profile' }, 500);
  }
});

app.put('/make-server-89db2bf5/profile', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const profileData = await c.req.json();
    const updatedProfile = {
      ...user.user_metadata,
      ...profileData,
      updated_at: new Date().toISOString(),
    };

    await kv.set(`user_profile:${user.id}`, updatedProfile);
    
    // Log activity
    await kv.set(`activity:${crypto.randomUUID()}`, {
      user_id: user.id,
      action: 'updated_profile',
      entity_type: 'user',
      entity_id: user.id,
      details: { changes: profileData },
      created_at: new Date().toISOString(),
    });

    return c.json({ profile: updatedProfile });
  } catch (error) {
    console.log('Error updating user profile:', error);
    return c.json({ error: 'Failed to update user profile' }, 500);
  }
});

// ===================
// DASHBOARD STATS API
// ===================

app.get('/make-server-89db2bf5/dashboard-stats', async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const [patients, appointments, tasks, leads, claims] = await Promise.all([
      kv.getByPrefix('patient:'),
      kv.getByPrefix('appointment:'),
      kv.getByPrefix('task:'),
      kv.getByPrefix('lead:'),
      kv.getByPrefix('insurance_claim:'),
    ]);

    const today = new Date().toISOString().split('T')[0];
    const todayAppointments = appointments.filter(a => 
      a.value.appointment_date === today
    );

    const activeTasks = tasks.filter(t => 
      t.value.status !== 'Done'
    );

    const pendingClaims = claims.filter(c => 
      c.value.status === 'Submitted' || c.value.status === 'Under Review'
    );

    const stats = {
      total_patients: patients.length,
      total_appointments: appointments.length,
      today_appointments: todayAppointments.length,
      active_tasks: activeTasks.length,
      total_leads: leads.length,
      pending_claims: pendingClaims.length,
      total_revenue: claims
        .filter(c => c.value.status === 'Paid')
        .reduce((sum, c) => sum + c.value.amount, 0),
    };

    return c.json({ stats });
  } catch (error) {
    console.log('Error fetching dashboard stats:', error);
    return c.json({ error: 'Failed to fetch dashboard stats' }, 500);
  }
});

// ===================
// HEALTH CHECK
// ===================

app.get('/make-server-89db2bf5/health', async (c) => {
  return c.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Export the fetch handler
export default app.fetch;