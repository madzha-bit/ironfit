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

// Today as "YYYY-MM-DD" in the visitor's local time: the format of <input type="date">.
function getTodayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// The first visit cannot be in the past: the "min" rule is checked by the browser.
dateInput.min = getTodayString();

// A rule that HTML cannot express: spaces only must count as empty.
function checkCustomRules() {
  const hasOnlySpaces = nameInput.value !== "" && nameInput.value.trim() === "";
  nameInput.setCustomValidity(hasOnlySpaces ? "Please enter your name." : "");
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

// preventDefault stops the page reload. On success: show a message and clear the form.
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formSuccess.hidden = true;

  if (!validateForm()) {
    bookingForm.querySelector(".invalid").focus(); // jump to the first problem
    return;
  }

  const data = Object.fromEntries(new FormData(bookingForm));
  formSuccess.textContent = `Thank you, ${data.name.trim()}! Your request for the ${data.plan} plan was sent. We will contact you soon.`;
  formSuccess.hidden = false;
  bookingForm.reset();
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
