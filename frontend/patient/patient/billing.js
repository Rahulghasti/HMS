// Mock billing data
const mockBills = [
  {
    id: 'INV-2024-001',
    date: '2024-03-05',
    services: [
      { description: 'Cardiology Consultation', quantity: 1, unitPrice: 800, amount: 800 },
      { description: 'ECG Test', quantity: 1, unitPrice: 500, amount: 500 },
      { description: 'Blood Pressure Monitoring', quantity: 1, unitPrice: 200, amount: 200 },
      { description: 'Prescription Medicines', quantity: 1, unitPrice: 1200, amount: 1200 }
    ],
    subtotal: 2700,
    tax: 135,
    total: 2835,
    paid: 2835,
    due: 0,
    status: 'Paid',
    paymentMethod: 'Credit Card',
    paymentDate: '2024-03-05',
    transactionId: 'TXN-2024-001-5678'
  },
  {
    id: 'INV-2024-002',
    date: '2024-02-18',
    services: [
      { description: 'General Medicine Consultation', quantity: 1, unitPrice: 600, amount: 600 },
      { description: 'Throat Culture Test', quantity: 1, unitPrice: 800, amount: 800 },
      { description: 'Prescription Medicines', quantity: 1, unitPrice: 450, amount: 450 }
    ],
    subtotal: 1850,
    tax: 92.5,
    total: 1942.5,
    paid: 1942.5,
    due: 0,
    status: 'Paid',
    paymentMethod: 'UPI',
    paymentDate: '2024-02-18',
    transactionId: 'TXN-2024-002-9012'
  },
  {
    id: 'INV-2024-003',
    date: '2024-01-22',
    services: [
      { description: 'Orthopedics Consultation', quantity: 1, unitPrice: 900, amount: 900 },
      { description: 'X-Ray - Lumbar Spine', quantity: 1, unitPrice: 1200, amount: 1200 },
      { description: 'Physiotherapy Session', quantity: 5, unitPrice: 400, amount: 2000 },
      { description: 'Prescription Medicines', quantity: 1, unitPrice: 650, amount: 650 }
    ],
    subtotal: 4750,
    tax: 237.5,
    total: 4987.5,
    paid: 3000,
    due: 1987.5,
    status: 'Partial',
    paymentMethod: 'Cash',
    paymentDate: '2024-01-22',
    transactionId: 'TXN-2024-003-3456'
  },
  {
    id: 'INV-2023-004',
    date: '2023-12-10',
    services: [
      { description: 'Dermatology Consultation', quantity: 1, unitPrice: 700, amount: 700 },
      { description: 'Allergy Panel Test', quantity: 1, unitPrice: 2500, amount: 2500 },
      { description: 'Prescription Medicines', quantity: 1, unitPrice: 550, amount: 550 }
    ],
    subtotal: 3750,
    tax: 187.5,
    total: 3937.5,
    paid: 3937.5,
    due: 0,
    status: 'Paid',
    paymentMethod: 'Debit Card',
    paymentDate: '2023-12-10',
    transactionId: 'TXN-2023-004-7890'
  },
  {
    id: 'INV-2023-005',
    date: '2023-11-05',
    services: [
      { description: 'Annual Health Checkup', quantity: 1, unitPrice: 3500, amount: 3500 },
      { description: 'Complete Blood Count', quantity: 1, unitPrice: 600, amount: 600 },
      { description: 'Lipid Profile', quantity: 1, unitPrice: 800, amount: 800 },
      { description: 'Vitamin D Test', quantity: 1, unitPrice: 1200, amount: 1200 },
      { description: 'Blood Glucose Test', quantity: 1, unitPrice: 400, amount: 400 },
      { description: 'Prescription Supplements', quantity: 1, unitPrice: 800, amount: 800 }
    ],
    subtotal: 7300,
    tax: 365,
    total: 7665,
    paid: 7665,
    due: 0,
    status: 'Paid',
    paymentMethod: 'Net Banking',
    paymentDate: '2023-11-05',
    transactionId: 'TXN-2023-005-2345'
  },
  {
    id: 'INV-2024-006',
    date: '2024-03-10',
    services: [
      { description: 'Cardiology Follow-up', quantity: 1, unitPrice: 600, amount: 600 },
      { description: 'Kidney Function Test', quantity: 1, unitPrice: 1500, amount: 1500 }
    ],
    subtotal: 2100,
    tax: 105,
    total: 2205,
    paid: 0,
    due: 2205,
    status: 'Pending',
    paymentMethod: null,
    paymentDate: null,
    transactionId: null
  }
];

// Load bills on page load
document.addEventListener('DOMContentLoaded', function() {
  loadBills();
  updatePendingDues();
});

// Load and display bills
function loadBills() {
  const tableBody = document.getElementById('billingTableBody');
  const emptyState = document.getElementById('emptyState');
  const tableContainer = document.querySelector('.table-container');

  if (mockBills.length === 0) {
    tableContainer.style.display = 'none';
    emptyState.style.display = 'block';
    return;
  }

  tableBody.innerHTML = '';
  
  mockBills.forEach(bill => {
    const row = document.createElement('tr');
    
    const statusClass = bill.status.toLowerCase();
    const servicesText = bill.services.map(s => s.description).join(', ');
    const servicesShort = servicesText.length > 50 ? servicesText.substring(0, 50) + '...' : servicesText;
    
    row.innerHTML = `
      <td>${formatDate(bill.date)}</td>
      <td><span class="bill-number">${bill.id}</span></td>
      <td title="${servicesText}">${servicesShort}</td>
      <td><span class="amount">₹${bill.total.toFixed(2)}</span></td>
      <td><span class="status-badge status-${statusClass}">${bill.status}</span></td>
      <td><span class="due-amount">₹${bill.due.toFixed(2)}</span></td>
      <td>
        <div class="action-buttons">
          <button class="btn-action btn-view" onclick="viewBill('${bill.id}')">
            👁️ View
          </button>
          <button class="btn-action btn-download" onclick="downloadInvoice('${bill.id}')">
            ⬇️ Download
          </button>
          <button class="btn-action btn-print" onclick="printInvoiceDirect('${bill.id}')">
            🖨️ Print
          </button>
        </div>
      </td>
    `;
    
    tableBody.appendChild(row);
  });
}

// Update pending dues section
function updatePendingDues() {
  const totalDues = mockBills.reduce((sum, bill) => sum + bill.due, 0);
  const pendingDuesSection = document.getElementById('pendingDuesSection');
  const noDuesSection = document.getElementById('noDuesSection');
  
  if (totalDues > 0) {
    document.getElementById('totalDues').textContent = `₹${totalDues.toFixed(2)}`;
    pendingDuesSection.style.display = 'block';
    noDuesSection.style.display = 'none';
  } else {
    pendingDuesSection.style.display = 'none';
    noDuesSection.style.display = 'block';
  }
}

// Format date to readable format
function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

// View bill details
function viewBill(billId) {
  const bill = mockBills.find(b => b.id === billId);
  
  if (!bill) return;

  // Populate modal with bill details
  document.getElementById('viewBillNumber').textContent = bill.id;
  document.getElementById('viewBillDate').textContent = formatDate(bill.date);
  
  // Set status badge
  const statusBadge = document.getElementById('viewStatus');
  const statusClass = bill.status.toLowerCase();
  statusBadge.className = `status-badge status-${statusClass}`;
  statusBadge.textContent = bill.status;

  // Populate services table
  const servicesTableBody = document.getElementById('servicesTableBody');
  servicesTableBody.innerHTML = '';
  
  bill.services.forEach(service => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${service.description}</td>
      <td>${service.quantity}</td>
      <td>₹${service.unitPrice.toFixed(2)}</td>
      <td>₹${service.amount.toFixed(2)}</td>
    `;
    servicesTableBody.appendChild(row);
  });

  // Populate bill summary
  document.getElementById('viewSubtotal').textContent = `₹${bill.subtotal.toFixed(2)}`;
  document.getElementById('viewTax').textContent = `₹${bill.tax.toFixed(2)}`;
  document.getElementById('viewTotal').textContent = `₹${bill.total.toFixed(2)}`;
  document.getElementById('viewPaid').textContent = `₹${bill.paid.toFixed(2)}`;
  document.getElementById('viewDue').textContent = `₹${bill.due.toFixed(2)}`;

  // Show/hide payment info and due rows
  const paymentInfo = document.getElementById('paymentInfo');
  const paidRow = document.getElementById('paidRow');
  const dueRow = document.getElementById('dueRow');
  
  if (bill.status === 'Paid') {
    paymentInfo.style.display = 'block';
    paidRow.style.display = 'flex';
    dueRow.style.display = 'none';
    document.getElementById('viewPaymentMethod').textContent = bill.paymentMethod;
    document.getElementById('viewPaymentDate').textContent = formatDate(bill.paymentDate);
    document.getElementById('viewTransactionId').textContent = bill.transactionId;
  } else if (bill.status === 'Partial') {
    paymentInfo.style.display = 'block';
    paidRow.style.display = 'flex';
    dueRow.style.display = 'flex';
    document.getElementById('viewPaymentMethod').textContent = bill.paymentMethod;
    document.getElementById('viewPaymentDate').textContent = formatDate(bill.paymentDate);
    document.getElementById('viewTransactionId').textContent = bill.transactionId;
  } else {
    paymentInfo.style.display = 'none';
    paidRow.style.display = 'none';
    dueRow.style.display = 'flex';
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

// Download invoice (opens print dialog to save as PDF)
function downloadInvoice(billId) {
  const bill = mockBills.find(b => b.id === billId);
  if (bill) {
    // Open the bill in view mode first
    viewBill(billId);
    
    // Wait a moment for modal to render, then trigger print
    setTimeout(() => {
      alert('Tip: In the print dialog, select "Save as PDF" as the destination to download the invoice.');
      window.print();
    }, 500);
  }
}

// Print invoice directly from table
function printInvoiceDirect(billId) {
  viewBill(billId);
  setTimeout(() => {
    printBill();
  }, 300);
}

// Print bill
function printBill() {
  window.print();
}

// Pay now function (mock)
function payNow() {
  const totalDues = mockBills.reduce((sum, bill) => sum + bill.due, 0);
  alert(`Redirecting to payment gateway...\n\nTotal Amount Due: ₹${totalDues.toFixed(2)}\n\nNote: This is a mock function. In production, this would redirect to a payment gateway.`);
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
