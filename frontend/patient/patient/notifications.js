// Mock notifications data
const mockNotifications = [
  {
    id: 1,
    type: 'appointment',
    icon: '📅',
    title: 'Appointment Reminder',
    message: 'Your appointment with Dr. Sarah Johnson (Cardiology) is scheduled for tomorrow at 10:30 AM. Please arrive 15 minutes early.',
    date: '2024-03-14',
    status: 'unread'
  },
  {
    id: 2,
    type: 'lab',
    icon: '🔬',
    title: 'Lab Report Ready',
    message: 'Your Complete Blood Count (CBC) test results are now available. Click to view your report.',
    date: '2024-03-13',
    status: 'unread'
  },
  {
    id: 3,
    type: 'prescription',
    icon: '💊',
    title: 'Prescription Uploaded',
    message: 'Dr. Michael Chen has uploaded a new prescription for you. View your prescription details.',
    date: '2024-03-12',
    status: 'unread'
  },
  {
    id: 4,
    type: 'bill',
    icon: '💳',
    title: 'Bill Generated',
    message: 'A new bill (INV-2024-006) for ₹2,205.00 has been generated for your recent consultation. View bill details.',
    date: '2024-03-10',
    status: 'read'
  },
  {
    id: 5,
    type: 'reminder',
    icon: '⏰',
    title: 'Medication Reminder',
    message: 'Don\'t forget to take your evening medication: Amlodipine 5mg at 8:00 PM.',
    date: '2024-03-10',
    status: 'read'
  },
  {
    id: 6,
    type: 'lab',
    icon: '🔬',
    title: 'Lab Report Ready',
    message: 'Your Lipid Profile test results are now available. Your cholesterol levels need attention.',
    date: '2024-03-08',
    status: 'read'
  },
  {
    id: 7,
    type: 'appointment',
    icon: '📅',
    title: 'Appointment Confirmed',
    message: 'Your appointment with Dr. Sarah Johnson on March 15, 2024 at 10:30 AM has been confirmed. Token: A-23',
    date: '2024-03-05',
    status: 'read'
  },
  {
    id: 8,
    type: 'bill',
    icon: '💳',
    title: 'Payment Received',
    message: 'Thank you! Your payment of ₹2,835.00 for invoice INV-2024-001 has been received successfully.',
    date: '2024-03-05',
    status: 'read'
  }
];

// Load notifications on page load
document.addEventListener('DOMContentLoaded', function() {
  loadNotifications();
});

// Load and display notifications
function loadNotifications() {
  const notificationsList = document.getElementById('notificationsList');
  const emptyState = document.getElementById('emptyState');

  if (mockNotifications.length === 0) {
    notificationsList.style.display = 'none';
    emptyState.style.display = 'block';
    return;
  }

  notificationsList.innerHTML = '';
  
  mockNotifications.forEach(notification => {
    const notificationItem = document.createElement('div');
    notificationItem.className = `notification-item ${notification.status}`;
    notificationItem.onclick = () => markAsRead(notification.id);
    
    const iconClass = `icon-${notification.type}`;
    const statusClass = `status-${notification.status}`;
    
    notificationItem.innerHTML = `
      <div class="notification-icon ${iconClass}">
        ${notification.icon}
      </div>
      <div class="notification-content">
        <div class="notification-title">${notification.title}</div>
        <div class="notification-message">${notification.message}</div>
        <div class="notification-meta">
          <span class="notification-date">${formatDate(notification.date)}</span>
          <span class="notification-status ${statusClass}">${notification.status}</span>
        </div>
      </div>
    `;
    
    notificationsList.appendChild(notificationItem);
  });
}

// Format date to readable format
function formatDate(dateString) {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  // Check if date is today
  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  }
  
  // Check if date is yesterday
  if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  }
  
  // Calculate days ago
  const diffTime = Math.abs(today - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays <= 7) {
    return `${diffDays} days ago`;
  }
  
  // Return formatted date
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

// Mark notification as read
function markAsRead(notificationId) {
  const notification = mockNotifications.find(n => n.id === notificationId);
  
  if (notification && notification.status === 'unread') {
    notification.status = 'read';
    loadNotifications();
  }
}

// Mark all notifications as read
function markAllAsRead() {
  let unreadCount = 0;
  
  mockNotifications.forEach(notification => {
    if (notification.status === 'unread') {
      notification.status = 'read';
      unreadCount++;
    }
  });
  
  if (unreadCount > 0) {
    loadNotifications();
    alert(`${unreadCount} notification${unreadCount > 1 ? 's' : ''} marked as read.`);
  } else {
    alert('All notifications are already read.');
  }
}

// Logout function
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    window.location.href = 'patient_login.html';
  }
}
