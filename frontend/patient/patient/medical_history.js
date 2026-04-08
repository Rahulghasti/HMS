// Mock medical history data
const mockVisits = [
  {
    id: 1,
    date: '2024-03-05',
    doctor: 'Dr. Sarah Johnson',
    department: 'Cardiology',
    chiefComplaint: 'Elevated blood pressure readings, occasional headaches, mild dizziness during physical activity',
    diagnosis: 'Hypertension - Stage 1',
    symptoms: 'Elevated blood pressure readings, occasional headaches, mild dizziness',
    treatment: 'Prescribed antihypertensive medication. Advised lifestyle modifications including reduced sodium intake, regular exercise (30 minutes daily), stress management techniques, and weight management.',
    prescription: 'Amlodipine 5mg - Once daily in the morning\nAspirin 75mg - Once daily after dinner\nLifestyle modifications recommended',
    notes: 'Patient advised to monitor blood pressure daily. Follow-up in 4 weeks. Reduce salt intake and increase physical activity.',
    followUpDate: '2024-04-02',
    documents: [
      { name: 'Blood Pressure Report.pdf', type: 'Lab Report', date: '2024-03-05' },
      { name: 'ECG Report.pdf', type: 'Test Report', date: '2024-03-05' },
      { name: 'Prescription.pdf', type: 'Prescription', date: '2024-03-05' }
    ]
  },
  {
    id: 2,
    date: '2024-02-18',
    doctor: 'Dr. Michael Chen',
    department: 'General Medicine',
    chiefComplaint: 'Persistent dry cough for 5 days, sore throat, mild fever, and nasal congestion',
    diagnosis: 'Acute Upper Respiratory Tract Infection',
    symptoms: 'Persistent cough, sore throat, mild fever (99.5°F), nasal congestion',
    treatment: 'Prescribed antibiotics and symptomatic treatment. Advised rest, increased fluid intake, steam inhalation twice daily, and avoid cold beverages.',
    prescription: 'Azithromycin 500mg - Once daily for 3 days\nParacetamol 650mg - As needed for fever\nCough syrup - 10ml three times daily',
    notes: 'Rest advised for 3-4 days. Increase fluid intake. Avoid cold beverages. Return if symptoms worsen or fever persists beyond 3 days.',
    followUpDate: '2024-02-25',
    documents: [
      { name: 'Prescription.pdf', type: 'Prescription', date: '2024-02-18' },
      { name: 'Medical Certificate.pdf', type: 'Certificate', date: '2024-02-18' }
    ]
  },
  {
    id: 3,
    date: '2024-01-22',
    doctor: 'Dr. Emily Rodriguez',
    department: 'Orthopedics',
    chiefComplaint: 'Lower back pain for 1 week, stiffness in the morning, difficulty bending, pain radiating to left leg',
    diagnosis: 'Mild Lower Back Strain (Lumbar Muscle Strain)',
    symptoms: 'Lower back pain, stiffness, difficulty bending, pain radiating to left leg',
    treatment: 'Prescribed anti-inflammatory medication and muscle relaxants. Recommended physiotherapy sessions (10 sessions), hot compress application, proper posture maintenance, and ergonomic workplace setup.',
    prescription: 'Ibuprofen 400mg - Twice daily after meals\nMuscle relaxant - Once at bedtime\nPhysiotherapy sessions recommended',
    notes: 'X-ray shows no structural damage. Advised proper posture and ergonomic seating. Hot compress twice daily. Avoid heavy lifting for 2 weeks.',
    followUpDate: '2024-02-05',
    documents: [
      { name: 'X-Ray Report - Lumbar Spine.pdf', type: 'Imaging Report', date: '2024-01-22' },
      { name: 'Prescription.pdf', type: 'Prescription', date: '2024-01-22' },
      { name: 'Physiotherapy Referral.pdf', type: 'Referral', date: '2024-01-22' }
    ]
  },
  {
    id: 4,
    date: '2023-12-10',
    doctor: 'Dr. James Wilson',
    department: 'Dermatology',
    chiefComplaint: 'Itchy rash on both forearms for 3 days, redness, mild swelling, and dry patches',
    diagnosis: 'Allergic Contact Dermatitis',
    symptoms: 'Itchy rash on forearms, redness, mild swelling, dry patches',
    treatment: 'Prescribed topical corticosteroid cream and oral antihistamine. Advised to identify and avoid allergen (likely new detergent or soap), keep affected area moisturized, avoid scratching, and use mild soap.',
    prescription: 'Hydrocortisone cream 1% - Apply twice daily\nCetirizine 10mg - Once daily at bedtime\nMoisturizing lotion - Apply frequently',
    notes: 'Likely allergic reaction to new detergent or soap. Advised to identify and avoid allergen. Keep skin moisturized. Follow-up if no improvement in 1 week.',
    followUpDate: '2023-12-17',
    documents: [
      { name: 'Prescription.pdf', type: 'Prescription', date: '2023-12-10' },
      { name: 'Allergy Test Results.pdf', type: 'Lab Report', date: '2023-12-10' }
    ]
  },
  {
    id: 5,
    date: '2023-11-05',
    doctor: 'Dr. Priya Sharma',
    department: 'General Medicine',
    chiefComplaint: 'Annual health checkup - No specific complaints',
    diagnosis: 'Annual Health Checkup - Normal (Mild Vitamin D Deficiency noted)',
    symptoms: 'No specific complaints. Routine checkup.',
    treatment: 'Prescribed Vitamin D3 supplementation and multivitamin. Advised 30 minutes of sunlight exposure daily, maintain balanced diet rich in calcium and vitamin D, regular exercise, and adequate sleep.',
    prescription: 'Vitamin D3 supplement - Once weekly\nMultivitamin - Once daily\nContinue healthy lifestyle',
    notes: 'All vitals normal. Blood tests show slight Vitamin D deficiency. Advised 30 minutes of sunlight exposure daily. Maintain balanced diet and regular exercise.',
    followUpDate: '2024-05-05',
    documents: [
      { name: 'Complete Blood Count Report.pdf', type: 'Lab Report', date: '2023-11-05' },
      { name: 'Lipid Profile Report.pdf', type: 'Lab Report', date: '2023-11-05' },
      { name: 'Vitamin D Test Report.pdf', type: 'Lab Report', date: '2023-11-05' },
      { name: 'Health Checkup Summary.pdf', type: 'Report', date: '2023-11-05' }
    ]
  }
];

// Load visits on page load
document.addEventListener('DOMContentLoaded', function() {
  loadVisits();
});

// Load and display visits
function loadVisits() {
  const timeline = document.getElementById('timeline');
  const emptyState = document.getElementById('emptyState');

  if (mockVisits.length === 0) {
    timeline.style.display = 'none';
    emptyState.style.display = 'block';
    return;
  }

  timeline.innerHTML = '';
  
  mockVisits.forEach((visit, index) => {
    const timelineItem = document.createElement('div');
    timelineItem.className = 'timeline-item';
    timelineItem.style.animationDelay = `${index * 0.1}s`;
    
    timelineItem.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <span class="timeline-date">${formatDate(visit.date)}</span>
        <div class="timeline-content">
          <h3>${visit.doctor}</h3>
          <div class="department">${visit.department}</div>
          <div class="diagnosis">
            <strong>Diagnosis:</strong> ${visit.diagnosis}
          </div>
          <button class="btn-view-details" onclick="viewDetails(${visit.id})">
            View Details
          </button>
        </div>
      </div>
    `;
    
    timeline.appendChild(timelineItem);
  });
}

// Format date to readable format
function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

// View visit details
function viewDetails(visitId) {
  const visit = mockVisits.find(v => v.id === visitId);
  
  if (!visit) return;

  // Populate modal with visit details
  document.getElementById('detailDate').textContent = formatDate(visit.date);
  document.getElementById('detailDoctor').textContent = visit.doctor;
  document.getElementById('detailDepartment').textContent = visit.department;
  document.getElementById('detailChiefComplaint').textContent = visit.chiefComplaint;
  document.getElementById('detailDiagnosis').textContent = visit.diagnosis;
  document.getElementById('detailTreatment').textContent = visit.treatment;
  document.getElementById('detailFollowUpDate').textContent = visit.followUpDate ? formatDate(visit.followUpDate) : 'Not scheduled';

  // Populate documents
  const documentsContainer = document.getElementById('detailDocuments');
  if (visit.documents && visit.documents.length > 0) {
    documentsContainer.innerHTML = visit.documents.map(doc => `
      <div class="document-item">
        <div class="document-icon">📄</div>
        <div class="document-info">
          <div class="document-name">${doc.name}</div>
          <div class="document-meta">${doc.type} • ${formatDate(doc.date)}</div>
        </div>
        <button class="btn-download" onclick="downloadDocument('${doc.name}')">
          <span>⬇</span>
        </button>
      </div>
    `).join('');
  } else {
    documentsContainer.innerHTML = '<p class="no-documents">No documents attached</p>';
  }

  // Show modal
  const modal = document.getElementById('detailsModal');
  modal.classList.add('show');
}

// Close details modal
function closeDetailsModal() {
  const modal = document.getElementById('detailsModal');
  modal.classList.remove('show');
}

// Logout function
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    window.location.href = 'patient_login.html';
  }
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
  const modal = document.getElementById('detailsModal');
  if (event.target === modal) {
    closeDetailsModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeDetailsModal();
  }
});

// Download document (mock function)
function downloadDocument(fileName) {
  alert(`Downloading: ${fileName}\n\nNote: This is a mock function. In production, this would download the actual document.`);
}
