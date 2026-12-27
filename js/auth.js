// =====================================================
// auth.js  |  Owner: Member 4
// Account section: login / register tabs and form checks (demo only until the backend is ready)
// =====================================================

// Switch between the Login and Create account tabs
document.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll("[data-tab]").forEach(x => x.classList.toggle("active", x === b));
  document.querySelectorAll(".auth-form").forEach(f => f.classList.toggle("active", f.id === b.dataset.tab + "Form"));
}));

// Registration form
document.getElementById("registerForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const pass = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirm").value;
  const msg = document.getElementById("registerMessage");

  if (pass !== confirm) {
    msg.textContent = "Passwords do not match.";
    return;
  }
  if (pass.length < 6) {
    msg.textContent = "Use at least 6 characters.";
    return;
  }

  /* Demo only: password is intentionally not stored. */
  localStorage.setItem("fh_demo_profile", JSON.stringify({ name, email }));
  msg.textContent = "Demo profile created. Connect the registration API for secure account creation.";
  document.getElementById("signedIn").textContent = "Demo profile: " + name + " (" + email + ")";
  e.target.reset();
  setTimeout(hideWelcome, 1200);
});

// Login form
document.getElementById("loginForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPassword").value;
  const msg = document.getElementById("loginMessage");

  if (pass.length < 6) {
    msg.textContent = "Password must be at least 6 characters.";
    return;
  }

  const profile = JSON.parse(localStorage.getItem("fh_demo_profile") || "null");
  if (profile && profile.email.toLowerCase() === email.toLowerCase()) {
    msg.textContent = "Demo sign-in successful. Backend authentication is not connected.";
    document.getElementById("signedIn").textContent = "Welcome, " + profile.name + "! (demo session)";
    setTimeout(hideWelcome, 1200);
  } else {
    msg.textContent = "This is a front-end demo. Register a demo profile first, or connect the backend login API.";
  }
});

// Welcome page: the registration page is the first screen a new visitor sees
const welcome = document.getElementById("welcome");
const showWelcome = () => { welcome.classList.add("show"); document.body.style.overflow = "hidden"; welcome.scrollTop = 0; };
const hideWelcome = () => { welcome.classList.remove("show"); document.body.style.overflow = ""; };

if (!localStorage.getItem("fh_demo_profile") && !sessionStorage.getItem("fh_skip")) showWelcome();

document.getElementById("welcomeSkip").addEventListener("click", () => { sessionStorage.setItem("fh_skip", "1"); hideWelcome(); });

// "Account" and "Sign in" links open the welcome page again
document.addEventListener("click", e => {
  if (e.target.closest('a[href="#account"]')) { e.preventDefault(); showWelcome(); }
});
// Password strength check on register form
const regPassInput = document.getElementById("regPassword");
const regMsg = document.getElementById("registerMessage");

if (regPassInput && regMsg) {
  regPassInput.addEventListener("input", () => {
    const value = regPassInput.value;
    if (!value) {
      regMsg.textContent = "";
      return;
    }
    let score = 0;
    if (value.length >= 6) score++;
    if (value.length >= 10) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    if (score <= 2) regMsg.textContent = "Password strength: Weak";
    else if (score <= 3) regMsg.textContent = "Password strength: Medium";
    else regMsg.textContent = "Password strength: Strong";
  });
}

