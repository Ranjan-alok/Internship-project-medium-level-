import { seedAppointments } from "./data.js";
import { validateAppointment } from "./validation.js";
import { escapeHTML, formatDate, createToast, showLoading } from "./ui.js";

const $ = selector => document.querySelector(selector);
const config = await fetch("/config.json").then(r => r.ok ? r.json() : {}).catch(() => ({}));
const storageKey = "carepoint.appointments.v1";
const toastRegion = $("#toastRegion");
const overlay = $("#loadingOverlay");
let appointments = loadAppointments();
let editingId = null;

function loadAppointments() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return structuredClone(seedAppointments);
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : structuredClone(seedAppointments);
  } catch { return structuredClone(seedAppointments); }
}
function persist() {
  try { localStorage.setItem(storageKey, JSON.stringify(appointments)); }
  catch { createToast(toastRegion,{title:"Storage unavailable",message:"Changes may not persist in this browser.",type:"error"},config.toastDurationMs); }
}
function initials(name) { return name.split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase(); }
function filteredAppointments() {
  const query = $("#searchInput").value.trim().toLowerCase();
  const status = $("#statusFilter").value;
  const department = $("#departmentFilter").value;
  return appointments.filter(a => {
    const match = !query || [a.patient,a.doctor,a.email,a.id].some(v => String(v).toLowerCase().includes(query));
    return match && (status === "all" || a.status === status) && (department === "all" || a.department === department);
  }).sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time));
}
function render() {
  const rows = filteredAppointments();
  $("#appointmentRows").innerHTML = rows.map(a => `<tr>
    <td><div class="patient-cell"><span class="patient-avatar ${escapeHTML(a.tone||"")}">${escapeHTML(initials(a.patient))}</span><div><div class="patient-name">${escapeHTML(a.patient)}</div><div class="patient-email">${escapeHTML(a.email)}</div></div></div></td>
    <td><div class="doctor-name">${escapeHTML(a.doctor)}</div><div class="doctor-specialty">${escapeHTML(a.specialty || a.department)}</div></td>
    <td><div class="date-cell">${escapeHTML(formatDate(a.date))}, ${escapeHTML(a.date.slice(0,4))}<small>${escapeHTML(a.time)}</small></div></td>
    <td><span class="department-pill">${escapeHTML(a.department)}</span></td>
    <td><span class="status-pill status-${a.status.toLowerCase()}">${escapeHTML(a.status)}</span></td>
    <td><button class="row-menu" data-action="status" data-id="${escapeHTML(a.id)}" aria-label="Change status for ${escapeHTML(a.patient)}">···</button></td>
  </tr>`).join("");
  $("#emptyState").hidden = rows.length !== 0;
  $("#resultCount").textContent = `Showing ${rows.length} of ${appointments.length} appointments`;
  $("#totalStat").textContent = String(appointments.length).padStart(2,"0");
  $("#confirmedStat").textContent = String(appointments.filter(a=>a.status==="Confirmed").length).padStart(2,"0");
  $("#pendingStat").textContent = String(appointments.filter(a=>a.status==="Pending").length).padStart(2,"0");
  $("#navCount").textContent = appointments.length;
  const total = Math.max(appointments.length,1);
  $("#confirmedProgress").style.width = `${appointments.filter(a=>a.status==="Confirmed").length/total*100}%`;
  $("#pendingProgress").style.width = `${appointments.filter(a=>a.status==="Pending").length/total*100}%`;
  renderSchedule();
}
function renderSchedule() {
  const today = new Date().toISOString().slice(0,10);
  const list = appointments.filter(a=>a.date===today && a.status!=="Cancelled").sort((a,b)=>a.time.localeCompare(b.time)).slice(0,4);
  $("#scheduleList").innerHTML = list.length ? list.map(a=>`<div class="schedule-item"><div class="schedule-time">${escapeHTML(a.time)}</div><div class="schedule-line"></div><div class="schedule-details"><strong>${escapeHTML(a.patient)}</strong><small>${escapeHTML(a.doctor)} · ${escapeHTML(a.department)}</small></div></div>`).join("") : `<p class="subheading">No consultations scheduled for today.</p>`;
}
function openModal() {
  editingId = null;
  $("#appointmentForm").reset();
  clearErrors();
  const today = new Date().toISOString().slice(0,10);
  $("#appointmentForm").elements.date.min = today;
  $("#modalTitle").textContent = "New appointment";
  $("#saveAppointmentBtn").innerHTML = "Book appointment <span>→</span>";
  $("#modalBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
  $("#appointmentForm").elements.patient.focus();
}
function closeModal() { $("#modalBackdrop").hidden=true; document.body.style.overflow=""; }
function clearErrors() {
  document.querySelectorAll(".field-error").forEach(el=>el.textContent="");
  document.querySelectorAll(".form-field").forEach(el=>el.classList.remove("invalid"));
}
function showErrors(errors) {
  clearErrors();
  for (const [field,message] of Object.entries(errors)) {
    const input = $("#appointmentForm").elements[field];
    input.closest(".form-field").classList.add("invalid");
    $(`[data-error="${field}"]`).textContent = message;
  }
}
function formData() {
  return Object.fromEntries(new FormData($("#appointmentForm")).entries());
}
function uniqueId() { return `CP-${Date.now().toString().slice(-8)}`; }
async function handleSubmit(event) {
  event.preventDefault();
  const data = formData();
  const errors = validateAppointment(data);
  if (Object.keys(errors).length) { showErrors(errors); createToast(toastRegion,{title:"Check the details",message:"A few fields need your attention.",type:"error"},config.toastDurationMs); return; }
  if (appointments.length >= (config.maxAppointments || 5000) && !editingId) { createToast(toastRegion,{title:"Appointment limit reached",message:"The demo has reached its configured appointment limit.",type:"error"}); return; }
  const release = showLoading(overlay, config.loadingMinimumMs || 420);
  $("#saveAppointmentBtn").disabled = true;
  try {
    await new Promise(resolve=>setTimeout(resolve,180));
    if (editingId) {
      appointments = appointments.map(a=>a.id===editingId?{...a,...data}:a);
    } else {
      appointments.unshift({id:uniqueId(),...data,status:"Pending",specialty:data.department,tone:""});
    }
    persist(); render(); closeModal();
    createToast(toastRegion,{title:editingId?"Appointment updated":"Appointment booked",message:editingId?"The appointment details were saved.":"A new appointment is awaiting confirmation."},config.toastDurationMs);
  } catch {
    createToast(toastRegion,{title:"Something went wrong",message:"Please try again.",type:"error"},config.toastDurationMs);
  } finally {
    await release(); $("#saveAppointmentBtn").disabled=false;
  }
}
function exportCSV() {
  const data = filteredAppointments();
  const headers = ["ID","Patient","Email","Phone","Doctor","Date","Time","Department","Status"];
  const cell = v => `"${String(v??"").replace(/"/g,'""')}"`;
  const csv = [headers,...data.map(a=>headers.map(h=>a[({ID:"id",Patient:"patient",Email:"email",Phone:"phone",Doctor:"doctor",Date:"date",Time:"time",Department:"department",Status:"status"})[h]]))].map(row=>row.map(cell).join(",")).join("\r\n");
  const blob = new Blob([csv],{type:"text/csv;charset=utf-8"});
  const url = URL.createObjectURL(blob); const link=document.createElement("a");
  link.href=url;link.download="carepoint-appointments.csv";link.click();URL.revokeObjectURL(url);
  createToast(toastRegion,{title:"Export ready",message:`${data.length} appointment records exported.`},config.toastDurationMs);
}

$("#newAppointmentBtn").addEventListener("click",openModal);
$("#closeModalBtn").addEventListener("click",closeModal);
$("#cancelModalBtn").addEventListener("click",closeModal);
$("#modalBackdrop").addEventListener("click",e=>{if(e.target===$("#modalBackdrop"))closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#modalBackdrop").hidden)closeModal();});
$("#appointmentForm").addEventListener("submit",handleSubmit);
$("#searchInput").addEventListener("input",render);
$("#statusFilter").addEventListener("change",render);
$("#departmentFilter").addEventListener("change",render);
$("#clearFiltersBtn").addEventListener("click",()=>{$("#searchInput").value="";$("#statusFilter").value="all";$("#departmentFilter").value="all";render();});
$("#exportBtn").addEventListener("click",exportCSV);
$("#appointmentRows").addEventListener("click",e=>{
  const button=e.target.closest("[data-action='status']"); if(!button)return;
  const item=appointments.find(a=>a.id===button.dataset.id); if(!item)return;
  const statuses=["Confirmed","Pending","Cancelled"]; const next=statuses[(statuses.indexOf(item.status)+1)%statuses.length];
  item.status=next;persist();render();createToast(toastRegion,{title:"Status updated",message:`${item.patient}'s appointment is now ${next.toLowerCase()}.`},config.toastDurationMs);
});
$("#resetDemoBtn").addEventListener("click",()=>{
  if(!config.allowDemoReset){createToast(toastRegion,{title:"Reset disabled",message:"Demo reset is disabled in config."});return;}
  appointments=structuredClone(seedAppointments);persist();render();createToast(toastRegion,{title:"Demo data restored",message:"The original sample appointments are back."},config.toastDurationMs);
});
$("#viewAllBtn").addEventListener("click",()=>{$("#appointments").scrollIntoView({behavior:"smooth"});});
$("#supportBtn").addEventListener("click",()=>createToast(toastRegion,{title:"Support",message:"Please contact your clinic administrator for assistance."},config.toastDurationMs));
$("#notificationBtn").addEventListener("click",()=>createToast(toastRegion,{title:"You're all caught up",message:"There are no new notifications."},config.toastDurationMs));
$("#reminderBtn").addEventListener("click",()=>createToast(toastRegion,{title:"Reminder insights",message:"Appointment reminders can reduce missed visits."},config.toastDurationMs));
$("#menuToggle").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
document.addEventListener("click",e=>{if(window.innerWidth<=900&&!e.target.closest("#sidebar")&&!e.target.closest("#menuToggle"))$("#sidebar").classList.remove("open");});

const now=new Date();
$("#todayLabel").textContent=now.toLocaleDateString("en-IN",{weekday:"short",day:"2-digit",month:"short",year:"numeric"});
$("#welcomeDate").textContent=now.toLocaleDateString("en-IN",{weekday:"long",day:"2-digit",month:"long",year:"numeric"}).toUpperCase();
$("#scheduleDate").textContent=now.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"});
render();
