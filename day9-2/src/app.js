(() => {
  "use strict";
  const records = Array.isArray(window.APPOINTMENTS) ? window.APPOINTMENTS : [];
  const config = window.APP_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const elements = {
    search: $("searchInput"), department: $("departmentFilter"), status: $("statusFilter"),
    date: $("dateFilter"), reset: $("resetButton"), body: $("appointmentsBody"),
    empty: $("emptyState"), result: $("resultCount"), showing: $("showingText")
  };
  const validStatuses = new Set(["Confirmed", "Pending", "Cancelled"]);
  const safeText = (value) => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[ch]));
  const validDate = (value) => !value || /^\d{4}-\d{2}-\d{2}$/.test(value);
  function validateRecord(record) {
    return record && typeof record.id === "string" && typeof record.patient === "string" &&
      typeof record.doctor === "string" && typeof record.department === "string" &&
      validDate(record.date) && typeof record.time === "string" && validStatuses.has(record.status);
  }
  const cleanRecords = records.filter(validateRecord);
  const departments = [...new Set(cleanRecords.map(item => item.department))].sort();
  departments.forEach(name => {
    const option = document.createElement("option");
    option.value = name; option.textContent = name; elements.department.append(option);
  });
  const formatDate = (date) => {
    const parsed = new Date(`${date}T00:00:00`);
    return Number.isNaN(parsed.getTime()) ? date : parsed.toLocaleDateString(config.locale || "en-IN", config.dateOptions);
  };
  const formatTime = (time) => {
    const [hour, minute] = time.split(":").map(Number);
    if (!Number.isInteger(hour) || !Number.isInteger(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) return time;
    return new Date(2000, 0, 1, hour, minute).toLocaleTimeString(config.locale || "en-IN", config.timeOptions);
  };
  function filterAppointments(data, filters = {}) {
    const term = String(filters.search || "").trim().toLocaleLowerCase();
    return data.filter(item => {
      const searchable = `${item.patient} ${item.id} ${item.doctor}`.toLocaleLowerCase();
      return (!term || searchable.includes(term)) &&
        (!filters.department || item.department === filters.department) &&
        (!filters.status || item.status === filters.status) &&
        (!filters.date || item.date === filters.date);
    });
  }
  function render() {
    const filtered = filterAppointments(cleanRecords, {
      search: elements.search.value,
      department: elements.department.value,
      status: elements.status.value,
      date: elements.date.value
    });
    elements.body.innerHTML = filtered.map(item => `<tr>
      <td><div class="patient-cell"><span class="patient-avatar">${safeText(item.initials || "PT")}</span><span><strong>${safeText(item.patient)}</strong><small>Patient</small></span></div></td>
      <td>${safeText(item.doctor)}</td><td>${safeText(item.department)}</td>
      <td><strong>${formatDate(item.date)}</strong><small class="subline">${safeText(formatTime(item.time))}</small></td>
      <td><span class="status status-${item.status.toLowerCase()}">${item.status}</span></td>
      <td class="id-cell">${safeText(item.id)}</td></tr>`).join("");
    $("totalCount").textContent = filtered.length;
    $("confirmedCount").textContent = filtered.filter(x => x.status === "Confirmed").length;
    $("pendingCount").textContent = filtered.filter(x => x.status === "Pending").length;
    $("cancelledCount").textContent = filtered.filter(x => x.status === "Cancelled").length;
    elements.result.textContent = `${filtered.length} result${filtered.length === 1 ? "" : "s"}`;
    elements.showing.textContent = `Showing ${filtered.length} of ${cleanRecords.length} appointments`;
    elements.empty.hidden = filtered.length !== 0;
  }
  [elements.search, elements.department, elements.status, elements.date].forEach(control => {
    control.addEventListener("input", render);
    control.addEventListener("change", render);
  });
  elements.reset.addEventListener("click", () => {
    elements.search.value = ""; elements.department.value = "";
    elements.status.value = ""; elements.date.value = ""; render();
    elements.search.focus();
  });
  $("todayLabel").textContent = new Date().toLocaleDateString(config.locale || "en-IN", {
    weekday: "short", day: "numeric", month: "short", year: "numeric"
  });
  window.AppointmentDashboard = { filterAppointments, validateRecord, render };
  render();
})();
