export function validateAppointment(data, today = new Date().toISOString().slice(0, 10)) {
  const errors = {};
  const patient = String(data.patient ?? "").trim();
  const email = String(data.email ?? "").trim();
  const phone = String(data.phone ?? "").trim();
  const doctor = String(data.doctor ?? "").trim();
  const department = String(data.department ?? "").trim();
  const date = String(data.date ?? "").trim();
  const time = String(data.time ?? "").trim();

  if (patient.length < 2 || patient.length > 60 || !/^[\p{L}][\p{L}\s.'-]*$/u.test(patient)) errors.patient = "Enter a valid name (2–60 characters).";
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter a valid email address.";
  if (!/^\+?[0-9\s()-]{8,16}$/.test(phone) || phone.replace(/\D/g, "").length < 8) errors.phone = "Enter a valid phone number.";
  if (!doctor) errors.doctor = "Choose a doctor.";
  if (!department) errors.department = "Choose a department.";
  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00`) : null;
  const calendarValid = parsedDate && !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === date;
  if (!calendarValid || date < today) errors.date = "Choose today or a future date.";
  if (!time) errors.time = "Choose an appointment time.";
  return errors;
}
