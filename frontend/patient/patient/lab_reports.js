// Mock lab reports data
const mockLabReports = [
  {
    id: 'LAB-2024-001',
    date: '2024-03-05',
    testName: 'Complete Blood Count (CBC)',
    doctor: 'Dr. Sarah Johnson',
    department: 'Cardiology',
    status: 'Completed',
    results: [
      { parameter: 'Hemoglobin', result: '14.2 g/dL', normalRange: '13.0-17.0 g/dL', status: 'Normal' },
      { parameter: 'WBC Count', result: '7,800 /μL', normalRange: '4,000-11,000 /μL', status: 'Normal' },
      { parameter: 'RBC Count', result: '4.8 million/μL', normalRange: '4.5-5.5 million/μL', status: 'Normal' },
      { parameter: 'Platelet Count', result: '245,000 /μL', normalRange: '150,000-400,000 /μL', status: 'Normal' },
      { parameter: 'Hematocrit', result: '42%', normalRange: '38-50%', status: 'Normal' }
    ],
    notes: 'All blood parameters are within normal limits. Continue current medication. Follow-up in 4 weeks.'
  },
  {
    id: 'LAB-2024-002',
    date: '2024-03-05',
    testName: 'Lipid Profile',
    doctor: 'Dr. Sarah Johnson',
    department: 'Cardiology',
    status: 'Completed',
    results: [
      { parameter: 'Total Cholesterol', result: '215 mg/dL', normalRange: '<200 mg/dL', status: 'Abnormal' },
      { parameter: 'LDL Cholesterol', result: '145 mg/dL', normalRange: '<100 mg/dL', status: 'Abnormal' },
      { parameter: 'HDL Cholesterol', result: '42 mg/dL', normalRange: '>40 mg/dL', status: 'Normal' },
      { parameter: 'Triglycerides', result: '165 mg/dL', normalRange: '<150 mg/dL', status: 'Borderline' },
      { parameter: 'VLDL Cholesterol', result: '33 mg/dL', normalRange: '5-40 mg/dL', status: 'Normal' }
    ],
    notes: 'Elevated total cholesterol and LDL levels noted. Continue statin therapy. Advised dietary modifications - reduce saturated fats, increase fiber intake. Regular exercise recommended. Repeat test in 3 months.'
  },
  {
    id: 'LAB-2024-003',
    date: '2024-02-18',
    testName: 'Throat Culture',
    doctor: 'Dr. Michael Chen',
    department: 'General Medicine',
    status: 'Completed',
    results: [
      { parameter: 'Culture Result', result: 'Streptococcus pyogenes detected', normalRange: 'No pathogenic organisms', status: 'Abnormal' },
      { parameter: 'Sensitivity', result: 'Sensitive to Azithromycin', normalRange: 'N/A', status: 'Normal' },
      { parameter: 'Colony Count', result: 'Moderate growth', normalRange: 'No growth', status: 'Abnormal' }
    ],
    notes: 'Bacterial throat infection confirmed. Antibiotic therapy prescribed. Complete full course of antibiotics. Symptoms should improve within 48-72 hours.'
  },
  {
    id: 'LAB-2024-004',
    date: '2024-01-22',
    testName: 'X-Ray - Lumbar Spine',
    doctor: 'Dr. Emily Rodriguez',
    department: 'Orthopedics',
    status: 'Completed',
    results: [
      { parameter: 'Vertebral Alignment', result: 'Normal', normalRange: 'Normal alignment', status: 'Normal' },
      { parameter: 'Disc Spaces', result: 'Preserved', normalRange: 'Normal disc height', status: 'Normal' },
      { parameter: 'Bone Density', result: 'Normal', normalRange: 'Normal density', status: 'Normal' },
      { parameter: 'Soft Tissue', result: 'No abnormality detected', normalRange: 'Normal', status: 'Normal' }
    ],
    notes: 'No structural abnormalities detected. Muscle strain likely cause of pain. Physiotherapy and pain management recommended. Avoid heavy lifting.'
  },
  {
    id: 'LAB-2024-005',
    date: '2023-12-10',
    testName: 'Allergy Panel',
    doctor: 'Dr. James Wilson',
    department: 'Dermatology',
    status: 'Completed',
    results: [
      { parameter: 'Dust Mites', result: 'Negative', normalRange: 'Negative', status: 'Normal' },
      { parameter: 'Pollen', result: 'Negative', normalRange: 'Negative', status: 'Normal' },
      { parameter: 'Pet Dander', result: 'Negative', normalRange: 'Negative', status: 'Normal' },
      { parameter: 'Nickel', result: 'Positive (Grade 2)', normalRange: 'Negative', status: 'Abnormal' },
      { parameter: 'Latex', result: 'Negative', normalRange: 'Negative', status: 'Normal' }
    ],
    notes: 'Nickel allergy confirmed. Avoid direct contact with nickel-containing items (jewelry, belt buckles, etc.). Use hypoallergenic products. Symptoms should resolve with allergen avoidance.'
  },
  {
    id: 'LAB-2023-006',
    date: '2023-11-05',
    testName: 'Vitamin D Test',
    doctor: 'Dr. Priya Sharma',
    department: 'General Medicine',
    status: 'Completed',
    results: [
      { parameter: 'Vitamin D (25-OH)', result: '18 ng/mL', normalRange: '30-100 ng/mL', status: 'Abnormal' }
    ],
    notes: 'Vitamin D deficiency detected. Supplementation prescribed (60,000 IU weekly for 8 weeks). Increase sun exposure (30 minutes daily). Include vitamin D rich foods in diet. Retest after 2 months.'
  },
  {
    id: 'LAB-2023-007',
    date: '2023-11-05',
    testName: 'Blood Glucose (Fasting)',
    doctor: 'Dr. Priya Sharma',
    department: 'General Medicine',
    status: 'Completed',
    results: [
      { parameter: 'Fasting Blood Sugar', result: '92 mg/dL', normalRange: '70-100 mg/dL', status: 'Normal' },
      { parameter: 'HbA1c', result: '5.4%', normalRange: '<5.7%', status: 'Normal' }
    ],
    notes: 'Blood glucose levels are normal. No signs of diabetes. Continue healthy lifestyle and balanced diet.'
  },
  {
    id: 'LAB-2024-008',
    date: '2024-03-10',
    testName: 'Kidney Function Test',
    doctor: 'Dr. Sarah Johnson',
    department: 'Cardiology',
    status: 'Processing',
    results: [],
    notes: ''
  }
];

// Load lab reports on page load
document.addEventListener('DOMContentLoaded', function() {
  loadLabReports();
});

// Load and display lab reports
function loadLabReports() {
  const tableBody = document.getElementById('reportsTableBody');
  const emptyState = document.getElementById('emptyState');
  const tableContainer = document.querySelector('.table-container');

  if (mockLabReports.length === 0) {
    tableContainer.style.display = 'none';
    emptyState.style.display = 'block';
    return;
  }

  tableBody.innerHTML = '';
  
  mockLabReports.forEach(report => {
    const row = document.createElement('tr');
    
    const statusClass = report.status.toLowerCase().replace(' ', '-');
    
    row.innerHTML = `
      <td>${formatDate(report.date)}</td>
      <td><strong>${report.testName}</strong></td>
      <td>${report.doctor}</td>
      <td><span class="status-badge status-${statusClass}">${report.status}</span></td>
      <td>
        <div class="action-buttons">
          ${report.status === 'Completed' ? `
            <button class="btn-action btn-view" onclick="viewReport('${report.id}')">
              👁️ View
            </button>
            <button class="btn-action btn-download" onclick="downloadReport('${report.id}')">
              ⬇️ Download
            </button>
            <button class="btn-action btn-print" onclick="printReportDirect('${report.id}')">
              🖨️ Print
            </button>
          ` : `
            <span style="color: #64748b; font-size: 13px; font-style: italic;">Report pending</span>
          `}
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

// View report details
function viewReport(reportId) {
  const report = mockLabReports.find(r => r.id === reportId);
  
  if (!report || report.status !== 'Completed') return;

  // Populate modal with report details
  document.getElementById('viewReportId').textContent = report.id;
  document.getElementById('viewDate').textContent = formatDate(report.date);
  document.getElementById('viewDoctor').textContent = report.doctor;
  document.getElementById('viewDepartment').textContent = report.department;
  document.getElementById('viewTestName').textContent = report.testName;
  
  // Set status badge
  const statusBadge = document.getElementById('viewStatus');
  const statusClass = report.status.toLowerCase().replace(' ', '-');
  statusBadge.className = `status-badge status-${statusClass}`;
  statusBadge.textContent = report.status;

  // Populate results table
  const resultsTableBody = document.getElementById('resultsTableBody');
  resultsTableBody.innerHTML = '';
  
  report.results.forEach(result => {
    const row = document.createElement('tr');
    
    let statusClass = 'result-normal';
    if (result.status === 'Abnormal') {
      statusClass = 'result-abnormal';
    } else if (result.status === 'Borderline') {
      statusClass = 'result-borderline';
    }
    
    row.innerHTML = `
      <td><strong>${result.parameter}</strong></td>
      <td>${result.result}</td>
      <td>${result.normalRange}</td>
      <td><span class="${statusClass}">${result.status}</span></td>
    `;
    resultsTableBody.appendChild(row);
  });

  // Show/hide notes section
  const notesSection = document.getElementById('notesSection');
  if (report.notes) {
    document.getElementById('viewNotes').textContent = report.notes;
    notesSection.style.display = 'block';
  } else {
    notesSection.style.display = 'none';
  }

  // Show modal
  const modal = document.getElementById('viewModal');
  modal.classList.add('show');
}

// Close view modal
function closeViewModal() {
  const modal = document.getElementById('viewModal');
  modal.classList.remove('show');
}

// Download report (opens print dialog to save as PDF)
function downloadReport(reportId) {
  const report = mockLabReports.find(r => r.id === reportId);
  if (report && report.status === 'Completed') {
    // Open the report in view mode first
    viewReport(reportId);
    
    // Wait a moment for modal to render, then trigger print
    setTimeout(() => {
      alert('Tip: In the print dialog, select "Save as PDF" as the destination to download the lab report.');
      window.print();
    }, 500);
  }
}

// Print report directly from table
function printReportDirect(reportId) {
  viewReport(reportId);
  setTimeout(() => {
    printReport();
  }, 300);
}

// Print report
function printReport() {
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
