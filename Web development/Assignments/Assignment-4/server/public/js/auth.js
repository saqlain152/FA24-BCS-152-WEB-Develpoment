// ============================================================================
// AUTHENTICATION JAVASCRIPT (Register & Login with Fetch API + JWT)
// ============================================================================

const AUTH_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showAuthMessage(message, isError = true) {
  const box = document.getElementById("auth-message");
  if (!box) return;

  box.textContent = message;
  box.classList.remove("hidden", "bg-red-50", "border-red-600", "text-red-800", "bg-emerald-50", "border-emerald-600", "text-emerald-800");

  if (isError) {
    box.classList.add("bg-red-50", "border-red-600", "text-red-800");
  } else {
    box.classList.add("bg-emerald-50", "border-emerald-600", "text-emerald-800");
  }
}

async function registerUser(e) {
  e.preventDefault();

  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const password = document.getElementById("reg-password").value;
  const confirmPassword = document.getElementById("reg-confirm-password").value;

  if (!name || !email || !password || !confirmPassword) {
    showAuthMessage("All fields are required.");
    return;
  }

  if (!AUTH_EMAIL_REGEX.test(email)) {
    showAuthMessage("Please enter a valid email address.");
    return;
  }

  if (password.length < 6) {
    showAuthMessage("Password must be at least 6 characters long.");
    return;
  }

  if (password !== confirmPassword) {
    showAuthMessage("Passwords do not match.");
    return;
  }

  try {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      showAuthMessage(data.message || "Registration failed.");
      return;
    }

    showAuthMessage("Account created! Redirecting to sign in...", false);
    setTimeout(() => {
      window.location.href = "/login";
    }, 1000);
  } catch (error) {
    console.error("Register error:", error);
    showAuthMessage("Unable to connect to the server.");
  }
}

async function loginUser(e) {
  e.preventDefault();

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  if (!email || !password) {
    showAuthMessage("Please enter both email and password.");
    return;
  }

  if (!AUTH_EMAIL_REGEX.test(email)) {
    showAuthMessage("Please enter a valid email address.");
    return;
  }

  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      showAuthMessage(data.message || "Invalid email or password.");
      return;
    }

    // Store JWT token and user details in localStorage
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    showAuthMessage("Login successful! Redirecting...", false);

    const params = new URLSearchParams(window.location.search);
    const redirectTarget = params.get("redirect") || "/";

    setTimeout(() => {
      window.location.href = redirectTarget;
    }, 700);
  } catch (error) {
    console.error("Login error:", error);
    showAuthMessage("Unable to connect to the server.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("register-form");
  const loginForm = document.getElementById("login-form");

  if (registerForm) registerForm.addEventListener("submit", registerUser);
  if (loginForm) loginForm.addEventListener("submit", loginUser);
});
