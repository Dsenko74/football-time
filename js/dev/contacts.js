import "./main.min.js";
import "./breadcrumbs.min.js";
/* empty css           */
import "./common.min.js";
const form = document.getElementById("contactForm");
form.addEventListener("submit", function(e) {
  e.preventDefault();
  let isValid = true;
  form.querySelectorAll(".error-msg").forEach((el) => el.textContent = "");
  const email = form.email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError("email", "Enter a valid email address.");
    isValid = false;
  }
  const name = form.name.value.trim();
  if (!/^[A-Za-z]{2,}$/.test(name)) {
    showError("name", "First name must be at least 2 letters.");
    isValid = false;
  }
  const surname = form.surname.value.trim();
  if (surname && !/^[A-Za-z]{2,}$/.test(surname)) {
    showError("surname", "Last name must be at least 2 letters.");
    isValid = false;
  }
  const phone = form.phone.value.trim();
  if (!/^\+?[0-9]{7,15}$/.test(phone)) {
    showError("phone", "Phone must be 7-15 digits, optional +.");
    isValid = false;
  }
  const message = form.message.value.trim();
  if (message.length < 10) {
    showError("message", "Message must be at least 10 characters.");
    isValid = false;
  }
  if (isValid) {
    alert("Form is valid. Submitting...");
    form.submit();
  }
});
function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const errorEl = field.parentElement.querySelector(".error-msg");
  if (errorEl) errorEl.textContent = message;
}
