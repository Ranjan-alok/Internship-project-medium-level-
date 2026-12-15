import test from "node:test";
import assert from "node:assert/strict";
import { validateAppointment } from "../src/js/validation.js";

const valid = {patient:"Olivia Rhye",email:"olivia@example.com",phone:"+91 98765 43210",doctor:"Dr. Emily Carter",department:"Cardiology",date:"2026-12-20",time:"09:00 AM"};
test("accepts a valid future appointment",()=>assert.deepEqual(validateAppointment(valid,"2026-12-15"),{}));
test("rejects blank required fields",()=>assert.ok(Object.keys(validateAppointment({},"2026-12-15")).length>=7));
test("rejects malformed email",()=>assert.ok(validateAppointment({...valid,email:"not-an-email"},"2026-12-15").email));
test("rejects short or malformed phone",()=>assert.ok(validateAppointment({...valid,phone:"123"},"2026-12-15").phone));
test("rejects a past date",()=>assert.ok(validateAppointment({...valid,date:"2026-12-14"},"2026-12-15").date));
test("rejects invalid calendar date",()=>assert.ok(validateAppointment({...valid,date:"2026-02-31"},"2026-01-01").date));
test("rejects overlong patient name",()=>assert.ok(validateAppointment({...valid,patient:"A".repeat(61)},"2026-12-15").patient));
test("trims harmless surrounding whitespace",()=>assert.deepEqual(validateAppointment({...valid,patient:"  Olivia Rhye  ",email:" olivia@example.com "},"2026-12-15"),{}));
test("rejects a name containing markup",()=>assert.ok(validateAppointment({...valid,patient:"<script>alert(1)</script>"},"2026-12-15").patient));
