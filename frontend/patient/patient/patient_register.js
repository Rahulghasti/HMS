const passwordInput  = document.getElementById("password");
const confirmInput   = document.getElementById("confirm_password");
const passwordError  = document.getElementById("passwordError");

// Live validation feedback
confirmInput.addEventListener("input", validatePasswords);
passwordInput.addEventListener("input", validatePasswords);

function validatePasswords() {
  const mismatch = confirmInput.value && passwordInput.value !== confirmInput.value;
  passwordError.style.display = mismatch ? "block" : "none";
  confirmInput.style.borderColor = mismatch ? "#dc2626" : "";
}

document.getElementById("registerForm").addEventListener("submit", async function (e) {
  const password        = passwordInput.value;
  const confirmPassword = confirmInput.value;

  if (password !== confirmPassword) {
    e.preventDefault(); // stop form POST
    passwordError.style.display = "block";
    confirmInput.focus();
    return;
  }
  passwordError.style.display = "none";
  // form submits normally to register.php via POST
});
