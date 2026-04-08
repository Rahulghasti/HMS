// Mock prescriptions data
const mockPrescriptions = [
  {
    id: 'RX-2024-001',
    date: '2024-03-05',
    doctor: 'Dr. Sarah Johnson',
    department: 'Cardiology',
    medicines: [
      {
        name: 'Amlodipine',
        dosage: '5mg',
        frequency: 'Once daily',
        duration: '30 days'
      },
      {
        name: 'Aspirin',
        dosage: '75mg',
        frequency: 'Once daily after dinner',
        duration: '30 days'
      },
      {
        name: 'Atorvastatin',
        dosage: '10mg',
        frequency: 'Once daily at bedtime',
        duration: '30 days'
      }
    ],
    instructions: 'Take medications regularly at the same time each day. Monitor blood pressure daily and maintain a log. Avoid high-sodium foods. Follow up in 4 weeks for blood pressure review.'
  },
  {
    id: 'RX-2024-002',
    date: '2024-02-18',
    doctor: 'Dr. Michael Chen',
    department: 'General Medicine',
    medicines: [
      {
        name: 'Azithromycin',
        dosage: '500mg',
        frequency: 'Once daily',
        duration: '3 days'
      },
      {
        name: 'Paracetamol',
        dosage: '650mg',
        frequency: 'As needed for fever (max 4 times/day)',
        duration: '5 days'
      },
      {
        name: 'Cough Syrup',
        dosage: '10ml',
        frequency: 'Three times daily',
        duration: '5 days'
      }
    ],
    instructions: 'Complete the full course of antibiotics even if symptoms improve. Take adequate rest for 3-4 days. Increase fluid intake. Avoid cold beverages and ice cream. Return if fever persists beyond 3 days.'
  },
  {
    id: 'RX-2024-003',
    date: '2024-01-22',
    doctor: 'Dr. Emily Rodriguez',
    department: 'Orthopedics',
    medicines: [
      {
        name: 'Ibuprofen',
        dosage: '400mg',
        frequency: 'Twice daily after meals',
        duration: '7 days'
      },
      {
        name: 'Muscle Relaxant (Thiocolchicoside)',
        dosage: '4mg',
        frequency: 'Once at bedtime',
        duration: '7 days'
      },
      {
        name: 'Vitamin B Complex',
        dosage: '1 tablet',
        frequency: 'Once daily',
        duration: '30 days'
      }
    ],
    instructions: 'Apply hot compress to lower back twice daily. Maintain proper posture while sitting. Avoid heavy lifting for 2 weeks. Attend physiotherapy sessions as scheduled. Sleep on a firm mattress.'
  },
  {
    id: 'RX-2023-004',
    date: '2023-12-10',
    doctor: 'Dr. James Wilson',
    department: 'Dermatology',
    medicines: [
      {
        name: 'Hydrocortisone Cream 1%',
        dosage: 'Topical',
        frequency: 'Apply twice daily on affected area',
        duration: '7 days'
      },
      {
        name: 'Cetirizine',
        dosage: '10mg',
        frequency: 'Once daily at bedtime',
        duration: '7 days'
      },
      {
        name: 'Moisturizing Lotion',
        dosage: 'Topical',
        frequency: 'Apply frequently',
        duration: '14 days'
      }
    ],
    instructions: 'Identify and avoid the allergen (likely new detergent or soap). Keep affected area moisturized. Avoid scratching. Use mild, fragrance-free soap. Wear loose cotton clothing. Return if no improvement in 1 week.'
  },
  {
    id: 'RX-2023-005',
    date: '2023-11-05',
    doctor: 'Dr. Priya Sharma',
    department: 'General Medicine',
    medicines: [
      {
        name: 'Vitamin D3',
        dosage: '60,000 IU',
        frequency: 'Once weekly',
        duration: '8 weeks'
      },
      {
        name: 'Multivitamin',
        dosage: '1 tablet',
        frequency: 'Once daily after breakfast',
        duration: '90 days'
      },
      {
        name: 'Calcium Supplement',
        dosage: '500mg',
        frequency: 'Once daily',
        duration: '90 days'
      }
    ],
    instructions: 'Get 30 minutes of sunlight exposure daily (preferably morning sun). Maintain a balanced diet rich in calcium and vitamin D. Include dairy products, green leafy vegetables, and fish in diet. Regular exercise recommended.'
  }
];

// Load prescriptions on page load
document.addEventListener('DOMContentLoaded', function() {
  loadPrescriptions();
});

// Load and display prescriptions
function loadPrescriptions() {
  const tableBody = document.getElementById('prescriptionsTableBody');
  const emptyState = document.getElementById('emptyState');
  const tableContainer = document.querySelector('.table-container');

  if (mockPrescriptions.length === 0) {
    tableContainer.style.display = 'none';
    emptyState.style.display = 'block';
    return;
  }

  tableBody.innerHTML = '';
  
  mockPrescriptions.forEach(prescription => {
    const row = document.createElement('tr');
    
    row.innerHTML = `
      <td>${formatDate(prescription.date)}</td>
      <td>${prescription.doctor}</td>
      <td><span class="prescription-id">${prescription.id}</span></td>
      <td>
        <div class="action-buttons">
          <button class="btn-action btn-view" onclick="viewPrescription('${prescription.id}')">
            👁️ View
          </button>
          <button class="btn-action btn-download" onclick="downloadPrescription('${prescription.id}')">
            ⬇️ Download
          </button>
          <button class="btn-action btn-print" onclick="printPrescriptionDirect('${prescription.id}')">
            🖨️ Print
          </button>
        </div>
      </td>
    `;
    
    tableBody.appendChild(row);
  });
}

// Format date to readable format
function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

// View prescription details
function viewPrescription(prescriptionId) {
  const prescription = mockPrescriptions.find(p => p.id === prescriptionId);
  
  if (!prescription) return;

  // Populate modal with prescription details
  document.getElementById('viewPrescriptionId').textContent = prescription.id;
  document.getElementById('viewDate').textContent = formatDate(prescription.date);
  document.getElementById('viewDoctor').textContent = prescription.doctor;
  document.getElementById('viewDepartment').textContent = prescription.department;
  document.getElementById('viewInstructions').textContent = prescription.instructions;

  // Populate medicines table
  const medicinesTableBody = document.getElementById('medicinesTableBody');
  medicinesTableBody.innerHTML = '';
  
  prescription.medicines.forEach(medicine => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><strong>${medicine.name}</strong></td>
      <td>${medicine.dosage}</td>
      <td>${medicine.frequency}</td>
      <td>${medicine.duration}</td>
    `;
    medicinesTableBody.appendChild(row);
  });

  // Show modal
  const modal = document.getElementById('viewModal');
  modal.classList.add('show');
}

// Close view modal
function closeViewModal() {
  const modal = document.getElementById('viewModal');
  modal.classList.remove('show');
}

// Download prescription (opens print dialog to save as PDF)
function downloadPrescription(prescriptionId) {
  const prescription = mockPrescriptions.find(p => p.id === prescriptionId);
  if (prescription) {
    // Open the prescription in view mode first
    viewPrescription(prescriptionId);
    
    // Wait a moment for modal to render, then trigger print
    setTimeout(() => {
      alert('Tip: In the print dialog, select "Save as PDF" as the destination to download the prescription.');
      window.print();
    }, 500);
  }
}

// Print prescription directly from table
function printPrescriptionDirect(prescriptionId) {
  viewPrescription(prescriptionId);
  setTimeout(() => {
    printPrescription();
  }, 300);
}

// Print prescription
function printPrescription() {
  window.print();
}

// Logout function
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    window.location.href = 'patient_login.html';
  }
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
  const modal = document.getElementById('viewModal');
  if (event.target === modal) {
    closeViewModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeViewModal();
  }
});
