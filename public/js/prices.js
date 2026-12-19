// ============================================================
// prices.js — features of the pricing page (week 11: forms and validation)
// R4 Form validation
//
// The rules are written in the HTML (required, minlength, type, pattern, min) and the
// form has "novalidate": the browser still checks the rules, but this file shows the
// messages next to the fields. A field is checked when the visitor leaves it (blur),
// then again on every "input" while its error is shown. Submit checks everything.
// ============================================================

const bookingForm = document.querySelector("#booking-form");
const formSuccess = document.querySelector("#form-success");
const nameInput = document.querySelector("#name");
const dateInput = document.querySelector("#date");
const fields = bookingForm.querySelectorAll("input, select");

// Use the same calendar day as the gym, even near midnight.
function getTodayString() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Almaty" });
}

dateInput.min = getTodayString();

function checkCustomRules() {
  const name = nameInput.value.trim();
  nameInput.setCustomValidity(name.length < 2 && nameInput.value !== ""
    ? "Enter at least two characters for your name." : "");
}

// Turn the validity of one field into a friendly sentence ("" means the field is correct).
function messageFor(field) {
  const validity = field.validity;

  if (validity.valid) {
    return "";
  }
  if (validity.valueMissing) {
    return field.dataset.requiredMessage; // the text is written in the HTML: data-required-message
  }
  if (validity.customError) {
    return field.validationMessage;
  }
  if (validity.typeMismatch || validity.patternMismatch) {
    return "Enter an email like name@mail.kz.";
  }
  if (validity.tooShort) {
    return `At least ${field.minLength} characters (now ${field.value.length}).`;
  }
  if (validity.rangeUnderflow) {
    return "Choose a date from today on.";
  }
  return field.validationMessage;
}

// Show the message under the field and mark the field as wrong or correct.
function showError(field, message) {
  document.querySelector(`#${field.id}-error`).textContent = message;
  field.classList.toggle("invalid", message !== "");
  field.classList.toggle("valid", message === "");
  field.setAttribute("aria-invalid", message !== ""); // for screen readers
}

function checkField(field) {
  checkCustomRules();
  showError(field, messageFor(field));
}

// Check the whole form. The result is true when every rule passes.
function validateForm() {
  checkCustomRules();
  fields.forEach((field) => showError(field, messageFor(field)));
  return bookingForm.checkValidity();
}

fields.forEach((field) => {
  field.addEventListener("blur", () => checkField(field));
  field.addEventListener("input", () => {
    if (field.classList.contains("invalid")) {
      checkField(field);
    }
  });
});

const formError = document.querySelector("#form-error");
const submitButton = bookingForm.querySelector("button[type=submit]");

bookingForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;
  formSuccess.hidden = true;
  formError.hidden = true;
  dateInput.min = getTodayString();

  if (!validateForm()) {
    bookingForm.querySelector(".invalid").focus();
    return;
  }

  const data = Object.fromEntries(new FormData(bookingForm));
  data.name = data.name.trim();
  submitButton.disabled = true;
  try {
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) {
      formError.textContent = result.error;
      formError.hidden = false;
      return;
    }
    formSuccess.textContent = `Thank you, ${data.name}! Your request for the ${data.plan} plan was sent. We will contact you soon.`;
    formSuccess.hidden = false;
    bookingForm.reset();
  } catch (error) {
    formError.textContent = "Could not reach the server. Please try again.";
    formError.hidden = false;
  } finally {
    submitButton.disabled = false;
  }
});

// reset() empties the fields; here the messages and the colours are removed too.
bookingForm.addEventListener("reset", () => {
  nameInput.setCustomValidity("");
  fields.forEach((field) => {
    document.querySelector(`#${field.id}-error`).textContent = "";
    field.classList.remove("invalid", "valid");
    field.removeAttribute("aria-invalid");
  });
});
