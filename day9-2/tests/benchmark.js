const {performance} = require('node:perf_hooks');
const fs = require('node:fs'), vm = require('node:vm');
const source=fs.readFileSync('src/app.js','utf8');
const make=()=>({value:'',addEventListener(){},append(){},focus(){},textContent:'',innerHTML:'',hidden:false});
const ids=['searchInput','departmentFilter','statusFilter','dateFilter','resetButton','appointmentsBody','emptyState','resultCount','showingText','totalCount','confirmedCount','pendingCount','cancelledCount','todayLabel'];
const e=Object.fromEntries(ids.map(x=>[x,make()]));
const document={getElementById:id=>e[id],createElement:()=>({})};
const window={APPOINTMENTS:[],APP_CONFIG:{}};
vm.runInNewContext(source,{window,document,Date,Set,String});
const filter=window.AppointmentDashboard.filterAppointments;
const data=Array.from({length:10000},(_,i)=>({id:`CP-${i}`,patient:`Patient ${i}`,doctor:`Dr ${i%20}`,department:['Cardiology','Neurology','Pediatrics','Orthopedics'][i%4],date:'2026-12-14',time:'09:00',status:['Confirmed','Pending','Cancelled'][i%3]}));
const runs=100, samples=[];
for(let i=0;i<runs;i++){const start=performance.now();filter(data,{search:'patient 99',department:'Cardiology',status:'Confirmed'});samples.push(performance.now()-start);}
samples.sort((a,b)=>a-b);
const avg=samples.reduce((a,b)=>a+b,0)/runs, p95=samples[Math.floor(runs*.95)];
console.log(JSON.stringify({datasetSize:data.length,runs,averageMs:+avg.toFixed(3),p95Ms:+p95.toFixed(3),measurement:'Node.js performance.now(); filtering only; local runtime'},null,2));
