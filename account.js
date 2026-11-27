/* ==========================================
   CEYLON COMPASS — USER AUTHENTICATION
========================================== */

const accountForm = document.getElementById("account-form");
const emailInput = document.getElementById("account-email");
const passwordInput = document.getElementById("account-password");
const accountTitle = document.getElementById("account-title");
const accountDescription = document.getElementById("account-description");
const accountSubmit = document.getElementById("account-submit");
const accountToggle = document.getElementById("account-toggle");
const accountSwitchText = document.getElementById("account-switch-text");
const accountMessage = document.getElementById("account-message");

let isRegistering = false;

// Display success or error messages
function showMessage(message, type) {
  accountMessage.textContent = message;
  accountMessage.className = type;
}

// Switch between login and registration
accountToggle.addEventListener("click", () => {

  isRegistering = !isRegistering;

  accountMessage.textContent = "";

  if (isRegistering) {

    accountTitle.textContent = "Begin your adventure.";

    accountDescription.textContent =
      "Create an account to save your personal travel collection.";

    accountSubmit.textContent = "Create account →";

    accountSwitchText.textContent = "Already have an account?";

    accountToggle.textContent = "Sign in";

    passwordInput.autocomplete = "new-password";

  } else {

    accountTitle.textContent = "Welcome back.";

    accountDescription.textContent =
      "Sign in to continue your Sri Lankan adventure.";

    accountSubmit.textContent = "Sign in →";

    accountSwitchText.textContent = "Don't have an account?";

    accountToggle.textContent = "Create an account";

    passwordInput.autocomplete = "current-password";

  }

});

// Handle registration and login
accountForm.addEventListener("submit", async event => {

  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  accountSubmit.disabled = true;
  accountToggle.disabled = true;
  accountSubmit.textContent = "Please wait...";

  accountMessage.textContent = "";

  try {

    if (isRegistering) {

      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: new URL(
            "account.html",
            window.location.href
          ).href
        }
      });

      if (error) throw error;

      if (data.session) {

        window.location.href = "adventure.html";

      } else {

        showMessage(
          "Check your email for a confirmation link to complete registration.",
          "success"
        );

      }

    } else {

      const { error } =
        await supabaseClient.auth.signInWithPassword({
          email,
          password
        });

      if (error) throw error;

      showMessage("Successfully signed in!", "success");

      window.location.href = "adventure.html";

    }

  } catch (error) {

    showMessage(error.message, "error");

  } finally {

    accountSubmit.disabled = false;
    accountToggle.disabled = false;

    accountSubmit.textContent = isRegistering
      ? "Create account →"
      : "Sign in →";

  }

});

// Redirect users who are already signed in
async function checkSession() {

  const { data, error } =
    await supabaseClient.auth.getSession();

  if (!error && data.session) {

    window.location.href = "adventure.html";

  }

}

checkSession();