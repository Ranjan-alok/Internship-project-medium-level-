const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('src/validation.js', 'utf8');
const body = source.slice(source.indexOf('export function validateAppointment'), source.length)
  .replace('export function validateAppointment', 'function validateAppointment');
const validateAppointment = vm.runInNewContext(`(() => { const DEPARTMENTS = ['Cardiology', 'General Medicine', 'Dermatology', 'Pediatrics']; const TIMES = ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM']; return (${body.replace(/\n$/, '')}); })()`, {});
const config = { maxNameLength: 80, maxMessageLength: 300, minPhoneDigits: 10, maxPhoneDigits: 15 };
const today = '2026-12-17';
const valid = { name: 'Aman Kumar', email: 'aman@example.com', phone: '+91 98765 43210', department: 'Cardiology', date: today, time: '09:00 AM', message: '' };
const validate = (data) => validateAppointment(data, { config, today });

test('valid appointment request passes', () => assert.deepEqual({ ...validate(valid) }, {}));
test('required fields are checked', () => { const errors = validate({}); for (const key of ['name','email','phone','department','date','time']) assert.ok(errors[key]); });
test('trims and validates name; allows apostrophes and Unicode', () => { assert.equal(validate({ ...valid, name: " O'Neil शर्मा " }).name, undefined); });
test('rejects markup and invalid name punctuation', () => { assert.ok(validate({ ...valid, name: '<script>alert(1)</script>' }).name); });
test('enforces name and message maximum lengths', () => { assert.ok(validate({ ...valid, name: 'A'.repeat(81) }).name); assert.ok(validate({ ...valid, message: 'x'.repeat(301) }).message); });
test('rejects malformed and overlong email', () => { assert.ok(validate({ ...valid, email: 'bad' }).email); assert.ok(validate({ ...valid, email: `${'a'.repeat(115)}@x.com` }).email); });
test('phone digit bounds ignore formatting', () => { assert.ok(validate({ ...valid, phone: '123' }).phone); assert.ok(validate({ ...valid, phone: '1'.repeat(16) }).phone); });
test('department and time must be allow-listed', () => { assert.ok(validate({ ...valid, department: 'Admin' }).department); assert.ok(validate({ ...valid, time: 'Midnight' }).time); });
test('date must be present and not in the past', () => { assert.ok(validate({ ...valid, date: '' }).date); assert.ok(validate({ ...valid, date: '2026-12-16' }).date); });
test('rejects impossible date strings', () => { assert.ok(validate({ ...valid, date: 'not-a-date' }).date); assert.ok(validate({ ...valid, date: '2026-02-31' }).date); });
