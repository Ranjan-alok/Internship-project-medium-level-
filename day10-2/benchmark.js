import { performance } from "node:perf_hooks";
import { seedAppointments } from "../src/js/data.js";
const runs=1000, start=performance.now();
for(let i=0;i<runs;i++) seedAppointments.filter(a=>a.status==="Confirmed" && a.department==="Cardiology");
const elapsed=performance.now()-start;
console.log(`Sample filter benchmark: ${runs} runs / ${seedAppointments.length} records`);
console.log(`Average: ${(elapsed/runs).toFixed(4)} ms per run`);
