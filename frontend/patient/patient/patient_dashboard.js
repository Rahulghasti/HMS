// ===== LOGOUT =====
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    window.location.href = 'patient_login.html';
  }
}

// ===== PROFILE =====
function viewProfile() {
  alert('View Full Profile - Feature coming soon!');
  // Future: Navigate to patient profile page
}

function editProfile() {
  // Navigate to profile page
  window.location.href = 'profile.html';
}

function closeEditProfileModal() {
  document.getElementById('editProfileModal').classList.remove('show');
}

function saveProfile() {
  // Get values from form
  const name    = document.getElementById('editName').value.trim();
  const age     = document.getElementById('editAge').value;
  const mobile  = document.getElementById('editMobile').value.trim();
  const email   = document.getElementById('editEmail').value.trim();
  const address = document.getElementById('editAddress').value.trim();

  // Validate
  if (!name || !age || !mobile || !email || !address) {
    alert('Please fill in all required fields');
    return;
  }

  // Update profile display
  document.getElementById('patientName').textContent    = name;
  document.getElementById('patientAge').textContent     = age + ' years';
  document.getElementById('patientPhone').textContent   = mobile;
  document.getElementById('patientEmail').textContent   = email;
  document.getElementById('patientAddress').textContent = address;

  // Show success message
  alert('Profile updated successfully!');

  // Close modal
  closeEditProfileModal();

  // Future: Save to Firebase database
}

// ===== APPOINTMENTS =====
let currentAppointment = null; // single source of truth for the loaded appointment

function viewAppointments() {
  window.location.href = 'my_appointments.html';
}

function bookAppointment() {
  window.location.href = 'book_appointment.html';
}

function rescheduleAppointment() {
  if (!currentAppointment) return;

  const a = currentAppointment;

  // Show current appointment summary in modal
  document.getElementById('currentAppointmentText').textContent =
    `${a.doctor_name} - ${a.appointment_date} at ${a.time_slot}`;

  // Pre-fill date
  document.getElementById('rescheduleDate').value = a.appointment_date_raw;
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('rescheduleDate').setAttribute('min', today);

  // Pre-select matching doctor option (match by text content)
  const doctorSelect = document.getElementById('rescheduleDoctor');
  Array.from(doctorSelect.options).forEach(opt => {
    opt.selected = opt.text.includes(a.doctor_name);
  });

  // Pre-highlight matching time slot
  document.querySelectorAll('.time-slot').forEach(btn => {
    const match = btn.textContent.trim() === a.time_slot;
    btn.classList.toggle('selected', match);
    if (match) document.getElementById('selectedTime').value = a.time_slot;
  });

  document.getElementById('rescheduleModal').classList.add('show');
}

function closeRescheduleModal() {
  document.getElementById('rescheduleModal').classList.remove('show');
  document.getElementById('rescheduleDate').value   = '';
  document.getElementById('rescheduleReason').value = '';
  document.getElementById('selectedTime').value     = '';
  document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
}

function selectTimeSlot(button, time) {
  document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
  button.classList.add('selected');
  document.getElementById('selectedTime').value = time;
}

async function confirmReschedule() {
  const doctorEl         = document.getElementById('rescheduleDoctor');
  const doctor_name      = doctorEl.options[doctorEl.selectedIndex].text;
  const appointment_date = document.getElementById('rescheduleDate').value;
  const time_slot        = document.getElementById('selectedTime').value;
  const reason           = document.getElementById('rescheduleReason').value.trim();

  if (!appointment_date) { alert('Please select a date.');      return; }
  if (!time_slot)        { alert('Please select a time slot.'); return; }

  if (!currentAppointment) {
    alert('No appointment loaded. Please refresh and try again.');
    return;
  }

  try {
    const res  = await fetch('http://localhost/HMS/api/reschedule_appointment.php', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        appointment_id:   currentAppointment.id,
        doctor_name,
        appointment_date,
        time_slot,
        reason,
      }),
    });
    const data = await res.json();

    if (data.success) {
      alert('Appointment updated successfully!');
      closeRescheduleModal();
      loadUpcomingAppointment(); // re-fetch instead of full reload
    } else {
      alert(data.message || 'Reschedule failed. Please try again.');
    }
  } catch (err) {
    alert('Network error. Please try again.');
  }
}

function cancelAppointment() {
  if (!confirm('Are you sure you want to cancel this appointment?\n\nThis action cannot be undone.')) return;

  if (!currentAppointment) {
    alert('No appointment found. Please refresh and try again.');
    return;
  }

  fetch('http://localhost/HMS/api/cancel_appointment.php', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ appointment_id: currentAppointment.id }),
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        currentAppointment = null;
        document.getElementById('appointmentExists').style.display  = 'none';
        document.getElementById('appointmentActions').style.display = 'none';
        document.getElementById('noAppointment').style.display      = 'block';
        alert('Appointment cancelled successfully.');
      } else {
        alert(data.message || 'Failed to cancel appointment. Please try again.');
      }
    })
    .catch(() => alert('Network error. Please try again.'));
}

// ===== MEDICAL HISTORY =====
function viewHistory() {
  window.location.href = 'medical_history.html';
}

function viewVisitDetails(visitId) {
  // Mock visit data
  const visits = {
    visit1: {
      date: 'March 1, 2026',
      doctor: 'Dr. Michael Chen',
      department: 'Neurology',
      diagnosis: 'Migraine Treatment',
      symptoms: 'Severe headache, sensitivity to light',
      prescription: 'Sumatriptan 50mg, Rest',
      notes: 'Follow-up in 2 weeks if symptoms persist'
    },
    visit2: {
      date: 'February 15, 2026',
      doctor: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      diagnosis: 'Routine Checkup',
      symptoms: 'None - Regular checkup',
      prescription: 'Continue current medication',
      notes: 'Blood pressure normal, heart rate stable'
    },
    visit3: {
      date: 'January 28, 2026',
      doctor: 'Dr. Emily Davis',
      department: 'General Medicine',
      diagnosis: 'Fever & Cold',
      symptoms: 'High fever, runny nose, body ache',
      prescription: 'Paracetamol 500mg, Antihistamine',
      notes: 'Rest and stay hydrated'
    },
    visit4: {
      date: 'January 10, 2026',
      doctor: 'Dr. Robert Wilson',
      department: 'Orthopedics',
      diagnosis: 'Knee Pain Assessment',
      symptoms: 'Pain in right knee, difficulty walking',
      prescription: 'Pain relief gel, Physiotherapy',
      notes: 'X-ray shows no fracture, recommended exercises'
    },
    visit5: {
      date: 'December 20, 2025',
      doctor: 'Dr. Lisa Anderson',
      department: 'Dermatology',
      diagnosis: 'Skin Allergy',
      symptoms: 'Rash on arms, itching',
      prescription: 'Antihistamine cream, Avoid allergens',
      notes: 'Allergy test recommended'
    }
  };

  const visit = visits[visitId];
  
  if (visit) {
    // Populate modal with visit details
    document.getElementById('visitDate').textContent = visit.date;
    document.getElementById('visitDoctor').textContent = visit.doctor;
    document.getElementById('visitDepartment').textContent = visit.department;
    document.getElementById('visitDiagnosis').textContent = visit.diagnosis;
    document.getElementById('visitSymptoms').textContent = visit.symptoms;
    document.getElementById('visitPrescription').textContent = visit.prescription;
    document.getElementById('visitNotes').textContent = visit.notes;
    
    // Show modal
    document.getElementById('visitDetailsModal').classList.add('show');
  }
}

function closeVisitDetailsModal() {
  document.getElementById('visitDetailsModal').classList.remove('show');
}

// ===== REPORTS =====
function viewLabReports() {
  window.location.href = 'lab_reports.html';
}

// ===== PRESCRIPTIONS =====
function viewPrescriptions() {
  window.location.href = 'prescriptions.html';
}

// ===== BILLING =====
function viewBills() {
  window.location.href = 'billing.html';
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function () {

  const identifier = localStorage.getItem('patient_identifier');

  if (!identifier) {
    window.location.href = 'Patient_portal.html';
    return;
  }

  // ── Load patient profile ─────────────────────────────────────────────
  fetch(`http://localhost/HMS/api/get_patient_profile.php?identifier=${encodeURIComponent(identifier)}`)
    .then(res => res.json())
    .then(data => {
      if (!data.success) { window.location.href = 'Patient_portal.html'; return; }
      const p = data.patient;
      document.getElementById('patientName').textContent    = p.full_name    || '—';
      document.getElementById('patientAge').textContent     = p.age ? p.age + ' years' : '—';
      document.getElementById('patientPhone').textContent   = p.phone_number || '—';
      document.getElementById('patientEmail').textContent   = p.email        || '—';
      document.getElementById('patientAddress').textContent = p.address      || '—';
      document.getElementById('editName').value    = p.full_name    || '';
      document.getElementById('editAge').value     = p.age          || '';
      document.getElementById('editMobile').value  = p.phone_number || '';
      document.getElementById('editEmail').value   = p.email        || '';
      document.getElementById('editAddress').value = p.address      || '';
      const welcome = document.querySelector('.page-header p');
      if (welcome) welcome.textContent = `Welcome back, ${p.full_name}!`;
    })
    .catch(() => {
      document.getElementById('patientName').textContent = 'Failed to load profile';
    });

  // ── Load upcoming appointment ────────────────────────────────────────
  loadUpcomingAppointment();
});

// ── Reusable appointment loader ────────────────────────────────────────────
function loadUpcomingAppointment() {
  const identifier = localStorage.getItem('patient_identifier');
  if (!identifier) return;

  // Reset to loading state
  document.getElementById('appointmentLoading').style.display  = 'block';
  document.getElementById('appointmentExists').style.display   = 'none';
  document.getElementById('appointmentActions').style.display  = 'none';
  document.getElementById('noAppointment').style.display       = 'none';

  fetch('http://localhost/HMS/api/get_upcoming_appointment.php', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ identifier }),
  })
    .then(res => res.json())
    .then(data => {
      document.getElementById('appointmentLoading').style.display = 'none';

      if (data.success && data.appointment) {
        // Store as single source of truth
        currentAppointment = data.appointment;

        document.getElementById('appointmentDay').textContent   = currentAppointment.day;
        document.getElementById('appointmentMonth').textContent = currentAppointment.month;
        document.getElementById('apptDoctorName').textContent   = currentAppointment.doctor_name;
        document.getElementById('apptDepartment').textContent   = currentAppointment.department;
        document.getElementById('apptTimeSlot').textContent     = currentAppointment.time_slot;

        const badge = document.getElementById('apptStatusBadge');
        badge.textContent = currentAppointment.status.charAt(0).toUpperCase() + currentAppointment.status.slice(1);
        badge.className   = 'badge ' + currentAppointment.status;

        document.getElementById('appointmentExists').style.display  = 'block';
        document.getElementById('appointmentActions').style.display = 'block';
      } else {
        currentAppointment = null;
        document.getElementById('noAppointment').style.display = 'block';
      }
    })
    .catch(() => {
      document.getElementById('appointmentLoading').style.display = 'none';
      document.getElementById('noAppointment').style.display      = 'block';
    });
}
