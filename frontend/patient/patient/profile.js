let currentIdentifier = '';

// ── On load: fetch real profile ───────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  currentIdentifier = localStorage.getItem('patient_identifier') || '';

  if (!currentIdentifier) {
    window.location.href = 'Patient_portal.html';
    return;
  }

  loadProfile();
});

function loadProfile() {
  fetch(`http://localhost/HMS/api/get_patient_profile.php?identifier=${encodeURIComponent(currentIdentifier)}`)
    .then(res => res.json())
    .then(data => {
      if (!data.success) {
        window.location.href = 'Patient_portal.html';
        return;
      }

      const p = data.patient;

      // Display values
      document.getElementById('fullName').textContent = p.full_name    || '—';
      document.getElementById('age').textContent      = p.age          || '—';
      document.getElementById('mobile').textContent   = p.phone_number || '—';
      document.getElementById('email').textContent    = p.email        || '—';
      document.getElementById('address').textContent  = p.address      || '—';

      // Pre-fill edit inputs
      document.getElementById('editFullName').value = p.full_name    || '';
      document.getElementById('editAge').value      = p.age          || '';
      document.getElementById('editMobile').value   = p.phone_number || '';
      document.getElementById('editEmail').value    = p.email        || '';
      document.getElementById('editAddress').value  = p.address      || '';
    })
    .catch(() => {
      document.getElementById('fullName').textContent = 'Failed to load profile';
    });
}

// ── Edit mode ─────────────────────────────────────────────────────────────
function enableEdit() {
  document.querySelectorAll('.info-item.editable').forEach(el => el.classList.add('editing'));
  document.getElementById('headerButtons').style.display = 'none';
  document.getElementById('editButtons').style.display   = 'flex';
}

function cancelEdit() {
  document.querySelectorAll('.info-item.editable').forEach(el => el.classList.remove('editing'));
  document.getElementById('headerButtons').style.display = 'flex';
  document.getElementById('editButtons').style.display   = 'none';
  loadProfile(); // restore original values
}

// ── Save changes ──────────────────────────────────────────────────────────
function saveChanges() {
  const full_name    = document.getElementById('editFullName').value.trim();
  const phone_number = document.getElementById('editMobile').value.trim();
  const email        = document.getElementById('editEmail').value.trim();
  const address      = document.getElementById('editAddress').value.trim();
  const age          = parseInt(document.getElementById('editAge').value);

  // Validate
  if (!full_name || !phone_number || !email || !address || !age) {
    alert('Please fill in all fields.');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }
  if (age <= 0) {
    alert('Age must be greater than 0.');
    return;
  }

  fetch('http://localhost/HMS/api/update_patient_profile.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: currentIdentifier, full_name, phone_number, email, address, age }),
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        // Update identifier in localStorage in case email changed
        currentIdentifier = data.identifier || email;
        localStorage.setItem('patient_identifier', currentIdentifier);

        document.querySelectorAll('.info-item.editable').forEach(el => el.classList.remove('editing'));
        document.getElementById('headerButtons').style.display = 'flex';
        document.getElementById('editButtons').style.display   = 'none';

        loadProfile();
        showNotification('Profile updated successfully!');
      } else {
        alert(data.message || 'Update failed. Please try again.');
      }
    })
    .catch(() => alert('Network error. Please try again.'));
}

// ── Change password ───────────────────────────────────────────────────────
function updatePassword() {
  const current = document.getElementById('currentPassword').value.trim();
  const newPwd  = document.getElementById('newPassword').value.trim();
  const confirm = document.getElementById('confirmPassword').value.trim();

  if (!current || !newPwd || !confirm) {
    alert('Please fill in all password fields.');
    return;
  }
  if (newPwd.length < 6) {
    alert('New password must be at least 6 characters.');
    return;
  }
  if (newPwd !== confirm) {
    alert('New password and confirm password do not match.');
    return;
  }

  fetch('http://localhost/HMS/api/change_patient_password.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: currentIdentifier, current_password: current, new_password: newPwd }),
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        document.getElementById('passwordForm').reset();
        showNotification('Password changed successfully!');
      } else {
        alert(data.message || 'Password update failed.');
      }
    })
    .catch(() => alert('Network error. Please try again.'));
}

// ── Helpers ───────────────────────────────────────────────────────────────
function showNotification(msg) {
  const notification = document.getElementById('notification');
  notification.querySelector('.notification-message').textContent = msg;
  notification.classList.add('show');
  setTimeout(() => notification.classList.remove('show'), 3000);
}

function logout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.clear();
    window.location.href = 'Patient_portal.html';
  }
}
