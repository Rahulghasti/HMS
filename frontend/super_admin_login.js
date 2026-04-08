async function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const errorElement = document.getElementById('error');

  errorElement.textContent = '';

  try {
    const res = await fetch("http://localhost/HMS/public/api/platform/admin/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const result = await res.json();
    console.log("Login API response:", result);

    if (!result.success) {
      errorElement.textContent = result.error?.message || "Login failed";
      return;
    }

    // ✅ Save JWT token
    localStorage.setItem("token", result.data.token);
    localStorage.setItem("user", JSON.stringify(result.data.user));

    console.log("Token saved in localStorage:", localStorage.getItem("token"));

    // Redirect to dashboard
    window.location.href = "super_admin_dashboard.html";

  } catch (err) {
    console.error("Login error:", err);
    errorElement.textContent = "Server error. Please try again.";
  }
}

function fillDemo() {
  document.getElementById('username').value = 'admin@platform.com';
  document.getElementById('password').value = 'admin123';
}
