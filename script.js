const dateInput = document.querySelector("#visit-date");
const appointmentForm = document.querySelector("#appointment-form");
const formStatus = document.querySelector("#form-status");

// Prevent selecting a date in the past.
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60_000
)
  .toISOString()
  .slice(0, 10);

dateInput.min = localToday;

// Use the browser's built-in form validation, then show a demo message.
appointmentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!appointmentForm.reportValidity()) {
    return;
  }

  formStatus.textContent =
    "Your request is ready. This demonstration page does not send information to a hospital.";
});