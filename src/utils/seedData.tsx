// This file previously contained sample IVF patient data for demonstration.
// All mock data has been removed for production use.

// Function to check if database has data
export async function checkDatabaseHasData() {
  try {
    const [patients, appointments, tasks] = await Promise.all([
      fetch('/api/patients').then(r => r.json()).catch(() => ({ patients: [] })),
      fetch('/api/appointments').then(r => r.json()).catch(() => ({ appointments: [] })),
      fetch('/api/tasks').then(r => r.json()).catch(() => ({ tasks: [] })),
    ]);

    return {
      hasPatients: patients.patients?.length > 0,
      hasAppointments: appointments.appointments?.length > 0,
      hasTasks: tasks.tasks?.length > 0,
    };
  } catch (error) {
    console.error('Error checking database data:', error);
    return { hasPatients: false, hasAppointments: false, hasTasks: false };
  }
}