document.addEventListener("DOMContentLoaded", function () {

  const loginForm    = document.querySelector("form#loginForm");
  const identifierEl = document.querySelector('input[name="identifier"]');
  const passwordEl   = document.querySelector('input[name="password"]');
  const errorMsgEl   = document.getElementById("errorMsg");
  const registerBtn  = document.getElementById("registerBtn");

  if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const identifier = identifierEl.value.trim();
      const password   = passwordEl.value;

      hideError();

      if (!identifier || !password) {
        showError("Please enter your email or phone number and password.");
        return;
      }

      try {
        const response = await fetch("http://localhost/HMS/api/patient_login.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ identifier, password }),
        });

        const data = await response.json();

        if (data.success) {
          localStorage.setItem("patient_identifier", identifier);
          localStorage.setItem("patient_name", data.patient.name);
          window.location.href = "patient_dashboard.html";
        } else {
          showError(data.message || "Login failed. Please try again.");
        }

      } catch (err) {
        showError("Network error. Please try again.");
      }
    });
  }

  if (registerBtn) {
    registerBtn.addEventListener("click", function () {
      window.location.href = "Patient_register.html";
    });
  }

  function showError(msg) {
    errorMsgEl.textContent = msg;
    errorMsgEl.style.display = "block";
  }

  function hideError() {
    errorMsgEl.textContent = "";
    errorMsgEl.style.display = "none";
  }

});