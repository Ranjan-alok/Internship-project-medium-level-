const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('src/app.js', 'utf8');
function loadFilter() {
  const elements = {};
  const make = () => ({value:'', addEventListener(){}, append(){}, focus(){}, textContent:'', innerHTML:'', hidden:false});
  const ids = ['searchInput','departmentFilter','statusFilter','dateFilter','resetButton','appointmentsBody','emptyState','resultCount','showingText','totalCount','confirmedCount','pendingCount','cancelledCount','todayLabel'];
  ids.forEach(id => elements[id] = make());
  elements.departmentFilter = {...make(), append(){}};
  const document = {getElementById:id=>elements[id],createElement:()=>({})};
  const sandbox = {window:{APPOINTMENTS:[] ,APP_CONFIG:{}},document,Date,Set,String};
  vm.runInNewContext(source,sandbox);
  return sandbox.window.AppointmentDashboard;
}
const sample = [
 {id:'1',patient:'Aarav Sharma',doctor:'Dr A',department:'Cardiology',date:'2026-12-14',time:'09:00',status:'Confirmed'},
 {id:'2',patient:'Mira Shah',doctor:'Dr B',department:'Neurology',date:'2026-12-15',time:'10:00',status:'Pending'},
 {id:'3',patient:'Kabir Rao',doctor:'Dr A',department:'Cardiology',date:'2026-12-14',time:'11:00',status:'Cancelled'}
];
test('returns all records with no filters',()=>assert.equal(loadFilter().filterAppointments(sample,{}).length,3));
test('search is case-insensitive and trims whitespace',()=>assert.equal(loadFilter().filterAppointments(sample,{search:'  AARAV '}).length,1));
test('filters by department, status and date together',()=>assert.equal(loadFilter().filterAppointments(sample,{department:'Cardiology',status:'Confirmed',date:'2026-12-14'}).length,1));
test('unknown search and unmatched filters return empty array',()=>assert.deepEqual(loadFilter().filterAppointments(sample,{search:'not-found'}),[]));
test('handles empty input dataset',()=>assert.equal(loadFilter().filterAppointments([],{}).length,0));
test('rejects malformed records and invalid statuses',()=>{const d=loadFilter();assert.equal(d.validateRecord({id:'x',patient:'P',doctor:'D',department:'X',date:'bad',time:'09:00',status:'Confirmed'}),false);assert.equal(d.validateRecord({id:'x',patient:'P',doctor:'D',department:'X',date:'2026-12-14',time:'09:00',status:'Unknown'}),false)});
