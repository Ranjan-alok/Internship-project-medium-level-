const fs = require('node:fs');
const path = require('node:path');
const root = process.cwd();
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'dist'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(?:js|cjs|mjs|html|json|css|env)$/.test(entry.name) && !entry.name.startsWith('.env.example')) files.push(full);
  }
}
walk(root);
const checks = [
  { name: 'private key material', re: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: 'hard-coded cloud/API secret', re: /(?:api[_-]?key|secret|client[_-]?secret|access[_-]?token)\s*[:=]\s*["'][A-Za-z0-9_\-/+=]{20,}["']/i },
];
const failures = [];
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  for (const check of checks) if (check.re.test(content)) failures.push(`${path.relative(root, file)}: possible ${check.name}`);
}
if (failures.length) { console.error('Security check failed:\n' + failures.join('\n')); process.exit(1); }
console.log(`Security source scan passed (${files.length} files checked).`);
console.log('Reminder: VITE_ variables are public; keep server credentials in a backend secret store.');
