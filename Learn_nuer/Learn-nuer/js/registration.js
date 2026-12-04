import { supabase } from "./supabase.js";

const form = document.getElementById("registration-form");
const submitButton = document.getElementById("submit-button");
const message = document.getElementById("form-message");

function showMessage(text, type) {
  message.textContent = text;
  message.className = "auth-message " + type;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const fullName = document.getElementById("full-name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm-password").value;

  if (fullName.length < 2) {
    showMessage("Please enter your full name.", "error");
    return;
  }
  if (password.length < 8) {
    showMessage("Your password must contain at least 8 characters.", "error");
    return;
  }
  if (password !== confirmPassword) {
    showMessage("The passwords do not match.", "error");
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Creating account…";
  message.className = "auth-message";

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } }
    });

    if (error) throw error;

    if (data.session) {
      showMessage(
        "Your account has been created. Your profile should now appear in registration_users.",
        "success"
      );
    } else {
      showMessage(
        "Registration received. Check your email and confirm your address. Supabase will create the profile after signup.",
        "success"
      );
    }
    form.reset();
  } catch (error) {
    showMessage(error.message || "Registration failed. Please try again.", "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Create account";
  }
});
