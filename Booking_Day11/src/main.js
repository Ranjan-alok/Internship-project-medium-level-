import { appConfig } from "@config/app-config.js";
import { validateAppointment } from "@/validation.js";

const form = document.querySelector("#booking");
const status = document.querySelector("#status");
const dateEl = document.querySelector("#date");
const menu = document.querySelector(".menu");
const nav = document.querySelector("#navlinks");

if (form && status && dateEl && menu && nav) {
  document.querySelector("#year").textContent = new Date().getFullYear();
  const getToday = () => {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  };
  const today = getToday();
  dateEl.min = today;

  menu.addEventListener("click", () => {
    const isOpen = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("open", !isOpen);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }));
  document.querySelectorAll("[data-department]").forEach((link) => link.addEventListener("click", () => {
    document.querySelector("#department").value = link.dataset.department;
  }));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const errors = validateAppointment(data, { config: appConfig, today: getToday() });
    ["name", "email", "phone", "department", "date", "time", "message"].forEach((key) => {
      const field = form.elements[key];
      const output = document.querySelector(`#${key}-error`);
      const message = errors[key] || "";
      if (field) field.setAttribute("aria-invalid", String(Boolean(message)));
      if (output) output.textContent = message;
    });
    if (Object.keys(errors).length) {
      status.textContent = "Please correct the highlighted fields and try again.";
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    status.textContent = "Your demo request is valid. No appointment has been booked or sent.";
    form.reset();
    dateEl.min = getToday();
  });
}
