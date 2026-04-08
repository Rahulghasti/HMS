// ===== MOCK APPOINTMENTS DATA =====
const mockAppointments = [
  {
    id: 1,
    doctorName: 'Dr. Sarah Johnson',
    department: 'Cardiology',
    date: '2026-03-15',
    time: '10:30 AM',
    visitType: 'New Visit',
    status: 'scheduled'
  },
  {
    id: 2,
    doctorName: 'Dr. Michael Chen',
    department: 'Neurology',
    date: '2026-03-20',
    time: '02:00 PM',
    visitType: 'Follow-up',
    status: 'scheduled'
  },
  {
    id: 3,
    doctorName: 'Dr. Emily Davis',
    department: 'General Medicine',
    date: '2026-02-28',
    time: '09:00 AM',
    visitType: 'New Visit',
    status: 'completed'
  },
  {
    id: 4,
    doctorName: 'Dr. Robert Wilson',
    department: 'Orthopedics',
    date: '2026-03-25',
    time: '11:00 AM',
    visitType: 'Follow-up',
    status: 'scheduled'
  },
  {
    id: 5,
    doctorName: 'Dr. Lisa Anderson',
    department: 'Dermatology',
    date: '2026-02-15',
    time: '03:30 PM',
    visitType: 'New Visit',
    status: 'cancelled'
  }
];

let appointments = [...mockAppointments];
let selectedAppointmentId = null;

// ===== LOAD APPOINTMENTS =====
function loadAppointments() {
  const tbody = document.getElementById('appointmentsTableBody');
  const emptyState = document.getElementById('emptyState');
  
  if (appointments.length === 0) {
    tbody.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }
  
  emptyState.style.display = 'none';
  
  tbody.innerHTML = appointments.map(apt => {
    const formattedDate = formatDate(apt.date);
    const statusClass = apt.status.toLowerCase();
    const statusText = apt.status.charAt(0).toUpperCase() + apt.status.slice(1);
    
    // Determine which actions to show based on status
    let actionsHTML = '';
    if (apt.status === 'scheduled') {
      actionsHTML = `
        <button class="btn-action btn-view" onclick="viewAppointment(${apt.id})">View</button>
        <button class="btn-action btn-reschedule" onclick="rescheduleAppointment(${apt.id})">Reschedule</button>
        <button class="btn-action btn-cancel" onclick="openCancelModal(${apt.id})">Cancel</button>
      `;
    } else if (apt.status === 'completed') {
      actionsHTML = `
        <button class="btn-action btn-view" onclick="viewAppointment(${apt.id})">View</button>
      `;
    } else if (apt.status === 'cancelled') {
      actionsHTML = `
        <button class="btn-action btn-view" onclick="viewAppointment(${apt.id})">View</button>
      `;
    }
    
    return `
      <tr>
        <td>${apt.doctorName}</td>
        <td>${apt.department}</td>
        <td>${formattedDate}</td>
        <td>${apt.time}</td>
        <td>${apt.visitType}</td>
        <td><span class="status-badge ${statusClass}">${statusText}</span></td>
        <td>
          <div class="action-buttons">
            ${actionsHTML}
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// ===== FORMAT DATE =====
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}

// ===== VIEW APPOINTMENT =====
function viewAppointment(id) {
  const appointment = appointments.find(apt => apt.id === id);
  if (!appointment) return;
  
  const details = `
Appointment Details:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Doctor: ${appointment.doctorName}
Department: ${appointment.department}
Date: ${formatDate(appointment.date)}
Time: ${appointment.time}
Visit Type: ${appointment.visitType}
Status: ${appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `;
  
  alert(details);
  // Future: Open detailed appointment modal
}

// ===== RESCHEDULE APPOINTMENT =====
let selectedRescheduleId = null;

function rescheduleAppointment(id) {
  const appointment = appointments.find(apt => apt.id === id);
  if (!appointment) return;
  
  selectedRescheduleId = id;
  
  // Populate current appointment info
  const currentInfo = `${appointment.doctorName} - ${formatDate(appointment.date)} at ${appointment.time}`;
  document.getElementById('currentAppointment').textContent = currentInfo;
  
  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('newDate').setAttribute('min', today);
  document.getElementById('newDate').value = '';
  
  // Clear time slot selection
  document.querySelectorAll('#rescheduleModal .time-slot').forEach(slot => {
    slot.classList.remove('selected');
  });
  document.getElementById('newTimeSlot').value = '';
  
  // Clear errors
  document.getElementById('dateError').textContent = '';
  document.getElementById('timeError').textContent = '';
  
  // Show modal
  document.getElementById('rescheduleModal').classList.add('show');
}

function closeRescheduleModal() {
  document.getElementById('rescheduleModal').classList.remove('show');
  selectedRescheduleId = null;
}

function selectNewTimeSlot(button, time) {
  // Clear error
  document.getElementById('timeError').textContent = '';
  
  // Remove selected class from all slots
  document.querySelectorAll('#rescheduleModal .time-slot').forEach(slot => {
    slot.classList.remove('selected');
  });
  
  // Add selected class to clicked slot
  button.classList.add('selected');
  
  // Store selected time
  document.getElementById('newTimeSlot').value = time;
}

function confirmReschedule() {
  if (!selectedRescheduleId) return;
  
  // Clear errors
  document.getElementById('dateError').textContent = '';
  document.getElementById('timeError').textContent = '';
  
  // Get values
  const newDate = document.getElementById('newDate').value;
  const newTime = document.getElementById('newTimeSlot').value;
  
  // Validate
  let isValid = true;
  
  if (!newDate) {
    document.getElementById('dateError').textContent = 'Please select a new date';
    isValid = false;
  } else {
    // Check if date is in the past
    const selectedDate = new Date(newDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      document.getElementById('dateError').textContent = 'Please select a future date';
      isValid = false;
    }
  }
  
  if (!newTime) {
    document.getElementById('timeError').textContent = 'Please select a time slot';
    isValid = false;
  }
  
  if (!isValid) return;
  
  // Update appointment
  const appointment = appointments.find(apt => apt.id === selectedRescheduleId);
  if (appointment) {
    appointment.date = newDate;
    appointment.time = newTime;
  }
  
  // Close modal
  closeRescheduleModal();
  
  // Reload appointments
  loadAppointments();
  
  // Show success message
  alert('Appointment rescheduled successfully!');
  
  // Future: Update in Firebase database
}

// ===== OPEN CANCEL MODAL =====
function openCancelModal(id) {
  const appointment = appointments.find(apt => apt.id === id);
  if (!appointment) return;
  
  selectedAppointmentId = id;
  
  // Populate modal
  document.getElementById('cancelDoctor').textContent = appointment.doctorName;
  document.getElementById('cancelDate').textContent = formatDate(appointment.date);
  document.getElementById('cancelTime').textContent = appointment.time;
  
  // Show modal
  document.getElementById('cancelModal').classList.add('show');
}

// ===== CLOSE CANCEL MODAL =====
function closeCancelModal() {
  document.getElementById('cancelModal').classList.remove('show');
  selectedAppointmentId = null;
}

// ===== CONFIRM CANCEL =====
function confirmCancel() {
  if (!selectedAppointmentId) return;
  
  // Update appointment status
  const appointment = appointments.find(apt => apt.id === selectedAppointmentId);
  if (appointment) {
    appointment.status = 'cancelled';
  }
  
  // Close modal
  closeCancelModal();
  
  // Reload appointments
  loadAppointments();
  
  // Show success message
  alert('Appointment cancelled successfully!');
  
  // Future: Update in Firebase database
}

// ===== LOGOUT =====
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    window.location.href = 'patient_login.html';
  }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
  loadAppointments();
  console.log('My Appointments Page Loaded');
});
