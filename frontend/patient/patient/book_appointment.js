// ===== MOCK DOCTORS DATA =====
const doctorsByDepartment = {
  general: [
    { id: 1, name: 'Dr. Emily Davis', specialty: 'General Medicine' },
    { id: 2, name: 'Dr. David Anderson', specialty: 'General Medicine' },
    { id: 3, name: 'Dr. Rachel Green', specialty: 'General Medicine' }
  ],
  cardiology: [
    { id: 4, name: 'Dr. John Smith', specialty: 'Cardiology' },
    { id: 5, name: 'Dr. Sarah Johnson', specialty: 'Cardiology' },
    { id: 6, name: 'Dr. James Wilson', specialty: 'Cardiology' }
  ],
  neurology: [
    { id: 7, name: 'Dr. Sarah Lee', specialty: 'Neurology' },
    { id: 8, name: 'Dr. Michael Chen', specialty: 'Neurology' },
    { id: 9, name: 'Dr. Patricia Brown', specialty: 'Neurology' }
  ],
  orthopedics: [
    { id: 10, name: 'Dr. Robert Wilson', specialty: 'Orthopedics' },
    { id: 11, name: 'Dr. Linda Martinez', specialty: 'Orthopedics' },
    { id: 12, name: 'Dr. Thomas Anderson', specialty: 'Orthopedics' }
  ],
  pediatrics: [
    { id: 13, name: 'Dr. Jennifer Lee', specialty: 'Pediatrics' },
    { id: 14, name: 'Dr. Christopher White', specialty: 'Pediatrics' },
    { id: 15, name: 'Dr. Amanda Clark', specialty: 'Pediatrics' }
  ],
  dermatology: [
    { id: 16, name: 'Dr. Lisa Anderson', specialty: 'Dermatology' },
    { id: 17, name: 'Dr. Mark Thompson', specialty: 'Dermatology' }
  ]
};

// ===== LOAD DOCTORS BASED ON DEPARTMENT =====
function loadDoctors() {
  const department = document.getElementById('department').value;
  const doctorSelect = document.getElementById('doctor');
  
  // Clear previous errors
  document.getElementById('departmentError').textContent = '';
  
  if (!department) {
    doctorSelect.disabled = true;
    doctorSelect.innerHTML = '<option value="">-- Select Department First --</option>';
    return;
  }
  
  // Enable doctor select and populate with doctors
  doctorSelect.disabled = false;
  doctorSelect.innerHTML = '<option value="">-- Select Doctor --</option>';
  
  const doctors = doctorsByDepartment[department];
  doctors.forEach(doctor => {
    const option = document.createElement('option');
    option.value = doctor.id;
    option.textContent = `${doctor.name} - ${doctor.specialty}`;
    doctorSelect.appendChild(option);
  });
}

// ===== SELECT TIME SLOT =====
function selectTimeSlot(button, time) {
  // Clear error
  document.getElementById('timeError').textContent = '';
  
  // Remove selected class from all slots
  document.querySelectorAll('.time-slot').forEach(slot => {
    slot.classList.remove('selected');
  });
  
  // Add selected class to clicked slot
  button.classList.add('selected');
  
  // Store selected time
  document.getElementById('selectedTime').value = time;
}

// ===== CLEAR ERRORS =====
function clearErrors() {
  document.getElementById('departmentError').textContent = '';
  document.getElementById('doctorError').textContent = '';
  document.getElementById('dateError').textContent = '';
  document.getElementById('timeError').textContent = '';
  document.getElementById('reasonError').textContent = '';
}

// ===== VALIDATE FORM =====
function validateForm() {
  clearErrors();
  let isValid = true;
  
  // Validate department
  const department = document.getElementById('department').value;
  if (!department) {
    document.getElementById('departmentError').textContent = 'Please select a department';
    isValid = false;
  }
  
  // Validate doctor
  const doctor = document.getElementById('doctor').value;
  if (!doctor) {
    document.getElementById('doctorError').textContent = 'Please select a doctor';
    isValid = false;
  }
  
  // Validate date
  const date = document.getElementById('appointmentDate').value;
  if (!date) {
    document.getElementById('dateError').textContent = 'Please select an appointment date';
    isValid = false;
  } else {
    // Check if date is in the past
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      document.getElementById('dateError').textContent = 'Please select a future date';
      isValid = false;
    }
  }
  
  // Validate time slot
  const time = document.getElementById('selectedTime').value;
  if (!time) {
    document.getElementById('timeError').textContent = 'Please select a time slot';
    isValid = false;
  }
  
  // Validate reason
  const reason = document.getElementById('reason').value.trim();
  if (!reason) {
    document.getElementById('reasonError').textContent = 'Please describe your reason for visit';
    isValid = false;
  }
  
  return isValid;
}

// ===== CONFIRM APPOINTMENT =====
function confirmAppointment() {
  if (!validateForm()) {
    return;
  }
  
  // Get form values
  const department = document.getElementById('department').options[document.getElementById('department').selectedIndex].text;
  const doctorSelect = document.getElementById('doctor');
  const doctorName = doctorSelect.options[doctorSelect.selectedIndex].text;
  const date = document.getElementById('appointmentDate').value;
  const time = document.getElementById('selectedTime').value;
  const visitType = document.getElementById('visitType').value;
  
  // Format date
  const dateObj = new Date(date);
  const formattedDate = dateObj.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  // Format visit type
  const visitTypeText = visitType === 'new' ? 'New Visit' : 'Follow-up';
  
  // Populate confirmation modal
  document.getElementById('confirmDoctor').textContent = doctorName;
  document.getElementById('confirmDepartment').textContent = department;
  document.getElementById('confirmDate').textContent = formattedDate;
  document.getElementById('confirmTime').textContent = time;
  document.getElementById('confirmVisitType').textContent = visitTypeText;
  
  // Show confirmation modal
  document.getElementById('confirmationModal').classList.add('show');
}

// ===== CLOSE CONFIRMATION MODAL =====
function closeConfirmationModal() {
  document.getElementById('confirmationModal').classList.remove('show');
}

// ===== FINALIZE APPOINTMENT =====
async function finalizeAppointment() {
  closeConfirmationModal();

  const identifier       = localStorage.getItem('patient_identifier') || '';
  const departmentEl     = document.getElementById('department');
  const doctorEl         = document.getElementById('doctor');
  const department       = departmentEl.options[departmentEl.selectedIndex].text;
  const doctor_name      = doctorEl.options[doctorEl.selectedIndex].text;
  const appointment_date = document.getElementById('appointmentDate').value;
  const time_slot        = document.getElementById('selectedTime').value;
  const visit_type       = document.getElementById('visitType').value;
  const reason           = document.getElementById('reason').value.trim();

  if (!identifier) {
    alert('Session expired. Please log in again.');
    window.location.href = 'Patient_portal.html';
    return;
  }

  try {
    const res  = await fetch('http://localhost/HMS/api/book_appointment.php', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        patient_identifier: identifier,
        department,
        doctor_name,
        appointment_date,
        time_slot,
        visit_type,
        reason,
      }),
    });

    const data = await res.json();

    if (data.success) {
      alert('Appointment booked successfully!');
      window.location.href = 'patient_dashboard.html';
    } else {
      alert(data.message || 'Booking failed. Please try again.');
    }
  } catch (err) {
    alert('Network error. Please try again.');
  }
}

// ===== CANCEL APPOINTMENT =====
function cancelAppointment() {
  if (confirm('Are you sure you want to cancel? All entered information will be lost.')) {
    window.location.href = 'patient_dashboard.html';
  }
}

// ===== LOGOUT =====
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.clear();
    window.location.href = 'Patient_portal.html';
  }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('appointmentDate').setAttribute('min', today);
  
  console.log('Book Appointment Page Loaded');
});
